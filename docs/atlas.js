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
const t46=(zh,en)=>Locale.t(zh,en);
const termDescriptions={
 crown:'Enamel covers the anatomical crown. Switch to the occlusal view and count three cusps on the buccal side and two on the lingual side.',
 cej:'The cementoenamel junction (CEJ) curves around the neck of the tooth. A color change marks it here. Cementum has no separate layer.',
 mr:'This root lies closer to the dental midline. In the mesial view, note its buccolingual width. It contains two canals in this model.',
 dr:'This root lies farther from the midline, below the small distal cusp. Here it has a rounder contour and a single distal canal.',
 fork:'The root trunk divides into mesial and distal roots here. A tooth can have more canals than roots.',
 mb:'The broad-based buccal cusp nearest the midline. Cross the mesiobuccal groove in a distal direction to find the distobuccal cusp.',
 db:'This cusp lies between the two buccal grooves. The smaller distal cusp lies farther back.',
 d:'The fifth and smallest cusp sits slightly toward the buccal side. The distobuccal groove separates it from the distobuccal cusp.',
 ml:'This is the tallest cusp in this model. From the buccal side, look for its tip above the buccal cusps.',
 dl:'The lingual groove separates this cusp from the mesiolingual cusp. The lingual cusps are usually sharper than the buccal cusps.',
 cg:'Follow the zigzag path from the mesial fossa to the distal fossa. The mesiobuccal and lingual grooves meet it at different points.',
 bg:'This groove separates the mesiobuccal and distobuccal cusps and extends onto the buccal surface. Shading makes the fissures look darker.',
 dg:'This buccal groove separates the distobuccal cusp from the smaller distal cusp.',
 lg:'This groove extends from the central groove toward the tongue and separates the two lingual cusps.',
 enamel:'The outer layer of the crown thins toward the cervical region. It usually appears brighter in the simulated X-ray.',
 dentin:'Dentin lies beneath the enamel and forms most of the root. In section, the golden area surrounds the pulp space.',
 chamber:'The wider part of the pulp space within the crown. Pulp horns project toward the cusps. The chamber opens into the root canals.',
 horn:'A projection of the pulp chamber toward a cusp. This model shows five horns. Their shape varies with age and tooth wear.',
 mbc:'The mesiobuccal (MB) canal lies closer to the cheek within the mesial root. In a buccal projection it may overlap the mesiolingual canal.',
 mlc:'The mesiolingual (ML) canal lies closer to the tongue within the mesial root. A cross section shows both canal lumens separately.',
 dc:'The distal root here contains one canal that is slightly wider buccolingually. Other distal roots can contain two canals.'
};
const labelAbbr={cej:'CEJ',mb:'MB cusp',db:'DB cusp',ml:'ML cusp',dl:'DL cusp',cg:'Central groove',bg:'MB groove',dg:'DB groove',lg:'L groove',mbc:'MB canal',mlc:'ML canal',dc:'D canal'};
const labelTiny={mr:'M root',dr:'D root',d:'D cusp',cg:'Central gr.',horn:'Pulp horn',chamber:'Chamber'};
const name46=id=>term[id][Locale.en?1:0],description46=id=>t46(term[id][2],termDescriptions[id]);
const rowName=id=>Locale.en?name46(id):name46(id)+'<span lang="en">'+term[id][1]+'</span>';
function labelText(id,small,w){
 if(!Locale.en)return name46(id);
 if(!small)return id==='cej'?'CEJ':name46(id);
 if(w<420&&labelTiny[id])return labelTiny[id];
 return labelAbbr[id]||name46(id)
}
function translatedModes(){
 return {outer:[t46('外形','Surface'),'tooth'],long:[t46('縱切','Long axis'),'long'],cross:[t46('橫切','Cross'),'cross'],pulp:[t46('髓腔','Pulp'),'pulp']}
}
function translatedAngles(){
 return {home:[t46('立體','3D'),-.39,.395],buccal:[t46('頰側','Buccal'),0,0],lingual:[t46('舌側','Lingual'),Math.PI,0],mesial:[t46('近心','Mesial'),Math.PI/2,0],distal:[t46('遠心','Distal'),-Math.PI/2,0],top:[t46('咬合面','Occlusal'),0,Math.PI/2]}
}
let modes=translatedModes(),angles=translatedAngles();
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
 if(Locale.en){
  if(mode==='long')return ['Longitudinal section','Move the plane from buccal to lingual through the pulp chamber. When a canal disappears, which side of the plane is it on?'];
  if(mode==='cross')return ['Cross section','Look down from the occlusal surface, with buccal at the bottom. Move from crown to apex and watch one chamber divide into three canals.'];
  if(mode==='pulp')return ['Two roots, three canals','Start in the buccal view, then turn toward the mesial surface. Watch the two mesial canals come into view separately.'];
  if(view==='top')return grooves?['Developmental grooves','Trace the central groove as it zigzags distally. Two buccal grooves and one lingual groove separate the five cusps.']:['Five cusps','Find three buccal and two lingual cusps. Start with the smallest, the distal cusp, then trace the grooves to distinguish the other four.'];
  if(view==='lingual')return ['Orient the lingual view','The mesial root is now on the left. Look for the lingual groove between the two lingual cusps.'];
  if(view==='mesial'||view==='distal')return ['Compare root widths','Switch between the mesial and distal views. Which root is wider buccolingually?'];
  return ['Crown and roots','Viewed from the patient’s right cheek, mesial is to the right and distal to the left. Select the labels to compare the two roots.']
 }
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
 const label=t46('移動'+modes[mode][0]+'切面',cross?'Move the cross section':'Move the longitudinal section');
 return '<div class="readout"><span>'+(cross?t46('根尖','Apex'):t46('舌側','Lingual'))+'</span><output id="level" for="depth"></output><span>'+(cross?t46('牙冠','Crown'):t46('頰側','Buccal'))+'</span></div><input aria-label="'+label+'" type="range" id="depth" min="'+(cross?'-11.8':'-3.6')+'" max="'+(cross?'5.9':'3.6')+'" value="'+cut+'" step="0.02">'
}
function updateLevel(){
 if(!$('level'))return;
 const num=+cut.toFixed(1),pos=mode==='cross'?(num>0?'冠方':'根方'):(num>0?'頰側':'舌側');
 const ref=mode==='cross'?'Cervical plane':'Midplane',direction=mode==='cross'?(num>0?'coronal':'apical'):(num>0?'buccal':'lingual');
 $('level').textContent=t46((mode==='cross'?'牙頸參考面':'中央參考面')+(num===0?'':'往'+pos+' '+Math.abs(num).toFixed(1)+' mm'),num===0?ref:Math.abs(num).toFixed(1)+' mm '+direction);
 $('depth').setAttribute('aria-valuetext',$('level').textContent)
}
function rows(){
 return termSet().map(id=>{
 const c=term[id][4];
 return '<button data-key="'+id+'" class="piece '+(selected===id?'active':'')+'" aria-expanded="'+(selected===id)+'"><b class="swatch" style="--sw:'+(c||'#e8b478')+'"></b>'+rowName(id)+ic('right')+'</button>'+(selected===id?'<div class="note">'+description46(id)+'</div>':'')
 }).join('')
}
function panel(){
 if(tab==='quiz')return quizPanel();
 if(tab==='film')return filmPanel();
 let [heading,sentence]=content();
 const layerNames={outer:'External anatomy',long:'Longitudinal section',cross:'Cross section',pulp:'Pulp cavity'};
 $('panel').innerHTML='<div class="spread"><h2>'+t46('觀察方式','Anatomy views')+'</h2></div><div class="layers">'+
 Object.entries(modes).map(([id,[name,k]])=>'<button data-mode="'+id+'" aria-label="'+t46(name,layerNames[id])+'" title="'+t46(name,layerNames[id])+'" aria-pressed="'+(mode===id)+'">'+ic(k)+name+'</button>').join('')+'</div>'+
 (mode==='long'||mode==='cross'?slider():'')+'<div class="spread"><h2>'+heading+'</h2>'+(mode==='outer'&&view==='top'?'<button id="grooves" class="link">'+(grooves?t46('看牙尖','Show cusps'):t46('看溝裂','Show grooves'))+ic('arrow')+'</button>':'')+'</div><p class="summary">'+sentence+'</p><div id="terms">'+rows()+'</div>'+
 (mode==='pulp'?'<div class="note">'+t46('<b>解剖變異</b>　近心兩管可合流，也可能出現近心中央根管或額外的遠心舌側牙根。此處只呈現一種形態。','<b>Anatomical variation</b> The two mesial canals can merge. Other variants include a middle mesial canal or an additional distolingual root. This model illustrates one pattern.')+'</div>':'')+
 '<button class="next" data-tab="film"><div>'+t46('兩個牙根就只有兩條根管嗎？<span>開始 X 光對照</span>','Do two roots mean two canals?<span>Compare simulated X-rays</span>')+'</div>'+ic('arrow')+'</button>';
 updateLevel()
}
function frameTitle(){
 const modeName={outer:'Surface',long:'Longitudinal',cross:'Cross section',pulp:'Pulp cavity'};
 const curView=custom?t46('自由視角','Free view'):view==='home'?t46(modes[mode][0]+'觀察',modeName[mode]):angles[view][0]+t46(view==='top'?'':'面','');
 $('viewtitle').innerHTML=ic(tab==='film'?'film':tab==='quiz'?'test':'cube')+(tab==='film'?t46('單牙 X 光 · 教學模擬','Simulated X-ray · FDI 46'):tab==='quiz'?'46 · '+(questions[q]?.title||t46('完成自測','Quiz complete')):t46('FDI 46　/　','46 / ')+curView);
 const label=visible?t46('隱藏標示','Hide labels'):t46('顯示標示','Show labels');
 $('hide').hidden=tab!=='atlas';$('hide').setAttribute('aria-label',label);$('hide').title=label;$('hide').setAttribute('aria-pressed',visible);$('hide').innerHTML=ic(visible?'eye':'shut')+label;
}
function controls(){
 frameTitle();
 $('views').innerHTML=tab==='film'?'<button data-angle="0" aria-pressed="'+(angle===0)+'">'+t46('正投影','Straight')+'</button><button data-angle="27" aria-pressed="'+(angle===27)+'">'+t46('偏轉 27°','Oblique 27°')+'</button><button data-cam="reset">'+ic('reset')+t46('重設','Reset')+'</button>':
 Object.entries(angles).map(([k,[title]])=>'<button data-view="'+k+'" aria-pressed="'+(!custom&&view===k)+'">'+(k==='home'?ic('cube'):'')+title+'</button>').join('');
 $('tip').innerHTML=tab==='film'?step<2?t46('同模型生成的投影 · 無病人影像','Model projection · No patient images'):t46('水平虛線對應右側切面'+(step===3?' · 可調整高度':''),'Dashed line marks the section'+(step===3?' · Slide to adjust':'')):ic('spin')+t46('拖曳旋轉　·　滾輪或雙指縮放　·　點選結構','Drag to rotate · Scroll or pinch to zoom · Tap to explore');
 if(tab==='quiz'&&q<questions.length){
 $('views').innerHTML='<button data-cam="reset">'+ic('reset')+t46('回到出題視角','Restore quiz view')+'</button>'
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
 $('direction').title=t46('M 近心 · D 遠心 · B 頰側 · L 舌側 · O 咬合面 · A 根尖','M Mesial · D Distal · B Buccal · L Lingual · O Occlusal · A Apical');
 $('direction').innerHTML=s+'<circle r="2.5" fill="#ff906c"/></svg>'
}
function place(){
 const active=tab==='atlas'&&selected;
 $('focus').hidden=!active;
 if(active)$('focus').innerHTML='<b>'+rowName(selected)+'</b><p>'+description46(selected)+'</p>';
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
   dots.push('<button tabindex="-1" data-key="'+id+'" class="anchor '+(isSel?'active ':'')+(quiz?'letter ':'')+(quiz&&answer?(id===questions[q].correct?'yes':id===answer?'no':''):'')+'" aria-label="'+(quiz?t46('位置 ','Marker ')+letters[i]:name46(id))+'" style="left:'+x+'px;top:'+y+'px">'+letter+'</button>');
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
   const [zh,en]=term[id],text=labelText(id,small,w);
   let labelWidth=small?(zh.length*13+10):Math.max(zh.length*16+18,Math.min(en.length*6.9+16,175));
   if(Locale.en){
    const measure=camera.ctx;
    measure.save();measure.font='600 '+(small?13:15)+'px -apple-system, BlinkMacSystemFont, sans-serif';
    labelWidth=Math.ceil(measure.measureText(text).width)+(small?10:20);
    measure.restore()
   }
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
   names.push('<button data-key="'+id+'" class="label '+(isSel?'active':'')+(small?' compact':'')+'" aria-label="'+name46(id)+'" title="'+name46(id)+'" style="'+(side?'left:'+edge:'right:'+(w-edge))+'px;top:'+cy+'px;transform:translateY(-50%);align-items:'+(side?'start':'end')+'">'+text+(small||Locale.en?'':'<span lang="en">'+en+'</span>')+'</button>')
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
const originalQuestions=[
 {mode:'outer',view:'buccal',title:'辨認牙根',ask:'哪個標記是近心根？',list:['dr','cej','mr'],correct:'mr',why:'患者右下 46 從頰側看，近心在畫面右方。這一根在頰舌方向較寬。'},
 {mode:'outer',view:'top',title:'咬合面',ask:'找出最小的遠心尖',list:['ml','d','db','mb','dl'],correct:'d',why:'畫面下方是頰側。沿牙弓往遠心看，小牙尖位於遠心頰溝的另一側。'},
 {mode:'long',view:'home',title:'牙體組織',ask:'哪一層同時構成牙冠和牙根的大部分？',list:['enamel','chamber','dc','dentin'],correct:'dentin',why:'牙本質包圍髓腔，從牙冠延伸到牙根。琺瑯質覆蓋解剖牙冠。'},
 {mode:'cross',view:'top',title:'近心根橫切',ask:'哪一個是近心舌側根管？',list:['mlc','dc','mbc'],correct:'mlc',why:'從咬合面看，近心在右、舌側在上。同一根裡，靠舌側的管腔就是 ML。'},
 {mode:'outer',view:'top',title:'發育溝',ask:'哪一條溝分隔遠心頰尖與遠心尖？',list:['bg','lg','dg','cg'],correct:'dg',why:'兩個頰溝中，更靠小遠心尖的是遠心頰溝。它把遠心頰尖與遠心尖分開。'}
];
const questionsEn=[
 ['Root anatomy','Which marker identifies the mesial root?','In a buccal view of tooth 46, mesial is to the right. The mesial root is broader buccolingually.'],
 ['Occlusal view','Find the smallest cusp, the distal cusp','Buccal is at the bottom. Follow the arch distally. The small cusp lies just beyond the distobuccal groove.'],
 ['Dental tissues','Which tissue forms most of both the crown and the root?','Dentin surrounds the pulp space and extends from the crown into the root. Enamel covers the anatomical crown.'],
 ['Mesial root','Which is the mesiolingual canal?','In this occlusal view, mesial is to the right and lingual is at the top. The canal closer to the tongue in the mesial root is the ML canal.'],
 ['Grooves','Which groove separates the distobuccal cusp from the distal cusp?','Of the two buccal grooves, the distobuccal groove lies closer to the small distal cusp. It separates that cusp from the distobuccal cusp.']
].map(([title,ask,why],i)=>({...originalQuestions[i],title,ask,why}));
let questions=t46(originalQuestions,questionsEn);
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
  $('viewtitle').innerHTML=ic('test')+'FDI 46 · '+t46('完成自測','Quiz complete');
  const result=t46('答對 '+score+' / '+questions.length+' 題',score+' of '+questions.length+' correct');
  const advice=missed.length?t46('再看一次這些位置，說出判斷的方向或組織線索。','Review each structure. Which feature or orientation clue helps you identify it?'):t46('換到舌側觀察，說說看為什麼近心根改在左側。','Switch to the lingual view and explain why the mesial root now appears on the left.');
  $('panel').innerHTML='<div class="task"><div class="questionhead">'+t46('自測結果','Quiz results')+'</div><h2>'+result+'</h2><p class="summary">'+advice+'</p>'+
   missed.map(i=>'<button class="piece" data-review="'+i+'">'+questions[i].title+'<span>'+name46(questions[i].correct)+'</span>'+ic('arrow')+'</button>').join('')+
   primary('again',t46('再測一次','Try again'))+'<button class="link" data-tab="atlas">'+t46('返回 3D 探索','Back to the 3D model')+'</button></div>';return
 }
 const good=answer===t.correct;
 const feedback=!answer?'':good?t46('答對了','Correct'):t46('你選到'+name46(answer)+'，再看打勾處','You chose the '+name46(answer).toLowerCase()+'. Check the marked answer.');
 const solution=letters[t.list.indexOf(t.correct)]+t46('　'+term[t.correct][0]+' · ',' · ')+term[t.correct][1];
 $('panel').innerHTML='<div class="task"><div class="questionhead">'+t46('遮標自測　','Quiz ')+(q+1)+' / '+questions.length+'<span>'+t46('答對 '+score+' 題',score+' correct')+'</span></div>'+progress(q,questions.length)+'<h2>'+t.ask+'</h2>'+
 (answer?'<div class="feedback '+(good?'':'miss')+'" role="status"><b>'+feedback+'</b>'+solution+'<br>'+t.why+'</div>'+primary('nextQ',q===questions.length-1?t46('查看結果','See results'):t46('下一題','Next question')):
 '<p class="summary">'+t46('點選模型上的字母，或在下方作答。','Choose a letter on the model or select one below.')+'</p><div class="switches">'+t.list.map((id,i)=>'<button data-key="'+id+'">'+letters[i]+'</button>').join('')+'</div>')+
 '<button id="again" class="link">'+t46('重新自測','Restart quiz')+'</button></div>'
}
function filmOverlay(){
 $('rx').src=angle===0?'film.png':'shift.png';
 $('filmOverlay').innerHTML=step===0?
 ['A','B'].map((letter,i)=>'<button data-rx="'+i+'" class="letter anchor" style="left:'+(i?72:29)+'%;top:60%" aria-label="'+t46('影像位置 ','Image marker ')+letter+'">'+letter+'</button>').join(''):
 step===1?'<div class="box"></div>':'<div class="scanline" style="top:'+((8.8-cut)/24.2*100)+'%"><b>'+t46('切面','Slice')+'</b></div>'
}
function filmPanel(){
 filmOverlay();
 let out='<div class="task"><div class="questionhead">'+t46('影像任務　','X-ray exercise ')+(Math.min(step,2)+1)+' / 3<span>FDI 46</span></div>'+progress(Math.min(step,2),3);
 const prompt=(heading,body)=>'<h2>'+heading+'</h2><p class="summary">'+body+'</p>';
 const feedback=(title,body,wrong=false)=>'<div class="feedback'+(wrong?' miss':'')+'" role="status">'+(title?'<b>'+title+'</b>':'')+body+'</div>';
 if(step===0){
  out+=prompt(t46('哪一側是近心根？','Which side shows the mesial root?'),t46('從患者右頰往舌側看。先認出牙冠，再沿牙頸往下找兩個牙根。','Look from the patient’s right cheek toward the tongue. Identify the crown and follow the neck of the tooth down to the two roots.'))+
   '<div class="choices"><button class="choice" data-rx="0"><em>A</em>'+t46('畫面左側','Left side of the image')+'</button><button class="choice" data-rx="1"><em>B</em>'+t46('畫面右側','Right side of the image')+'</button></div>';
  if(reply)out+=feedback(t46('這是遠心根','That is the distal root'),t46('右下 46 的近心方向朝向前牙，也就是這張圖的右側。再試一次。','On tooth 46, mesial points toward the anterior teeth, to the right in this image. Try again.'),true)
 }
 if(step===1){
  out+=prompt(t46('一道暗影代表一條根管嗎？','Does one dark line mean one canal?'),t46('你找到了近心根。看框內的縱向暗影，只看這個方向，能確定根管數嗎？','You found the mesial root. Look at the dark vertical line in the box. Can you determine the number of canals from this projection alone?'));
  out+=reply?feedback(reply==='2'?t46('判斷正確','Correct'):t46('證據還不夠','More evidence is needed'),t46('不同深度的結構可能投影到同一位置。換成橫切面，找找頰側和舌側。','Structures at different depths can overlap in a projection. Check the buccal and lingual sides in cross section.'),reply!=='2')+primary('verify',t46('切開同一高度核對','Check the same level in section')):
  '<div class="choices">'+t46(['可以，只有一條','可以，一定有兩條','無法確定，管影可能重疊'],['Yes, there is just one.','Yes, there must be two.','No, the canals may overlap.']).map((s,i)=>'<button class="choice" data-rx="'+i+'">'+s+'</button>').join('')+'</div>'
 }
 if(step===2){
  out+=prompt(t46('近心根裡有幾個管腔？','How many canal lumens are in the mesial root?'),t46('右圖從咬合面往根尖看。左圖虛線標出同一高度。只數近心根裡的紅色截面。','The section on the right looks from the occlusal surface toward the apices. The dashed line on the left marks the same level. Count only the red areas in the mesial root.'))+
   '<div class="switches">'+t46(['一個','兩個','三個'],['One','Two','Three']).map((s,i)=>'<button data-rx="'+i+'">'+s+'</button>').join('')+'</div>';
  if(reply)out+=feedback('',t46('先找畫面右方較寬的近心根。只看這一根裡彼此分開的紅色區域。','Find the broader mesial root on the right of the section. Count the separate red areas in that root alone.'),true)
 }
 if(step===3){
  out+=prompt(t46('近心兩管，遠心一管','Two mesial canals and one distal canal'),t46('這個高度的近心根有兩個管腔，從頰側投影時兩道影子重疊。試著偏轉 27°，再拖動切面比較。','At this level, the two mesial canals overlap in the buccal projection. Try the 27° oblique view and move the section to compare levels.'))+slider()+
  feedback(t46('換一顆牙也會一樣嗎？','Would another tooth look the same?'),t46('本例兩根三管。有些近心根管會合流，遠心根也可能有兩管。單張投影或單一切面都無法代表完整路徑。','This model has two roots and three canals. Mesial canals may merge, and a distal root can contain two canals. One projection or section cannot show the full canal path.'))+primary('trace',t46('旋轉查看完整髓腔','Explore the pulp space in 3D'))
 }
 $('panel').innerHTML=out+'<button id="againFilm" class="link">'+t46('重做影像任務','Restart X-ray exercise')+'</button></div>';updateLevel()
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
// Localize the current scene in place. A language switch keeps the camera, slice,
// selected structure, X-ray exercise and quiz answers intact.
const staticText46=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent,el.dataset.en]);
const staticAria46=[...document.querySelectorAll('[data-en-label]')].map(el=>{
 const key=el.hasAttribute('alt')?'alt':'aria-label';
 return [el,key,el.getAttribute(key),el.dataset.enLabel]
});
function translateAtlas(){
 for(const [el,zh,en] of staticText46)el.textContent=t46(zh,en);
 for(const [el,key,zh,en] of staticAria46){
  el.setAttribute(key,t46(zh,en));
  if(el.hasAttribute('title'))el.title=t46(zh,en)
 }
 for(const section of ['manual','refs']){
  $(section).replaceChildren($(section+t46('-zh','-en')).content.cloneNode(true))
 }
 const dialogButton=document.querySelector('[data-info="'+($('manual').hidden?'refs':'manual')+'"]');
 $('dialogtitle').textContent=dialogButton.title;
 document.querySelector('.brand').href=Locale.url('index.html?fdi=46');
 document.querySelector('.backLabel').hidden=Locale.en;
 document.querySelector('.latin').hidden=Locale.en;
 document.title=t46('右下第一大臼齒｜拾課牙體解剖','Mandibular right first molar | ClassPick Dental Anatomy');
 document.querySelector('[property="og:title"]').content=document.title;
 const desc=t46('用右下第一大臼齒的 3D 模型練習牙尖辨識、分層解剖與模擬 X 光對照。','Explore the mandibular right first molar (FDI 46) in 3D. Identify cusps, examine sections and compare simulated X-rays with canal anatomy.');
 for(const el of document.querySelectorAll('meta[name="description"],meta[property="og:description"]'))el.content=desc;
 modes=translatedModes();angles=translatedAngles();questions=t46(originalQuestions,questionsEn);
 refresh()
}
initMode('outer');
Locale.bind(translateAtlas);

