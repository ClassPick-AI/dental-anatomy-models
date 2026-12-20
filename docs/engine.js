/* ClassPick · Dentition. Orthographic software rasterizer for offline and mobile use.
   Coordinates +X mesial, +Y occlusal, +Z buccal. Triangles with smooth normals.
   Caps use the signed crossing count of the discarded half at each pixel. */
'use strict';
function decode([n,s]){
 const raw=atob(s),a=new Uint8Array(raw.length);
 for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(i);
 const p=Float32Array.from(new Int16Array(a.buffer,0,3*n),v=>v/1550),
 normals=Float32Array.from(new Int8Array(a.buffer,n*6,3*n),v=>v/127);
 return {n,p,normals,ao:a.subarray(n*9,n*10),en:a.subarray(n*10,n*11),f:new Uint16Array(a.buffer,n*11+(n%2)),
 v:new Float32Array(n*7)};
}

const gumCache={},modelCache={},unitCache={},recent=[];
const str=k=>String(k);
function toothData(id){return archData[positions[id].base]}
function isTop(id){return '1256'.includes(str(id)[0])}
function isRight(id){return '1458'.includes(str(id)[0])}
function isChild(id){return Number(id)>50}
function orient(o,r,offset){
 const {p,normals,f}=o;
 const det=r[0]*(r[4]*r[8]-r[5]*r[7])-r[1]*(r[3]*r[8]-r[5]*r[6])+r[2]*(r[3]*r[7]-r[4]*r[6]);
 for(let j=0;j<p.length;j+=3){
  const x=p[j],y=p[j+1],z=p[j+2],a=normals[j],b=normals[j+1],c=normals[j+2];
  for(let k=0;k<3;k++){
   p[j+k]=r[3*k]*x+r[3*k+1]*y+r[3*k+2]*z+offset[k];
   normals[j+k]=r[3*k]*a+r[3*k+1]*b+r[3*k+2]*c
  }
 }
 if(det<0)for(let i=0;i<f.length;i+=3){let a=f[i];f[i]=f[i+1];f[i+1]=a}
 return o
}
function archMesh(id){
 if(!modelCache[id]){
  const {matrix,offset}=positions[id];
  modelCache[id]=orient(decode(toothData(id).low),matrix,offset);
 }
 return modelCache[id]
}
function unitMesh(id){
 if(!unitCache[id]){
  if(recent.length>=6)delete unitCache[recent.shift()];
  recent.push(id);
  const a=isRight(id)?1:-1,b=isTop(id)?-1:1;
  unitCache[id]=highData[positions[id].base][0].map(t=>orient(decode(t),[a,0,0,0,b,0,0,0,1],[0,0,0]));
 }
 return unitCache[id]
}

class Stage {
 constructor(canvas){
  this.canvas=canvas;
  this.ctx=canvas.getContext('2d',{alpha:true});
  this.yaw=-.36;this.pitch=.41;this.scale=1;this.panX=0;this.panY=0;
  this.mid=0;this.span=25;this.width=19;
 }
 basis(){
  const c=Math.cos(this.yaw),s=Math.sin(this.yaw),a=Math.cos(this.pitch),b=Math.sin(this.pitch);
  return [c,0,-s,-s*b,a,-c*b,s*a,b,c*a]
 }
 project([x,y,z]){
  const r=this.mat, k=this.k;
  return [(this.ox+k*(r[0]*x+r[2]*z))/this.dpr,(this.oy-k*(r[3]*x+r[4]*y+r[5]*z))/this.dpr,r[6]*x+r[7]*y+r[8]*z]
 }
 pick(x,y){
  const j=Math.floor(x*this.dpr)+this.w*Math.floor(y*this.dpr),d=this.depth[j];
  if(!(d>-90))return;
  const a=(x*this.dpr-this.ox)/this.k,b=(this.oy-y*this.dpr)/this.k,r=this.mat;
  return [r[0]*a+r[3]*b+r[6]*d,r[4]*b+r[7]*d,r[2]*a+r[5]*b+r[8]*d,this.ids[j]]
 }
 begin(fast){
  const W=this.canvas.clientWidth,H=this.canvas.clientHeight;if(!W||!H)return;
  const px=Math.min(Math.sqrt((fast?350000:1950000)/(W*H)),fast?1.05:2.15);
  const w=Math.round(W*px),h=Math.round(H*px);
  if(this.w!==w||this.h!==h){
   this.canvas.width=this.w=w;this.canvas.height=this.h=h;
   this.img=this.ctx.createImageData(w,h);
   this.depth=new Float32Array(w*h);this.ids=new Uint8Array(w*h);this.winding=new Int8Array(w*h)
  }
  this.mat=this.basis();this.dpr=w/W;this.k=Math.min(h/this.span,w/this.width)*this.scale;
  this.ox=w*.5+.236+this.panX*px;this.oy=h*.5+.414+this.panY*px+this.k*this.mid*this.mat[4];
  this.img.data.fill(0);this.depth.fill(-100);this.ids.fill(0);
 }
 arch(ids,selected,showGum,gap,fast=false){
  this.begin(fast);
  for(const top of [true,false]){
   const row=ids.filter(id=>isTop(id)===top);if(!row.length)continue;
   const milk=isChild(row[0]),g=milk?(top?5:8):(top?1:4);
   this.shift=(top?1:-1)*gap*.5;
   this.lim=showGum?(milk?10:14.2):99;
   for(const id of row){
    this.code=+id;this.chosen=id==selected;this.geometry=[archMesh(id)];this.layer(0,-1,0);
   }
   if(showGum){
    this.code=0;this.chosen=false;
    if(!gumCache[g]){gumCache[g]=decode(gumData[g]);gumCache[g].p=gumCache[g].p.map(x=>x*2)}
    this.geometry=[gumCache[g]];this.layer(0,-1,0)
   }
  }
  this.finish(true)
 }
 draw(id,mode,cut,fast=false){
  this.begin(fast);this.geometry=unitMesh(id);
  this.shift=0;this.occlusalSign=isTop(id)?-1:1;this.code=-1;this.lim=99;this.chosen=false;this.flip=isTop(id)&&mode==='cross'?-1:1;
  if(mode==='pulp'){
   this.layer(0,-1,0,true);this.depth.fill(-100);this.ids.fill(0);this.layer(2,-1,0);
  }else if(mode==='long'||mode==='cross'){
   const axis=mode==='long'?2:1;
   for(let m=0;m<3;m++) this.layer(m,axis,cut)
  }else this.layer(0,-1,0);
 }
 finish(arch=false){
  const w=this.w,h=this.h,im=this.img.data,ids=this.ids;
  for(let j=w+1;j<ids.length-w-1;j++){
   const id=ids[j];if(!id)continue;
   let grain=((Math.imul(j,1597334677)>>>21)/2048-.5)*(id===1?5:9);
   if(!arch&&id>=3&&(ids[j+1]!==id||ids[j-1]!==id||ids[j+w]!==id||ids[j-w]!==id))grain-=id===5?31:18;
   const p=j*4;im[p]+=grain;im[p+1]+=grain;im[p+2]+=grain
  }
  this.ctx.putImageData(this.img,0,0)
 }
 layer(m,axis,cut,ghost=false){
  const {n,p,normals,ao,en,f,v}=this.geometry[m],r=this.mat,w=this.w,h=this.h,k=this.k,ox=this.ox,oy=this.oy;
  const screen=this.img.data,depth=this.depth,ids=this.ids,mask=this.winding;
  const clip=axis!==-1,cap=clip&&r[6+axis]*this.flip>.0001;
  if(cap)mask.fill(0);
  for(let i=0,j=0,t=0;i<n;i++,j+=3,t+=7){
   const x=p[j],y=p[j+1]+this.shift,z=p[j+2],nx=normals[j],ny=normals[j+1],nz=normals[j+2];
   v[t]=ox+k*(r[0]*x+r[2]*z);v[t+1]=oy-k*(r[3]*x+r[4]*y+r[5]*z);
   v[t+2]=r[6]*x+r[7]*y+r[8]*z;
   v[t+3]=clip?p[j+axis]*this.flip-cut:-1;
   const u=r[0]*nx+r[2]*nz,b=r[3]*nx+r[4]*ny+r[5]*nz,d=r[6]*nx+r[7]*ny+r[8]*nz;
   const e=m===0?en[i]/255:0,oc=(ao[i]/255)*(.76-.27*e), rim=Math.max(0,1-Math.abs(d)),edge=rim*rim;
   // Soft box key, warm bounce, narrow cold edge and enamel highlights
   const key=Math.max(0,.4+.6*(-u*.54+b*.72+d*.435)),fill=Math.max(0,u*.9+b*.18+d*.22);
   const a=Math.max(0,-u*.362+b*.432+d*.826),a4=a*a*a*a,a16=a4*a4*a4*a4;
   const g=Math.max(0,u*.83+b*.23+d*.51),g4=g*g*g*g;
   const spec=(a16*a16*(.65+.73*a16)+g4*g4*g4*.42)*(.32+e*.68)*(1-oc*.95);
   const l=(.48+.457*key+.094*fill)*(1-.73*oc),frost=(.19+.81*fill)*edge*(1-oc);
   if(this.code===0){
    const vascular=.026*Math.sin(.91*x+.24*y)*Math.cos(.79*z+.48*y);
    const blend=.9+.15*Math.cos(y*.31);
    v[t+4]=225*l+46*spec+30*frost+22*vascular;
    v[t+5]=(118*blend+vascular*110)*l+41*spec+29*frost;
    v[t+6]=(112*blend+vascular*140)*l+41*spec+38*frost;
   }else if(ghost){
    v[t+4]=108+126*l;v[t+5]=147+100*l;v[t+6]=152+98*l;v[t+3]=.09+.59*edge+.17*spec
   }else if(m===2){
    v[t+4]=90+166*l+54*spec;v[t+5]=6+86*l+112*spec+42*frost;v[t+6]=14+59*l+97*spec+61*frost
   }else{
    const crown=this.code>0?e:Math.min(1,Math.max(0,(y*this.occlusalSign+.2)/5)), band=this.code>0?0:Math.exp(-Math.abs(y)*1.9);
    const root=m===1?0:(1-e),line=root*(1.4*Math.sin(19*x+9*z+Math.sin(y))+1.2*Math.sin(37*z+2*y));
    v[t+4]=(247+5*e-6*band)*l+43*spec+33*frost+line+10*oc;
    v[t+5]=(208+32*e+10*crown-20*band)*l+50*spec+58*frost+line-9*oc;
    v[t+6]=(159+54*e+27*crown-25*band)*l+61*spec+92*frost+line+13*rim-17*oc;
    if(this.chosen){
     v[t+4]=274*l+56*spec+33*frost;v[t+5]=128*l+73*spec+64*frost;v[t+6]=68*l+82*spec+64*frost;
    }
   }
  }
  for(let face=0;face<f.length;face+=3){
   const i=f[face]*7,j=f[face+1]*7,q=f[face+2]*7;
   if(this.code>0&&Math.max(Math.abs(p[f[face]*3+1]),Math.abs(p[f[face+1]*3+1]),Math.abs(p[f[face+2]*3+1]))>this.lim)continue;
   const ax=v[i],ay=v[i+1],bx=v[j],by=v[j+1],cx=v[q],cy=v[q+1],
    x1=bx-ax,x2=cx-ax,y1=by-ay,y2=cy-ay,area=x1*y2-x2*y1;
   if((area>=0&&!cap)||area===0)continue;
   const minX=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),maxX=Math.min(w-1,Math.floor(Math.max(ax,bx,cx))),
    minY=Math.max(0,Math.ceil(Math.min(ay,by,cy))),maxY=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
   if(minX>maxX||minY>maxY)continue;
   const a=y2/area,b=-y1/area,c=-x2/area,d=x1/area,front=area<0;
   for(let y=minY;y<=maxY;y++){
    let U=a*(minX-ax)+c*(y-ay),V=b*(minX-ax)+d*(y-ay);
    for(let x=minX,hp=minX+w*y;x<=maxX;x++,hp++,U+=a,V+=b){
     if(U<0||V<0||U+V>1)continue;
     const T=1-U-V;
     if(clip&&T*v[i+3]+U*v[j+3]+V*v[q+3]>0){
      if(cap)mask[hp]+=front?1:-1;
      continue
     }
     if(!front)continue;
     const z=T*v[i+2]+U*v[j+2]+V*v[q+2];
     if(z<=depth[hp])continue;
     depth[hp]=z;ids[hp]=this.code>=0?this.code:m===2?5:m===1?4:1;
     const idx=4*hp;
     screen[idx]=T*v[i+4]+U*v[j+4]+V*v[q+4];
     screen[idx+1]=T*v[i+5]+U*v[j+5]+V*v[q+5];
     screen[idx+2]=T*v[i+6]+U*v[j+6]+V*v[q+6];
     screen[idx+3]=ghost?255*(T*v[i+3]+U*v[j+3]+V*v[q+3]):255;
    }
   }
  }
  if(!cap)return;
  const color=[[255,249,227],[242,180,98],[170,37,41]][m],nx=r[axis],ny=r[3+axis],nz=r[6+axis];
  for(let y=0;y<h;y++){
   const y0=(oy-y)/k;
   for(let x=0,hp=w*y;x<w;x++,hp++){
    if(mask[hp]<=0)continue;
    const x0=(x-ox)/k,z=(cut*this.flip-x0*nx-y0*ny)/nz;
    if(z<depth[hp]-.003)continue;
    const p=hp*4;depth[hp]=z;ids[hp]=m+3;
    const shade=.91+.078*Math.abs(nz)+.045*ny*this.flip-.038*nx+.010*y0-.006*x0;
    screen[p]=color[0]*shade;screen[p+1]=color[1]*shade;screen[p+2]=color[2]*shade;screen[p+3]=255
   }
  }
 }
}
