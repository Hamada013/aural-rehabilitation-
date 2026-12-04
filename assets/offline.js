/* «تنزيل للعمل بدون إنترنت»: downloads every file in assets/offline-files.js into its own cache (kept across app updates),
   shows progress, and afterwards refreshes only the files whose content hash changed — by itself when the app opens online,
   or when the button is pressed. sw.js answers from the newest copy (its own cache first, then this one). */
(()=>{
'use strict';
const L=window.AURAL_OFFLINE;if(!L||!('caches' in window))return;
const SCOPE=new URL('./',location.href).pathname,CACHE='aural-offline:'+SCOPE,KEY='aural:offline:'+SCOPE;
const EN=()=>document.documentElement.lang==='en',T=(a,e)=>EN()?e:a;
const num=n=>EN()?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mb=b=>b<1048576?num(Math.max(1,Math.round(b/1024)))+T(' ك.ب',' KB'):num((b/1048576).toFixed(1))+T(' م.ب',' MB');
const files=n=>EN()?`${n} new or changed file${n>1?'s':''}`:n===1?'ملف واحد جديد أو معدّل':n===2?'ملفان جديدان أو معدّلان':n<=10?`${num(n)} ملفات جديدة أو معدّلة`:`${num(n)} ملفاً جديداً أو معدّلاً`;
const saved=()=>{try{return JSON.parse(localStorage.getItem(KEY))||null;}catch{return null;}};
const save=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));}catch{}};
// files to fetch: missing or changed since the last download
const todo=()=>{const s=saved()?.hash||{};return L.files.filter(([f,h])=>s[f]!==h);};
let busy=false;
async function run(btn,quiet){
 if(busy||!navigator.onLine){if(!navigator.onLine&&!quiet)paint(btn,'offline');return;}
 busy=true;const list=todo(),c=await caches.open(CACHE),s=saved()||{hash:{}},total=list.reduce((a,x)=>a+x[2],0);let got=0,failed=0;
 if(!quiet)paint(btn,'busy',0);
 for(let i=0;i<list.length;i+=6){
  await Promise.all(list.slice(i,i+6).map(async([f,h,b])=>{
   try{const url=new URL(f,location.href).href,r=await fetch(url,{cache:'reload'});if(!r.ok)throw 0;await c.put(url,r);s.hash[f]=h;}catch{failed++;}
   got+=b;if(!quiet)paint(btn,'busy',total?got/total:1);}));
  save({...s,id:L.id,t:Date.now()});
 }
 // forget files that are no longer part of the app
 const keep=new Set(L.files.map(x=>new URL(x[0],location.href).href));for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r);
 for(const f of Object.keys(s.hash))if(!L.files.some(x=>x[0]===f))delete s.hash[f];save({...s,id:L.id,t:Date.now()});
 busy=false;paint(btn,failed?'part':'done');return failed;
}
function state(){const s=saved();if(!s)return'none';return todo().length?'update':'done';}
function paint(btn,st=state(),p=0){
 if(!btn)return;const left=todo(),size=left.reduce((a,x)=>a+x[2],0);
 const txt={none:[T('تنزيل التطبيق للعمل بدون إنترنت','Download for offline use'),T('كل الدروس والتسجيلات','All lessons and recordings')+' · '+mb(L.bytes)],
  update:[T('تحديث النسخة المنزّلة','Update the offline copy'),files(left.length)+' · '+mb(size)],
  done:[T('التطبيق منزّل ويعمل بدون إنترنت','Downloaded: works offline'),T('محدَّث · اضغط للتحقّق من التحديثات','Up to date · tap to check again')],
  busy:[T('جارٍ التنزيل…','Downloading…'),num(Math.round(p*100))+'%'],
  part:[T('لم تُنزَّل بعض الملفات','Some files did not download'),T('اضغط لإعادة المحاولة','Tap to try again')],
  offline:[T('لا يوجد اتصال بالإنترنت','No internet connection'),T('اتصل ثم اضغط مرة أخرى','Connect, then tap again')]}[st];
 btn.dataset.state=st;btn.style.setProperty('--p',st==='busy'?p:st==='done'?1:0);
 btn.querySelector('b').textContent=txt[0];btn.querySelector('small').textContent=txt[1];
}
function mount(){
 const links=document.querySelector('#menu .menu-links'),lang=links?.querySelector('[data-lang-toggle]');if(!links||document.getElementById('offline-get'))return;
 const b=document.createElement('button');b.type='button';b.id='offline-get';b.className='offline-get';
 b.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg><span><b></b><small></small></span><i class="offline-bar" aria-hidden="true"></i>';
 lang.after(b);b.addEventListener('click',()=>run(b));paint(b);
 document.getElementById('menu')?.addEventListener('toggle',()=>{if(!busy)paint(b);});
 new MutationObserver(()=>{if(!busy)paint(b);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 // after an update (e.g. new recordings) refresh the downloaded copy by itself
 if(saved()&&todo().length&&navigator.onLine)setTimeout(()=>run(b,true),4000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
window.AURAL_OFFLINE_RUN=()=>run(document.getElementById('offline-get'));
})();
