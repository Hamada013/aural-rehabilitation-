'use strict';
// Dashboard: a road map of lessons for the kid playing, a side list of everything, kid profiles, a progress report
// (print / save as PDF / share, in Arabic or English) and an info sheet with the therapist's contact.
// Lessons come from assets/lessons.js, kids and progress from assets/store.js, words from assets/i18n.js.
(()=>{
/* Therapist contact: shown on the dashboard only (info sheet and report). whatsapp: international number, digits only. */
const CONTACT={name:'أحمد غانم',nameEn:'Ahmad Ghanem',title:'أخصائي النطق واللغة',titleEn:'Speech and Language Pathologist',place:'اللاذقية، سوريا',placeEn:'Latakia, Syria',email:'slp.ahmadghanem@gmail.com',whatsapp:'963988451245'};
/* Therapist mode code: a light lock so kids don't switch it on by accident (not a security measure — it lives in this file). */
const THERAPIST_CODE='013';
const SOON=2; // locked "coming soon" stops after the last lesson
const X=[.5,.8,.5,.2]; // where each stop sits across the road, repeating

const LESSONS=window.AURAL_LESSONS||[],
 LV=x=>{const l=typeof x==='string'?(window.AURAL_LESSONS||[]).find(y=>y.id===x):x;return Array.from({length:l?.levels||3},(_,i)=>i+1);},
 I=window.AURAL_I18N,S=window.AURAL_STORE,t=I.t,n=I.num,P=I.pick,EN=I.lang==='en';
const LEVELS_ALL=()=>LESSONS.reduce((a,l)=>a+LV(l).length,0);
const HEAD=girl=>`<svg viewBox="0 0 64 64" aria-hidden="true">${girl?'<path d="M11 34c0-18 9-26 21-26s21 8 21 26v20H11z" fill="#7a4f35" stroke="#22445a" stroke-width="2.6" stroke-linejoin="round"/>':''}<circle cx="32" cy="36" r="18" fill="#f6d1b4" stroke="#22445a" stroke-width="2.6"/><path d="${girl?'M14 34c2-14 10-17 18-17s16 3 18 17c-8-2-13-5-18-10-5 5-10 8-18 10z':'M14 33c0-14 8-19 18-19s18 5 18 19c-5-1-7-4-8-8-6 3-14 3-20 0-1 4-3 7-8 8z'}" fill="#7a4f35" stroke="#22445a" stroke-width="2.6" stroke-linejoin="round"/><circle cx="25" cy="38" r="2.6" fill="#22445a"/><circle cx="39" cy="38" r="2.6" fill="#22445a"/><path d="M26 45q6 5 12 0" fill="none" stroke="#22445a" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="43" r="3" fill="#f2a7b8"/><circle cx="44" cy="43" r="3" fill="#f2a7b8"/></svg>`;
const ICONS={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12 5 5 9-10"/>',
 star:'<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',play:'<path d="M8 5v14l11-7z"/>',
 report:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',kids:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7-3.7"/>',
 pdf:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 2.5 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',goals:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'};
const svg=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]||''}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=d=>d?new Date(d).toLocaleDateString(EN?'en-GB':'ar-u-nu-arab',{day:'numeric',month:'long',year:'numeric'}):'—';
const $=id=>document.getElementById(id);
const C=k=>P(CONTACT,k);
const LEVEL_TAG={done:'lvDone',open:'lvOpen',locked:'lvLocked'};
const GOAL={done:{title:'gDone',tag:'tDone'},now:{title:'gNow',tag:'tNow'},hard:{title:'gHard',tag:'tHard'},later:{title:'gLater',tag:'tLater'}};
I.apply();document.title=t('app');
document.querySelectorAll('[data-t="therapist"]').forEach(e=>e.insertAdjacentHTML('afterbegin',I.icon('steth')));
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',svg(e.dataset.icon)));
$('lang-slot').outerHTML=I.button();

let toastT=0;
function toast(x){const e=$('toast');e.textContent=x;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,2800);}
const levelState=(id,l)=>S.levelDone(id,l)?'done':S.unlocked(id,l)?'open':'locked';
const levelBadges=id=>`<span class="lv-row">${LV(id).map(l=>{const st=levelState(id,l);return`<i class="lv ${st}" title="${t('level',{n:n(l)})}: ${t(LEVEL_TAG[st])}">${st==='done'?svg('check'):st==='locked'?svg('lock'):n(l)}</i>`;}).join('')}</span>`;
const lessonDone=id=>LV(id).every(l=>S.levelDone(id,l));
// The stop the kid is at: the first open lesson not finished yet, else the last open one.
function hereIndex(){const R=LESSONS;let last=-1;for(let i=0;i<R.length;i++){if(!S.unlocked(R[i].id,1))break;last=i;if(!lessonDone(R[i].id))return i;}return last;}

/* ---------- road map ---------- */
function render(){
 S.reload();const kid=S.current();syncLock();
 $('open-kids').innerHTML=kid?`<span class="avatar">${face(kid)}</span><span class="kid-name">${esc(kid.name)}<small>${svg('star')} ${n(S.totalStars())}</small></span>`:`<span class="avatar">${svg('plus')}</span><span class="kid-name">${t('newKid')}</span>`;
 if(kid&&parentMode()){const chip=$('open-kids');chip.disabled=true;chip.setAttribute('aria-label',kid.name);} // the family only has its own child: a name, not a button
 $('welcome').hidden=!!kid;$('road-area').hidden=!kid;
 if(!kid)return;
 $('road-title').innerHTML=esc(t('letsGo',{name:kid.name}));
 $('ask-gender').hidden=!!S.gender(kid)||(!!window.SpeechSync?.state()&&navigator.onLine&&performance.now()<8000);
 S.syncPlan();const now=S.now();$('now-guide').hidden=!now;
 if(now)$('now-guide').innerHTML=`${svg('kids')}<span><b>${t('guideNow')}</b><small>${esc(P(now.lesson,'title'))} · ${esc(P(now.station,'title'))} · ${t('level',{n:n(now.level)})}</small></span>`;
 const here=hereIndex();
 const stops=LESSONS.map((l,i)=>{
  const open=S.unlocked(l.id,1),st=S.stars(l.id),cls=!open?'locked':lessonDone(l.id)?'done':'open';
  return`<div class="stop ${cls}${i===here?' here':''}" style="--x:${X[i%X.length]};--tint:${esc(l.tint||'#e7f1f8')}">
   ${i===here?`<span class="marker" aria-hidden="true">${face(kid)}</span>`:''}
   <button class="stop-btn" type="button" data-lesson="${esc(l.id)}" aria-label="${t('lesson',{n:n(i+1)})}: ${esc(P(l,'title'))}${open?'':' ('+t('locked')+')'}">
    <img src="${esc(l.cover)}" alt="" width="300" height="250"><span class="stop-num">${n(i+1)}</span>${open?'':`<span class="stop-lock">${svg('lock')}</span>`}
   </button>
   <strong>${esc(P(l,'title'))}</strong>
   ${open?`<span class="stop-stars">${svg('star')} ${t('starsOf',{got:n(st.got),max:n(st.max)})}</span>${levelBadges(l.id)}`:`<span class="stop-stars">${t('locked')}</span>`}
  </div>`;});
 for(let j=0;j<SOON;j++){const i=LESSONS.length+j;stops.push(`<div class="stop soon" style="--x:${X[i%X.length]}"><span class="stop-btn" aria-hidden="true"><b>?</b></span><strong>${t('soon')}</strong></div>`);}
 const road=$('road');road.querySelectorAll('.stop').forEach(e=>e.remove());road.insertAdjacentHTML('beforeend',stops.join(''));
 drawRoad();
 if($('menu').open)renderMenu();
}
// Parents' guide on the home page: always the station the child is working on now (loaded from that lesson's guides.js).
const script=src=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`)){res();return;}const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>{s.remove();rej(Error(src));};document.head.append(s);});
async function openGuide(){
 const now=S.now();if(!now)return;
 try{
  if(!window.AURAL_GUIDES?.[now.lesson.id]){if(now.lesson.id.startsWith('b-')){await script('lessons/play-sounds/data.js');await script('lessons/play-sounds/guides.js');}else await script(now.lesson.href.replace('index.html','guides.js'));}
  window.AURAL_KIT.guide(now.lesson.id,now.station.id,now.level);
 }catch{toast(EN?'Could not open the guide.':'تعذّر فتح الدليل.');}
}
// Boy or girl decides how the app speaks to the child: asked once when the clinic has not said.
$('ask-gender').innerHTML=`<b>${t('askGender')}</b><span>${['boy','girl'].map(g=>`<button type="button" data-gender="${g}">${HEAD(g==='girl')}${t(g==='girl'?'isGirl':'isBoy')}</button>`).join('')}</span>`;
$('ask-gender').addEventListener('click',e=>{const b=e.target.closest('[data-gender]'),k=S.current();if(b&&k){S.updateKid(k.id,{gender:b.dataset.gender});render();}});
// The answer chosen once on the clinic board (assets/suite-child.js) comes by itself, so the question is asked only without it.
function fromClinic(){let changed=false;for(const k of S.kids()){const v={male:'boy',female:'girl'}[window.SuiteChild?.of(k.name).gender];if(v&&v!==k.clinicGender){S.updateKid(k.id,{clinicGender:v,gender:v});changed=true;}}if(changed)render();}
addEventListener('suite-child',fromClinic);
setTimeout(render,200);setTimeout(render,8200); // ask only if the clinic's answer did not arrive
$('now-guide').addEventListener('click',openGuide);
function drawRoad(){
 const road=$('road'),box=road.getBoundingClientRect(),p=$('road-path');if(!box.width)return;
 const pts=[...road.querySelectorAll('.stop-btn')].map(b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2-box.left,r.top+r.height/2-box.top];});
 if(pts.length<2){p.innerHTML='';return;}
 const curve=a=>a.map((q,i)=>{if(!i)return`M${q[0]} ${q[1]}`;const o=a[i-1],dy=(q[1]-o[1])/2;return`C${o[0]} ${o[1]+dy} ${q[0]} ${q[1]-dy} ${q[0]} ${q[1]}`;}).join('');
 const here=Math.max(0,hereIndex());
 p.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);p.setAttribute('width',box.width);p.setAttribute('height',box.height);
 p.innerHTML=`<path d="${curve(pts)}" class="road-edge"/><path d="${curve(pts)}" class="road-base"/><path d="${curve(pts)}" class="road-dash"/>${here>0?`<path d="${curve(pts.slice(0,here+1))}" class="road-done"/>`:''}`;
}
new ResizeObserver(()=>drawRoad()).observe($('road'));

/* ---------- one lesson ---------- */
const goalTag=(g,s,r)=>`<span class="g-tag">${t(GOAL[s].tag)}${r?` · ${n(r.pct)}%`:''}</span>${g.speak?` <span class="g-talk">${I.icon('talk')}${t('tTalk')}</span>`:''}`;
function openLesson(id){
 const l=LESSONS.find(x=>x.id===id),i=LESSONS.indexOf(l);if(!l)return;
 if(!S.unlocked(id,1)){toast(t('lockedLesson',{title:P(LESSONS[i-1],'title')}));return;}
 $('lesson-title').textContent=`${t('lesson',{n:n(i+1)})} · ${P(l,'title')}`;
 const st=S.stars(id);
 $('lesson-body').innerHTML=`<div class="lesson-cover" style="--tint:${esc(l.tint||'#e7f1f8')}"><img src="${esc(l.cover)}" alt="" width="300" height="250"></div>
  <p class="muted">${esc(P(l,'subtitle'))}</p>
  <p class="stars-line">${svg('star')} <b>${t('starsOf',{got:n(st.got),max:n(st.max)})}</b> ${t('starsWord')}</p>
  <ul class="level-list">${LV(l).map(v=>{const s=levelState(id,v),got=l.stations.reduce((a,x)=>a+S.station(id,v,x.id).stars,0);
   return`<li class="${s}"><i class="lv ${s}">${s==='done'?svg('check'):s==='locked'?svg('lock'):n(v)}</i><span>${t('level',{n:n(v)})}<small>${esc(P(l.goals?.[v],'unit'))}</small></span><em>${s==='locked'?t('finishLevel',{n:n(v-1)}):`${svg('star','st')} ${t('starsOf',{got:n(got),max:n(l.stations.length*3)})}`}</em></li>`;}).join('')}</ul>
  <a class="big-button play" href="${esc(l.href)}">${svg('play')}${t('play')}</a>
  ${l.goals&&S.therapist()?`<details class="goals-box"><summary>${svg('goals')}${t('goals')}</summary>${goalLevels(l)}</details>`:''}`;
 $('lesson').showModal();
}
const goalLevels=l=>LV(l).filter(v=>l.goals[v]).map(v=>`<section class="goal-level"><h3>${t('level',{n:n(v)})} <small>${esc(P(l.goals[v],'unit'))}</small></h3><ul class="goal-list">${l.goals[v].items.map(g=>{const s=S.goalStatus(l.id,v,g);return`<li class="g-${s}">${esc(P(g,'text'))} ${goalTag(g,s,S.rating(l.id,v,g))}</li>`;}).join('')}</ul></section>`).join('');

/* ---------- side list ---------- */
function renderMenu(){
 const kid=S.current();
 $('menu-kid').innerHTML=kid?`<button class="menu-kid" type="button" data-go="kids" ${parentMode()?'disabled':''}><span class="avatar">${face(kid)}</span><span><b>${esc(kid.name)}</b><small>${svg('star')} ${n(S.totalStars())} ${t('starsWord')}</small></span>${parentMode()?'':`<em>${t('switchKid')}</em>`}</button>`:'';
 $('all-lessons').innerHTML=LESSONS.map((l,i)=>{const open=kid&&S.unlocked(l.id,1);
  return`<li><button type="button" class="${open?'':'locked'}" data-lesson="${esc(l.id)}"><span class="thumb" style="--tint:${esc(l.tint||'#e7f1f8')}"><img src="${esc(l.cover)}" alt="" width="300" height="250">${open?'':svg('lock','thumb-lock')}</span><span class="row-text"><small>${t('lesson',{n:n(i+1)})}</small><b>${esc(P(l,'title'))}</b></span>${kid?levelBadges(l.id):''}</button></li>`;}).join('')+
  `<li><span class="row-soon"><span class="thumb">?</span><span class="row-text"><small>${t('lesson',{n:n(LESSONS.length+1)})}</small><b>${t('soon')}</b></span></span></li>`;
}

/* ---------- kids ---------- */
// The active kid's picture: one of the 25 drawn animal heads shared by every app.
const face=kid=>{const el=window.SuiteAccounts?.avatarFor(kid);return el?el.outerHTML:I.avatar(kid.avatar);};
// Child accounts window, the same as every app (VB-MAPP layout), behind the parent gate.
let kidsWindow;
const parentMode=()=>!!window.SuiteChild?.family;
async function openAccounts(){
 if(parentMode())return; // parents only ever have their own child
 if(S.kids().length&&window.ChildAccountGate&&!await window.ChildAccountGate.request())return;
 if(!kidsWindow){
  kidsWindow=document.createElement('dialog');kidsWindow.className='suite-account-dialog';kidsWindow.id='accounts';kidsWindow.dir='rtl';kidsWindow.setAttribute('aria-labelledby','accounts-title');
  kidsWindow.innerHTML=`<div class="account-head"><h2 id="accounts-title">حسابات الأطفال</h2><div class="account-head-tools"><button type="button" data-close-accounts aria-label="إغلاق" title="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div></div><div data-account-list></div>`;
  document.body.append(kidsWindow);
  kidsWindow.querySelector('[data-close-accounts]').onclick=()=>kidsWindow.close();
  
  }
 window.SuiteAccounts.render(kidsWindow.querySelector('[data-account-list]'),S.kids(),k=>{const pick=document.createElement('button');pick.type='button';pick.textContent=k.name;pick.onclick=()=>{S.use(k.id);kidsWindow.close();render();};const g=document.createElement('button');g.type='button';g.className='gender-pill';const paint=()=>{const v=S.gender(k),w=v?t(v==='girl'?'isGirl':'isBoy'):`${t('isBoy')} / ${t('isGirl')}`;g.innerHTML=v?HEAD(v==='girl'):HEAD(false)+HEAD(true);g.title=w;g.setAttribute('aria-label',`${k.name}: ${w}`);};paint();
  g.onclick=()=>{S.updateKid(k.id,{gender:S.gender(k)==='girl'?'boy':'girl'});k=S.kid(k.id);paint();render();};
  return window.SuiteAccounts.row(k,pick,[g]);});
 kidsWindow.querySelector('[data-close-accounts]').hidden=false;
 if(!kidsWindow.open)kidsWindow.showModal();
}
// Therapist mode: one lock switch in the header, like the other apps. 013 opens it; one tap locks it again.
const LOCK_ICON={closed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',open:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 7.6-1.8M12 14v3"/></svg>'};
function syncLock(){const on=S.therapist(),b=$('therapist-lock');if(!b)return;b.innerHTML=on?LOCK_ICON.open:LOCK_ICON.closed;b.setAttribute('aria-pressed',String(on));const label=on?'وضع المعالج مفتوح · اضغط للقفل':'وضع المعالج مقفل · اضغط وأدخل الرمز';b.setAttribute('aria-label',label);b.title=label;$('open-report').hidden=$('open-plan').hidden=!on;document.documentElement.classList.toggle('suite-therapist-on',on);}
function openKids(){void openAccounts();}
/* ---------- report ---------- */
// A level counts once the child has played in it, or when it is where the child is now. (In therapist mode every level is
// open; without this the report listed every goal of the app as «working on».)
const started=(l,v,kid)=>{const now=S.now(kid.id);return(now&&now.lesson===l&&now.level===v)||l.stations.some(s=>S.station(l.id,v,s.id,kid.id).tries);};
const startedLessons=kid=>LESSONS.filter(l=>LV(l).some(v=>started(l,v,kid)));
// Every goal with its status for this kid: the goals of started levels and the rated ones; the others are for later.
function goalRows(kid){
 const rows=[];
 for(const l of LESSONS)for(const v of LV(l)){const on=started(l,v,kid);for(const g of l.goals?.[v]?.items||[]){const r=S.rating(l.id,v,g,kid.id);rows.push({l,v,g,s:on||r?S.goalStatus(l.id,v,g,kid.id):'later',r});}}
 return rows;
}
const bar=(c,total)=>total?`<span class="r-bar" role="img" aria-label="${n(c.done)} ${t('tDone')} · ${n(c.now)} ${t('tNow')} · ${n(c.hard)} ${t('tHard')}">${['done','now','hard','later'].map(k=>c[k]?`<i class="b-${k}" style="flex:${c[k]}"></i>`:'').join('')}</span>`:'';
const stars3=k=>`<span class="r-stars" aria-label="${n(k)} / ${n(3)}">${[1,2,3].map(i=>svg('star',i<=k?'on':'')).join('')}</span>`;
const count=rows=>rows.reduce((a,x)=>(a[x.s]++,a),{done:0,now:0,hard:0,later:0});
// Goals over time: one line per goal, a point for each day it was practised (the mean of the newest result of its stations)
// or rated by the therapist. The goals practised last come first; four lines at most, so each can be read.
const LINES=['#0284c7','#c2410c','#7c3aed','#15803d'],dayKey=x=>{const d=new Date(x);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
function goalLines(kid){
 const log=S.log(kid.id),plan=S.plan(kid.id)?.goals||[],all=[];
 for(const l of LESSONS)for(const v of LV(l))(l.goals?.[v]?.items||[]).forEach((g,i)=>{
  const ids=g.stations||l.stations.map(s=>s.id),latest={},points=new Map();
  if(!g.speak)for(const r of log)if(r.l===l.id&&r.v===v&&ids.includes(r.s)){latest[r.s]=r.pct;const x=Object.values(latest);points.set(dayKey(r.t),Math.round(x.reduce((a,b)=>a+b,0)/x.length));}
  for(const h of plan.find(p=>p.id===`${l.id}.${v}.${i}`)?.history||[])if(h.date&&h.rating!=null)points.set(dayKey(h.date),+h.rating);
  const r=S.rating(l.id,v,g,kid.id);if(r)points.set(dayKey(r.t),r.pct);
  if(points.size)all.push({name:P(g,'text'),where:`${P(l,'title')} · ${t('level',{n:n(v)})}`,points:[...points].sort((a,b)=>a[0].localeCompare(b[0])),last:[...points.keys()].sort().at(-1)});});
 const list=all.sort((a,b)=>(b.points.length>1)-(a.points.length>1)||b.last.localeCompare(a.last)||b.points.length-a.points.length).slice(0,4);
 return{list,dates:[...new Set(list.flatMap(x=>x.points.map(p=>p[0])))].sort()};
}
const dmy=(iso,year)=>{const[y,m,d]=iso.split('-').map(Number);return year?`${d}/${m}/${y}`:`${d}/${m}`;};
function goalChart(kid,small){
 const{list,dates}=goalLines(kid);if(!list.length)return'';
 const W=small?360:640,H=small?240:250,L=44,R=small?22:18,T=14,B=34,c=dates.length,px=i=>c===1?(L+W-R)/2:L+i*(W-L-R)/(c-1),py=v=>T+(100-v)*(H-T-B)/100,every=Math.max(1,Math.ceil(c/(small?4:7))),title=t('rOverTime');
 return`<figure class="r-lines"><figcaption><b>${title}</b> <small>${t('rDashed')} <bdi dir="ltr">80%</bdi></small></figcaption>
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}" dir="ltr">${[0,25,50,100].map(v=>`<line x1="${L}" x2="${W-R}" y1="${py(v)}" y2="${py(v)}" class="g"/><text x="${L-8}" y="${py(v)+4}" text-anchor="end">${v}%</text>`).join('')}<line x1="${L}" x2="${W-R}" y1="${py(80)}" y2="${py(80)}" class="g80"/><text x="${L-8}" y="${py(80)+4}" text-anchor="end" class="t80">80%</text>
  ${dates.map((d,i)=>i%every&&i!==c-1?'':`<text x="${px(i)}" y="${H-10}" text-anchor="middle">${dmy(d)}</text>`).join('')}
  ${list.map((s,i)=>{const pts=s.points.map(([d,v])=>[px(dates.indexOf(d)),py(v)]);return`<g style="--c:${LINES[i]}">${pts.length>1?`<polyline points="${pts.map(p=>p.join(',')).join(' ')}"/>`:''}${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5"/>`).join('')}</g>`;}).join('')}</svg>
  <ul>${list.map((s,i)=>`<li style="--c:${LINES[i]}"><i aria-hidden="true"></i><span>${esc(s.name)}<small>${esc(s.where)}</small></span><b dir="ltr">${s.points.at(-1)[1]}%</b></li>`).join('')}</ul>
  <table class="sr-only"><caption>${title}</caption><tr><th>${t('rGoals')}</th>${dates.map(d=>`<th>${dmy(d,true)}</th>`).join('')}</tr>${list.map(s=>`<tr><th>${esc(s.name)}</th>${dates.map(d=>`<td>${s.points.find(p=>p[0]===d)?.[1]??'—'}</td>`).join('')}</tr>`).join('')}</table></figure>`;
}
function reportHTML(kid,forPrint){
 const log=S.log(kid.id),rows=goalRows(kid),open=rows.filter(x=>x.s!=='later'),c=count(rows);
 const levels=LESSONS.reduce((a,l)=>a+LV(l).filter(v=>S.levelDone(l.id,v,kid.id)).length,0);
 const max=LESSONS.reduce((a,l)=>a+S.stars(l.id,kid.id).max,0);
 const next=open.find(x=>x.s==='hard')||open.find(x=>x.s==='now');
 const where=x=>`${esc(P(x.l,'title'))} · ${t('level',{n:n(x.v)})}${x.r?` · ${t('rTherapistRate',{pct:n(x.r.pct)})}`:''}`;
 const goalList=s=>{const list=rows.filter(x=>x.s===s);return`<section class="r-goals g-${s}"><h3>${t(GOAL[s].title)} <span class="count">${n(list.length)}</span></h3>${list.length?`<ul>${list.map(x=>`<li>${esc(P(x.g,'text'))}${x.g.speak?` <span class="g-talk">${I.icon('talk')}${t('tTalk')}</span>`:''}<small>${where(x)}</small></li>`).join('')}</ul>`:`<p class="muted">${t('none')}</p>`}</section>`;};
 const lessonRow=l=>{const lr=rows.filter(x=>x.l===l),lc=count(lr),st=S.stars(l.id,kid.id);
  return`<li><img src="${esc(l.cover)}" alt="" width="300" height="250"><span><b>${esc(P(l,'title'))}</b><small>${levelBadges(l.id).replace(/<i class="lv/g,'<i class="lv sm')} ${svg('star','st')} ${t('starsOf',{got:n(st.got),max:n(st.max)})} · ${t('rAchieved',{done:n(lc.done),all:n(lr.length)})}</small>${bar(lc,lr.length)}</span></li>`;};
 const table=l=>`<table class="r-table"><caption>${esc(P(l,'title'))}</caption><thead><tr><th>${t('rStation')}</th>${LV(l).map(v=>`<th>${t('level',{n:n(v)})}</th>`).join('')}</tr></thead><tbody>${l.stations.map(s=>`<tr><th>${esc(P(s,'title'))}</th>${LV(l).map(v=>{const x=S.station(l.id,v,s.id,kid.id);
   return`<td>${!S.unlocked(l.id,v,kid.id)?`<span class="muted">${t('locked')}</span>`:x.tries?`${stars3(x.stars)}<small>${n(x.pct)}% · ${t('rTries',{n:n(x.tries)})}</small>`:'<span class="muted">—</span>'}</td>`;}).join('')}</tr>`).join('')}</tbody></table>`;
 const recent=log.slice(-12).reverse();
 const stName=(lid,sid)=>P(LESSONS.find(l=>l.id===lid)?.stations.find(s=>s.id===sid),'title')||sid;
 const openLessons=startedLessons(kid);
 return`<header class="r-head"><img src="icons/logo.svg" width="64" height="64" alt=""><div><h1>${t('rFor')}</h1><p class="r-kid"><span class="avatar">${face(kid)}</span><b>${esc(kid.name)}</b></p><p>${day(Date.now())} · ${esc(C('name'))}</p></div></header>
  <div class="r-tiles"><div><b>${n(S.totalStars(kid.id))}<small> / ${n(max)}</small></b><span>${I.icon('star')}${t('rStars')}</span></div><div><b>${n(levels)}<small> / ${n(LEVELS_ALL())}</small></b><span>${I.icon('flag')}${t('rLevels')}</span></div><div><b>${n(c.done)}<small> / ${n(open.length)}</small></b><span>${I.icon('goal')}${t('tDone')}</span></div><div><b class="date">${day(log.at(-1)?.t)}</b><span>${I.icon('calendar')}${t('rLast')} · ${n(log.length)} ${t('rPlays')}</span></div></div>
  <section class="r-progress"><h2>${t('rProgress')}</h2>${bar({...c,later:0},open.length)}<p class="r-legend"><span class="k-done">${t('tDone')} ${n(c.done)}</span><span class="k-now">${t('tNow')} ${n(c.now)}</span><span class="k-hard">${t('tHard')} ${n(c.hard)}</span></p>
   <ul class="r-lessons">${openLessons.map(lessonRow).join('')}</ul></section>
  <aside class="r-next"><b>${svg('flag')}${t('rNext')}</b><p>${next?esc(t('rNextText',{goal:P(next.g,'text'),lesson:P(next.l,'title'),lv:n(next.v)})):t('rNextDone')}</p></aside>
  ${goalChart(kid,!forPrint&&innerWidth<600)}
  <h2>${t('rGoals')}</h2><div class="r-goal-grid">${goalList('now')}${goalList('done')}${goalList('hard')}</div>
  <h2>${t('rLessons')}</h2><p class="r-legend muted">${t('rLegend')}</p>${openLessons.map(table).join('')}
  <h2>${t('rRecent')}</h2>${recent.length?`<table class="r-table"><thead><tr><th>${t('rDate')}</th><th>${t('rLesson')}</th><th>${t('rLevel')}</th><th>${t('rStation')}</th><th>${t('rResult')}</th></tr></thead><tbody>${recent.map(r=>`<tr><td>${day(r.t)}</td><td>${esc(P(LESSONS.find(l=>l.id===r.l),'title')||r.l)}</td><td>${n(r.v)}</td><td>${esc(stName(r.l,r.s))}</td><td>${stars3(r.stars)} ${n(r.pct)}%</td></tr>`).join('')}</tbody></table>`:`<p class="muted">${t('rNoSessions')}</p>`}
  <h2>${t('rNotes')}</h2>${forPrint?`<p class="r-notes">${esc(kid.notes||'—')}</p>`:`<textarea id="notes" rows="4" placeholder="${t('rNotesPh')}">${esc(kid.notes||'')}</textarea>`}
  <footer class="r-foot"><b>${esc(C('name'))}</b> · ${esc(C('title'))} · ${esc(C('place'))}<br><span dir="ltr">${esc(CONTACT.email)}${CONTACT.whatsapp?` · +${esc(CONTACT.whatsapp)}`:''}</span></footer>`;
}
function openReport(){
 if(!S.therapist())return;
 const kid=S.current();if(!kid){openKids('new');return;}
 $('report-body').innerHTML=reportHTML(kid,false);
 $('notes').addEventListener('input',e=>S.updateKid(kid.id,{notes:e.target.value}));
 $('report').showModal();
}
$('report-pdf').addEventListener('click',()=>void printReports());
let printDialog;
function choosePrint(){
 const choices=[['summary','ملخص التقدم','النجوم والمستويات لكل درس'],['goals','الأهداف','نعمل عليها · تحققت · تحتاج دعماً · التالية']];
 if(!printDialog){printDialog=document.createElement('dialog');printDialog.className='print-dialog';printDialog.dir='rtl';printDialog.setAttribute('aria-labelledby','print-title');printDialog.innerHTML='<h2 id="print-title">طباعة التقارير</h2><p>اختر التقارير. كل تقرير يُنزَّل في ملف PDF منفصل.</p><div class="print-list" role="group" aria-label="التقارير"></div><div class="print-actions"><button type="button" class="big-button" data-go>تنزيل</button><button type="button" class="big-button ghost" data-cancel>إلغاء</button></div>';document.body.append(printDialog);}
 const list=printDialog.querySelector('.print-list'),go=printDialog.querySelector('[data-go]');
 list.innerHTML=choices.map(([id,title,hint])=>`<button type="button" class="print-choice" data-choice="${id}" aria-pressed="true"><span class="print-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg></span><span><b>${title}</b><small>${hint}</small></span></button>`).join('');
 const sync=()=>{go.disabled=!list.querySelector('[aria-pressed=true]');};list.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));sync();});sync();
 printDialog.showModal();go.focus();
 return new Promise(resolve=>{go.onclick=()=>{const ids=[...list.querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.choice);printDialog.close();resolve(ids);};printDialog.querySelector('[data-cancel]').onclick=()=>{printDialog.close();resolve(null);};printDialog.oncancel=()=>resolve(null);});
}
async function printReports(){
 const kid=S.current();if(!kid)return;const chosen=await choosePrint();if(!chosen?.length)return;
 const name=String(kid.name).replace(/[^\p{L}\p{N}_-]/gu,'_'),date=new Date().toISOString().slice(0,10);
 try{for(const [i,id] of chosen.entries()){if(i)await new Promise(r=>setTimeout(r,900));(await reportPdf(kid,id)).save(`التأهيل-السمعي-${id==='goals'?'الأهداف':'التقدم'}-${name}-${date}.pdf`);}}
 catch(error){console.error(error);toast('تعذّر إنشاء التقرير. أعد المحاولة.');}
}
// A4 pages drawn on canvas (right to left, Arabic) and saved through jsPDF: the goals over the days as lines, then bars.
async function reportPdf(kid,kind){
 const jsPDF=window.jspdf?.jsPDF;if(!jsPDF)throw Error('PDF library unavailable');await document.fonts?.ready;
 const W=1240,H=1754,M=90,pages=[],font=getComputedStyle(document.body).fontFamily;let canvas,x,y;
 const page=()=>{canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;x=canvas.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);y=M;pages.push(canvas);};
 const text=(v,at,size,weight=400,color='#22445a',align='right')=>{x.font=`${weight} ${size}px ${font}`;x.fillStyle=color;x.textAlign=align;x.direction=/[؀-ۿ]/.test(String(v))?'rtl':'ltr';x.fillText(String(v),at,y);};
 const need=h=>{if(y+h>H-M)page();};
 const bar=(label,value,note,color)=>{need(100);y+=40;text(label,W-M,26,700);text(value==null?'—':value+'%',M,24,700,'#5c7285','left');y+=20;x.fillStyle='#eaf0f4';x.beginPath();x.roundRect(M,y,W-2*M,22,11);x.fill();if(value){x.fillStyle=color;x.beginPath();x.roundRect(M+(W-2*M)*(1-value/100),y,(W-2*M)*value/100,22,11);x.fill();}y+=22;if(note){y+=30;text(note,W-M,20,400,'#5c7285');}y+=10;};
 // the same lines as on screen: one per goal over the days, dashed 80%, legend with the latest %
 const lines=()=>{const{list,dates}=goalLines(kid);if(!list.length)return;
  const H0=360,L=M+74,R0=W-M-10,c=dates.length;need(H0+150+list.length*66);y+=54;text('الأهداف عبر الأيام',W-M,30,800);const top=y+30,py=v=>top+(100-v)*H0/100,px=i=>c===1?(L+R0)/2:L+i*(R0-L)/(c-1),every=Math.max(1,Math.ceil(c/8));
  for(const v of [0,25,50,80,100]){x.strokeStyle=v===80?'#15803d':'#dceaf4';x.lineWidth=v===80?2.5:1.5;x.setLineDash(v===80?[12,9]:[]);x.beginPath();x.moveTo(L,py(v));x.lineTo(R0,py(v));x.stroke();y=py(v)+7;text(v+'%',L-12,20,v===80?700:400,v===80?'#15803d':'#5c7285','right');}
  x.setLineDash([]);y=top+H0+36;dates.forEach((d,i)=>{if(!(i%every)||i===c-1)text(dmy(d),px(i),20,400,'#5c7285','center');});
  list.forEach((s,i)=>{const pts=s.points.map(([d,v])=>[px(dates.indexOf(d)),py(v)]);x.strokeStyle=x.fillStyle=LINES[i];x.lineWidth=4;x.lineJoin='round';x.beginPath();pts.forEach((p,k)=>k?x.lineTo(...p):x.moveTo(...p));if(pts.length>1)x.stroke();for(const p of pts){x.beginPath();x.arc(...p,8,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(...p,6.5,0,7);x.fillStyle=LINES[i];x.fill();}});
  y+=16;list.forEach((s,i)=>{y+=40;x.fillStyle=LINES[i];x.beginPath();x.roundRect(W-M-34,y-15,34,10,5);x.fill();text(s.name,W-M-48,23,700);text(s.points.at(-1)[1]+'%',M,23,700,'#22445a','left');y+=26;text(s.where,W-M-48,18,400,'#5c7285');});y+=20;};
 page();text('التأهيل السمعي',W-M,24,700,'#0369a1');y+=58;text(`${kind==='goals'?'الأهداف':'تقرير التقدم'} · ${kid.name}`,W-M,44,800);y+=44;text(new Intl.DateTimeFormat('en-GB').format(new Date()),W-M,24,400,'#5c7285');y+=28;x.strokeStyle='#dceaf4';x.lineWidth=2;x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();y+=24;
 lines();
 if(kind==='goals'){
  const rows=goalRows(kid),open=rows.filter(r=>r.s!=='later'),at=rows.findLastIndex(r=>r.s==='now'||r.s==='hard'),next=[...rows.slice(at+1),...rows.slice(0,at+1)].filter(r=>r.s==='later').slice(0,3);
  for(const [state,title,color,list] of [['now','نعمل عليها الآن','#dc2626',open.filter(r=>r.s==='now'||r.s==='hard')],['done','تحققت','#16a34a',open.filter(r=>r.s==='done')],['next','مقترحة للمرحلة القادمة','#0284c7',next]]){
   need(90);y+=50;text(`${title} (${list.length})`,W-M,32,800,color);if(!list.length){y+=40;text('—',W-M,24,400,'#7a8e9b');}
   for(const r of list){const best=Math.max(0,...(r.g.stations||r.l.stations.map(s=>s.id)).map(id=>S.station(r.l.id,r.v,id,kid.id).pct||0));bar(P(r.g,'text'),r.r?.pct??(state==='next'?null:best),`${P(r.l,'title')} · المستوى ${r.v}${r.s==='hard'?' · يحتاج دعماً':''}`,color);}
  }
  need(60);y+=56;text('يتحقق الهدف عند ٨٠٪ في كل محطاته من أول مرة، أو بتقييم المعالج.',W-M,20,400,'#7a8e9b');
 }else{
  const levels=LESSONS.reduce((a,l)=>a+LV(l).filter(v=>S.levelDone(l.id,v,kid.id)).length,0);
  need(60);y+=44;text(`النجوم: ${S.totalStars(kid.id)} · المستويات المكتملة: ${levels} من ${LEVELS_ALL()}`,W-M,24,700);
  for(const l of startedLessons(kid)){const st=S.stars(l.id,kid.id);bar(P(l,'title'),st.max?Math.round(100*st.got/st.max):null,`النجوم ${st.got} من ${st.max}`,'#0284c7');}
  const recent=S.log(kid.id).slice(-10).reverse();if(recent.length){need(100);y+=56;text('آخر المحطات',W-M,30,800);for(const r of recent){need(50);y+=42;const l=LESSONS.find(x=>x.id===r.l);text(`${P(l,'title')} · المستوى ${r.v} · ${P(l?.stations.find(s=>s.id===r.s),'title')||r.s}`,W-M,22,400);text(`${r.pct}%`,M,22,700,'#5c7285','left');}}
 }
 const doc=new jsPDF({unit:'mm',format:'a4',compress:true});pages.forEach((sheet,i)=>{if(i)doc.addPage();doc.addImage(sheet.toDataURL('image/jpeg',.92),'JPEG',0,0,210,297);});return doc;
}
$('report-share').addEventListener('click',async()=>{
 const kid=S.current(),rows=goalRows(kid),list=s=>{const l=rows.filter(x=>x.s===s);return l.length?l.map(x=>`• ${P(x.g,'text')} (${P(x.l,'title')} · ${t('level',{n:n(x.v)})})`).join('\n'):'—';};
 const text=`${t('rFor')}: ${kid.name} · ${day(Date.now())}\n${t('rStars')}: ${n(S.totalStars(kid.id))}\n\n${t('gNow')}:\n${list('now')}\n\n${t('gDone')}:\n${list('done')}\n\n${t('gHard')}:\n${list('hard')}${kid.notes?`\n\n${t('rNotes')}: ${kid.notes}`:''}\n\n${C('name')} · ${C('title')}`;
 try{if(navigator.share){await navigator.share({title:`${t('rFor')} ${kid.name}`,text});return;}}catch(e){if(e.name==='AbortError')return;}
 try{await navigator.clipboard.writeText(text);toast(t('copied'));}catch{toast(t('copyFail'));}
});

/* ---------- info and contact ---------- */
function openInfo(){
 const wa=CONTACT.whatsapp?`<a class="big-button wa" href="https://wa.me/${esc(CONTACT.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')}${t('whatsapp')}</a>`:'';
 $('info-body').innerHTML=`<p>${t('infoText')}</p>
  <ul class="how">${[['unlock','infoHow1'],['star','infoHow2'],...(parentMode()?[]:[['report','infoHow3']]),['family','infoHow4']].map(([i,k])=>`<li>${I.icon(i)}<span>${t(k)}</span></li>`).join('')}</ul>
  <section class="contact"><img src="icons/logo.svg" width="56" height="56" alt=""><div><b>${esc(C('name'))}</b><span>${esc(C('title'))}</span><span>${esc(C('place'))}</span><span class="en" dir="${EN?'rtl':'ltr'}">${esc(EN?CONTACT.name:CONTACT.nameEn)} · ${esc(EN?CONTACT.title:CONTACT.titleEn)}</span></div></section>
  <div class="contact-actions">${wa}<a class="big-button soft" href="mailto:${esc(CONTACT.email)}">${svg('mail')}<span dir="ltr">${esc(CONTACT.email)}</span></a></div>
  <p class="sound-credit">${EN?'Guitar sounds in the songs':'أصوات الغيتار في الأغاني'}: <a href="https://github.com/nbrosowsky/tonejs-instruments" target="_blank" rel="noopener" dir="ltr">tonejs-instruments</a> (<span dir="ltr">CC BY 3.0</span>)</p>`;
 $('info').showModal();
}

/* ---------- wiring ---------- */
$('open-menu').addEventListener('click',()=>{renderMenu();$('menu').showModal();});
$('open-kids').addEventListener('click',()=>openKids(S.kids().length?null:'new'));
$('open-report').addEventListener('click',openReport);
$('open-today').addEventListener('click',()=>{
 // parents: straight into the next station; therapist: the lesson sheet
 const now=S.now();if(parentMode()&&now){location.href=`${now.lesson.href}?start=${now.station.id}&level=${now.level}`;return;}
 const l=LESSONS[hereIndex()];if(l&&S.current())openLesson(l.id);else openKids();});
$('open-info').addEventListener('click',openInfo);
$('welcome-add').addEventListener('click',()=>openKids('new'));
$('road').addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(b)openLesson(b.dataset.lesson);});
$('menu').addEventListener('click',e=>{
 const b=e.target.closest('[data-lesson]');if(b){if(!S.current()){openKids('new');return;}$('menu').close();openLesson(b.dataset.lesson);return;}
 if(e.target.closest('[data-go="kids"]')){$('menu').close();openKids();}
});
// Therapist mode: switching on asks for the code; switching off doesn't. On = every lesson and level open + goal ratings.
$('therapist-lock').addEventListener('click',()=>{if(S.therapist()){S.setTherapist(false);toast(t('therapistOff'));render();renderMenu();return;}$('pin-code').value='';$('pin-error').hidden=true;$('pin').showModal();setTimeout(()=>$('pin-code').focus(),60);});
$('pin-form').addEventListener('submit',e=>{
 e.preventDefault();const f=$('pin-form');
 if($('pin-code').value.trim()!==THERAPIST_CODE){$('pin-error').hidden=false;$('pin-code').value='';f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');$('pin-code').focus();return;}
 S.setTherapist(true);$('pin').close();toast(t('therapistOn'));render();renderMenu();
});
$('menu-info').addEventListener('click',()=>{$('menu').close();openInfo();});
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('[data-close]')?.addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{if(e.target===d)d.close();});
});
addEventListener('pageshow',e=>{if(e.persisted)render();});
addEventListener('storage',render);
render();
// ?report reopens the report (the language button reloads the page)
const q=new URLSearchParams(location.search);
if(q.has('report')||sessionStorage.getItem('aural:reopen')==='report'){sessionStorage.removeItem('aural:reopen');openReport();}
document.querySelectorAll('#report [data-lang-toggle]').forEach(b=>b.addEventListener('click',()=>{try{sessionStorage.setItem('aural:reopen','report');}catch{}},{capture:true}));
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
