'use strict';
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
const symbols={
 arch:'M3 16C2 8 6 3 12 3s10 5 9 13l-1 4-4-1 1-5c0-4-1-7-5-7s-5 3-5 7l1 5-4 1ZM3 15l4-1M21 15l-4-1M12 3v4M5 6l3 3m11-3-3 3',
 tooth:'M12 4c-4-2-9-2-9 4 0 2 1.5 4 2 7 .6 3 1 6 3 6s1-7 4-7 2 7 4 7 2.4-3 3-6c.5-3 2-5 2-7 0-6-5-6-9-4Zm0 0 3 1',
 pair:'M10 4H4v16h6ZM14 4h6v16h-6Z',
 quiz:'M9 4H5v17h14V4h-4M9 2h6v4H9zM8 13l3 3 5-6',
 book:'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3c-1 .4-1 1-1 2m0 3v.25',
 close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',home:'M4 11a8 8 0 1 1 2 7M4 5v6h6',
 swap:'M3 7h17l-4-4m5 14H4l4 4',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',arrow:'M3 12h17m-6-6 6 6-6 6',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 hide:'M3 3l18 18M4 9l-2 3q6 9 14 6M9 5q8-1 13 7l-3 4M9 10q-2 6 5 5',
 long:'M12 2v20M9 4Q2 2 4 10l3 9M15 4q7-2 5 6l-3 9M15 9v6',
 cross:'M2 12h20M5 9Q3 1 12 4 21 1 19 9M6 15l2 6 3-6m2 0 3 6 2-6',
 pulp:'M7 21Q6 9 5 6l4 2 3-5 3 5 4-2q-1 3-2 15l-3-9h-4Z',
 film:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 9q0-4 5-2 5-2 5 2l-2 8-3-5-3 5Z',
 focus:'M2 12h4m12 0h4M12 2v4m0 12v4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0'
};
const icon=k=>`<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="${symbols[k]}"/></svg></i>`;
all('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const cams=[new Stage($('a')),new Stage($('b'))],codes=Object.keys(positions);
const base=id=>String(positions[id].base),data=id=>(Locale.en?notesEN:notes)[base(id)],spec=id=>toothData(id).s;
const side=id=>isRight(id)?1:-1,sign=id=>isTop(id)?-1:1,index=id=>Number(id[1]);
const names=['','正中門齒','側門齒','犬齒','第一小臼齒','第二小臼齒','第一大臼齒','第二大臼齒','第三大臼齒','正中乳門齒','乳側門齒','乳犬齒','第一乳臼齒','第二乳臼齒'];
const english=['','central incisor','lateral incisor','canine','first premolar','second premolar','first molar','second molar','third molar','central incisor','lateral incisor','canine','first molar','second molar'];
const nn=id=>index(id)+(isChild(id)?8:0),short=id=>Locale.en?titleCase(english[nn(id)]):names[nn(id)],quad=id=>(isRight(id)?'右':'左')+(isTop(id)?'上':'下');
const nameOf=id=>Locale.en?en(id):quad(id)+short(id),en=id=>(isTop(id)?'Maxillary ':'Mandibular ')+(isRight(id)?'right ':'left ')+(isChild(id)?'primary ':'')+english[nn(id)];
const mirror=id=>'021436587'[id[0]]+id[1],nextGen=id=>index(id)<6?String(+id+(isChild(id)?-40:40)):null;
const partners={11:12,12:11,13:43,14:15,15:14,16:17,17:16,18:17,41:42,42:41,43:13,44:43,45:44,46:47,47:46,48:47,51:52,52:51,53:13,54:55,55:16,81:82,82:81,83:53,84:85,85:46};
function similar(id){let v=String(partners[base(id)]);return isRight(id)?v:mirror(v)}
function universal(id){
 const n=index(id),q=+id[0],i=[0,9-n,8+n,25-n,24+n,6-n,5+n,16-n,15+n][q];
 return isChild(id)?String.fromCharCode(64+i):String(i)
}
const nCusp=id=>index(id)<3?0:index(id)===3?1:({14:2,15:2,16:4,17:4,18:3,44:2,45:3,46:5,47:4,48:4,54:4,55:4,84:4,85:5})[base(id)];
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),PI=Math.PI,seq=n=>Array.from({length:n},(_,i)=>i+1);
const flag=v=>`aria-pressed="${!!v}"`;
const btn=(k,v,t,a,cl='')=>`<button class="${cl}" data-${k}="${v}" ${a===undefined?'':flag(a)}>${t}</button>`;
const tool=(k,v,ic,title)=>`<button data-${k}="${v}" title="${title}" aria-label="${title}">${icon(ic)}</button>`;
const chartRow=milk=>{let z=milk?4:0,n=seq(milk?5:8);return [[1,2],[4,3]].map(([x,y])=>[...n.map(i=>''+(x+z)+i).reverse(),'',...n.map(i=>''+(y+z)+i)])};
const order=m=>{let [u,l]=chartRow(m);return u.concat(l.reverse()).filter(Boolean)};
const query=new URLSearchParams(location.search).get('fdi');
let A=codes.includes(query)?query:'46',B=similar(A),slot=1,tab='arch',mode='outer',view='iso',milk=isChild(A),american=false,gum=true,gap=8,jaw='both';
let deep=58,offset=0,angle=0,focused=false,tapped=null,quiz=null;
let yaw=-.52,pitch=.16,scale=1,dx=0,dy=0,frame=0,delay,ttl;
const studied=new Set();
const isQuiz=()=>tab==='quiz',cur=()=>quiz.questions[quiz.i],subject=()=>isQuiz()?cur().id:A;
const arch=()=>tab==='arch'||isQuiz()&&cur().type==='loc';
const pair=()=>tab==='pair',target=()=>pair()&&slot===1?B:A;
const isCross=()=>mode==='cross'||mode==='film',visible=id=>isChild(id)===isChild(subject())&&(jaw==='both'||(jaw==='up')===isTop(id));
const tr=Locale.t;
const plural=(n,noun)=>n+' '+noun+(+n===1?'':'s');
const counts=id=>tr(`${spec(id)[4]} 根 / ${spec(id)[5]} 條主根管`,`${plural(spec(id)[4],'root')} / ${plural(spec(id)[5],'main canal')}`);
const titleCase=str=>str.charAt(0).toUpperCase()+str.slice(1);
const englishSubtitle=s=>Locale.en?'':`<div class="english" lang="en">${s}</div>`;
const deepLink=()=>`<a class="btn blocklink" href="${Locale.url('case46.html')}">${icon('film')}${tr('46 專題 · 從 X 光追到根管','Tooth 46 · Trace the canals on X-rays')} ${icon('arrow')}</a>`;
function notify(t){
 clearTimeout(ttl);$('toasts').textContent=t;ttl=setTimeout(()=>$('toasts').textContent='',2350)
}
function renderChart(){
 $('chart').hidden=isQuiz();if(isQuiz()){$('chart').innerHTML='';return}
 const notation=american?'Universal':tr('FDI 牙位圖','FDI');
 $('chart').innerHTML=`<div class="keyline"><span>${tr('R　患者右側','Patient’s right')}</span><div class="charttools"><button data-act="notation" title="${tr('切換編碼','Switch numbering system')}">${notation} ${icon('swap')}</button><button data-info="picklist">${tr('放大選牙','Tooth picker')}</button></div><span>${tr('患者左側　L','Patient’s left')}</span></div>
 <div class="numbers" style="--n:${milk?5:8}">${chartRow(milk).flat().map(id=>id?
 `<button data-id="${id}" aria-label="${american?'Universal '+universal(id)+', ':''}FDI ${id} ${nameOf(id)}" title="FDI ${id} · ${nameOf(id)}" class="${pair()&&id===B?'secondary ':''}${studied.has(id)?'done':''}" ${flag(id===A)}>${american?universal(id):id}</button>`:'<span class="bar"></span>').join('')}</div>`;
}
function toolsBar(){
 $('cellB').hidden=!pair();$('plate').hidden=mode!=='film';
 const age=`<div class="tabs">${btn('age',0,tr('恆牙','Permanent')+' <b>32</b>',!milk)}${btn('age',1,tr('乳牙','Primary')+' <b>20</b>',milk)}</div>`;
 const tests=tr({loc:'牙弓定位',shape:'外形辨識',count:'橫切辨識',film:'投影核對',succ:'乳恆替換'},
                {loc:'Location',shape:'Morphology',count:'Cross section',film:'X-ray',succ:'Succession'});
 const name=Locale.en?(isChild(A)?'Primary ':'')+english[nn(A)]:nameOf(A);
 $('toolrow').innerHTML=isQuiz()?`<div class="tools">${tr('辨識練習','Quiz')} <b>${quiz.i+1} / ${quiz.questions.length}</b></div><div class="tools">${isChild(subject())?tr('乳牙','Primary'):tr('恆牙','Permanent')} · ${tests[cur().type]}</div>`:
 age+(arch()?btn('act','gum',icon(gum?'eye':'hide')+(gum?tr('隱藏牙齦','Hide gums'):tr('顯示牙齦','Show gums')),undefined,'ghost'):
 pair()?`<div class="tools">${tr('正在選','Editing')} <b>${slot?'B':'A'}</b> · ${tr('同步旋轉','Linked')}</div>`:
 `<div class="tools selectedName"><b>${A}</b><span>${Locale.en?titleCase(name):name}</span></div>`);
 const ant=index(subject())<=3;
 let presets=arch()?tr({iso:'立體',face:'正面',right:'右側',left:'左側',up:'上顎',down:'下顎'},
                     {iso:'3D',face:'Front',right:'Right',left:'Left',up:'Upper',down:'Lower'}):
    tr({iso:'立體',face:ant?'唇側':'頰側',back:isTop(subject())?'顎側':'舌側',mesial:'近心',distal:'遠心',top:ant?'切端':'咬合'},
       {iso:'3D',face:ant?'Labial':'Buccal',back:isTop(subject())?'Palatal':'Lingual',mesial:'Mesial',distal:'Distal',top:ant?'Incisal':'Occlusal'});
 if(pair())presets=tr({iso:'立體',face:'唇頰',back:'舌顎',mesial:'近心',distal:'遠心',top:'冠端'},
                       {iso:'3D',face:'Facial',back:'Lingual',mesial:'Mesial',distal:'Distal',top:'Crown'});
 if(isQuiz()&&arch())presets={[jaw]:jaw==='up'?tr('上顎','Upper'):tr('下顎','Lower')};
 if(isCross())presets=tr({top:'正視切面',iso:'立體',face:'唇頰側',back:'舌顎側'},{top:'Section',iso:'3D',face:'Facial',back:'Lingual'});
 $('views').innerHTML=Object.entries(presets).map(([k,t])=>btn('view',k,t,view===k)).join('');
 $('zoom').innerHTML=tool('act','in','plus',tr('放大','Zoom in'))+tool('act','out','minus',tr('縮小','Zoom out'))+tool('act','reset','home',tr('重設視角','Reset view'));
}
function heading(id){
 return `<div class="split"><div class="meta"><span class="code">FDI ${id}</span>Universal ${universal(id)}</div><div class="navbtns">${tool('act','prev','left',tr('前一顆','Previous tooth'))+tool('act','next','right',tr('下一顆','Next tooth'))}</div></div>
 <h1>${nameOf(id)}${index(id)===8?tr(' (智齒)',' (wisdom tooth)'):''}</h1>${englishSubtitle(en(id))}`
}
function hero(id){
 const [,,,,r,c]=spec(id),n=nCusp(id);
 const facts=tr([['牙冠',n?n+' 個主尖':'切緣'],['牙根',r+' 根'],['主根管',c+' 條']],
                [['Crown',n?plural(n,'cusp'):'Incisal edge'],['Roots',r],['Main canals',c]]);
 return `<div class="hero"><div class="thumb"><button data-tab="single" aria-label="${tr('放大','Explore ')+nameOf(id)}"><canvas id="thumb"></canvas></button></div><div class="facts">
 ${facts.map(([l,v])=>`<div class="fact">${l}<b>${v}</b></div>`).join('')}</div></div>`
}
function archInfo(){
 return heading(A)+hero(A)+btn('tab','single',icon('tooth')+tr('單牙解剖','Explore this tooth')+' '+icon('arrow'),undefined,'mainbtn')+
 btn('act','compare',icon('pair')+tr(`比較 ${A} 與 ${similar(A)}`,`Compare ${A} and ${similar(A)}`),undefined,'minor')+
 `<div class="block"><h2>${tr('先看哪裡？','What to look for')}</h2><p>${data(A).look}</p><p class="subtle">${tr('數量為這顆原創模型的配置，個體可有差異。','Counts describe this model. Individual anatomy varies.')}</p></div>
 <div class="block"><h3>${tr('全口觀察','Explore the arches')}</h3>${jaw==='both'?`<label class="gap">${tr('小開口','Narrow')}<input id="gap" type="range" min="2" max="23" value="${gap}" aria-label="${tr('上下顎展示間距','Gap between arches')}">${tr('大開口','Wide')}</label>`:''}
 <p class="subtle">${tr('拖曳旋轉，點選牙齒或圖上的編號。牙齦與牙間距為教學示意，無法判讀咬合接觸。','Drag to rotate. Select a tooth on the model or the chart. Gingiva and spacing are schematic. Occlusal contacts cannot be assessed.') }${milk?tr('乳牙呈現完整牙根。',' Primary roots are shown before resorption.'):''}</p></div>${deepLink()}`
}
function layers(){
 const opts=tr({outer:'外形',long:'縱切',cross:'橫切',pulp:'髓腔'},{outer:'Surface',long:'Long axis',cross:'Cross',pulp:'Pulp'});
 if(!pair())opts.film=tr('X 光','X-ray');
 const descriptions={outer:'External anatomy',long:'Longitudinal section',cross:'Cross section',pulp:'Pulp cavity and root canals',film:'Simulated X-ray'};
 const legend=mode==='pulp'?[['#b63229',tr('髓腔與根管','Pulp chamber and root canals')]]:[['#fff8de',tr('琺瑯質','Enamel')],['#efb05c',tr('牙本質','Dentin')],['#ac2628',tr('髓腔','Pulp cavity')]];
 return `<div class="lay" style="grid-template-columns:repeat(${Object.keys(opts).length},minmax(0,1fr))">${Object.entries(opts).map(([k,t])=>`<button data-mode="${k}" ${flag(mode===k)} title="${tr(t,descriptions[k])}" aria-label="${tr(t,descriptions[k])}">${icon(k==='outer'?'tooth':k)}${t}</button>`).join('')}</div>`+slider()+
 (mode==='outer'?'':`<div class="legend">${legend.map(([c,l])=>`<span><b style="background:${c}"></b>${l}</span>`).join('')}</div>`)
}
function depthName(){
 if(Locale.en)return mode==='long'?(offset===0?'Center':Math.abs(offset)+'% '+(offset>0?'facial':'lingual')):
    (deep<0?-deep+'% coronal':deep===0?'Cervical level':deep+'% apical');
 return mode==='long'?(offset===0?'中央':(offset>0?'偏唇頰側 ':'偏舌顎側 ')+Math.abs(offset)+'%'):(deep<0?'向牙冠 '+-deep+'%':deep===0?'牙頸基準':'向根尖 '+deep+'%')
}
function slider(){
 if(!isCross()&&mode!=='long')return '';
 let l=mode==='long';
 return `<div class="split sectionLabel"><h3>${l?tr('縱切位置','Longitudinal section'):tr('橫切位置','Cross section')}</h3><span id="depth" class="subtle">${depthName()}</span></div>
 <label class="gap">${l?tr('舌顎','Lingual'):tr('牙冠','Crown')}<input type="range" id="depthRange" min="-82" max="85" aria-label="${tr('切面位置','Section position')}" value="${l?offset:deep}">${l?tr('唇頰','Facial'):tr('根尖','Apex')}</label>`
}
function angleButtons(){return `<div class="tabs light">${btn('angle',0,tr('正投影','Straight on'),!angle)+btn('angle',1,tr('斜投影 27°','Oblique 27°'),!!angle)}</div>`}
const sectionPrompt=()=>tr('點切面辨認組織。彎曲根管不一定全在同一切面。','Tap the section to identify tissue. A curved canal may pass out of the section plane.');
function singleInfo(){
 const {look,feature:f,vary}=data(A);
 return heading(A)+layers()+tubeLinks()+
 (mode==='film'?angleButtons()+`<p class="subtle">${tr('虛線與左圖橫切位置相同。切換投影，看看重疊的管影能否分開。此圖是同模型的模擬投影，沒有使用病人影像。','The dashed line marks the section on the left. Change the angle and see if overlapping canals separate. This simulation uses the same model and contains no patient images.')}</p>`:'')+
 `<div id="detail" class="inlineinfo" role="status">${mode==='outer'?tr('點牙冠或牙根，查看中英文名稱。','Tap the crown or root to identify it.'):mode==='pulp'?tr('點紅色髓腔，區分髓室和根管。','Tap the red space to distinguish the pulp chamber from the root canals.'):sectionPrompt()}</div>
 <div class="block"><h2>${f[0]}</h2>${englishSubtitle(f[1])}<p>${f[2]}</p>${btn('act','focus',icon('focus')+tr('定位到特徵視角','Show this landmark'),undefined,'link')}</div>
 <div class="note"><strong>${tr('本例','This model')} · ${counts(A)}</strong>${vary}</div>
 ${btn('act','compare',icon('pair')+tr('和 '+similar(A)+' 並排看','Compare with '+similar(A)),undefined,'minor')}${A==='46'?deepLink():''}
 <div class="block"><h3>${tr('外形辨識','Recognizing this tooth')}</h3><p>${look}</p><p class="subtle">${tr('綠點標記本次已開啟的牙位。','Green dots mark teeth you’ve explored in this session.')}</p></div>`
}
function pairInfo(){
 const m=nextGen(A),child=isChild(A)?A:B,adult=isChild(A)?B:A;
 const tip=B===mirror(A)?tr('左右同名牙由同一牙型鏡射。從唇頰側找出朝中線的近心面，再切到冠端看輪廓反轉。','These contralateral teeth are mirror images. In the facial view, identify the mesial surfaces facing the midline. Switch to the crown view to compare the outlines.'):
 B===m?tr(`同一象限的 ${child} 由 ${adult} 接替。`+(index(A)>3?'乳臼齒的後繼牙是恆小臼齒。恆大臼齒在乳牙列後方萌發。':'觀察乳牙與恆牙的牙冠比例，乳牙模型保留未吸收的牙根。'),
 `Tooth ${adult} replaces ${child} in the same quadrant. `+(index(A)>3?'Permanent premolars replace primary molars. Permanent molars erupt behind the primary teeth.':'Compare the crown proportions. The primary tooth is shown before root resorption.')):
 B===similar(A)?data(A).compare:A===similar(B)?data(B).compare:tr('兩顆使用相同比例。先比較牙冠輪廓，再換到髓腔看根管走向。','Both teeth are shown at the same scale. Compare the crown outlines, then select Pulp to trace the canals.');
 return `<div class="split"><h1 style="margin:0">${tr('並排比較','Compare teeth')}</h1>${btn('act','swap',icon('swap')+tr('互換','Swap'),undefined,'link')}</div><div class="pairsel">${[A,B].map((id,i)=>btn('slot',i,`<span class="paircode">${'AB'[i]}　${id}</span>${nameOf(id)}`,i===slot)).join('')}</div>
 <p class="subtle">${tr('先選 A 或 B，再點牙位圖換牙。兩顆等比例顯示。','Select A or B, then pick a tooth on the chart. Both teeth use the same scale.')}</p>${layers()}<div class="note">${tip}</div>
 ${[A,B].map(id=>`<div class="pairinfo"><h3>${id} · ${short(id)}</h3>${Locale.en?'':`<span lang="en">${en(id)}</span>`}<span>${counts(id)}</span>${data(id).look}</div>`).join('')}
 <div class="block"><h3>${tr(`以 ${A} 為基準`,`Compare with ${A}`)}</h3>${[[similar(A),tr('相似牙','Similar tooth')],[mirror(A),tr('對側同名牙','Opposite side')],[m,tr('乳恆替換','Succession')]].filter(a=>a[0]).map(([id,l])=>btn('partner',id,l+'　'+A+' / '+id,undefined,'minor')).join('')}</div>`
}

function shuffle(list){let a=[...list];for(let n=a.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}return a}
// Store stable tooth IDs and counts. Only the presentation depends on language.
function question(id,type){
 const opts=codes.filter(n=>isChild(n)===isChild(id)&&isTop(id)===isTop(n)&&n!==id);
 const truth=type==='succ'?nextGen(id):['count','film'].includes(type)?String(spec(id)[5]):id;
 const alternatives=type==='succ'?codes.filter(n=>n[0]===truth[0]&&n!==truth):
                    type==='shape'?opts.filter(n=>n[0]===id[0]):opts;
 const choices=['count','film'].includes(type)?seq(4).map(String):shuffle([truth,...shuffle(alternatives).slice(0,3)]);
 return {id,type,truth,choices};
}
function answerText(q,v){
 if(q.type==='shape')return short(v);
 if(q.type==='film'||q.type==='count')return tr(v+' 條',plural(v,'canal'));
 return v;
}
function questionText(q){
 const {id,type,truth}=q,d=index(id),r=spec(id)[5],name=nameOf(id);
 if(type==='loc')return {
  text:tr('點出'+name,'Find the '+name.toLowerCase()),
  hint:tr('直接點牙弓，或選出 FDI 編號。患者右側在正視圖的左邊。','Tap the arch or choose an FDI number. In the front view, the patient’s right is on your left.'),
  explain:tr(`${id} 是${name}。從患者${quad(id)}的中線往後數第 ${d} 顆。`,`FDI ${id} is the ${name.toLowerCase()}. Count ${d} teeth from the midline in the patient’s ${isTop(id)?'upper':'lower'} ${isRight(id)?'right':'left'} quadrant.`)
 };
 if(type==='shape')return {
  text:tr('這是哪一顆'+(isTop(id)?'上顎':'下顎')+(isChild(id)?'乳牙':'恆牙')+'？',`Which ${isTop(id)?'maxillary':'mandibular'} ${isChild(id)?'primary':'permanent'} tooth is this?`),
  hint:tr('轉動模型，比較切緣、牙尖、輪廓與牙根。','Rotate the model. Look for an incisal edge or cusps, then compare the outline and roots.'),
  explain:name+' ('+id+')'+tr('。','. ')+data(id).look
 };
 if(type==='succ')return {
  text:tr(`哪顆恆牙接替 ${id}？`,`Which permanent tooth replaces ${id}?`),
  hint:tr(name+'，請用 FDI 編號作答。',name+'. Choose the FDI number of its successor.'),
  explain:tr(`${name}由${nameOf(truth)} (${truth}) 接替。恆大臼齒在乳牙列後方萌發。`,`The ${en(truth).toLowerCase()} (${truth}) replaces the ${en(id).toLowerCase()}. Permanent molars erupt behind the primary teeth.`)
 };
 const film=type==='film';
 return {
  text:film?tr('預測虛線處有幾條主根管？','How many main canals do you expect at the dashed line?'):tr('這個切面有幾條主根管？','How many main canals are visible in this section?'),
  hint:film?tr('先比對兩個角度的模擬 X 光。可選擇顯示橫切面再作答，投影本身未必能確定數量。','Compare both simulated X-ray views. You can reveal the cross section before answering. Overlapping canals can make the count uncertain.'):tr('看根長 58% 處的紅色區域。只計這個模型的管腔。','Look for red spaces at 58% of the root length. Count only the canals shown in this model.'),
  explain:tr(`${name} (${id}) 在這個切面可見 ${r} 條主根管。${film?'不同深度的管道投影可重疊，需回到橫切面確認。':''}`,
    `This section of the ${en(id).toLowerCase()} (${id}) shows ${plural(r,'main canal')}. ${film?'Canals at different depths may overlap on a projection. Check the cross section to verify the count. ':''}`)+data(id).vary
 };
}

const pickOne=a=>a[Math.floor(Math.random()*a.length)];
function start(review){
 const ids=order(milk),back=ids.filter(id=>index(id)>3);
 const questions=review?quiz.questions.filter(q=>!q.pass).map(q=>question(q.id,q.type)):
 [question(pickOne(ids),'loc'),question(pickOne(ids.filter(id=>id!==A)),'shape'),question(pickOne(back),'count'),question(pickOne(order(true)),'succ'),question(pickOne(back.filter(id=>spec(id)[5]>1)),'film')];
 quiz={questions,i:0};nextQuestion()
}
function nextQuestion(){
 notify('');
 const q=cur();deep=58;angle=0;mode=q.type==='film'?'film':q.type==='count'?'cross':'outer';
 jaw=q.type==='loc'?(isTop(q.id)?'up':'down'):'both';resetView();refresh(true)
}
function testInfo(){
 const n=quiz.questions.length,score=quiz.questions.filter(q=>q.pass).length,q=cur(),done=q.choice!==undefined;
 const sum=`<div class="split"><span class="code">${quiz.i+1} / ${n}</span><span class="meta">${tr(`答對 ${score} 題`,`${score} correct`)}</span></div>
 <div class="tally">${quiz.questions.map((a,i)=>`<b class="${a.choice!==undefined?a.pass?'pass':'fail':i===quiz.i?'now':''}"></b>`).join('')}</div>`;
 if(quiz.end)return sum+`<h1 class="quiztitle">${score===n?tr('全部答對','All correct'):tr('回到模型找線索','Review the clues')}</h1><p>${score===n?tr('換一套齒列，看看你能否辨認更多牙型。','Switch dentitions to try a different set of teeth.'):tr('展開答錯的題目，核對解剖特徵後再試一次。','Expand any missed question. Check the anatomy, then try again.')}</p>`+
 (score<n?btn('act','retry',tr('重練錯題','Retry missed questions'),undefined,'mainbtn'):'')+btn('act','restart',tr('再抽五題','New set of five'),undefined,'minor')+
 quiz.questions.map(t=>{
  const {text,explain}=questionText(t);
  return `<details class="note ${t.pass?'':'miss'}"><summary>${t.pass?tr('答對','Correct'):tr('再看一次','Review')} · ${text}</summary><p>${explain}</p>${btn('study',t.id,tr('看 '+t.id+' 的單牙解剖 ','Explore tooth '+t.id+' ')+icon('arrow'),undefined,'link')}</details>`
 }).join('');
 const {text,hint,explain}=questionText(q);
 const correct=answerText(q,q.truth),selected=done?answerText(q,q.choice):'';
 return sum+`<h1 class="quiztitle">${text}</h1><p>${hint}</p>`+
 (q.type==='film'?angleButtons()+(done||q.reveal?'':btn('act','reveal',tr('顯示橫切面','Reveal cross section'),undefined,'link')):'')+
 `<div class="answers">${q.choices.map((v,i)=>`<button data-answer="${v}" ${done?'disabled':''} class="${done?v===q.truth?'correct':v===q.choice?'wrong':'':''}"><b>${'ABCD'[i]}</b>${answerText(q,v)}</button>`).join('')}</div>`+
 (done?`<div role="status" class="note ${q.pass?'':'miss'}"><strong>${q.pass?tr('答對了','Correct'):tr(`你選了 ${selected}，答案是 ${correct}`,`You chose ${selected}. The answer is ${correct}.`)}</strong>${explain}</div>`+btn('act','advance',quiz.i+1===n?tr('看練習結果','See results'):tr('下一題 ','Next question ')+icon('arrow'),undefined,'mainbtn'):'')
}
function reply(v){
 if(!isQuiz()||cur().choice!==undefined)return;
 const q=cur();q.choice=v;q.pass=v===q.truth;q.reveal=true;resetView();refresh();
 notify(q.pass?tr('答對了','Correct'):tr('答案是 ','Answer · ')+answerText(q,q.truth))
}

function configure(v){
 view=v;scale=1;dx=dy=0;tapped=null;focused=false;
 if(arch()){
  jaw=v==='up'||v==='down'?v:'both';
  yaw=({iso:-.52,face:0,right:-PI/2,left:PI/2,up:0,down:0})[v];
  pitch=v==='iso'?.16:v==='up'?-PI/2:v==='down'?PI/2:0;
  if(v==='iso'&&!isRight(subject()))yaw*=-1
 }else{
  yaw=({iso:-.4,face:0,mesial:side(subject())*PI/2,distal:-side(subject())*PI/2,back:PI,top:0})[v];
  pitch=v==='top'?PI/2:v==='iso'?isCross()?1.06:.37:0
 }
}
function resetView(){configure(arch()?(jaw==='both'?'iso':jaw):isCross()?'top':mode==='long'?'face':'iso')}
function cut(id){
 let [,b,h,l]=spec(id);
 return mode==='long'?offset*b/200:-deep*(deep<0?h:l)/100
}
function align(cam,id){
 Object.assign(cam,{yaw,scale,panX:dx,panY:dy});
 if(arch()){
  const both=jaw==='both',m=isChild(id);
  cam.pitch=pitch;cam.mid=0;
  if(both){
   // Keep the asymmetric dental arch centred in the default oblique view.
   const k=Math.min(cam.canvas.clientHeight/(gum?(m?46:63):(m?61:84)),cam.canvas.clientWidth/(m?66:97));
   cam.panX-=Math.sin(2*yaw)*k*scale*(m?3.1:7.6)
  }cam.width=both?(m?66:97):(m?59:84);
  cam.span=both?(gum?(m?46:63):(m?61:84))+(gap-8)*.88:(m?44:69);
  if(both&&Math.abs(Math.sin(pitch))>.3)cam.span+=Math.abs(Math.sin(2*pitch))*(m?16:33);
  return
 }
 const m=pair()?[A,B]:[id];
 cam.pitch=pitch*sign(id);
 if(pair()&&['mesial','distal'].includes(view))cam.yaw*=side(A)*side(id);
 const vert=Math.abs(Math.cos(pitch)),flat=Math.abs(Math.sin(pitch)),diag=Math.abs(Math.sin(yaw*2));
 const size=m.map(k=>{
  const [w,b,h,l]=spec(k);
  let d=isCross()?l+cut(k):l+h;
  return [Math.max(w,b)*(1.48+diag*.1)+(pair()?1.3:0),Math.max(vert*d+flat*Math.max(b,w)*.92,Math.max(w,b)*.82)*(pair()?1.31:1.19)]
 });
 let [,,h,l]=spec(id);
 cam.mid=sign(id)*((isCross()?cut(id):h)-l)/2;
 cam.width=Math.max(...size.map(s=>s[0]));cam.span=Math.max(...size.map(s=>s[1]));
 if(pair()){cam.panY+=8;if(cam.canvas.clientHeight<240)cam.span*=1.23}
}
function mark(cam,x,y,text,el,shift,across=false){
 let w=cam.canvas.clientWidth,h=cam.canvas.clientHeight;
 if(!Number.isFinite(x)||x<0||x>w||y<0||y>h)return;
 let r=across?Math.min(100,w*.25):Math.min(39,w*.17);
 const ex=across?clamp(x+(x<w/2?1:-1)*w*.315,Math.min(88,w*.25),w-Math.min(88,w*.25)):
 clamp(x+(x<w/2?-1:1)*(w<460?13:42),r+3,w-r-4);
 const ey=clamp(y+(shift||((y>h/2?-1:1)*h*.2)),19,h-19);
 el.innerHTML=`<svg width="100%" height="100%"><path d="M${x} ${y}L${ex} ${ey}" stroke="#fcf2dc" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="3.4" fill="#f27849" stroke="white" stroke-width="1.3"/></svg><div class="tip${across?' annotation':''}" style="left:${ex}px;top:${ey}px">${text}</div>`
}
function pointerToTooth(cam,id,el){
 let x=0,y=0,n=0;
 for(let j=0;j<cam.ids.length;j+=5)if(cam.ids[j]==id){x+=j%cam.w;y+=Math.floor(j/cam.w);n++}
 if(!n)return;
 x/=n*cam.dpr;y/=n*cam.dpr;
 let direction=jaw==='both'?(isTop(id)?-1:1):y<cam.canvas.clientHeight/2?1:-1;
 mark(cam,x,y,`<b>${american&&!isQuiz()?universal(id):id}</b>`,el,direction*clamp(cam.canvas.clientHeight*.24,32,106))
}
function compass(cam){
 const mat=cam.mat;
 const labels=arch()?tr(['L','上','前'],['L','S','A']):[side(subject())>0?'M':'D',isTop(subject())?tr('根','R'):tr('冠','C'),index(subject())<=3?tr('唇','La'):tr('頰','B')];
 $('orient').innerHTML=`<svg viewBox="0 0 72 72" aria-label="${tr('方向指引','Orientation')}">${[0,1,2].map(i=>{
  const x=mat[i],y=-mat[3+i],c=['#ffab86','#abd7c5','#e6f5f4'][i];
  return Math.hypot(x,y)<.58?'':`<path d="M36 36l${x*20} ${y*20}" stroke="${c}" stroke-width="2"/><text x="${36+x*28}" y="${40+y*28}" fill="${c}" text-anchor="middle" font-size="12" font-weight="600">${labels[i]}</text>`
 }).join('')}<circle cx="36" cy="36" r="3" fill="#fff"/></svg>`
}
function projection(id){
 if(!highData[base(id)])return;
 const ray=$('ray'),p=$('plate'),[lo,hi]=toothData(id).coord;
 if(ray.dataset.key!==id+angle){
  ray.dataset.key=id+angle;ray.onload=()=>{if(mode==='film')projection(subject())};
  ray.src='data:image/jpeg;base64,'+highData[base(id)][1][angle];
 }
 ray.style.transform=`scale(${side(id)},${sign(id)})`;
 if(ray.naturalWidth){
  const k=Math.min((p.clientWidth-16)/ray.naturalWidth,(p.clientHeight-38)/ray.naturalHeight);
  ray.parentNode.style.width=ray.naturalWidth*k+'px';ray.parentNode.style.height=ray.naturalHeight*k+'px'
 }
 const t=(hi-cut(id))/(hi-lo);$('hline').style.top=100*(isTop(id)?1-t:t)+'%'
}
// Serve only the high-detail teeth the visitor selects. Both sides share a canonical mesh.
const highData=Object.create(null),pendingTeeth=new Set(),failedTeeth=new Set();
function requestTooth(key){
 if(highData[key]||pendingTeeth.has(key)||failedTeeth.has(key))return;
 pendingTeeth.add(key);
 const script=document.createElement('script');
 script.async=true;
 script.src='layer-'+key+'.js';
 script.onload=script.onerror=()=>{
  pendingTeeth.delete(key);
  if(!highData[key])failedTeeth.add(key);
  script.remove();requestDraw();
 };
 document.head.append(script)
}
function hasGeometry(){
 const panel=$('waiting');
 const wanted=arch()?[]:(pair()?[A,B]:[subject()]).map(base);
 const missing=wanted.filter(k=>!highData[k]);
 if(!missing.length){panel.hidden=true;return true}
 panel.hidden=false;
 missing.forEach(requestTooth);
 if(missing.some(k=>failedTeeth.has(k))){
  panel.innerHTML=`<span>${tr('牙體資料載入中斷','Could not load this tooth')}</span><button id="retryLayer">${tr('重試','Retry')}</button>`;
  $('retryLayer').onclick=()=>{missing.forEach(k=>failedTeeth.delete(k));requestDraw()};
 }else panel.innerHTML=`<span>${tr('正在載入單牙細節…','Loading tooth details…')}</span>`;
 return false
}
function draw(fast=false){
 if(!hasGeometry())return;
 const id=subject();
 for(let i=0;i<(pair()?2:1);i++){
  const cam=cams[i],el=$(i?'callB':'callA'),n=i?B:id;
  if(!cam.canvas.clientWidth||!cam.canvas.clientHeight)continue;
  align(cam,n);el.innerHTML='';
  if(arch()){
   const selected=isQuiz()&&cur().choice===undefined?null:id;
   cam.arch(codes.filter(visible),selected,isQuiz()||gum,jaw==='both'?gap:0,fast);
   if(selected&&!fast)pointerToTooth(cam,selected,el)
  }else if(isQuiz()&&mode==='film'&&!cur().reveal){
   cam.ctx.clearRect(0,0,cam.canvas.width,cam.canvas.height);
   el.innerHTML=`<div class="tip" style="left:50%;top:50%">${tr('先看右圖','Check the X-ray')}<span>${tr('作答後核對切面','Then verify the section')}</span></div>`
  }else{
   cam.draw(n,mode==='film'?'cross':mode,cut(n),fast);cam.finish();
   if(pair())el.innerHTML=`<div class="tag"><b>${'AB'[i]} · ${n}</b><span class="tagName">${short(n)}</span></div>`;
   else if(focused){
    const u=data(n).feature,[x,y]=cam.project(world(n,keyPoints[base(n)]));
    mark(cam,x,y,u[0],el,(y>cam.canvas.clientHeight/2?-1:1)*cam.canvas.clientHeight*.235,true);
   }
   else if(tapped&&!fast){let [x,y]=cam.project(tapped.xyz);mark(cam,x,y,tapped.label,el,0,true)}
  }
 }
 if(mode==='film')projection(id);
 if(cams[0].mat&&!pair()&&mode!=='film')compass(cams[0]);else $('orient').innerHTML='';
}
function requestDraw(quick=false){
 cancelAnimationFrame(frame);clearTimeout(delay);
 frame=requestAnimationFrame(()=>draw(quick));if(quick)delay=setTimeout(()=>requestDraw(),135)
}
function thumb(){
 if(!$('thumb')||!$('thumb').clientWidth)return;
 let cam=new Stage($('thumb')),[w,b,h,l]=spec(A);
 Object.assign(cam,{yaw:-.55*side(A),pitch:.39*sign(A),width:Math.max(w,b)*1.52,span:(h+l)*1.23,mid:sign(A)*(h-l)/2});
 if(highData[base(A)])cam.draw(A,'outer',0);
 else{
  const lr=side(A),ud=sign(A);
  cam.begin(false);cam.shift=0;cam.occlusalSign=ud;cam.code=-1;
  cam.geometry=[orient(decode(toothData(A).low),[lr,0,0,0,ud,0,0,0,1],[0,0,0])];
  cam.layer(0,-1,0)
 }
 cam.finish()
}
function refresh(top=false){
 document.body.dataset.tab=tab;
 all('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
 if(tab==='single')studied.add(A);
 toolsBar();renderChart();
 $('readout').innerHTML=(isQuiz()?testInfo:pair()?pairInfo:arch()?archInfo:singleInfo)()+
 `<div class="block"><p class="subtle">${tr('教學模型 · 待牙醫教師複核<br>僅供形態學習，不供診斷或治療規劃。','Teaching model · Dental faculty review pending<br>For anatomy study only. Unsuitable for diagnosis or treatment planning.')}</p>${btn('info','sources',tr('來源與限制 ','Sources and limitations ')+icon('book'),undefined,'link')}</div>`;
 if(top)scrollTo(0,0);
 thumb();requestDraw()
}


function go(t){
 tab=t;mode='outer';jaw='both';angle=0;deep=58;offset=0;milk=isChild(A);notify('');
 if(t==='quiz'){start(false);return}
 if(pair()){B=similar(A);slot=1;milk=isChild(B)}
 resetView();refresh(true)
}
function select(id,fromArch=false){
 if(!codes.includes(id))return;
 milk=isChild(id);
 if(pair()){
  if(id===(slot?A:B))[A,B]=[B,A];else if(slot)B=id;else A=id;
 }else A=id;
 if(arch()){
  if(jaw!=='both'&&!visible(A))configure(isTop(A)?'up':'down');
  else if(!fromArch&&jaw==='both')configure(index(A)>3?isRight(A)?'right':'left':'face')
 }else if(view)configure(view);else resetView();
 tapped=null;focused=false;refresh()
}
function world(id,[x,y,z]){return [x*side(id),y*sign(id),z]}
function tubeLinks(){
 if(!isCross()&&mode!=='pulp')return '';
 return '<div class="jumps"><span>'+tr('根長 58% 定位','At 58% of root length')+'</span>'+Object.keys(canalPoints[base(A)]).map(k=>btn('canal',k,k==='C'?tr('主根管','Main canal'):k,false)).join('')+'</div>'
}
function showCanal(k){
 if(mode==='pulp')mode='cross';
 deep=58;configure('top');refresh();
 const [zh,eng]=canals[k];
 tapped={xyz:world(A,canalPoints[base(A)][k]),zh,eng,k,about:'由牙頸基準往根尖 58%，正視本例管腔。'};
 showTerm(tapped)
}
const tissueNotes={
 'Pulp chamber':'The coronal pulp space can extend toward the cusps or incisal edge.',
 'Root canal':'Trace the canal toward the root apex. The number, curvature and branching of canals can vary.',
 'Pulp cavity':'At the neck of the tooth, the pulp chamber leads into the root canals.',
 'Enamel':'Enamel covers the anatomical crown. It appears ivory in section.',
 'Root surface':'Cementum is not shown as a separate layer.',
 'Dentin':'The amber tissue surrounds the pulp cavity and forms most of the tooth.',
 'Cervical region':'Look for the junction of the crown and root.',
 'Anatomical crown':'Rotate from the facial to the lingual or palatal side to study the crown contour.',
 'Root':'Trace the root from the neck of the tooth to the apex. Rotate to check for a division.'
};
function showTerm({zh,eng,k,about}){
 tapped.label=tr(zh+'<span lang="en">'+eng+'</span>',eng);
 const desc=k?'The section is 58% of the way from the cervical reference level to the apex.':tissueNotes[eng];
 all('[data-canal]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.canal===k));
 $('detail').innerHTML=tr(`<strong>${zh}</strong>　<span lang="en">${eng}</span><br>${about}`,`<strong>${eng}</strong><br>${desc}`);
 requestDraw();
}

function changeAge(m){
 if(m===milk)return;
 milk=m;
 if(pair()){renderChart();toolsBar();return}
 A=m?'85':'46';B=similar(A);mode='outer';jaw='both';resetView();refresh(true)
}
function revise(v){
 configure(v);toolsBar();requestDraw();
 if(tab==='single')refresh();
 if(arch()&&!isQuiz()){
  if((v==='left'&&isRight(A))||(v==='right'&&!isRight(A)))A=mirror(A);
  if(!visible(A)){let q=+A[0];A=String((q<=4?5:13)-q)+A[1]}
  refresh()
 }
}
function action(k){
 switch(k){
 case 'notation':american=!american;renderChart();requestDraw();break;
 case 'prev':case 'next':{let ids=order(milk);select(ids[(ids.indexOf(A)+(k==='prev'?-1:1)+ids.length)%ids.length]);break}
 case 'gum':gum=!gum;toolsBar();requestDraw();break;
 case 'compare':go('pair');break;
 case 'swap':[A,B]=[B,A];milk=isChild(target());if(view)configure(view);refresh();break;
 case 'focus':mode='outer';configure(data(A).feature[3]);focused=true;refresh(true);break;
 case 'reset':if(arch()&&!isQuiz()){jaw='both';gap=8}resetView();refresh();break;
 case 'in':zoom(1.19);break;
 case 'out':zoom(1/1.19);break;
 case 'advance':notify('');if(quiz.i+1===quiz.questions.length){quiz.end=true;refresh(true)}else{quiz.i++;nextQuestion()}break;
 case 'reveal':cur().reveal=true;refresh();break;
 case 'restart':start(false);break;
 case 'retry':start(true);break
 }
}
function openDialog(d){
 $('picklist').hidden=d!=='picklist';
 if(d==='picklist'){
  $('picklist').innerHTML=[0,1].map(j=>{
   const row=chartRow(milk)[j],n=milk?5:8;
   const title=tr((j?'下顎':'上顎')+(milk?'乳牙':'恆牙'),(j?'Lower':'Upper')+(milk?' primary teeth':' permanent teeth'));
   return '<h3>'+title+'</h3>'+[row.slice(0,n).reverse(),row.slice(-n)].map((ids,i)=>
    '<p>'+tr('患者'+(i?'左':'右')+'側 · 從中線向後','Patient’s '+(i?'left':'right')+' · From the midline back')+'</p><div class="bigteeth">'+ids.map(id=>btn('choose',id,american?universal(id):id,id===target())).join('')+'</div>').join('')
  }).join('')+'<p class="subtle">'+tr('目前使用 '+(american?'Universal':'FDI')+' 編號。選牙後可回到原畫面繼續操作。','Using '+(american?'Universal':'FDI')+' numbering. Select a tooth to return to your current view.')+'</p>'
 }
 $('sources').hidden=d!=='sources';$('guide').hidden=d!=='guide';
 $('heading').querySelector('h2').textContent=d==='sources'?tr('來源與限制','Sources and limitations'):d==='picklist'?tr('放大選牙','Tooth picker'):tr('操作說明','How to use the atlas');
 $('modal').showModal();$('modal').scrollTop=0
}
const guideZH=$('guide').innerHTML,sourcesZH=$('sources').innerHTML;
const guideEN=`<h3>Find the patient’s right and left</h3>
<p>When you face the patient, their right is on your left. The chart stays in that orientation as the model rotates. In FDI notation, the first digit identifies the quadrant. Starting at the patient’s upper right, move to the upper left, lower left and lower right. Permanent quadrants run from 1 to 4, primary quadrants from 5 to 8. The second digit counts teeth from the midline.</p>
<p>Switch to Universal numbering to start at the upper right third molar (1). Follow the upper arch to 16, then the lower arch from the patient’s left (17) to the right (32). Primary teeth follow the same path, from A to T. Tooth IDs in the lessons and quizzes use FDI.</p>
<h3>Three short exercises</h3>
<ol><li>Select 46 on the chart and choose Lower. Count the cusps on 46 and 47. Hide the gums to count the roots.</li><li>Compare 46 and 47 in the crown view. Find the small distal cusp on 46, then compare the cross sections. Try 16 and 26 to see how features on opposite sides mirror each other.</li><li>Compare 85 with 45. Which class of permanent tooth replaces a primary molar? Open Quiz to practice.</li></ol>
<h3>Using the model</h3>
<p>Tap a tooth or its number. Tooth picker opens a larger chart. Drag to rotate, pinch or scroll to zoom, and Shift-drag to pan. With the model focused, use the arrow keys, + or − and Home. Compare rotates both teeth together at the same scale.</p>
<p>The compass for the arches uses L for the patient’s left, S for superior and A for anterior. On a single tooth, M and D mean mesial and distal. R and C point toward the root and crown. La and B refer to the labial and buccal surfaces.</p>
<p>Tap a view again to reset it. Cross sections are positioned relative to root length and show the apical portion. Longitudinal sections look inward from the facial surface. Curved canals may pass out of the section plane. The X-rays are simulated from the same geometry for teaching.</p>
`,sourcesEN=`<h3>What the model shows</h3>
<p>ClassPick created 26 tooth forms and mirrored them across the midline to show 32 permanent and 20 primary teeth in separate dentitions. Each form illustrates one arrangement of cusps, roots and main canals. Primary roots are shown before physiological resorption. Third molars vary considerably.</p>
<p>The gingiva and arches are schematic, with space between teeth and jaws for visibility. The model omits mixed dentition, occlusal contacts, temporomandibular joint movement, alveolar bone and the periodontal ligament. Cementum is not a separate layer. Small branches, isthmuses and fine apical foramina are omitted.</p>
<p>Each simulated X-ray is a contrast-enhanced projection weighted by tissue thickness. It contains no patient image or adjacent teeth. OralXrays-9 inspired the localization exercises. No three-dimensional geometry was derived from panoramic images.</p>
<p>Review by dental faculty is pending. Use this atlas for studying morphology only. It is unsuitable for diagnosis, clinical measurements or treatment planning. Progress stays on this page. Your language choice is stored in this browser when available.</p>
<h3>Downloads and attribution</h3>
<p>The <a href="https://github.com/ClassPick-AI/dental-anatomy-models" target="_blank" rel="noopener noreferrer">ClassPick repository</a> includes GLB models of the 32 permanent teeth, 20 primary teeth and tooth 46. See the <a href="https://github.com/ClassPick-AI/dental-anatomy-models/blob/main/SOURCES.md" target="_blank" rel="noopener noreferrer">full reference list</a> for how we used each source.</p>
<h3>Anatomy, numbering and variation</h3><ol id="bibliography"></ol>
<p>ClassPick created the software, models, projections and icons. The atlas uses the ClassPick mark and system fonts. Third-party meshes, images and patient records are excluded. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">3D models · CC BY 4.0</a></p>
`;
function translateStatic(){
 const t=tr;
 document.title=t('全口牙體解剖｜拾課','3D Dental Anatomy | ClassPick');
 const desc=t('在瀏覽器旋轉 32 顆恆牙與 20 顆乳牙，點選單牙觀察外形、根管與切面，並排比較或遮標練習。','Explore 32 permanent and 20 primary teeth in 3D. Rotate each tooth, compare sections, trace canals and test your knowledge.');
 document.querySelector('meta[name=description]').content=desc;
 document.querySelector('meta[property="og:description"]').content=desc;
 document.querySelector('meta[property="og:title"]').content=document.title;
 const brand=document.querySelector('.brand');
 brand.childNodes[1].nodeValue=t('拾課','ClassPick');
 brand.querySelector('span').textContent=t('牙體解剖','Dental anatomy');
 const labels=t(['全口牙列','單牙解剖','並排比較','辨識練習'],['Full mouth','Single tooth','Compare','Quiz']);
 all('nav button').forEach((b,i)=>b.lastChild.nodeValue=labels[i]);
 const refs=t('來源與限制','Sources and limitations');
 document.querySelector('.help span').textContent=t('來源與限制','Sources');
 for(const [sel,text] of [
   ['nav',t('學習模式','Learning modes')],['.workspace',t('3D 觀察區','3D viewer')],
   ['#a',t('牙列立體模型，方向鍵轉動，按加減鍵縮放，Home 重設','3D dental model. Rotate with arrow keys, zoom with plus and minus, reset with Home.')],
   ['#b',t('第二顆牙的立體模型','Second 3D tooth')],['#views',t('視角','View presets')],
   ['#chart',t('牙位選擇','Tooth chart')],['#readout',t('學習內容','Learning panel')],['#close',t('關閉','Close')],
   ['.help [data-info=sources]',refs],['.help [data-info=guide]',t('操作說明','How to use the atlas')]]){
   const el=document.querySelector(sel);el.setAttribute('aria-label',text);if(el.hasAttribute('title'))el.title=text;
 }
 $('ray').alt=t('單牙模擬投影','Simulated projection of one tooth');
 document.querySelector('#plate span').textContent=t('模擬 X 光','Simulated X-ray');
 $('guide').innerHTML=t(guideZH,guideEN);
 $('sources').innerHTML=t(sourcesZH,sourcesEN);
 $('bibliography').innerHTML=t(citations,citationsEN).map(([n,url,description])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${n}</a><br>${description}</li>`).join('');
}
translateStatic();
window.addEventListener('languagechange-dental',()=>{
 const opened=all('#readout details').map(d=>d.open);
 notify('');translateStatic();refresh();
 if(tapped&&tab==='single')showTerm(tapped);
 all('#readout details').forEach((d,i)=>d.open=!!opened[i]);
});

$('close').onclick=()=>$('modal').close();
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t||t.disabled)return;
 const d=t.dataset;
 if(d.tab)go(d.tab);
 else if(d.id)select(d.id);
 else if(d.choose){$('modal').close();select(d.choose)}
 else if(d.info)openDialog(d.info);
 else if(d.view)revise(d.view);
 else if(d.act)action(d.act);
 else if(d.slot){slot=+d.slot;milk=isChild(target());refresh()}
 else if(d.age)changeAge(!!+d.age);
 else if(d.canal)showCanal(d.canal);
 else if(d.mode){mode=d.mode;deep=58;offset=0;angle=0;resetView();refresh()}
 else if(d.partner){slot=1;select(d.partner);scrollTo(0,0)}
 else if(d.angle){angle=+d.angle;all('[data-angle]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.angle===angle));projection(subject())}
 else if(d.answer)reply(d.answer);
 else if(d.study){A=d.study;go('single')}
});
document.addEventListener('input',e=>{
 let t=e.target;
 if(t.id==='gap')gap=+t.value;
 else if(t.id==='depthRange'){
  if(mode==='long')offset=+t.value;else deep=+t.value;
  $('depth').textContent=depthName();tapped=null;
  if($('detail'))$('detail').textContent=sectionPrompt();
  all('[data-canal]').forEach(el=>el.setAttribute('aria-pressed',false))
 }else return;
 requestDraw(true)
});
function inspect(cam,x,y){
 if(!$('waiting').hidden||!cam.ids)return;
 if(isQuiz()&&(!arch()||quiz.end))return;
 const point=cam.pick(x,y);if(!point||!point[3])return;
 if(arch()){
  const id=String(point[3]);if(isQuiz())reply(id);
  else if(codes.includes(id))select(id,true);return
 }
 if(pair()){slot=cam===cams[1]?1:0;milk=isChild(target());refresh();return}
 const [X,Y,Z,c]=point,j=Y*sign(A);
 if(c===5&&isCross()&&deep===58&&view==='top'){
  let nearest=Object.entries(canalPoints[base(A)]).map(([k,[a,b,c]])=>[k,Math.hypot(a-X*side(A),c-Z)]).sort((x,y)=>x[1]-y[1])[0];
  showCanal(nearest[0]);return
 }
 all('[data-canal]').forEach(el=>el.setAttribute('aria-pressed',false));
 const [zh,eng,about]=c===5?(j>0?['髓室','Pulp chamber','牙冠內的髓腔可向牙尖或切緣方向延伸。']:j< -spec(A)[3]*.26?['根管','Root canal','沿牙根走向根尖。管道的數量、彎曲和分支可因人而異。']:['髓腔','Pulp cavity','牙頸附近的空間由髓室通向根管。']):
 c===3?(j>0?['琺瑯質','Enamel','覆蓋牙冠外表，切面呈象牙白色。']:['牙根表面','Root surface','牙骨質未獨立分層。']):
 c===4?['牙本質','Dentin','琥珀色區域包圍髓腔，構成牙體大部分體積。']:
 Math.abs(j)<.42?['牙頸部','Cervical region','牙冠與牙根交界附近。']:j>0?['牙冠','Anatomical crown','從唇頰側轉到舌顎側，觀察牙冠外形。']:['牙根','Root','從牙頸追到根尖，旋轉模型確認是否分叉。'];
 focused=false;tapped={xyz:[X,Y,Z],zh,eng,about};showTerm(tapped)
}
function zoom(r){scale=clamp(scale*r,.55,4.5);requestDraw(true)}
function rotateBy(h,v){
 yaw+=h;pitch=clamp(pitch+v,-PI/2,PI/2);view='';focused=false;tapped=null;
 all('#views button').forEach(t=>t.setAttribute('aria-pressed',false));requestDraw(true)
}
for(const cam of cams){
 const c=cam.canvas;let ptr=new Map(),moved=false,startX=0,startY=0;
 function distance(){let [a,b]=ptr.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 c.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  c.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  moved=ptr.size>1;startX=e.clientX;startY=e.clientY
 });
 c.addEventListener('pointermove',e=>{
  if(!ptr.has(e.pointerId))return;
  const a=ptr.get(e.pointerId),x=e.clientX,y=e.clientY,dist=ptr.size===2?distance():0;
  if(Math.hypot(x-startX,y-startY)>4)moved=true;
  if(!moved)return;
  ptr.set(e.pointerId,{x,y});
  if(ptr.size===2&&dist>0){zoom(distance()/dist);return}
  if(e.shiftKey){dx+=x-a.x;dy+=y-a.y;requestDraw(true)}
  else rotateBy((a.x-x)*.009,(y-a.y)*.009*(arch()?1:sign(subject())))
 });
 c.addEventListener('pointerup',e=>{
  if(!ptr.has(e.pointerId))return;
  ptr.delete(e.pointerId);
  if(!moved){const box=c.getBoundingClientRect();inspect(cam,e.clientX-box.left,e.clientY-box.top)}
  else requestDraw()
 });
 for(const ev of ['pointercancel','lostpointercapture'])c.addEventListener(ev,e=>ptr.delete(e.pointerId));
 c.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-220,220)*.00165))},{passive:false});
 c.addEventListener('keydown',e=>{
  const m=arch()?1:sign(subject()),r={ArrowLeft:[.17,0],ArrowRight:[-.17,0],ArrowUp:[0,-.17*m],ArrowDown:[0,.17*m]};
  if(r[e.key])rotateBy(...r[e.key]);else if(['=','+','-','Home'].includes(e.key))action(e.key==='Home'?'reset':e.key==='-'?'out':'in');else return;
  e.preventDefault()
 })
}
new ResizeObserver(()=>{thumb();requestDraw()}).observe($('space'));
function launch(){
 const q=new URLSearchParams(location.search),second=q.get('with'),m=q.get('mode'),point=q.get('canal');
 if(codes.includes(second)&&second!==A){
  tab='pair';B=second;milk=isChild(B);slot=1;
  if(['outer','cross','long','pulp'].includes(m))mode=m;
  if(['iso','top','face','back','mesial','distal'].includes(q.get('view')))configure(q.get('view'));else resetView();
  refresh(true)
 }else if(['outer','cross','long','pulp','film'].includes(m)){
  tab='single';mode=m;resetView();refresh(true);
  if(isCross()&&Object.keys(canalPoints[base(A)]).includes(point))showCanal(point);
  if(m==='outer'&&q.get('focus')==='1')action('focus')
 }else go('arch')
}
launch();
window.dentalLoaded=true;

