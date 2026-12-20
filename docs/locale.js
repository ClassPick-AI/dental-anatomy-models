/* Language is local to this atlas. Shared links can override the device preference. */
(() => {
  'use strict';
  const key='classpick.dental.language';
  function preference() {
    const param=new URL(location.href).searchParams.get('lang') || '';
    if(/^en(?:-|$)/i.test(param))return true;
    if(/^zh(?:-|$)/i.test(param))return false;
    try {
      const saved=localStorage.getItem(key);
      if (saved==='en'||saved==='zh-Hant')return saved==='en';
    }catch{}
    return !/^zh(?:-|$)/i.test(navigator.language || 'zh-Hant');
  }
  let english=preference();
  const lang=()=>english?'en':'zh-Hant';
  const update=()=>{
    document.documentElement.lang=english?'en':'zh-Hant-TW';
    const button=document.getElementById('language');
    if (!button)return;
    button.textContent=english?'繁中':'English';
    button.lang=english?'zh-Hant':'en';
    button.title=english?'切換為繁體中文':'Switch to English';
    button.setAttribute('aria-label',button.title);
  };
  window.Locale=Object.freeze({
    get en(){return english},
    t:(zh,en)=>english?en:zh,
    url(path) {
      const u=new URL(path,location.href);
      u.searchParams.set('lang',lang());
      return u.href;
    },
    bind(fn) {
      window.addEventListener('languagechange-dental',()=>fn());
      fn();
    }
  });
  function change(){
    english=!english;
    try{localStorage.setItem(key,lang())}catch{}
    try{history.replaceState(history.state,'',Locale.url(location.href))}catch{}
    update();
    window.dispatchEvent(new Event('languagechange-dental'));
  }
  function setup(){
    update();
    document.getElementById('language')?.addEventListener('click',change);
  }
  update();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();
