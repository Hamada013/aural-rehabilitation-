/* «رسالة الأهل» — the message after a session: the goals worked on, what was practised and one activity for home without
   the app. Written from the child's own log of the last session, the lessons' goals (assets/lessons.js) and the parents'
   guides (lessons/<lesson>/guides.js). The therapist can edit it, then sends it by WhatsApp, the share sheet or copy; what
   is sent also shows on the parents' board (SuiteChild.sentHome). On a family's device the same window is only read.
   Opened from the end-of-station window (icon) and from the home page (button). No percentages in the message. */
(()=>{
'use strict';
const S=window.AURAL_STORE,KIT=window.AURAL_KIT,I=window.AURAL_I18N,LESSONS=window.AURAL_LESSONS||[];
if(!S||!KIT||!I)return;
const BASE=new URL('../',document.currentScript.src).href,WINDOW=6*36e5,EN=()=>document.documentElement.lang==='en';
const T=(a,e)=>EN()?e:a,P=(o,k)=>EN()&&o?.[k+'En']?o[k+'En']:o?.[k]||'',esc=KIT.esc;
const theirs=()=>!!window.SuiteChild?.family,allowed=()=>S.therapist()||theirs();
const date=t=>{const d=new Date(t);return`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;};

// The last session: everything played on the day of the newest entry, within six hours of it.
function session(kidId){
 const log=S.log(kidId),end=log.at(-1)?.t;if(!end)return null;
 const plays=log.filter(r=>end-r.t<WINDOW&&new Date(r.t).toDateString()===new Date(end).toDateString()),parts=new Map();
 for(const r of plays){const l=LESSONS.find(x=>x.id===r.l),st=l?.stations.find(s=>s.id===r.s);if(!st)continue;
  const key=`${r.l}|${r.v}|${r.s}`,old=parts.get(key);parts.delete(key);parts.set(key,{l,v:r.v,st,pct:r.pct,first:old?.first??r.t});}
 return parts.size?{end,parts:[...parts.values()]}:null;
}
const today=kidId=>{const s=session(kidId);return s&&new Date(s.end).toDateString()===new Date().toDateString()?s:null;};
// The goals those stations train, newest lesson first, three at most (a parent reads no more than that).
function goals(s,kidId){
 const sets=new Map(),seen=new Set(),out=[]; // taken in turn from each lesson level, so every lesson of the day is there
 for(const p of [...s.parts].reverse())(p.l.goals?.[p.v]?.items||[]).forEach(g=>{
  if(seen.has(g)||(g.stations&&!g.stations.includes(p.st.id)))return;seen.add(g);const k=p.l.id+p.v;sets.set(k,[...(sets.get(k)||[]),{g,done:S.goalStatus(p.l.id,p.v,g,kidId)==='done'}]);});
 for(let i=0;out.length<3&&[...sets.values()].some(x=>x[i]);i++)for(const x of sets.values())if(x[i]&&out.length<3)out.push(x[i]);
 return out;
}
const loading={};
const script=src=>loading[src]||=new Promise((res,rej)=>{const s=document.createElement('script');s.src=BASE+src;s.onload=res;s.onerror=()=>{delete loading[src];s.remove();rej(Error(src));};document.head.append(s);});
async function guideOf(p){
 if(!window.AURAL_GUIDES?.[p.l.id]){if(p.l.id.startsWith('b-')){if(!window.PLAY_DATA)await script('lessons/play-sounds/data.js');await script('lessons/play-sounds/guides.js');}else await script(p.l.href.replace('index.html','guides.js'));}
 return window.AURAL_GUIDES?.[p.l.id]?.[p.st.id]?.[p.v]?.[EN()?'en':'ar']||null;
}
async function compose(kid){
 const s=session(kid.id);if(!s)return'';
 const gs=goals(s,kid.id),hard=[...s.parts].reverse().reduce((a,b)=>b.pct<a.pct?b:a); // home: the part that needs it most
 let g=null;try{g=await guideOf(hard);}catch{}
 const q=x=>EN()?`“${x}”`:`«${x}»`,by=new Map();for(const p of s.parts){const k=P(p.l,'title');by.set(k,[...new Set([...(by.get(k)||[]),P(p.st,'title')])]);}
 const lines=[T('مرحباً،','Hello,'),T(`تدرّبنا اليوم (${date(s.end)}) على الاستماع مع ${kid.name}.`,`Today (${date(s.end)}) we practised listening with ${kid.name}.`)];
 if(gs.length)lines.push('',T(gs.length>1?'الأهداف:':'الهدف:',gs.length>1?'Goals:':'Goal:'),...gs.map(x=>`• ${P(x.g,'text')}${x.done?T(' (تحقّق)',' (achieved)'):''}`));
 lines.push('',T('تدرّبنا على:','We practised:'),...[...by].map(([l,st])=>`• ${l}: ${st.join(T('، ',', '))}`));
 if(g){lines.push('',T('في البيت، من دون التطبيق:','At home, without the app:'),...g.home.slice(0,4).map((x,i)=>`${i+1}. ${x}`));
  if(g.say?.length)lines.push('',T('قولوا مثلاً:','Say, for example:')+' '+g.say.slice(0,2).map(q).join(T('، ',', ')));
  if(g.tip)lines.push('',T('نصيحة:','Tip:')+' '+g.tip);}
 return lines.join('\n');
}

// ---------- the window ----------
let d;
async function open(){
 const kid=S.current();if(!kid||!allowed()||!session(kid.id)||d?.open)return;
 if(!d){d=document.createElement('dialog');d.id='home-message';d.className='sheet home-message';d.setAttribute('aria-labelledby','hm-title');document.body.append(d);
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close();});}
 const text=await compose(kid),read=theirs();
 d.innerHTML=`<div class="sheet-head"><h2 id="hm-title">${read?T('تدريبنا اليوم','Our practice today'):T('رسالة الأهل','Message for the parents')}</h2><button class="icon-button" type="button" data-x aria-label="${T('إغلاق','Close')}">${I.icon('close')}</button></div>
  ${read?`<div class="hm-read">${esc(text)}</div>`:`<textarea aria-label="${T('رسالة الأهل، يمكنك تعديلها قبل الإرسال','Message for the parents; you can edit it before sending')}">${esc(text)}</textarea>
  <div class="hm-actions"><button type="button" class="hm-main" data-wa>${T('واتساب','WhatsApp')}</button>${navigator.share?`<button type="button" data-share>${T('مشاركة','Share')}</button>`:''}<button type="button" data-copy>${T('نسخ','Copy')}</button></div>
  <p class="hm-note" role="status">${T('ما ترسله يظهر أيضاً في لوحة الأهل.','What you send also shows on the parents’ board.')}</p>`}`;
 if(!read){
  const box=d.querySelector('textarea'),note=d.querySelector('.hm-note'),sent=()=>window.SuiteChild?.sentHome?.('aural',kid.id,box.value);
  d.querySelector('[data-wa]').onclick=()=>{sent();window.open(`https://wa.me/?text=${encodeURIComponent(box.value)}`,'_blank','noopener');};
  const share=d.querySelector('[data-share]');if(share)share.onclick=async()=>{try{await navigator.share({text:box.value});sent();}catch(e){if(e.name!=='AbortError')note.textContent=T('تعذّرت المشاركة. انسخ الرسالة.','Could not share. Copy the message.');}};
  d.querySelector('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(box.value);sent();note.textContent=T('تم نسخ الرسالة.','Message copied.');}catch{box.focus();box.select();note.textContent=T('حُدّد النص، يمكنك نسخه الآن.','The text is selected; copy it now.');}};
 }
 d.showModal();
}

// ---------- where it opens from ----------
const css=document.createElement('link');css.rel='stylesheet';css.href=BASE+'assets/home-message.css';document.head.append(css);
const LABEL=()=>theirs()?T('تدريبنا اليوم وماذا نفعل في البيت','Our practice today and what to do at home'):T('رسالة الأهل','Message for the parents');
const row=document.querySelector('#done .done-actions');
if(row){ // a lesson page: an icon where a station ends
 const b=document.createElement('button');b.type='button';b.className='icon-button round';b.id='done-home';b.innerHTML=I.icon('family');b.setAttribute('aria-label',LABEL());b.title=LABEL();b.hidden=!allowed();
 b.onclick=open;row.prepend(b);
 new MutationObserver(()=>{b.hidden=!allowed();}).observe(document.getElementById('done'),{attributes:true,attributeFilter:['open']});
}
const guide=document.getElementById('now-guide');
if(guide){ // the home page: a button while there is a session from today
 const b=document.createElement('button');b.type='button';b.id='home-message-open';b.className='hm-open';b.onclick=open;guide.after(b);
 const draw=()=>{const k=S.current();b.hidden=!(k&&allowed()&&today(k.id));b.textContent=theirs()?T('تدريبنا اليوم','Our practice today'):LABEL();};
 draw();for(const e of ['pageshow','storage','suite-child'])addEventListener(e,()=>setTimeout(draw));
 new MutationObserver(draw).observe(document.getElementById('road'),{childList:true}); // the home page draws again after every change
}
window.AURAL_HOME={session,compose,open};
})();
