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
const base=id=>String(positions[id].base),data=id=>notes[base(id)],spec=id=>toothData(id).s;
const side=id=>isRight(id)?1:-1,sign=id=>isTop(id)?-1:1,index=id=>Number(id[1]);
const names=['','正中門齒','側門齒','犬齒','第一小臼齒','第二小臼齒','第一大臼齒','第二大臼齒','第三大臼齒','正中乳門齒','乳側門齒','乳犬齒','第一乳臼齒','第二乳臼齒'];
const english=['','central incisor','lateral incisor','canine','first premolar','second premolar','first molar','second molar','third molar','central incisor','lateral incisor','canine','first molar','second molar'];
const nn=id=>index(id)+(isChild(id)?8:0),short=id=>names[nn(id)],quad=id=>(isRight(id)?'右':'左')+(isTop(id)?'上':'下');
const nameOf=id=>quad(id)+short(id),en=id=>(isTop(id)?'Maxillary ':'Mandibular ')+(isRight(id)?'right ':'left ')+(isChild(id)?'primary ':'')+english[nn(id)];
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
const deepLink=()=>`<a class="btn blocklink" href="case46.html">${icon('film')}46 專題 · 從 X 光追到根管 ${icon('arrow')}</a>`;
function notify(t){
 clearTimeout(ttl);$('toasts').textContent=t;ttl=setTimeout(()=>$('toasts').textContent='',2350)
}
function renderChart(){
 $('chart').hidden=isQuiz();if(isQuiz()){$('chart').innerHTML='';return}
 $('chart').innerHTML=`<div class="keyline"><span>R　患者右側</span><div class="charttools"><button data-act="notation" title="切換編碼">${american?'Universal':'FDI 牙位圖'} ${icon('swap')}</button><button data-info="picklist">放大選牙</button></div><span>患者左側　L</span></div>
 <div class="numbers" style="--n:${milk?5:8}">${chartRow(milk).flat().map(id=>id?
 `<button data-id="${id}" aria-label="FDI ${id} ${nameOf(id)}" title="${id}　${nameOf(id)}" class="${pair()&&id===B?'secondary ':''}${studied.has(id)?'done':''}" ${flag(id===A)}>${american?universal(id):id}</button>`:'<span class="bar"></span>').join('')}</div>`;
}
function toolsBar(){
 $('cellB').hidden=!pair();$('plate').hidden=mode!=='film';
 const age=`<div class="tabs">${btn('age',0,'恆牙 <b>32</b>',!milk)}${btn('age',1,'乳牙 <b>20</b>',milk)}</div>`;
 $('toolrow').innerHTML=isQuiz()?`<div class="tools">辨識練習　<b>${quiz.i+1} / ${quiz.questions.length}</b></div><div class="tools">${isChild(subject())?'乳牙':'恆牙'} · ${({loc:'牙弓定位',shape:'外形辨識',count:'橫切辨識',film:'投影核對',succ:'乳恆替換'})[cur().type]}</div>`:
 age+(arch()?btn('act','gum',icon(gum?'eye':'hide')+(gum?'隱藏牙齦':'顯示牙齦'),undefined,'ghost'):pair()?`<div class="tools">正在選 <b>${slot?'B':'A'}</b> · 同步旋轉</div>`:`<div class="tools"><b>${A}</b> ${nameOf(A)}</div>`);
 let presets=arch()?{iso:'立體',face:'正面',right:'右側',left:'左側',up:'上顎',down:'下顎'}:{iso:'立體',face:index(subject())<=3?'唇側':'頰側',back:isTop(subject())?'顎側':'舌側',mesial:'近心',distal:'遠心',top:index(subject())<=3?'切端':'咬合'};
 if(pair())presets={iso:'立體',face:'唇頰',back:'舌顎',mesial:'近心',distal:'遠心',top:'冠端'};
 if(isQuiz()&&arch())presets={[jaw]:jaw==='up'?'上顎':'下顎'};
 if(isCross())presets={top:'正視切面',iso:'立體',face:'唇頰側',back:'舌顎側'};
 $('views').innerHTML=Object.entries(presets).map(([k,t])=>btn('view',k,t,view===k)).join('');
 $('zoom').innerHTML=tool('act','in','plus','放大')+tool('act','out','minus','縮小')+tool('act','reset','home','重設視角');
}
function heading(id){
 return `<div class="split"><div class="meta"><span class="code">FDI ${id}</span>Universal ${universal(id)}</div><div class="navbtns">${tool('act','prev','left','前一顆')+tool('act','next','right','下一顆')}</div></div>
 <h1>${nameOf(id)}${index(id)===8?' (智齒)':''}</h1><div class="english" lang="en">${en(id)}</div>`
}
function hero(id){
 let [,,,,r,c]=spec(id);
 return `<div class="hero"><div class="thumb"><button data-tab="single" aria-label="放大${nameOf(id)}"><canvas id="thumb"></canvas></button></div><div class="facts">
 ${[['牙冠',nCusp(id)?nCusp(id)+' 個主尖':'切緣'],['牙根',r+' 根'],['主根管',c+' 條']].map(([l,v])=>`<div class="fact">${l}<b>${v}</b></div>`).join('')}</div></div>`
}
function archInfo(){
 return heading(A)+hero(A)+btn('tab','single',icon('tooth')+'單牙解剖 '+icon('arrow'),undefined,'mainbtn')+
 btn('act','compare',icon('pair')+'比較 '+A+' 與 '+similar(A),undefined,'minor')+
 `<div class="block"><h2>先看哪裡？</h2><p>${data(A).look}</p><p class="subtle">數量為這顆原創模型的配置，個體可有差異。</p></div>
 <div class="block"><h3>全口觀察</h3>${jaw==='both'?`<label class="gap">小開口<input id="gap" type="range" min="2" max="23" value="${gap}" aria-label="上下顎展示間距">大開口</label>`:''}
 <p class="subtle">拖曳旋轉，點選牙齒或圖上的編號。牙齦與牙間距為教學示意，無法判讀咬合接觸。${milk?'乳牙呈現完整牙根。':''}</p></div>${deepLink()}`
}
function layers(){
 const opts={outer:'外形',long:'縱切',cross:'橫切',pulp:'髓腔'};if(!pair())opts.film='X 光';
 return `<div class="lay" style="grid-template-columns:repeat(${Object.keys(opts).length},1fr)">${Object.entries(opts).map(([k,t])=>btn('mode',k,icon(k==='outer'?'tooth':k)+t,mode===k)).join('')}</div>`+slider()+
 (mode==='outer'?'':`<div class="legend">${(mode==='pulp'?[['#b63229','髓腔與根管']]:[['#fff8de','琺瑯質'],['#efb05c','牙本質'],['#ac2628','髓腔']]).map(([c,l])=>`<span><b style="background:${c}"></b>${l}</span>`).join('')}</div>`)
}
function depthName(){
 return mode==='long'?(offset===0?'中央':(offset>0?'偏唇頰側 ':'偏舌顎側 ')+Math.abs(offset)+'%'):(deep<0?'向牙冠 '+-deep+'%':deep===0?'牙頸基準':'向根尖 '+deep+'%')
}
function slider(){
 if(!isCross()&&mode!=='long')return '';
 let l=mode==='long';
 return `<div class="split"><h3>${l?'縱切位置':'橫切位置'}</h3><span id="depth" class="subtle">${depthName()}</span></div>
 <label class="gap">${l?'舌顎':'牙冠'}<input type="range" id="depthRange" min="-82" max="85" aria-label="切面位置" value="${l?offset:deep}">${l?'唇頰':'根尖'}</label>`
}
function angleButtons(){return `<div class="tabs light">${btn('angle',0,'正投影',!angle)+btn('angle',1,'斜投影 27°',!!angle)}</div>`}
function singleInfo(){
 const {look,feature:f,vary}=data(A);
 return heading(A)+layers()+tubeLinks()+
 (mode==='film'?angleButtons()+`<p class="subtle">虛線與左圖橫切位置相同。切換投影，看看重疊的管影能否分開。此圖是同模型的模擬投影，沒有使用病人影像。</p>`:'')+
 `<div id="detail" class="inlineinfo" role="status">${mode==='outer'?'點牙冠或牙根，查看中英文名稱。':mode==='pulp'?'點紅色髓腔，區分髓室和根管。':'點切面辨認組織。彎曲根管不一定全在同一切面。'}</div>
 <div class="block"><h2>${f[0]}</h2><div class="english" lang="en">${f[1]}</div><p>${f[2]}</p>${btn('act','focus',icon('focus')+'定位到特徵視角',undefined,'link')}</div>
 <div class="note"><strong>本例 · ${spec(A)[4]} 根 / ${spec(A)[5]} 條主根管</strong>${vary}</div>
 ${btn('act','compare',icon('pair')+'和 '+similar(A)+' 並排看',undefined,'minor')}${A==='46'?deepLink():''}
 <div class="block"><h3>外形辨識</h3><p>${look}</p><p class="subtle">綠點標記本次已開啟的牙位。</p></div>`
}
function pairInfo(){
 const m=nextGen(A);
 const tip=B===mirror(A)?'左右同名牙由同一牙型鏡射。從唇頰側找出朝中線的近心面，再切到冠端看輪廓反轉。':
 B===m?('同一象限的 '+(isChild(A)?A:B)+' 由 '+(isChild(A)?B:A)+' 接替。'+(index(A)>3?'乳臼齒的後繼牙是恆小臼齒。恆大臼齒在乳牙列後方萌發。':'觀察乳牙與恆牙的牙冠比例，乳牙模型保留未吸收的牙根。')):
 B===similar(A)?data(A).compare:A===similar(B)?data(B).compare:'兩顆使用相同比例。先比較牙冠輪廓，再換到髓腔看根管走向。';
 return `<div class="split"><h1 style="margin:0">並排比較</h1>${btn('act','swap',icon('swap')+'互換',undefined,'link')}</div><div class="pairsel">${[A,B].map((id,i)=>btn('slot',i,`<span class="paircode">${'AB'[i]}　${id}</span>${nameOf(id)}`,i===slot)).join('')}</div>
 <p class="subtle">先選 A 或 B，再點牙位圖換牙。兩顆等比例顯示。</p>${layers()}<div class="note">${tip}</div>
 ${[A,B].map(id=>`<div class="pairinfo"><h3>${id}　${short(id)} · ${spec(id)[4]} 根 ${spec(id)[5]} 管</h3><span lang="en">${en(id)}</span>${data(id).look}</div>`).join('')}
 <div class="block"><h3>以 ${A} 為基準</h3>${[[similar(A),'相似牙'],[mirror(A),'對側同名牙'],[m,'乳恆替換']].filter(a=>a[0]).map(([id,l])=>btn('partner',id,l+'　'+A+' / '+id,undefined,'minor')).join('')}</div>`
}

function shuffle(list){let a=[...list];for(let n=a.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}return a}
function question(id,type){
 const opts=codes.filter(n=>isChild(n)===isChild(id)&&isTop(id)===isTop(n)&&n!==id);
 let q={id,type},d=index(id),r=spec(id)[5],truth=id;
 if(type==='loc'){
  q.text='點出'+nameOf(id);q.hint='直接點牙弓，或選出 FDI 編號。患者右側在正視圖的左邊。';
  q.choices=shuffle([id,...shuffle(opts).slice(0,3)]);q.explain=`${id} 是${nameOf(id)}。從患者${quad(id)}的中線往後數第 ${d} 顆。`
 }else if(type==='shape'){
  q.text='這是哪一顆'+(isTop(id)?'上顎':'下顎')+(isChild(id)?'乳牙':'恆牙')+'？';q.hint='轉動模型，比較切緣、牙尖、輪廓與牙根。';
  truth=short(id);q.choices=shuffle([truth,...shuffle(opts.filter(n=>n[0]===id[0])).slice(0,3).map(short)]);q.explain=nameOf(id)+' ('+id+')。'+data(id).look
 }else if(type==='succ'){
  q.text='哪顆恆牙接替 '+id+'？';q.hint=nameOf(id)+'，請用 FDI 編號作答。';
  truth=nextGen(id);q.choices=shuffle([truth,...shuffle(codes.filter(n=>n[0]===truth[0]&&n!==truth)).slice(0,3)]);
  q.explain=nameOf(id)+'由'+nameOf(truth)+' ('+truth+') 接替。恆大臼齒在乳牙列後方萌發。'
 }else{
  const film=type==='film';q.text=film?'預測虛線處有幾條主根管？':'這個切面有幾條主根管？';
  q.hint=film?'先比對兩個角度的模擬 X 光。可選擇顯示橫切面再作答，投影本身未必能確定數量。':'看根長 58% 處的紅色區域。只計這個模型的管腔。';
  truth=r+' 條';q.choices=seq(4).map(n=>n+' 條');q.explain=`${nameOf(id)} (${id}) 在這個切面可見 ${r} 條主根管。${film?'不同深度的管道投影可重疊，需回到橫切面確認。':''}${data(id).vary}`
 }
 q.truth=truth;return q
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
 const sum=`<div class="split"><span class="code">${quiz.i+1} / ${n}</span><span class="meta">答對 ${score} 題</span></div>
 <div class="tally">${quiz.questions.map((a,i)=>`<b class="${a.choice!==undefined?a.pass?'pass':'fail':i===quiz.i?'now':''}"></b>`).join('')}</div>`;
 if(quiz.end)return sum+`<h1 class="quiztitle">${score===n?'全部答對':'回到模型找線索'}</h1><p>${score===n?'換一套齒列，看看你能否辨認更多牙型。':'展開答錯的題目，核對解剖特徵後再試一次。'}</p>`+
 (score<n?btn('act','retry','重練錯題',undefined,'mainbtn'):'')+btn('act','restart','再抽五題',undefined,'minor')+
 quiz.questions.map(t=>`<details class="note ${t.pass?'':'miss'}"><summary>${t.pass?'答對':'再看一次'}　${t.text}</summary><p>${t.explain}</p>${btn('study',t.id,'看 '+t.id+' 的單牙解剖 '+icon('arrow'),undefined,'link')}</details>`).join('');
 return sum+`<h1 class="quiztitle">${q.text}</h1><p>${q.hint}</p>`+
 (q.type==='film'?angleButtons()+(done||q.reveal?'':btn('act','reveal','顯示橫切面',undefined,'link')):'')+
 `<div class="answers">${q.choices.map((v,i)=>`<button data-answer="${v}" ${done?'disabled':''} class="${done?v===q.truth?'correct':v===q.choice?'wrong':'':''}"><b>${'ABCD'[i]}</b>${v}</button>`).join('')}</div>`+
 (done?`<div role="status" class="note ${q.pass?'':'miss'}"><strong>${q.pass?'答對了':'你選了 '+q.choice+'，答案是 '+q.truth}</strong>${q.explain}</div>`+btn('act','advance',quiz.i+1===n?'看練習結果':'下一題 '+icon('arrow'),undefined,'mainbtn'):'')
}
function reply(v){
 if(!isQuiz()||cur().choice!==undefined)return;
 const q=cur();q.choice=v;q.pass=v===q.truth;q.reveal=true;resetView();refresh();notify(q.pass?'答對了':'答案是 '+q.truth)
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
 el.innerHTML=`<svg width="100%" height="100%"><path d="M${x} ${y}L${ex} ${ey}" stroke="#fcf2dc" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="3.4" fill="#f27849" stroke="white" stroke-width="1.3"/></svg><div class="tip" style="left:${ex}px;top:${ey}px">${text}</div>`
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
 const labels=arch()?['L','上','前']:[side(subject())>0?'M':'D',isTop(subject())?'根':'冠',index(subject())<=3?'唇':'頰'];
 $('orient').innerHTML=`<svg viewBox="0 0 72 72" aria-label="方向指引">${[0,1,2].map(i=>{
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
  panel.innerHTML='<span>牙體資料載入中斷</span><button id="retryLayer">重試</button>';
  $('retryLayer').onclick=()=>{missing.forEach(k=>failedTeeth.delete(k));requestDraw()};
 }else panel.innerHTML='<span>正在載入單牙細節…</span>';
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
   el.innerHTML='<div class="tip" style="left:50%;top:50%">先看右圖<span>作答後核對切面</span></div>'
  }else{
   cam.draw(n,mode==='film'?'cross':mode,cut(n),fast);cam.finish();
   if(pair())el.innerHTML=`<div class="tag"><b>${'AB'[i]} · ${n}</b>${short(n)}</div>`;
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
 `<div class="block"><p class="subtle">教學模型 · 待牙醫教師複核<br>僅供形態學習，不供診斷或治療規劃。</p>${btn('info','sources','來源與限制 '+icon('book'),undefined,'link')}</div>`;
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
 return '<div class="jumps"><span>根長 58% 定位</span>'+Object.keys(canalPoints[base(A)]).map(k=>btn('canal',k,k==='C'?'主根管':k,false)).join('')+'</div>'
}
function showCanal(k){
 if(mode==='pulp')mode='cross';
 deep=58;configure('top');refresh();
 const [zh,eng]=canals[k],pt=world(A,canalPoints[base(A)][k]);
 tapped={xyz:pt,label:zh+'<span>'+eng+'</span>'};
 all('[data-canal]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.canal===k));
 $('detail').innerHTML='<strong>'+zh+'</strong>　<span lang="en">'+eng+'</span><br>由牙頸基準往根尖 58%，正視本例管腔。'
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
   return '<h3>'+(j?'下顎':'上顎')+(milk?'乳牙':'恆牙')+'</h3>'+[row.slice(0,n).reverse(),row.slice(-n)].map((ids,i)=>
    '<p>患者'+(i?'左':'右')+'側 · 從中線向後</p><div class="bigteeth">'+ids.map(id=>btn('choose',id,american?universal(id):id,id===target())).join('')+'</div>').join('')
  }).join('')+'<p class="subtle">目前使用 '+(american?'Universal':'FDI')+' 編號。選牙後可回到原畫面繼續操作。</p>'
 }

 $('sources').hidden=d!=='sources';$('guide').hidden=d!=='guide';
 $('heading').querySelector('h2').textContent=d==='sources'?'來源與限制':d==='picklist'?'放大選牙':'操作說明';
 $('modal').showModal();$('modal').scrollTop=0
}
$('bibliography').innerHTML=citations.map(([n,url,description])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${n}</a><br>${description}</li>`).join('');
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
  if($('detail'))$('detail').textContent='點切面辨認組織。彎曲根管不一定全在同一切面。';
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
 focused=false;tapped={xyz:[X,Y,Z],label:`${zh}<span>${eng}</span>`};
 $('detail').innerHTML=`<strong>${zh}</strong>　<span lang="en">${eng}</span><br>${about}`;requestDraw()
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

