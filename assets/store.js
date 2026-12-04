'use strict';
/* Kids and their progress, saved on this device only (localStorage 'aural:v2'). Shared by the dashboard and every lesson.
   Unlocking: level 1 of the first lesson is always open. Finishing a level (every station played once) opens the next
   level of that lesson; finishing level 1 of a lesson opens level 1 of the next lesson. Therapist mode opens everything.
   Goal status, per goal and level, from the stations the goal lists in assets/lessons.js:
   done = every station scored at least PASS%; hard = played and still under HARD% after two tries, or last try under LOW%;
   now = open but not done yet; later = level still locked.
   Therapist mode (one switch per device, behind a code on the dashboard) opens every lesson and level, and adds a rating per goal (20/40/60/80%) after each station; a rating wins over
   the scores: 80% = done, 20–40% = hard, 60% = now. */
(()=>{
// While the app is being built every lesson and level is open to everyone (2026-12-03, the user's request).
// Before publishing set this to false: the unlocking rules above come back.
const OPEN_ALL=false;
// On this computer (Live Server) with no child yet, a preview child «تجربة» opens the app. It has its own key, so it never
// joins the accounts or the clinic; it disappears when a real child is added.
const PREVIEW='aural:preview',previewOn=()=>OPEN_ALL&&['localhost','127.0.0.1'].includes(location.hostname);
const KEY='aural:v2',OLD={'my-house':'aural:my-house'},PASS=80,HARD=60,LOW=50,LOG=400;
/* Since 2026-11-24 the kids live in the shared accounts format used by every app (VB-MAPP-style window, the
   children's dashboard): localStorage 'aural-rehabilitation-children-v1' = {schema:1, active, children, deletedChildren},
   each child's lessons, stars, log and notes under child.aural. The old 'aural:v2' data is moved once and kept as a
   backup. Therapist mode has its own key. Inside the app the same shape as before is used (db.kids, db.progress…). */
const ACCOUNTS='aural-rehabilitation-children-v1',THERAPIST='aural-rehabilitation-therapist';
let newPlans={}; // intervention plans waiting to be written (write() re-reads the saved list)
let db={},saved={schema:1,active:null,children:[],deletedChildren:{}};
function migrate(){
 let old={};try{old=JSON.parse(localStorage.getItem(KEY))||{};}catch{}
 const out={schema:1,active:old.current||null,children:(old.kids||[]).map(k=>{const {id,name,created,...kid}=k;return {id,name:String(name||'').slice(0,60)||'بطل',created:new Date(created||Date.now()).toISOString(),aural:{kid,progress:old.progress?.[id]||{},log:old.log?.[id]||[]}};}),deletedChildren:{}};
 try{if(old.therapist)localStorage.setItem(THERAPIST,'on');localStorage.setItem(ACCOUNTS,JSON.stringify(out));}catch{}
 return out;
}
function read(){
 let data=null;try{data=JSON.parse(localStorage.getItem(ACCOUNTS));}catch{}
 saved=data?.schema===1&&Array.isArray(data.children)?data:migrate();
 const gone=saved.deletedChildren||{},kids=saved.children.filter(c=>c&&!gone[c.id]&&c.role!=='admin');
 db={kids:kids.map(c=>({avatar:'lion',notes:'',...(c.aural?.kid||{}),id:c.id,name:c.name,created:Date.parse(c.created)||Date.now()})),current:kids.some(c=>c.id===saved.active)?saved.active:kids[0]?.id,progress:{},log:{},therapist:false};
 for(const c of kids){db.progress[c.id]=c.aural?.progress||{};db.log[c.id]=c.aural?.log||[];}
 try{db.therapist=localStorage.getItem(THERAPIST)==='on';}catch{}
 if(!kids.length&&previewOn()){let d={};try{d=JSON.parse(localStorage.getItem(PREVIEW))||{};}catch{}db.kids=[{avatar:'lion',notes:'',gender:'boy',...(d.kid||{}),id:PREVIEW,name:'تجربة',created:Date.now()}];db.current=PREVIEW;db.progress[PREVIEW]=d.progress||{};db.log[PREVIEW]=d.log||[];}
}
const write=()=>{
 try{if(db.therapist)localStorage.setItem(THERAPIST,'on');else localStorage.removeItem(THERAPIST);}catch{}
 const trial=db.kids.find(k=>k.id===PREVIEW);if(trial)try{localStorage.setItem(PREVIEW,JSON.stringify({kid:trial,progress:db.progress[PREVIEW],log:db.log[PREVIEW]}));}catch{}
 // Re-read the shared list first, so a child added or deleted by the accounts window is kept.
 let current=saved;try{const data=JSON.parse(localStorage.getItem(ACCOUNTS));if(data?.schema===1&&Array.isArray(data.children))current=data;}catch{}
 const gone={...(current.deletedChildren||{})},now=new Date().toISOString();
 for(const c of current.children)if(!gone[c.id]&&!db.kids.some(k=>k.id===c.id)&&saved.children.some(x=>x.id===c.id))gone[c.id]=now; // removed in this app
 const children=current.children.filter(c=>!gone[c.id]).map(c=>c);
 for(const k of db.kids){if(k.id===PREVIEW)continue;const {id,name,created,...kid}=k;let c=children.find(x=>x.id===id);if(!c){c={id,created:new Date(created||Date.now()).toISOString()};children.push(c);}Object.assign(c,{name,aural:{...(c.aural||{}),kid,progress:db.progress[id]||{},log:db.log[id]||[]}});if(newPlans[id])c.intervention=newPlans[id];}
 newPlans={};saved={...current,schema:1,active:(db.current!==PREVIEW&&db.current)||null,children,deletedChildren:gone};
 try{localStorage.setItem(ACCOUNTS,JSON.stringify(saved));return true;}catch{return false;}
};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const all=()=>window.AURAL_LESSONS||[];
const def=id=>all().find(l=>l.id===id);
read();

const S={
 PASS,HARD,
 reload:read,save:write,
 kids:()=>db.kids,
 kid:id=>db.kids.find(k=>k.id===id)||null,
 current:()=>S.kid(db.current)||null,
 use(id){if(S.kid(id)){db.current=id;write();}},
 therapist:()=>!!db.therapist,
 // 'boy' | 'girl' | '' (not known yet): chosen on this device, else the clinic's (reports page) saved by setClinicGender.
 gender:k=>k?.gender||k?.clinicGender||'',
 girl:()=>S.gender(S.current())==='girl',
 // today's station starts by itself when the dashboard asks for it (?start=station&level=n)
 autostart(){const q=new URLSearchParams(location.search);return q.get('start')?{station:q.get('start'),level:+q.get('level')||1}:null;},

 setTherapist(on){db.therapist=!!on;write();},
 addKid({name,avatar}){
  const k={id:uid(),name:String(name||'').trim().slice(0,30)||'بطل',avatar:avatar||'lion',created:Date.now(),notes:''};
  if(!db.kids.length)for(const[l,key]of Object.entries(OLD)){ // the first kid takes progress saved before accounts existed
   try{const o=JSON.parse(localStorage.getItem(key));if(o&&o.best){const p=S.lesson(l,k.id);for(const[s,v]of Object.entries(o.best)){p.best[s]=v;p.tries[s]=1;p.pct[s]=p.lastPct[s]=v>=3?90:v===2?70:40;}if([1,2,3].includes(o.level))p.level=o.level;}localStorage.removeItem(key);}catch{}
  }
  db.kids.push(k);db.current=k.id;write();return k;
 },
 updateKid(id,patch){const k=S.kid(id);if(k){Object.assign(k,patch);write();}return k;},
 removeKid(id){db.kids=db.kids.filter(k=>k.id!==id);delete db.progress[id];delete db.log[id];if(db.current===id)db.current=db.kids[0]?.id;write();},

 // One lesson's saved progress for a kid: {best,tries,pct,lastPct,last} keyed '<level>.<station>', plus the last level used.
 lesson(lessonId,kidId=db.current){
  const k=db.progress[kidId]=db.progress[kidId]||{};
  const p=k[lessonId]=k[lessonId]||{};for(const f of ['best','tries','pct','lastPct','last','rate'])p[f]=p[f]||{};return p;
 },
 station(lessonId,level,station,kidId=db.current){const p=S.lesson(lessonId,kidId),k=`${level}.${station}`;return{stars:p.best[k]||0,tries:p.tries[k]||0,pct:p.pct[k]||0,lastPct:p.lastPct[k],last:p.last[k]||0};},
 record(lessonId,level,station,{stars,ok,n},kidId=db.current){
  const p=S.lesson(lessonId,kidId),k=`${level}.${station}`,pct=n?Math.round(ok/n*100):0,t=Date.now();
  p.best[k]=Math.max(p.best[k]||0,stars);p.tries[k]=(p.tries[k]||0)+1;p.pct[k]=Math.max(p.pct[k]||0,pct);p.lastPct[k]=pct;p.last[k]=t;
  const log=db.log[kidId]=db.log[kidId]||[];log.push({t,l:lessonId,v:level,s:station,stars,pct});if(log.length>LOG)log.splice(0,log.length-LOG);
  write();S.syncPlan(kidId);
 },
 log:(kidId=db.current)=>db.log[kidId]||[],

 levelDone(lessonId,level,kidId=db.current){const l=def(lessonId);return !!l&&l.stations.every(s=>S.station(lessonId,level,s.id,kidId).tries>0);},
 unlocked(lessonId,level=1,kidId=db.current){return OPEN_ALL||S.earned(lessonId,level,kidId);},
 // The real rule; it still decides what to play next, the plan and the goals.
 earned(lessonId,level=1,kidId=db.current){
  if(db.therapist)return true;
  if(level>1)return S.levelDone(lessonId,level-1,kidId);
  // A lesson the child has already played stays open (the order changed on 2026-12-03: three lessons were put first).
  if(Object.keys(S.lesson(lessonId,kidId).tries).length)return true;
  const road=all(),i=road.findIndex(l=>l.id===lessonId);return i===0||(i>0&&S.levelDone(road[i-1].id,1,kidId));
 },
 stars(lessonId,kidId=db.current){const l=def(lessonId);if(!l)return{got:0,max:0};const lv=l.levels||3;let got=0;for(let v=1;v<=lv;v++)for(const s of l.stations)got+=S.station(lessonId,v,s.id,kidId).stars;return{got,max:l.stations.length*3*lv};},
 totalStars:(kidId=db.current)=>all().reduce((a,l)=>a+S.stars(l.id,kidId).got,0),
 // Therapist rating of one goal: {pct,t} or null. pct null clears it.
 rating(lessonId,level,goal,kidId=db.current){const i=def(lessonId)?.goals?.[level]?.items.indexOf(goal);return i>=0?S.lesson(lessonId,kidId).rate[`${level}.${i}`]||null:null;},
 rate(lessonId,level,goal,pct,kidId=db.current){const i=def(lessonId)?.goals?.[level]?.items.indexOf(goal);if(!(i>=0))return;const r=S.lesson(lessonId,kidId).rate;if(pct==null)delete r[`${level}.${i}`];else r[`${level}.${i}`]={pct,t:Date.now()};write();},
 // Where the child is now: the lesson, level and station to play next. A last play under PASS% stays the current one.
 now(kidId=db.current){
  const road=all().filter(l=>S.earned(l.id,1,kidId)),levels=l=>Array.from({length:l.levels||3},(_,i)=>i+1);
  const at=(l,v,s)=>({lesson:l,level:v,station:s});
  const last=(db.log[kidId]||[]).at(-1),ll=last&&def(last.l);
  if(ll&&last.pct<PASS&&ll.stations.some(s=>s.id===last.s))return at(ll,last.v,ll.stations.find(s=>s.id===last.s));
  // keep to the lesson being played while it has an open level left, else the first unfinished one on the road
  const order=ll?[ll,...road.filter(l=>l!==ll)]:road;
  for(const l of order)for(const v of levels(l))if(S.earned(l.id,v,kidId)){const s=l.stations.find(x=>!S.station(l.id,v,x.id,kidId).tries);if(s)return at(l,v,s);}
  const l=road.at(-1);return l?at(l,1,l.stations[0]):null;
 },
 // The intervention plan fills itself: the goals of every level the child has started, and of the current one.
 // Each goal is added by itself only once (plan.auto), so one the therapist removed stays out.
 plan:(kidId=db.current)=>saved.children.find(c=>c.id===kidId)?.intervention||null,
 savePlan(plan,kidId=db.current){
  const c=saved.children.find(x=>x.id===kidId);if(!c)return false;
  const old=c.intervention||{};
  // a new rating in the plan window is also the rating used in the lessons
  for(const g of plan.goals||[]){const h=g.history?.at(-1);if(!h||h.date<=(old.updated||''))continue;const i=g.id.lastIndexOf('.'),j=g.id.lastIndexOf('.',i-1);S.lesson(g.id.slice(0,j),kidId).rate[g.id.slice(j+1)]={pct:h.rating,t:Date.parse(h.date)};}
  newPlans[kidId]={...plan,auto:plan.auto||old.auto||[]};return write();
 },
 syncPlan(kidId=db.current){
  const c=saved.children.find(x=>x.id===kidId),now=S.now(kidId);if(!c||!now)return;
  const old=c.intervention||{},have=new Set((old.goals||[]).map(g=>g.id)),auto=new Set(old.auto||[]),add=[];
  for(const l of all())for(let v=1;v<=(l.levels||3);v++){
   if(!(l===now.lesson&&v===now.level)&&!l.stations.some(s=>S.station(l.id,v,s.id,kidId).tries))continue;
   (l.goals?.[v]?.items||[]).forEach((g,i)=>{const id=`${l.id}.${v}.${i}`;if(auto.has(id))return;auto.add(id);if(!have.has(id))add.push({id,rating:null,history:[],added:new Date().toISOString().slice(0,10)});});
  }
  if(auto.size===(old.auto||[]).length)return;
  newPlans[kidId]={childName:c.name,therapist:'',start:new Date().toISOString().slice(0,10),...old,goals:[...(old.goals||[]),...add],auto:[...auto],updated:old.updated||null};write();
 },
 goalStatus(lessonId,level,goal,kidId=db.current){
  if(!S.earned(lessonId,level,kidId))return'later';
  // newest wins: a therapist rating holds until the goal's stations are played again (talking goals: always the rating)
  const ids=goal.stations||def(lessonId).stations.map(s=>s.id),lastPlay=Math.max(0,...ids.map(s=>S.station(lessonId,level,s,kidId).last));
  const r=S.rating(lessonId,level,goal,kidId);if(r&&(goal.speak||r.t>=lastPlay))return r.pct>=80?'done':r.pct<=40?'hard':'now';
  if(goal.speak)return'now'; // talking goals: the app can't hear the child, so only the therapist's rating decides
  const st=(goal.stations||def(lessonId).stations.map(s=>s.id)).map(s=>S.station(lessonId,level,s,kidId));
  if(st.every(s=>s.tries&&s.pct>=PASS))return'done';
  if(st.some(s=>s.tries&&((s.tries>=2&&s.pct<HARD)||s.lastPct<LOW)))return'hard';
  return'now';
 },

};
window.AURAL_STORE=S;
// 2026-12-01 (offline work, not committed): signIn opens or adds a child by name, for the clinic start screen and sync.
window.AuralProgress={active:()=>{const k=S.current();return k&&k.id!==PREVIEW&&{...k,aural:{kid:k,progress:db.progress[k.id]||{},log:db.log[k.id]||[]}};},intervention:()=>{S.syncPlan();return S.plan();},saveIntervention:p=>S.savePlan(p),children:()=>S.kids().filter(k=>k.id!==PREVIEW),signIn:name=>{const n=String(name||'').trim();let k=S.kids().find(x=>x.name.trim()===n);if(!k)k=S.addKid({name:n});S.use(k.id);return S.current();}};
})();
