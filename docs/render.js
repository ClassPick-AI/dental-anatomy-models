/* ClassPick · 46. Orthographic software rasterizer for offline and mobile use.
   Coordinates +X mesial, +Y occlusal, +Z buccal. Triangles with smooth normals.
   Caps use the signed crossing count of the discarded half at each pixel. */
'use strict';
function decode([n,s]){
 const raw=atob(s),a=new Uint8Array(raw.length);
 for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(i);
 const p=Float32Array.from(new Int16Array(a.buffer,0,3*n),v=>v/1900),
 normals=Float32Array.from(new Int8Array(a.buffer,n*6,3*n),v=>v/127);
 return {n,p,normals,ao:a.subarray(n*9,n*10),en:a.subarray(n*10,n*11),f:new Uint16Array(a.buffer,n*11),
 v:new Float32Array(n*7)};
}
const teeth=anatomy46.map(decode);
class Stage {
 constructor(canvas){
  this.canvas=canvas;
  this.ctx=canvas.getContext('2d',{alpha:true});
  this.yaw=-.36;this.pitch=.41;this.scale=1;this.panX=0;this.panY=0;
  this.mid=-3.15; this.span=25.7;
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
  if(!(d>-40))return;
  const a=(x*this.dpr-this.ox)/this.k,b=(this.oy-y*this.dpr)/this.k,r=this.mat;
  return [r[0]*a+r[3]*b+r[6]*d,r[4]*b+r[7]*d,r[2]*a+r[5]*b+r[8]*d,this.ids[j]]
 }
 draw(mode,cut,fast=false){
  const W=this.canvas.clientWidth,H=this.canvas.clientHeight;if(!W||!H)return;
  const px=Math.min(Math.sqrt((fast?350000:1950000)/(W*H)),fast?1.05:2.15);
  const w=Math.round(W*px),h=Math.round(H*px);
  if(this.w!==w||this.h!==h){
   this.canvas.width=this.w=w;this.canvas.height=this.h=h;
   this.img=this.ctx.createImageData(w,h);
   this.depth=new Float32Array(w*h);this.ids=new Uint8Array(w*h);this.winding=new Int8Array(w*h)
  }
  this.mat=this.basis();this.dpr=w/W;this.k=Math.min(h/this.span,w/(this.span<18?15.4:18.2))*this.scale;
  this.ox=w*.5+.236+this.panX*px;this.oy=h*.5+.414+this.panY*px+this.k*this.mid*this.mat[4];
  this.img.data.fill(0);this.depth.fill(-50);this.ids.fill(0);
  if(mode==='pulp'){
   this.layer(0,-1,0,true);this.depth.fill(-50);this.ids.fill(0);this.layer(2,-1,0);
  }else if(mode==='long'||mode==='cross'){
   const axis=mode==='long'?2:1;
   for(let m=0;m<3;m++) this.layer(m,axis,cut)
  }else this.layer(0,-1,0);
  const im=this.img.data,ids=this.ids;
  for(let j=w+1;j<ids.length-w-1;j++){
   const id=ids[j];if(!id)continue;
   let grain=((Math.imul(j,1597334677)>>>21)/2048-.5)*(id===1?5:9);
   if(id>=3&&(ids[j+1]!==id||ids[j-1]!==id||ids[j+w]!==id||ids[j-w]!==id))grain-=id===5?31:18;
   const p=j*4;im[p]+=grain;im[p+1]+=grain;im[p+2]+=grain
  }
  this.ctx.putImageData(this.img,0,0)
 }
 layer(m,axis,cut,ghost=false){
  const {n,p,normals,ao,en,f,v}=teeth[m],r=this.mat,w=this.w,h=this.h,k=this.k,ox=this.ox,oy=this.oy;
  const screen=this.img.data,depth=this.depth,ids=this.ids,mask=this.winding;
  const clip=axis!==-1,cap=clip&&r[6+axis]>.0001;
  if(cap)mask.fill(0);
  for(let i=0,j=0,t=0;i<n;i++,j+=3,t+=7){
   const x=p[j],y=p[j+1],z=p[j+2],nx=normals[j],ny=normals[j+1],nz=normals[j+2];
   v[t]=ox+k*(r[0]*x+r[2]*z);v[t+1]=oy-k*(r[3]*x+r[4]*y+r[5]*z);
   v[t+2]=r[6]*x+r[7]*y+r[8]*z;
   v[t+3]=clip?p[j+axis]-cut:-1;
   const u=r[0]*nx+r[2]*nz,b=r[3]*nx+r[4]*ny+r[5]*nz,d=r[6]*nx+r[7]*ny+r[8]*nz;
   const e=m===0?en[i]/255:0,oc=(ao[i]/255)*(.76-.27*e), rim=Math.max(0,1-Math.abs(d)),edge=rim*rim;
   // Soft box key, warm bounce, narrow cold edge and enamel highlights
   const key=Math.max(0,.4+.6*(-u*.54+b*.72+d*.435)),fill=Math.max(0,u*.9+b*.18+d*.22);
   const a=Math.max(0,-u*.362+b*.432+d*.826),a4=a*a*a*a,a16=a4*a4*a4*a4;
   const g=Math.max(0,u*.83+b*.23+d*.51),g4=g*g*g*g;
   const spec=(a16*a16*(.65+.73*a16)+g4*g4*g4*.42)*(.32+e*.68)*(1-oc*.95);
   const l=(.48+.457*key+.094*fill)*(1-.73*oc),frost=(.19+.81*fill)*edge*(1-oc);
   if(ghost){
    v[t+4]=108+126*l;v[t+5]=147+100*l;v[t+6]=152+98*l;v[t+3]=.09+.59*edge+.17*spec
   }else if(m===2){
    v[t+4]=90+166*l+54*spec;v[t+5]=6+86*l+112*spec+42*frost;v[t+6]=14+59*l+97*spec+61*frost
   }else{
    const crown=Math.min(1,Math.max(0,(y+.2)/5)), band=Math.exp(-Math.abs(y)*1.9);
    const root=m===1?0:(1-e),line=root*(1.4*Math.sin(19*x+9*z+Math.sin(y))+1.2*Math.sin(37*z+2*y));
    v[t+4]=(247+5*e-6*band)*l+43*spec+33*frost+line+10*oc;
    v[t+5]=(208+32*e+10*crown-20*band)*l+50*spec+58*frost+line-9*oc;
    v[t+6]=(159+54*e+27*crown-25*band)*l+61*spec+92*frost+line+13*rim-17*oc;
   }
  }
  for(let face=0;face<f.length;face+=3){
   const i=f[face]*7,j=f[face+1]*7,q=f[face+2]*7;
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
     depth[hp]=z;ids[hp]=m===2?5:m===1?4:1;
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
    const x0=(x-ox)/k,z=(cut-x0*nx-y0*ny)/nz;
    if(z<depth[hp]-.003)continue;
    const p=hp*4;depth[hp]=z;ids[hp]=m+3;
    const shade=.91+.078*nz+.045*ny-.038*nx+.010*y0-.006*x0;
    screen[p]=color[0]*shade;screen[p+1]=color[1]*shade;screen[p+2]=color[2]*shade;screen[p+3]=255
   }
  }
 }
}
