'use strict';
// Lesson 4 · بيتي. Four listening stations, three levels. Content lives in data.js, pictures in art.js.
(()=>{
const D=window.MY_HOUSE,A=window.HOUSE_ART;
const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const others=(pool,not,n)=>shuffle(pool.filter(x=>!not.includes(x))).slice(0,n);
const I=window.AURAL_I18N,t=I.t,P=I.pick,EN=I.lang==='en',ar=I.num;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',A.icon(e.dataset.icon)));

/* ---------- the kid playing and their saved progress (assets/store.js); no kid or a locked lesson goes back to the road map ---------- */
const Store=window.AURAL_STORE,LID='my-house',kid=Store.current();
if(!kid||!Store.unlocked(LID,1)){location.replace('../../index.html');return;}
const saved=Store.lesson(LID),save=Store.save,open=l=>Store.unlocked(LID,l);
const nextLesson=(()=>{const all=window.AURAL_LESSONS||[],i=all.findIndex(l=>l.id===LID);return all[i+1];})();
let level=[1,2,3].includes(saved.level)&&open(saved.level)?saved.level:1;
$('kid').innerHTML=window.AURAL_KIT.face(kid);$('kid').title=kid.name;$('kid').setAttribute('aria-label',kid.name);
// titles and labels in the chosen language (assets/i18n.js)
const LESSON=(window.AURAL_LESSONS||[]).find(l=>l.id===LID),LI=(window.AURAL_LESSONS||[]).indexOf(LESSON);
document.title=`${P(LESSON,'title')} · ${t('app')}`;$('brand-title').textContent=$('lesson-title').textContent=P(LESSON,'title');$('brand-sub').textContent=t('lesson',{n:ar(LI+1)});
document.querySelectorAll('[data-lv]').forEach(e=>e.textContent=t('level',{n:ar(+e.dataset.lv)}));
I.apply();$('lang-slot').outerHTML=I.button();

/* ---------- sound: recorded file first, then the device's Arabic voice, then a caption ---------- */
const SOUND=Object.fromEntries(D.sounds.map(s=>[s.key,s]));
const player=new Audio();player.preload='auto';
const files=new Map();
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function file(n){
 if(!files.has(n))files.set(n,(async()=>{try{const r=await fetch(`sounds/${n}.m4a`);const t=r.headers.get('content-type')||'';if(!r.ok||t.includes('text/html'))return null;const b=await r.blob();return b.size?URL.createObjectURL(b):null;}catch{return null;}})());
 return files.get(n);
}
let voice=null;const pickVoice=()=>{try{voice=speechSynthesis.getVoices().find(v=>(EN?/^en/i:/^ar/i).test(v.lang))||null;}catch{voice=null;}};
if('speechSynthesis' in window){pickVoice();speechSynthesis.addEventListener?.('voiceschanged',pickVoice);}
let capTimer=0;
function caption(text){const c=$('caption');c.textContent=text;c.hidden=false;clearTimeout(capTimer);capTimer=setTimeout(()=>c.hidden=true,2600);}
function speak(text,shown=text){return new Promise(res=>{if(!voice)pickVoice();
 if(!voice){caption(shown);setTimeout(res,1500);return;}
 const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.85;u.onend=u.onerror=()=>res();
 speechSynthesis.speak(u);setTimeout(res,Math.max(2500,text.length*160));});}
async function sayOne(key){
 const s=SOUND[key];if(!s)return;
 const sp=window.AURAL_KIT.spoken(s),url=await file(sp.file);
 if(url){player.src=url;await new Promise(res=>{player.onended=player.onerror=player.onpause=res;player.play().catch(res);});}
 else await speak(sp.text,EN?s.textEn:window.AURAL_KIT.forKid(s.text));
}
let chain=0;
function hush(){chain++;player.pause();try{speechSynthesis.cancel();}catch{}document.body.classList.remove('speaking');}
async function say(...keys){
 hush();const me=chain;document.body.classList.add('speaking');
 for(const k of keys){if(me!==chain)return;await sayOne(k);}
 if(me===chain)document.body.classList.remove('speaking');
}
let ctx=null;
addEventListener('pointerdown',()=>{try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();}catch{}player.src=SILENT;player.play().catch(()=>{});},{once:true,capture:true});
function tone(ok){if(!ctx)return;const t=ctx.currentTime;(ok?[660,880,1175]:[330,247]).forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),at=t+i*.09;o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.14,at+.02);g.gain.exponentialRampToValueAtTime(.001,at+.3);o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.32);});}

const KIT=window.AURAL_KIT,burst=KIT.burst;

/* ---------- pictures and names for every kind of choice ---------- */
const ART={piece:id=>{const[p,c]=id.split(':');return A.piece(p,c);},person:A.person,action:A.action,object:A.object,place:A.place};
const NAME={piece:id=>{const[p,c]=id.split(':');return EN?P(D.parts[p],'name').replace(/^the /,`the ${P(D.colors[c],'name')} `):`${P(D.parts[p],'name')} ${P(D.colors[c],'name')}`;},person:id=>P(D.people[id],'name'),action:id=>P(D.actions[id],'name'),object:id=>P(D.objects[id],'name'),place:id=>P(D.places[id],'name')};
const card=(kind,id)=>`<button class="choice ${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const heldCard=h=>`<span class="held ${h.kind}" role="img" aria-label="${esc(NAME[h.kind](h.id))}">${ART[h.kind](h.id)}</span>`;

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 build:{
  intro:'intro.build',
  rounds:()=>D.build[level].map(r=>{
   const c=r.color||D.parts[r.part].def,answer=`${r.part}:${c}`;let opts;
   if(level===2)opts=[answer,`${r.part}:${others(['red','blue','yellow','green'],[c],1)[0]}`,`${others(Object.keys(D.parts),[r.part],1)[0]}:${c}`];
   else opts=[answer,...others(Object.keys(D.parts),[r.part],2).map(p=>`${p}:${D.parts[p].def}`)];
   return{...r,color:c,say:[r.say],steps:[{kind:'piece',where:'tray',options:shuffle(opts),answer}]};
  }),
  init(){scene.parts={};stage.innerHTML=`<div class="house-wrap">${A.house(scene.parts)}</div>`;},
  async finish(r){scene.parts[r.part]=r.color;stage.innerHTML=`<div class="house-wrap">${A.house(scene.parts,r.part)}</div>`;await wait(700);}
 },
 who:{
  intro:'intro.who',showHeld:true,
  rounds:()=>shuffle(D.who[level]).map(r=>{
   const people=()=>shuffle([r.person,...others(Object.keys(D.people),[r.person],2)]),steps=[];let held=[];
   if(level===1){if(r.ask==='person')steps.push({kind:'person',where:'tray',options:people(),answer:r.person});else{held=[{kind:'person',id:r.person}];steps.push({kind:'place',where:'stage',answer:r.room});}}
   else{steps.push({kind:'person',where:'tray',options:people(),answer:r.person});
    if(level===3)steps.push({kind:'action',where:'tray',options:shuffle([r.action,...others(D.whoActions,[r.action],2)]),answer:r.action});
    steps.push({kind:'place',where:'stage',answer:r.room});}
   return{...r,say:[r.say],held,steps};
  }),
  init(){stage.innerHTML=`<div class="dollhouse">${A.roof()}<div class="rooms">${D.rooms.map(id=>`<button class="room" type="button" data-choice="${id}" aria-label="${esc(P(D.places[id],'name'))}" disabled>${A.place(id)}<span class="occupants"></span></button>`).join('')}</div></div>`;},
  async finish(r){
   const box=stage.querySelector(`.room[data-choice="${r.room}"] .occupants`);
   box.insertAdjacentHTML('beforeend',`<span class="occ pop">${A.person(r.person)}${level===3&&r.action?A.action(r.action):''}</span>`);
   await wait(800);
  }
 },
 where:{
  intro:'intro.where',
  rounds:()=>{const all=Object.keys(D.objects);return shuffle(all).slice(0,D.whereRounds).map(o=>{const pl=D.objects[o].place;
   return{obj:o,place:pl,say:[level===1?'obj.'+o:level===2?'put.'+o:'desc.'+o],held:[],steps:[
    {kind:'object',where:'tray',options:shuffle([o,...others(all.filter(x=>D.objects[x].place!==pl),[],2)]),answer:o},
    {kind:'place',where:'tray',options:shuffle([pl,...others(Object.keys(D.places),[pl],2)]),answer:pl}]};});},
  init(){},
  round(){stage.innerHTML=`<div class="match"><div class="mslot obj" aria-hidden="true"><b>${EN?'?':'؟'}</b></div><div class="mslot plc" aria-hidden="true"><b>${EN?'?':'؟'}</b></div></div>`;},
  step(r,kind,id){const s=stage.querySelector(kind==='object'?'.obj':'.plc');s.innerHTML=ART[kind](id);s.classList.add('filled','pop');},
  async finish(r){stage.querySelector('.match').classList.add('joined');await say('place.'+r.place);await wait(300);}
 },
 book:{
  intro:'intro.book',manual:true,
  rounds:()=>D.book.map(p=>({...p,say:['book.'+p.id,...(level===3?['ask.'+p.id]:[])],held:[],repeated:false,
   steps:level===3?[{kind:'action',where:'tray',options:shuffle([p.action,others(Object.keys(D.actions),[p.action],1)[0]]),answer:p.action}]:[]})),
  init(){scene.book=KIT.book(stage);},
  // an open book: picture on the left page (tap it to hear the page's word), text on the right page
  round(p){scene.book.show({pic:`<button class="page-pic" type="button" data-say="${level===1?p.word:level===2?'phrase.'+p.id:'book.'+p.id}" aria-label="${esc(P(p,'lines')[0])}">${A.object(p.pic)}</button>`,
   text:`<p class="page-text"><span>${esc(KIT.forKid(P(p,'lines')[0]))}</span><span>${esc(KIT.forKid(P(p,'lines')[1]))}</span></p>`,num:ar(run.i+1)});},
  tools(p){return KIT.bookTools(scene.book,p,{icon:A.icon,last:run.i+1>=run.rounds.length});}
 }
};

/* ---------- one play-through of a station ---------- */
let run=null;
const cur=()=>run.rounds[run.i];
function show(id){for(const s of ['map','play'])$(s).hidden=s!==id;}
async function start(id){
 const S=ST[id];run={id,S,rounds:S.rounds(),i:0,first:0,repeated:0,results:[],busy:false};scene={};
 show('play');S.init();
 $('progress').innerHTML=run.rounds.map(()=>`<span class="pstar">${A.icon('star')}</span>`).join('');
 $('progress').setAttribute('aria-label',t('rounds',{n:ar(run.rounds.length)}));
 beginRound(true);
}
async function beginRound(first){
 const r=cur(),S=run.S;run.step=0;run.chosen=[];run.missed=false;run.busy=false;
 S.round?.(r);renderStep();
 $('progress').children[run.i]?.classList.add('now');
 await wait(first?250:350);if(!run||cur()!==r)return;
 if(first)await say(S.intro,'listen',...r.say);else say(...r.say);
}
function renderStep(){
 const r=cur(),s=r.steps[run.step],S=run.S;
 stage.querySelectorAll('.room').forEach(b=>b.disabled=!(s&&s.where==='stage'));
 stage.classList.toggle('choose',!!(s&&s.where==='stage'));
 const held=S.showHeld?[...r.held,...run.chosen]:[];
 const heldHtml=held.length?`<div class="held-row">${held.map(heldCard).join('')}</div>`:'';
 if(!s){tray.innerHTML=S.tools?S.tools(r):'';bindTools(r);return;}
 tray.innerHTML=heldHtml+(s.where==='tray'?`<div class="choices">${s.options.map(o=>card(s.kind,o)).join('')}</div>`:'');
}
function bindTools(r){
 const tick=$('tick'),next=$('page-next'),prev=$('page-prev'),bk=scene.book;if(!next)return;
 if(tick)tick.onclick=()=>{r.repeated=!r.repeated;tick.setAttribute('aria-pressed',r.repeated);if(r.repeated)tone(true);};
 if(prev)prev.onclick=()=>{hush();if(bk.back())renderStep();};
 next.onclick=()=>{hush();if(bk?.browsing){bk.forward();renderStep();return;}completeRound(true);};
}
async function pick(id,btn){
 if(!run||run.busy)return;
 const r=cur(),s=r.steps[run.step];if(!s)return;
 if(id!==s.answer){
  run.missed=true;btn.classList.remove('is-wrong');void btn.offsetWidth;btn.classList.add('is-wrong');tone(false);
  say('again',...r.say);return;
 }
 run.busy=true;btn.classList.add('is-correct');tone(true);burst(btn);
 run.chosen.push({kind:s.kind,id});run.S.step?.(r,s.kind,id);
 await wait(500);if(!run||cur()!==r)return;
 run.step++;
 if(run.step<r.steps.length){run.busy=false;renderStep();return;}
 if(!run.missed&&!run.saved)run.first++;
 if(run.S.manual){run.busy=false;renderStep();return;}
 hush();await run.S.finish(r);if(!run||cur()!==r)return;
 completeRound(!run.missed);
}
function completeRound(gold){
 if(run.missed&&!run.saved&&!run.S.manual)(run.miss=run.miss||[]).push(cur());
 const star=$('progress').children[run.i];star?.classList.remove('now');star?.classList.add(gold?'on':'soft');
 if(run.id==='book'&&cur().repeated)run.repeated++;
 run.i++;
 if(run.i<run.rounds.length)beginRound(false);else finishStation();
}
function rating(){
 const n=run.rounds.length;
 if(run.id==='book'&&level<3)return 3;
 const r=run.first/n;return r>=.9?3:r>=.6?2:1;
}
const opened=()=>({2:open(2),3:open(3),next:!!nextLesson&&Store.unlocked(nextLesson.id,1)});
function finishStation(){
 if(run.saved){showDone();return;}
 const stars=rating(),n=run.rounds.length,before=opened(),th=Store.therapist(),book=run.id==='book';
 // the repeat tick only exists in therapist mode; without it the book counts the pages read
 Store.record(LID,level,run.id,{stars,ok:book&&level<3?(th?run.repeated:n):run.first,n});
 const after=opened(),news=[...[2,3].filter(l=>after[l]&&!before[l]).map(l=>t('levelOpened',{n:ar(l)})),...(after.next&&!before.next?[t('lessonOpened',{title:P(nextLesson,'title')})]:[])];
 run.saved={stars,text:(book?[th?t('repeated',{ok:ar(run.repeated),n:ar(n)}):t('readAll'),...(level===3?[t('firstTry',{ok:ar(run.first),n:ar(n)})]:[])]:[t('firstTry',{ok:ar(run.first),n:ar(n)})]).map(x=>`<span>${x}</span>`).join('')+news.map(x=>`<span class="unlock">${I.icon('spark')}${esc(x)}</span>`).join('')};
 if(!repeatMissed())showDone();
}
// Missed items: one short unscored round of only those, right after the station's score is saved.
function repeatMissed(){
 if(!run.miss?.length)return false;
 const S=run.S,me=run;run.rounds=run.miss.map(r=>({...r,at:undefined,steps:r.steps.map(x=>x.options?{...x,options:shuffle(x.options)}:x)}));run.i=0;
 if(!S.keep){scene={};stage.innerHTML='';S.init?.();}
 $('progress').innerHTML=run.rounds.map(()=>`<span class="pstar">${A.icon('star')}</span>`).join('');
 $('progress').setAttribute('aria-label',t('rounds',{n:ar(run.rounds.length)}));
 caption(t('repeatRound'));say('again').then(()=>{if(run===me)beginRound(false);});
 return true;
}
function showDone(){
 const stars=run.saved.stars;
 const idx=D.stations.findIndex(s=>s.id===run.id),last=idx===D.stations.length-1;
 $('done-stars').innerHTML=[1,2,3].map(i=>`<span class="${i<=stars?'on':''}">${A.icon('star')}</span>`).join('');
 $('done-stars').setAttribute('aria-label',t('starsOf3',{n:ar(stars)}));
 $('done-text').innerHTML=run.saved.text;
 $('done-next').hidden=last;
 const all=D.stations.every(s=>saved.best[`${level}.${s.id}`]);
 window.AURAL_KIT.rate(LID,level,run.id);
 $('done').showModal();say(last&&all?'done':'bravo');
}

/* ---------- map screen ---------- */
function renderMap(){
 $('hero').innerHTML=A.house({roof:'red',door:'blue',window:'yellow',curtain:'red',chimney:'brick'});
 document.querySelectorAll('#levels [data-level]').forEach(b=>{const l=+b.dataset.level,on=l===level,ok=open(l);b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1;b.disabled=!ok;b.classList.toggle('locked',!ok);b.title=ok?'':t('finishLevelToOpen',{n:ar(l-1)});});
 $('stations').innerHTML=D.stations.map((s,i)=>{const best=saved.best[`${level}.${s.id}`]||0;
  return`<div class="station-wrap"><button class="station" type="button" data-station="${s.id}"><span class="station-num">${ar(i+1)}</span>${A.icon(s.icon,'station-icon')}<strong>${esc(P(s,'title'))}</strong><span class="mini-stars" aria-label="${t('starsOf3',{n:ar(best)})}">${[1,2,3].map(n=>`<span class="${n<=best?'on':''}">${A.icon('star')}</span>`).join('')}</span></button><button class="station-info" type="button" data-guide="${s.id}" aria-label="${t('guide')}" title="${t('guide')}">${A.icon('info')}</button></div>`;}).join('');
}
function setLevel(l){if(!open(l))return;level=l;saved.level=l;save();renderMap();}
$('levels').addEventListener('click',e=>{const b=e.target.closest('[data-level]');if(b)setLevel(+b.dataset.level);});
$('levels').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();let l=level;do l=((l-1+d+3)%3)+1;while(!open(l));setLevel(l);$('levels').querySelector(`[data-level="${l}"]`).focus();});
$('stations').addEventListener('click',e=>{const gb=e.target.closest('[data-guide]');if(gb){window.AURAL_KIT.guide(LID,gb.dataset.guide,level);return;}const b=e.target.closest('[data-station]');if(b)start(b.dataset.station);});
$('hero').addEventListener('click',()=>say('welcome'));

/* ---------- play controls ---------- */
// Swipe the story book like an Arabic book: finger to the right = next page, to the left = the page before.
KIT.swipe(stage,()=>{if(run&&run.id==='book')$('page-next')?.click();},()=>{if(run&&run.id==='book')$('page-prev')?.click();});
stage.addEventListener('click',e=>{const p=e.target.closest('.page-pic[data-say]');if(p)say(p.dataset.say);});
// Touch screens: drag a card from the tray onto the picture to choose it (tapping still works).
KIT.dragPick(tray,()=>stage,(id,b)=>pick(id,b));
tray.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)pick(b.dataset.choice,b);});
stage.addEventListener('click',e=>{const b=e.target.closest('.room[data-choice]');if(b&&!b.disabled)pick(b.dataset.choice,b);});
$('ear').addEventListener('click',()=>run&&say(...cur().say));
function toMap(){hush();run=null;renderMap();show('map');}
$('back').addEventListener('click',toMap);
$('done-map').addEventListener('click',()=>{$('done').close();toMap();});
$('done-again').addEventListener('click',()=>{$('done').close();start(run.id);});
$('done-next').addEventListener('click',()=>{const i=D.stations.findIndex(s=>s.id===run.id);$('done').close();start(D.stations[i+1].id);});
$('done').addEventListener('cancel',e=>{e.preventDefault();$('done').close();toMap();});

/* ---------- goals (shared with the dashboard), with this kid's status for each ---------- */
const GOAL_TAG={done:t('tDone'),now:t('tNow'),hard:t('tHard'),later:t('tLater')};
const lesson=(window.AURAL_LESSONS||[]).find(l=>l.id==='my-house');
$('open-goals').hidden=!Store.therapist(); // goals are the therapist's
$('open-goals').addEventListener('click',()=>{
 const g=lesson?.goals||{};
 $('goals-body').innerHTML=[1,2,3].map(l=>`<section class="goal-level${l===level?' current':''}"><h3>${t('level',{n:ar(l)})}${g[l]?.unit?` <small>${esc(P(g[l],'unit'))}</small>`:''}</h3><ul class="goal-list">${(g[l]?.items||[]).map(x=>{const st=Store.goalStatus(LID,l,x);return`<li class="g-${st}">${esc(P(x,'text'))} <span class="g-tag">${GOAL_TAG[st]}</span>${x.speak?` <span class="g-talk">${I.icon('talk')}${t('tTalk')}</span>`:''}</li>`;}).join('')}</ul></section>`).join('');
 $('goals').showModal();
});
document.querySelectorAll('dialog [data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog.goals').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));

renderMap();
{const go=Store.autostart(),st=go&&D.stations.find(x=>x.id===go.station);if(st&&open(go.level)){setLevel(go.level);window.AURAL_KIT.tapToStart(P(st,'title'),()=>start(st.id));}}
if(new URLSearchParams(location.search).has('test'))window.MY_HOUSE_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
