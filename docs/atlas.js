'use strict';
const $=id=>document.getElementById(id);
const icons={
 cube:'M12 2 21 7V17L12 22 3 17V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 film:'M3 5V3h4m10 0h4v3M3 18v3h4m10 0h4v-3M9 6Q5 5 7 11c2 3 1 7 3 7l2-5 2 5c2 0 1-4 3-7q2-6-2-5l-3 1z',
 test:'M8 4H5a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H16M9 2h6l1 4H8ZM8 13l3 3 5-6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2M12 17h.01',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 eye:'M1.8 12q10-16 20.4 0-10 16-20.4 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 shut:'M3 3l18 18M9 5q8-1 13 7l-3 4M5 7q-2 1-3 5 5 9 14 6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .8 6',arrow:'M4 12h16m-6-6 6 6-6 6',right:'M9 6l6 6-6 6',close:'M5 5l14 14m0-14L5 19',
 spin:'M18 8c7 3 4 9-6 9S-1 11 6 8m8 6-3 3 3 3M9 10V6a3 3 0 0 1 6 0v4',
 tooth:'M11 4C5 1 1 4 4.5 11 6 14 5.8 21 8 21c2 0 2-8 4-8s2 8 4 8c2 0 2-7 3.5-10C23 4 19 1 13 4q-1 .6-2 0ZM4.5 11q7 1.8 15 0M10 4q1 1 1 3',
 long:'M11 4C5 1 1 4 4.5 11 6 14 5.8 21 8 21c2 0 2-8 4-8s2 8 4 8c2 0 2-7 3.5-10C23 4 19 1 13 4q-1 .6-2 0ZM8 17l-.4-9L12 9l4.5-1-.5 9',
 cross:'M3 9c0-7 18-7 18 0 0 6-18 6-18 0ZM3 9v5c0 7 18 7 18 0V9M7.3 9H9m6-1h.5M15 10h.5M7 20c3 1 7 1 10 0',
 pulp:'M12 9C8 9 7 4 6 5c-1 1 1 5 1 8l-1 8 3-9 4-.6 3 1.6 2 8-1-8c-.6-3 2-7 1-8s-2 4-6 4Zm-1 3 1 9M8 4l2 4m5-5-1 5',
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
const ic=k=>'<i>'+icon(k)+'</i>';
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
const arch=[
 'M4 8Q1 0 11 2Q20-1 24 6Q29 18 22 23Q9 29 5 21Q1 15 4 8ZM7 13l6 1 4-6m-4 6 1 6m0-6 7 1',
 'M2 9Q1 1 11 2L20 2Q28 3 26 13Q27 24 20 25L8 24Q1 23 2 9ZM7 13l15 1M14 6l-1 15',
 'M1 11Q1 0 10 2Q16 0 24 3Q29 6 28 14Q30 23 23 25L13 25Q6 25 3 21Q0 18 1 11ZM5 13l7-2 3 3 9-2M12 11l1-5M15 14l-1 7M9 12l-2 6',
 'M5 8Q11-1 21 6Q26 11 22 20Q14 28 6 21Q2 17 5 8ZM8 12l6 3 6-3m-6 3 1 5',
 'M7 7Q14 1 21 7Q25 13 20 20Q13 26 7 21Q1 16 7 7ZM9 13l5 2 5-2',
 'M6 11Q7 1 15 4Q22 6 22 15Q19 24 14 24Q6 21 6 11ZM10 11l4 6 4-6',
 'M7 14Q10 6 15 7Q20 8 22 17Q20 22 13 22Q4 21 7 14ZM9 17h10',
 'M8 15Q10 8 15 8Q20 8 21 16Q21 22 14 21Q6 21 8 15ZM10 17h8'
];
$('dentition').innerHTML='<svg viewBox="0 0 319 56" fill="none" aria-hidden="true">'+arch.map((d,i)=>'<g transform="translate('+(4+i*39.9)+' 2)"><path d="'+d+'" stroke="'+(i===2?'#c54823':'#8d9e98')+'" fill="'+(i===2?'#f6a581':'#f5f5ef')+'" stroke-width="1.4" stroke-linecap="round"/><text font-family="Arial" x="14" y="45" font-size="12.5" text-anchor="middle" font-weight="'+(i===2?700:400)+'" fill="'+(i===2?'#b43a15':'#70817b')+'">'+(48-i)+'</text></g>').join('')+'<path d="M314 1V47" stroke="#7d958e" stroke-dasharray="3 3"/></svg>';
const term={
 crown:['牙冠','Crown','解剖牙冠由琺瑯質包覆。轉到咬合面，從頰側數三個牙尖，再找舌側兩個。',[2.8,3.78,4.06]],
 cej:['牙頸線','Cementoenamel junction','琺瑯質與牙骨質交界（CEJ）沿牙頸起伏。模型用色差呈現交界，牙骨質未另分層。',[-2.2,-.16,3.83]],
 mr:['近心根','Mesial root','靠近牙弓中線。從近心面看，這一根在頰舌方向較寬，本例容納兩條根管。',[3.18,-6.46,3.05]],
 dr:['遠心根','Distal root','遠離牙弓中線，位在小遠心尖下方。本例較圓，內含一條遠心根管。',[-3.54,-7.69,1.81]],
 fork:['根分叉','Furcation','牙根幹在此分成近心根與遠心根。牙根數和根管數可以不同。',[0,-2.86,.31]],
 mb:['近心頰尖','Mesiobuccal cusp','頰側靠近中線的牙尖，基底寬大。往遠心越過近心頰溝，會遇到遠心頰尖。',[2.66,6.985,2.43]],
 db:['遠心頰尖','Distobuccal cusp','位在兩條頰溝之間。別把它和更靠遠心的小牙尖混在一起。',[-1.37,6.71,2.42]],
 d:['遠心尖','Distal cusp','這顆牙最小的第五尖，位置略偏頰側。遠心頰溝將它與遠心頰尖分開。',[-4.13,6.215,1.41]],
 ml:['近心舌尖','Mesiolingual cusp','本例最高的牙尖，位於近心舌側。頰側看時，可見它露出頰尖上緣。',[2.28,7.535,-3.12]],
 dl:['遠心舌尖','Distolingual cusp','和近心舌尖之間有一條舌溝。兩個舌尖通常比頰尖更尖銳。',[-2.36,7.26,-2.93]],
 cg:['中央溝','Central groove','循近心窩走向遠心窩，中央溝呈曲折走向。近心頰溝與舌溝在不同位置接入。',[.18,5.06,.02]],
 bg:['近心頰溝','Mesiobuccal groove','分隔近心頰尖和遠心頰尖，並延伸到頰面。溝裂的深色來自模型陰影。',[.41,5.72,2.06]],
 dg:['遠心頰溝','Distobuccal groove','這條頰溝將遠心頰尖與較小的遠心尖分開。',[-3.18,5.56,1.92]],
 lg:['舌溝','Lingual groove','從中央溝向舌側延伸，分開兩個舌尖。',[-.22,5.6,-2.1]],
 enamel:['琺瑯質','Enamel','覆蓋牙冠的最外層，越接近牙頸越薄。模擬投影中，牙冠外層通常較亮。',[4.92,3.38,0],'#fff6dd'],
 dentin:['牙本質','Dentin','分布在琺瑯質內側，也構成牙根的大部分。切面上的金黃色區域包圍髓腔。',[-3.48,2.58,0],'#ecae62'],
 chamber:['髓室','Pulp chamber','牙冠內較寬的空間。朝牙尖方向突起的是髓角，往根方可連到多條根管。',[.23,.15,0],'#c23c35'],
 horn:['髓角','Pulp horn','髓室向牙尖延伸的突起。本例以五個突起示意，實際形態會隨年齡與磨耗而變。',[1.66,2.93,-1.93],'#df6554'],
 mbc:['近心頰側根管','Mesiobuccal canal','本例近心根的兩條路徑中，靠頰側這條稱 MB。從頰側看，可能與舌側根管重疊。',[2.92,-5.8,1.59],'#b83932'],
 mlc:['近心舌側根管','Mesiolingual canal','同在近心根裡，這一條更靠舌側，簡稱 ML。橫切面能把兩個管腔分開。',[3.08,-5.8,-1.75],'#b83932'],
 dc:['遠心根管','Distal canal','本例的遠心根只有一條根管，頰舌方向略寬。其他個體的遠心根也可能有兩條。',[-2.78,-5.8,-.35],'#b83932']
};
const modes={outer:['外形','tooth'],long:['縱切','long'],cross:['橫切','cross'],pulp:['髓腔','pulp']};
const angles={home:['立體',-.39,.395],buccal:['頰側',0,0],lingual:['舌側',Math.PI,0],mesial:['近心',Math.PI/2,0],distal:['遠心',-Math.PI/2,0],top:['咬合面',0,Math.PI/2]};
const camera=new Stage($('screen'));
let tab='atlas',mode='outer',view='home',cut=0,selected='',visible=true,custom=false,points=[],pinList=[],timer=0,tracking=0;
let step=0,angle=0,reply='',q=0,answer='',score=0,missed=[],grooves=false;
const letters='ABCDEFG';
const swing=(s,a,b)=>Math.min(b,Math.max(a,s));
function preset(next='home'){
 view=next;custom=false;
 const [,yaw,pitch]=angles[view];
 Object.assign(camera,{yaw,pitch,mid:-3.22,span:24.1,scale:1,panX:0,panY:0});
 if(view==='home'){
  if(mode==='long')Object.assign(camera,{yaw:-.23,pitch:.15});
  if(mode==='cross')Object.assign(camera,{yaw:0,pitch:1.29});
  if(mode==='pulp')Object.assign(camera,{yaw:.79,pitch:.19});
 }
 if(view==='top')camera.span=14.25;
 if(mode==='cross'){
  camera.span=tab==='film'?13.7:16.15;
  camera.mid=(cut-14)/2;
  if(view!=='home'&&view!=='top')camera.span=Math.max(14.4,cut+16.4);
 }
}
function initMode(m){
 mode=m;selected='';grooves=false;
 cut=mode==='cross'?-5.8:mode==='long'?-.26:0;
 preset()
}
function termSet(){
 if(mode==='pulp')return ['horn','chamber','mbc','mlc','dc'];
 if(mode==='long')return ['enamel','dentin',...(Math.abs(cut)<2?['chamber']:[]),...(cut<.5&&cut>-1.1?['dc']:[]),...(cut>0.52&&cut<2.5?['mbc']:[]),...(cut<-.75&&cut>-2.7?['mlc']:[])];
 if(mode==='cross')return cut>1.2?['enamel','dentin',...(cut<3.34?['horn']:[])]:cut>-1.32?['dentin','chamber']:['mlc','mbc','dc'];
 if(view==='top')return grooves?['cg','bg','dg','lg']:['ml','dl','mb','db','d','cg'];
 return ['crown','cej','mr','dr','fork']
}
const content=()=>{
 if(mode==='long')return ['從頰側往舌側切','移動切面穿過髓室。某條根管消失時，想想它會在切面的哪一側。'];
 if(mode==='cross')return ['從牙冠往根尖切','從咬合面往下看，頰側在下方。移動切面，看一個髓室如何分成三個管腔。'];
 if(mode==='pulp')return ['兩根三管的例子','從頰側看，再轉向近心。近心的兩條管道會漸漸分開。'];
 if(view==='top')return grooves?['沿發育溝找牙尖','中央溝曲折走向遠心。兩條頰溝、一條舌溝把五尖分開。']:['咬合面上的五個牙尖','頰側有三尖，舌側有兩尖。先找最小的遠心尖，再沿溝裂分辨其餘四尖。'];
 if(view==='lingual')return ['從舌側辨認左右','轉到舌側，近心根移到畫面左方。兩個舌尖之間可見舌溝。'];
 if(view==='mesial'||view==='distal')return ['比較牙根的寬度','從近心與遠心兩側輪流觀察。哪個牙根在頰舌方向上更寬？'];
 return ['牙冠與牙根','從患者右頰看，右方是近心，左方是遠心。點選標示，看看兩個牙根有什麼不同。']
};
function slider(){
 const cross=mode==='cross';
 return '<div class="readout"><span>'+(cross?'根尖':'舌側')+'</span><output id="level" for="depth"></output><span>'+(cross?'牙冠':'頰側')+'</span></div><input aria-label="移動'+modes[mode][0]+'切面" type="range" id="depth" min="'+(cross?'-11.8':'-3.6')+'" max="'+(cross?'5.9':'3.6')+'" value="'+cut+'" step="0.02">'
}
function updateLevel(){
 if(!$('level'))return;
 const num=+cut.toFixed(1),pos=mode==='cross'?(num>0?'冠方':'根方'):(num>0?'頰側':'舌側');
 $('level').textContent=(mode==='cross'?'牙頸參考面':'中央參考面')+(num===0?'':'往'+pos+' '+Math.abs(num).toFixed(1)+' mm')
}
function rows(){
 return termSet().map(id=>{
 const [zh,en,desc,,c]=term[id];
 return '<button data-key="'+id+'" class="piece '+(selected===id?'active':'')+'" aria-expanded="'+(selected===id)+'"><b class="swatch" style="--sw:'+(c||'#e8b478')+'"></b>'+zh+'<span lang="en">'+en+'</span>'+ic('right')+'</button>'+(selected===id?'<div class="note">'+desc+'</div>':'')
 }).join('')
}
function panel(){
 if(tab==='quiz')return quizPanel();
 if(tab==='film')return filmPanel();
 let [heading,sentence]=content();
 $('panel').innerHTML='<div class="spread"><h2>觀察方式</h2></div><div class="layers">'+
 Object.entries(modes).map(([id,[name,k]])=>'<button data-mode="'+id+'" aria-pressed="'+(mode===id)+'">'+ic(k)+name+'</button>').join('')+'</div>'+
 (mode==='long'||mode==='cross'?slider():'')+'<div class="spread"><h2>'+heading+'</h2>'+(mode==='outer'&&view==='top'?'<button id="grooves" class="link">'+(grooves?'看牙尖':'看溝裂')+ic('arrow')+'</button>':'')+'</div><p class="summary">'+sentence+'</p><div id="terms">'+rows()+'</div>'+
 (mode==='pulp'?'<div class="note"><b>解剖變異</b>　近心兩管可合流，也可能出現近心中央根管或額外的遠心舌側牙根。此處只呈現一種形態。</div>':'')+
 '<button class="next" data-tab="film"><div>兩個牙根就只有兩條根管嗎？<span>開始 X 光對照</span></div>'+ic('arrow')+'</button>';
 updateLevel()
}
function frameTitle(){
 $('viewtitle').innerHTML=ic(tab==='film'?'film':tab==='quiz'?'test':'cube')+(tab==='film'?'單牙 X 光 · 教學模擬':tab==='quiz'?'46 · '+(questions[q]?.title||'完成自測'):'FDI 46　/　'+(custom?'自由視角':view==='home'?modes[mode][0]+'觀察':angles[view][0]+(view==='top'?'':'面')));
 $('hide').hidden=tab!=='atlas';$('hide').setAttribute('aria-label',visible?'隱藏標示':'顯示標示');$('hide').setAttribute('aria-pressed',visible);$('hide').innerHTML=ic(visible?'eye':'shut')+(visible?'隱藏標示':'顯示標示');
}
function controls(){
 frameTitle();
 $('views').innerHTML=tab==='film'?'<button data-angle="0" aria-pressed="'+(angle===0)+'">正投影</button><button data-angle="27" aria-pressed="'+(angle===27)+'">偏轉 27°</button><button data-cam="reset">'+ic('reset')+'重設</button>':
 Object.entries(angles).map(([k,[title]])=>'<button data-view="'+k+'" aria-pressed="'+(!custom&&view===k)+'">'+(k==='home'?ic('cube'):'')+title+'</button>').join('');
 $('tip').innerHTML=tab==='film'?step<2?'同模型生成的投影 · 無病人影像':'水平虛線對應右側切面'+(step===3?' · 可調整高度':''):ic('spin')+'拖曳旋轉　·　滾輪或雙指縮放　·　點選結構';
 if(tab==='quiz'&&q<questions.length){
 $('views').innerHTML='<button data-cam="reset">'+ic('reset')+'回到出題視角</button>'
 }
}
// For sections find points on the actual intersecting tissue instead of leaving floating pins.
function tissuePoint(id,seed){
 let [x,y,z]=seed;
 if(mode==='cross'){
  const t=-cut,offset=t-5.8;
  z=id==='mbc'?1.59-.13*offset:id==='mlc'?-1.75+.045*offset:id==='dc'?-.33:id==='horn'?-1.85:id==='enamel'?2.6:0;
  x=id==='dc'?-2.78-.148*offset:id==='mbc'?2.93+.083*offset:id==='mlc'?3.1+.084*offset:id==='dentin'?-3.6:id==='horn'?1.68:id==='enamel'?3.8:0;
  y=cut
 }else z=cut;
 const goal=id==='enamel'?3:id==='dentin'?4:5;
 const at=camera.project([x,y,z]);
 let res,mini=10000;
 const px=camera.k/camera.dpr;
 for(let v=-1.45;v<=1.46;v+=.09)for(let u=-1.45;u<=1.46;u+=.09){
  let s=u*u+v*v;if(s>mini)continue;
  let guess=camera.pick(at[0]+u*px,at[1]+v*px);
  if(!guess||guess[3]!==goal||Math.abs(guess[mode==='long'?2:1]-cut)>.07)continue;
  if(['mbc','mlc','dc'].includes(id)&&(guess[0]*x<0||(id!=='dc'&&guess[2]*z<0)))continue;
  res=guess.slice(0,3);mini=s
 }
 return res
}
function landmarks(id){
 let loc=term[id][3].slice();
 if(mode==='cross'||mode==='long')return tissuePoint(id,loc);
 if(mode==='outer'&&view!=='top'&&(tab!=='quiz'||q===0)){
  if(view==='lingual')loc=({crown:[1.8,3.7,-4.72],cej:[-2.17,-.24,-3.64],dr:[-3.45,-7.3,-2.36],mr:[3.21,-6.6,-3.45],fork:[0,-2.85,-.35]})[id]||loc;
  if((view==='mesial'||view==='distal')&&tab!=='quiz'){
   const sign=view==='mesial'?1:-1;
   if(id==='crown')loc=[sign*5.3,3.29,-.42];else if(id==='cej')loc=[sign*4.6,.38,-.22];else if(id==='mr'&&sign===1)loc=[4.45,-7.1,1.12];else if(id==='dr'&&sign===-1)loc=[-4.64,-7.8,-.12];else return;
  }
  if(id==='fork'&&view!=='buccal'&&view!=='lingual')return;
 }
 if(mode==='pulp'&&id==='chamber')loc=[0,.04,.96];
 return loc
}
function compass(){
 const r=camera.mat;
 let s='<svg width="69" height="69" viewBox="-36 -36 72 72" aria-hidden="true">';
 const m=[[0,'M','D'],[1,'O','A'],[2,'B','L']];
 for(const [axis,pos,neg] of m){
  const x=r[axis],y=-r[axis+3];
  if(Math.hypot(x,y)<.58)continue;
  for(const w of [1,-1]){
   s+='<path d="M0 0L'+x*17*w+' '+y*17*w+'" stroke="#b7d1ca" stroke-opacity=".72"/><text text-anchor="middle" font-family="Arial" font-size="11" x="'+x*27*w+'" y="'+(y*27*w+4)+'" fill="'+(w>0?'#f6f9f2':'#b0c9c4')+'">'+(w>0?pos:neg)+'</text>'
  }
 }
 $('direction').title='M 近心 · D 遠心 · B 頰側 · L 舌側 · O 咬合面 · A 根尖';
 $('direction').innerHTML=s+'<circle r="2.5" fill="#ff906c"/></svg>'
}
function place(){
 const active=tab==='atlas'&&selected;
 $('focus').hidden=!active;
 if(active)$('focus').innerHTML='<b>'+term[selected][0]+'<span>'+term[selected][1]+'</span></b><p>'+term[selected][2]+'</p>';
 compass();
 const w=$('model').clientWidth,h=$('model').clientHeight,small=w<720||h<350,exercise=tab==='quiz'&&!answer;
 const quiz=tab==='quiz';
 $('pins').innerHTML='';points=[];
 if((tab==='atlas'&&!visible)||(tab==='film'&&step<2)||q>=questions.length&&quiz)return;
 pinList=(quiz?questions[q].list:tab==='film'?['mlc','mbc','dc']:termSet());
 let names=[],dots=[],paths=[],groups=[[],[]];
 for(let i=0;i<pinList.length;i++){
  let id=pinList[i],xyz=landmarks(id);if(!xyz)continue;
  let [x,y,depth]=camera.project(xyz);
  if(x<9||x>w-9||y<9||y>h-9)continue;
  const hit=camera.pick(x,y);
  if(!quiz&&custom&&mode==='outer'&&(!hit||hit[0]*camera.mat[6]+hit[1]*camera.mat[7]+hit[2]*camera.mat[8]-depth>1.25))continue;
  if(mode==='outer'&&view!=='top'&&['mr','dr','fork'].includes(id)&&view==='home'&&id==='fork')continue;
  points.push({id,x,y,i});
  const isSel=id===selected;
  let letter=quiz?letters[i]:'';
  if(quiz&&answer)letter=questions[q].correct===id?'✓':answer===id?'×':letters[i];
  if(tab!=='film'&&(quiz||isSel||!small||!custom))
   dots.push('<button tabindex="-1" data-key="'+id+'" class="anchor '+(isSel?'active ':'')+(quiz?'letter ':'')+(quiz&&answer?(id===questions[q].correct?'yes':id===answer?'no':''):'')+'" aria-label="'+(quiz?'位置 '+letters[i]:term[id][0])+'" style="left:'+x+'px;top:'+y+'px">'+letter+'</button>');
  if(exercise||tab==='film'||custom&&!isSel||camera.scale>1.48&&!isSel||quiz&&small&&id!==questions[q].correct)continue;
  let side=+(x>=w*.5);
  if(mode==='outer'&&view==='top'&&['d','dl','db','dg'].includes(id))side=0;
  if(id==='cg'||id==='bg')side=1;
  groups[side].push({id,x,y,isSel})
 }
 for(const side of [0,1]){
  const g=groups[side].sort((a,b)=>a.y-b.y),L=g.length,half=small?16:26;
  if(!L)continue;
  const bound=small?12:27,gap=Math.min(small?40:68,(h-2*bound-2*half)/(L>1?L-1:1));
  let last=0;
  for(let j=0;j<L;j++){
   const {id,x,y,isSel}=g[j];
   const [zh,en]=term[id];
   let labelWidth=small?(zh.length*13+10):Math.max(zh.length*16+18,Math.min(en.length*6.9+16,175));
   const margin=small?Math.min(22,w*.016):Math.min(w*.09,110);
   let edge=side?w-margin-labelWidth:margin+labelWidth;
   if(!small)edge=side?Math.min(Math.max(edge,x+32),w-labelWidth-6):Math.max(Math.min(edge,x-32),labelWidth+6);
   let cy=swing(y+(j-(L-1)*.5)*(small?22:38),Math.max(last,bound+half),h-bound-half-(L-1-j)*gap);
   
   if(cy<half)cy=half;
   last=cy+gap;
   if(small&&((side&&edge<x+8)||(!side&&edge>x-8))){
    cy=swing(cy+(y<h/2?-32:31),half+5,h-half-6);
   }
   const join=edge+(side?-1:1)*Math.min(Math.abs(edge-x)*.55,small?18:48);
   paths.push('<path d="M'+x+' '+y+'L'+join+' '+cy+'H'+edge+'" fill="none" stroke="'+(isSel?'#ff986c':'#d2e6df')+'" stroke-width="'+(isSel?1.8:1.15)+'" stroke-opacity=".85"/>');
   names.push('<button data-key="'+id+'" class="label '+(isSel?'active':'')+'" style="'+(side?'left:'+edge:'right:'+(w-edge))+'px;top:'+cy+'px;transform:translateY(-50%);align-items:'+(side?'start':'end')+'">'+zh+(small?'':'<span lang="en">'+en+'</span>')+'</button>')
  }
 }
 $('pins').innerHTML='<svg class="leaders" aria-hidden="true">'+paths.join('')+'</svg>'+names.join('')+dots.join('')
}
function paint(fast=false){
 if(tab==='film'&&step<2)return;
 camera.draw(mode,cut,fast);
 if(fast){$('pins').innerHTML='';compass()}else place()
}
function quick(){
 if(!tracking)tracking=requestAnimationFrame(()=>{tracking=0;paint(true)});
 clearTimeout(timer);timer=setTimeout(()=>paint(),135)
}
function refresh(){
 $('focus').hidden=tab!=='atlas'||!selected;
 document.body.dataset.tab=tab;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
 const film=tab==='film';
 document.querySelector('.stage').className='stage'+(film?(step<2?' solo':' compare'):'');
 $('film').hidden=!film;
 controls();panel();paint()
}
function selectTerm(id){
 if(tab==='quiz'){if(!answer)respond(id);return}
 if(tab==='film')return;
 if(!termSet().includes(id))return;
 if(mode==='outer'&&id==='fork'&&view!=='lingual'&&view!=='buccal'){preset('buccal');controls();camera.draw(mode,cut)}
 if(mode==='outer'&&((id==='dr'&&view==='mesial')||(id==='mr'&&view==='distal'))){preset('buccal');controls();camera.draw(mode,cut)}
 selected=selected===id?'':id;
 $('terms').innerHTML=rows();place();
 if(selected){
  let row=document.querySelector('#terms .active');
  if(row&&innerWidth>850&&row.getBoundingClientRect().bottom>innerHeight-75)row.scrollIntoView({block:'center'});
 }
}
function chooseAt(x,y){
 if(tab==='quiz'&&answer)return;
 let nearest=points.map(p=>({...p,d:Math.hypot(x-p.x,y-p.y)})).sort((a,b)=>a.d-b.d)[0];
 if(nearest&&nearest.d<23)return selectTerm(nearest.id);
 if(tab!=='atlas')return;
 let hit=camera.pick(x,y);if(!hit)return;
 const [a,b,c,type]=hit;
 if(mode==='outer'){
  if(view==='top'){
   const regular=grooves?['cg','bg','dg','lg']:['ml','mb','dl','db','d','cg'];
   let label=regular.map(id=>[id,Math.hypot(a-term[id][3][0],c-term[id][3][2])]).sort((x,y)=>x[1]-y[1])[0][0];
   selectTerm(label)
  }else selectTerm(b>.53?'crown':b>-.6?'cej':Math.abs(a)<.85?'fork':a>0?'mr':'dr')
 }else selectTerm(type===3?'enamel':type===4?'dentin':type===5?(b>1.22?'horn':b>-1.4?'chamber':a<0?'dc':c>0?'mbc':'mlc'):'')
}
function goTab(value){
 if(tab===value)return;
 tab=value;visible=true;
 if(tab==='film'){step=0;reply='';angle=0;initMode('cross')}
 if(tab==='quiz'){restartQuiz();return}
 if(tab==='atlas')initMode('outer');
 refresh()
}
function moveCut(){
 cut=+$('depth').value;updateLevel();
 if(mode==='cross'){camera.mid=(cut-14)/2;if(view!=='top'&&view!=='home')camera.span=Math.max(14.4,cut+16.4)}
 if(tab==='film')filmOverlay();else{
  selected='';$('terms').innerHTML=rows()
 }
 quick()
}
function reset(){
 if(tab==='quiz'&&q<questions.length){preset(questions[q].view)}
 else if(tab==='film'){cut=-5.8;preset();angle=0;filmOverlay();if($('depth')){$('depth').value=cut;updateLevel()}}
 else{initMode(mode);panel();visible=true}
 controls();paint()
}
function scaleBy(k){camera.scale=swing(camera.scale*k,.65,2.95);paint()}
function rotate(dx,dy,pan=false){
 if(pan){
  camera.panX=swing(camera.panX+dx,-.43*$('screen').clientWidth,.43*$('screen').clientWidth);
  camera.panY=swing(camera.panY+dy,-.43*$('screen').clientHeight,.43*$('screen').clientHeight)
 }else{
  camera.yaw-=dx*.009;camera.pitch=swing(camera.pitch+dy*.009,-Math.PI*.5,Math.PI*.5);
  if(!custom){custom=true;controls()}
 }
 quick()
}
const touch=new Map();let start=null,moved=false,dist=0;
const screen46=$('screen');
screen46.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 screen46.setPointerCapture(e.pointerId);touch.set(e.pointerId,[e.clientX,e.clientY]);
 if(touch.size===1){start=[e.clientX,e.clientY];moved=false}
 else{moved=true;let [a,b]=[...touch.values()];dist=Math.hypot(a[0]-b[0],a[1]-b[1])}
});
screen46.addEventListener('pointermove',e=>{
 const a=touch.get(e.pointerId);if(!a)return;
 const x=e.clientX,y=e.clientY;
 if(!moved&&Math.hypot(x-start[0],y-start[1])<4)return;
 moved=true;touch.set(e.pointerId,[x,y]);
 if(touch.size===1)rotate(x-a[0],y-a[1],e.shiftKey);
 else{
  const [p,b]=[...touch.values()],d=Math.hypot(p[0]-b[0],p[1]-b[1]);
  if(dist>2)camera.scale=swing(camera.scale*d/dist,.65,2.95);dist=d;
  rotate((x-a[0])/2,(y-a[1])/2,true)
 }
});
function end(e){
 if(!touch.delete(e.pointerId))return;
 if(!moved&&e.type==='pointerup'){
  let r=screen46.getBoundingClientRect();chooseAt(e.clientX-r.left,e.clientY-r.top)
 }else if(!touch.size){cancelAnimationFrame(tracking);tracking=0;clearTimeout(timer);paint()}
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])screen46.addEventListener(name,end);
screen46.addEventListener('wheel',e=>{e.preventDefault();camera.scale=swing(camera.scale*Math.exp(-e.deltaY*.00145),.65,2.95);quick()},{passive:false});
screen46.addEventListener('keydown',e=>{
 const map={ArrowLeft:[-19,0],ArrowRight:[19,0],ArrowUp:[0,-19],ArrowDown:[0,19]};
 if(map[e.key])rotate(...map[e.key],e.shiftKey);
 else if(e.key==='Home')reset();
 else if(['+','=','-'].includes(e.key))scaleBy(e.key==='-'?1/1.18:1.18);
 else return;e.preventDefault()
});
const questions=[
 {mode:'outer',view:'buccal',title:'辨認牙根',ask:'哪個標記是近心根？',list:['dr','cej','mr'],correct:'mr',why:'患者右下 46 從頰側看，近心在畫面右方。這一根在頰舌方向較寬。'},
 {mode:'outer',view:'top',title:'咬合面',ask:'找出最小的遠心尖',list:['ml','d','db','mb','dl'],correct:'d',why:'畫面下方是頰側。沿牙弓往遠心看，小牙尖位於遠心頰溝的另一側。'},
 {mode:'long',view:'home',title:'牙體組織',ask:'哪一層同時構成牙冠和牙根的大部分？',list:['enamel','chamber','dc','dentin'],correct:'dentin',why:'牙本質包圍髓腔，從牙冠延伸到牙根。琺瑯質覆蓋解剖牙冠。'},
 {mode:'cross',view:'top',title:'近心根橫切',ask:'哪一個是近心舌側根管？',list:['mlc','dc','mbc'],correct:'mlc',why:'從咬合面看，近心在右、舌側在上。同一根裡，靠舌側的管腔就是 ML。'},
 {mode:'outer',view:'top',title:'發育溝',ask:'哪一條溝分隔遠心頰尖與遠心尖？',list:['bg','lg','dg','cg'],correct:'dg',why:'兩個頰溝中，更靠小遠心尖的是遠心頰溝。它把遠心頰尖與遠心尖分開。'}
];
function restartQuiz(){q=0;score=0;missed=[];loadQ()}
function loadQ(){
 answer='';
 if(q<questions.length){initMode(questions[q].mode);preset(questions[q].view)}
 else {initMode('outer')}
 refresh()
}
function respond(id){
 if(answer||q>=questions.length||!questions[q].list.includes(id))return;
 answer=id;if(id===questions[q].correct)score++;else missed.push(q);
 preset(questions[q].view);refresh()
}
const primary=(id,label)=>'<button id="'+id+'" class="primary">'+label+ic('arrow')+'</button>';
const progress=(n,total)=>'<div class="progress">'+Array.from({length:total},(_,i)=>'<b class="'+(i<=n?'done':'')+'"></b>').join('')+'</div>';
function quizPanel(){
 const t=questions[q];
 if(!t){
  $('viewtitle').innerHTML=ic('test')+'FDI 46 · 完成自測';
  $('panel').innerHTML='<div class="task"><div class="questionhead">自測結果</div><h2>答對 '+score+' / '+questions.length+' 題</h2><p class="summary">'+(missed.length?'再看一次這些位置，說出判斷的方向或組織線索。':'換到舌側觀察，說說看為什麼近心根改在左側。')+'</p>'+
   missed.map(i=>'<button class="piece" data-review="'+i+'">'+questions[i].title+'<span>'+term[questions[i].correct][0]+'</span>'+ic('arrow')+'</button>').join('')+
   primary('again','再測一次')+'<button class="link" data-tab="atlas">返回 3D 探索</button></div>';return
 }
 const good=answer===t.correct;
 $('panel').innerHTML='<div class="task"><div class="questionhead">遮標自測　'+(q+1)+' / '+questions.length+'<span>答對 '+score+' 題</span></div>'+progress(q,questions.length)+'<h2>'+t.ask+'</h2>'+
 (answer?'<div class="feedback '+(good?'':'miss')+'" role="status"><b>'+(good?'答對了':'你選到'+term[answer][0]+'，再看打勾處')+'</b>'+letters[t.list.indexOf(t.correct)]+'　'+term[t.correct][0]+' · '+term[t.correct][1]+'<br>'+t.why+'</div>'+primary('nextQ',q===questions.length-1?'查看結果':'下一題'):
 '<p class="summary">點選模型上的字母，或在下方作答。</p><div class="switches">'+t.list.map((id,i)=>'<button data-key="'+id+'">'+letters[i]+'</button>').join('')+'</div>')+
 '<button id="again" class="link">重新自測</button></div>'
}
function filmOverlay(){
 $('rx').src=angle===0?'film.png':'shift.png';
 $('filmOverlay').innerHTML=step===0?
 ['A','B'].map((letter,i)=>'<button data-rx="'+i+'" class="letter anchor" style="left:'+(i?72:29)+'%;top:60%" aria-label="影像位置 '+letter+'">'+letter+'</button>').join(''):
 step===1?'<div class="box"></div>':'<div class="scanline" style="top:'+((8.8-cut)/24.2*100)+'%"><b>切面</b></div>'
}
function filmPanel(){
 filmOverlay();
 let out='<div class="task"><div class="questionhead">影像任務　'+(Math.min(step,2)+1)+' / 3<span>FDI 46</span></div>'+progress(Math.min(step,2),3);
 if(step===0)out+='<h2>哪一側是近心根？</h2><p class="summary">從患者右頰往舌側看。先認出牙冠，再沿牙頸往下找兩個牙根。</p><div class="choices"><button class="choice" data-rx="0"><em>A</em>畫面左側</button><button class="choice" data-rx="1"><em>B</em>畫面右側</button></div>'+(reply?'<div class="feedback miss" role="status"><b>這是遠心根</b>右下 46 的近心方向朝向前牙，也就是這張圖的右側。再試一次。</div>':'');
 if(step===1)out+='<h2>一道暗影代表一條根管嗎？</h2><p class="summary">你找到了近心根。看框內的縱向暗影，只看這個方向，能確定根管數嗎？</p>'+
 (reply?'<div class="feedback '+(reply==='2'?'':'miss')+'" role="status"><b>'+(reply==='2'?'判斷正確':'證據還不夠')+'</b>不同深度的結構可能投影到同一位置。換成橫切面，找找頰側和舌側。</div>'+primary('verify','切開同一高度核對'):
 '<div class="choices">'+['可以，只有一條','可以，一定有兩條','無法確定，管影可能重疊'].map((s,i)=>'<button class="choice" data-rx="'+i+'">'+s+'</button>').join('')+'</div>');
 if(step===2)out+='<h2>近心根裡有幾個管腔？</h2><p class="summary">右圖從咬合面往根尖看。左圖虛線標出同一高度。只數近心根裡的紅色截面。</p>'+
 '<div class="switches">'+['一個','兩個','三個'].map((s,i)=>'<button data-rx="'+i+'">'+s+'</button>').join('')+'</div>'+(reply?'<div class="feedback miss" role="status">先找畫面右方較寬的近心根。只看這一根裡彼此分開的紅色區域。</div>':'');
 if(step===3)out+='<h2>近心兩管，遠心一管</h2><p class="summary">這個高度的近心根有兩個管腔，從頰側投影時兩道影子重疊。試著偏轉 27°，再拖動切面比較。</p>'+slider()+
 '<div class="feedback" role="status"><b>換一顆牙也會一樣嗎？</b>本例兩根三管。有些近心根管會合流，遠心根也可能有兩管。單張投影或單一切面都無法代表完整路徑。</div>'+primary('trace','旋轉查看完整髓腔');
 $('panel').innerHTML=out+'<button id="againFilm" class="link">重做影像任務</button></div>';updateLevel()
}
function filmAnswer(id){
 if(step===0&&id==='1'){step=1;reply=''}
 else if(step===2&&id==='1'){step=3;reply='';preset()}
 else if(step<3)reply='try'+id;
 if(step===1&&reply)reply=id;
 refresh()
}
function withFocus(b){
 if(document.activeElement!==document.body)return;
 for(const k of ['mode','view','key','angle','tab']){
  if(b.dataset[k]===undefined)continue;
  const sel='[data-'+k+'="'+b.dataset[k]+'"]';
  const next=document.querySelector('#panel '+sel)||document.querySelector('#views '+sel)||document.querySelector('#tabs '+sel);
  if(next){next.focus({preventScroll:true});return}
 }
 const primaryButton=document.querySelector('#panel .primary,#panel .switches button,#panel .choices button');
 if(primaryButton)primaryButton.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 const key=e.detail===0;
 const d=b.dataset;
 if(d.tab){goTab(d.tab);if(innerWidth<=850)window.scrollTo(0,0)}
 else if(d.info){
  $('dialogtitle').textContent=b.title;
  for(let id of ['manual','refs'])$(id).hidden=d.info!==id;
  $('info').showModal();$('info').scrollTop=0
 }
 else if(b.id==='close')$('info').close();
 else if(d.mode){initMode(d.mode);refresh()}
 else if(d.view){selected='';grooves=false;preset(d.view);refresh()}
 else if(d.cam){if(d.cam==='reset')reset();else scaleBy(d.cam==='plus'?1.2:1/1.2)}
 else if(d.key)selectTerm(d.key);
 else if(b.id==='hide'){visible=!visible;frameTitle();place()}
 else if(b.id==='grooves'){grooves=!grooves;selected='';panel();place()}
 else if(b.id==='nextQ'){q++;loadQ()}
 else if(b.id==='again')restartQuiz();
 else if(d.review!==undefined){
  let a=questions[+d.review];tab='atlas';initMode(a.mode);preset(a.view);selected=a.correct;grooves=selected==='dg';visible=true;refresh()
 }
 else if(d.rx!==undefined)filmAnswer(d.rx);
 else if(b.id==='verify'){step=2;reply='';initMode('cross');refresh()}
 else if(b.id==='againFilm'){step=0;reply='';angle=0;refresh()}
 else if(b.id==='trace'){tab='atlas';initMode('pulp');visible=true;refresh()}
 else if(d.angle!==undefined){angle=+d.angle;refresh()}
 if(key)withFocus(b)
});
$('info').addEventListener('click',e=>{if(e.target===$('info')&&(e.clientX<$('info').getBoundingClientRect().left||e.clientX>$('info').getBoundingClientRect().right))$('info').close()});
document.addEventListener('input',e=>{if(e.target.id==='depth')moveCut()});
document.addEventListener('change',e=>{if(e.target.id==='depth'){cancelAnimationFrame(tracking);tracking=0;clearTimeout(timer);paint()}});
new ResizeObserver(()=>{paint()}).observe($('model'));
initMode('outer');refresh();
