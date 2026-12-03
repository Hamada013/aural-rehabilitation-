'use strict';
// Lessons 1–3 (play sounds): one engine runs all three, each from its own lessons/NN-name/index.html (body data-lesson). Four stations, two levels:
// L1 hear a play sound, choose of two pictures; L2 hear one key word, choose of three. Each station opens with a coaching
// card for the parent. Shared pieces (rating, guide, drag, burst) come from assets/kit.js; progress from assets/store.js.
(()=>{
const D=window.PLAY_DATA,A=window.PLAY_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE;
const LID=document.body.dataset.lesson,L=D.LESSONS[LID];
const $=id=>document.getElementById(id),{ar,esc,burst}=KIT,I=window.AURAL_I18N,t=I.t,P=I.pick,EN=I.lang==='en';
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',A.icon(e.dataset.icon)||window.HOUSE_ART?.icon?.(e.dataset.icon)||''));

/* ---------- the kid and the lesson; no kid or an unknown lesson goes back to the road map ---------- */
const kid=Store.current(),LESSON=(window.AURAL_LESSONS||[]).find(l=>l.id===LID);
if(!kid||!L||!LESSON||!Store.unlocked(LID,1)){location.replace('../../index.html');return;}
const saved=Store.lesson(LID),save=Store.save,open=l=>Store.unlocked(LID,l),SOUNDS=D.SOUNDS[LID];
const LI=window.AURAL_LESSONS.indexOf(LESSON),nextLesson=window.AURAL_LESSONS[LI+1];
let level=[1,2].includes(saved.level)&&open(saved.level)?saved.level:1;
$('kid').innerHTML=window.AURAL_KIT.face(kid);$('kid').title=kid.name;$('kid').setAttribute('aria-label',kid.name);
document.title=`${P(LESSON,'title')} · ${t('app')}`;$('brand-title').textContent=$('lesson-title').textContent=P(LESSON,'title');
$('brand-sub').textContent=t('lesson',{n:ar(LI+1)});
document.querySelectorAll('[data-lv]').forEach(e=>e.textContent=t('level',{n:ar(+e.dataset.lv)}));
I.apply();$('lang-slot').outerHTML=I.button();
document.querySelectorAll('[data-t-parent="forParents"]').forEach(e=>e.textContent=EN?'For the parent':'للأهل');
$('coach-go').textContent=EN?'Let’s play':'يلّا نلعب';

/* ---------- sound: recorded file (sounds/<n>.m4a) first, then the device's Arabic voice, then a caption ---------- */
const BY=new Map(SOUNDS.map(s=>[s.text,s]));
const player=new Audio();player.preload='auto';const files=new Map();
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function file(n){if(!files.has(n))files.set(n,(async()=>{try{const r=await fetch(`sounds/${EN?'en/':''}${n}.m4a`);const ty=r.headers.get('content-type')||'';if(!r.ok||ty.includes('text/html'))return null;const b=await r.blob();return b.size?URL.createObjectURL(b):null;}catch{return null;}})());return files.get(n);}
let voice=null;const pickVoice=()=>{try{voice=speechSynthesis.getVoices().find(v=>(EN?/^en/i:/^ar/i).test(v.lang))||null;}catch{voice=null;}};
if(window.speechSynthesis){pickVoice();speechSynthesis.addEventListener?.('voiceschanged',pickVoice);}
let capTimer=0;function caption(text){const c=$('caption');c.textContent=text;c.hidden=false;clearTimeout(capTimer);capTimer=setTimeout(()=>c.hidden=true,2600);}
function speak(text){return new Promise(res=>{if(!voice)pickVoice();if(!voice){caption(text);setTimeout(res,1500);return;}
 const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.8;u.onend=u.onerror=()=>res();speechSynthesis.speak(u);setTimeout(res,Math.max(2500,text.length*160));});}
// a line is given in Arabic; the English twin comes from the sound list
async function sayOne(text){const s=BY.get(text);const girl=s&&KIT.girlLine(s.text),url=s?await file(girl?s.n+'f':s.n):null;
 if(url){player.src=url;await new Promise(res=>{player.onended=player.onerror=player.onpause=res;player.play().catch(res);});}else await speak(girl||(EN&&s?.textEn)||text);}
let chain=0;function hush(){chain++;player.pause();try{speechSynthesis.cancel();}catch{}document.body.classList.remove('speaking');}
async function say(...lines){hush();const me=chain;document.body.classList.add('speaking');for(const l of lines){if(me!==chain)return;await sayOne(l);}if(me===chain)document.body.classList.remove('speaking');}
let ctx=null;
addEventListener('pointerdown',()=>{try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();}catch{}player.src=SILENT;player.play().catch(()=>{});},{once:true,capture:true});
// soft feedback for under-threes: a gentle chime, a low hum for "try again" (no harsh buzz)
function tone(ok){if(!ctx)return;const t0=ctx.currentTime;(ok?[523,659,784]:[262]).forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),at=t0+i*.1;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(ok?.12:.06,at+.03);g.gain.exponentialRampToValueAtTime(.001,at+.35);o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.37);});}
const line=(o,k)=>EN?(o[k+'En']||o[k]):o[k];

/* ---------- rounds for each station ---------- */
function rounds(st){
 const n=level===1?2:3;
 if(st.items){
  // L2 uses only items with their own instruction (the same sentence twice would have two right answers)
  const pool=level===1?st.items:st.items.filter((x,i,a)=>a.findIndex(y=>y.l2===x.l2)===i);
  return shuffle(pool).map(x=>{const alt=level===1&&st.l1pair?.[x.pic]?[st.l1pair[x.pic]]:shuffle(pool.filter(y=>y.pic!==x.pic&&y.l1!==x.l1)).map(y=>y.pic).slice(0,n-1);
   return{say:[level===1?x.l1:x.l2],sayView:level===1?line(x,'l1'):line(x,'l2'),answer:x.pic,options:shuffle([x.pic,...alt.slice(0,n-1)])};});
 }
 const pages=st.pages||D.SONGS[st.song];
 return pages.map(p=>({page:p,say:[p.text,p.q],sayView:line(p,'q'),answer:p.ans,options:shuffle([p.ans,...shuffle(p.alt).slice(0,n-1)])}));
}

/* ---------- the stage: one big scene per station, the chosen picture lands in it ---------- */
const stage=$('stage'),tray=$('tray');
const SCENE={
 bear:()=>`<div class="b-scene"><div class="b-bear">${window.HOUSE_ART.object('bear')}<span class="b-mouth"></span></div><div class="b-land" id="land"></div></div>`,
 tub:()=>`<div class="b-scene"><div class="b-tub">${A.tub()}<div class="b-land in-tub" id="land"></div></div></div>`,
 bed:()=>`<div class="b-scene"><div class="b-land big" id="land">${A.pic('doll:sleep')}</div></div>`,
 dough:()=>`<div class="b-scene"><div class="b-land big" id="land">${A.pic('dough:pat')}</div></div>`,
 face:()=>`<div class="b-scene"><div class="b-face" id="face">${A.face([])}</div></div>`,
 table:()=>`<div class="b-scene"><div class="b-land big" id="land">${A.pic('mess:messy')}</div></div>`,
 tower:()=>`<div class="b-scene"><div class="b-land big" id="land">${A.pic('tower:up')}</div></div>`,
 road:()=>`<div class="b-scene b-road"><div class="b-lane"></div><div class="b-land" id="land"></div><span class="b-go" id="go" hidden>${EN?'Go!':'يلّا!'}</span></div>`,
 acts:()=>`<div class="b-scene"><div class="b-land big" id="land"></div></div>`,
 book:()=>`<div class="b-scene"><div class="b-page" id="page"></div></div>`,
 song:()=>`<div class="b-scene"><div class="b-page" id="page"></div></div>`
};
let st=null,run=null,face=[];
function showPage(r){const pg=$('page');if(!pg||!r.page)return;pg.innerHTML=`<div class="b-pic">${A.pic(r.page.pic)}</div><p class="b-text">${esc(line(r.page,'text'))}</p>`;pg.classList.remove('turn');void pg.offsetWidth;pg.classList.add('turn');}
function land(id){
 if(st.scene==='face'){face=[...new Set([...face,id.split(':')[1]])];$('face').innerHTML=A.face(face);$('face').classList.remove('pop');void $('face').offsetWidth;$('face').classList.add('pop');return;}
 const l=$('land');if(!l)return;
 if(st.scene==='road'){l.innerHTML=`<span class="b-car">${A.pic(id)}</span>`;const g=$('go');g.hidden=false;setTimeout(()=>{l.querySelector('.b-car')?.classList.add('drive');g.hidden=true;},900);return;}
 if(st.scene==='bear'||st.scene==='tub'){l.innerHTML=`<span class="b-drop">${A.pic(id)}</span>`;return;}
 l.innerHTML=A.pic(id);l.classList.remove('pop');void l.offsetWidth;l.classList.add('pop');
}

/* ---------- one play-through of a station ---------- */
const card=id=>`<button class="choice" type="button" data-choice="${esc(id)}" aria-label="${esc(id.split(':')[1])}">${A.pic(id)}</button>`;
function show(id){for(const s of ['map','play'])$(s).hidden=s!==id;}
async function coach(s){const c=D.COACH[s.coach];$('coach-title').textContent=line(c,'name');$('coach-tip').textContent=line(c,'tip');
 $('coach').showModal();await new Promise(res=>{$('coach-go').onclick=()=>{$('coach').close();res();};$('coach').oncancel=e=>{e.preventDefault();$('coach').close();res();};});}
async function start(id){
 hush();st=L.stations.find(s=>s.id===id);face=[];await coach(st);
 run={id,rounds:rounds(st),i:0,first:0,missed:false,busy:false};
 show('play');stage.innerHTML=SCENE[st.scene]();tray.innerHTML='';
 $('progress').innerHTML=run.rounds.map(()=>`<span class="pstar">${window.HOUSE_ART.icon('star')}</span>`).join('');
 $('progress').setAttribute('aria-label',t('rounds',{n:ar(run.rounds.length)}));
 beginRound(true);
}
async function beginRound(first){
 const r=run.rounds[run.i];run.missed=false;run.busy=false;
 showPage(r);
 // listening first: the pictures come after the words (shown face down until the sentence ends)
 tray.innerHTML=`<p class="b-say">${esc(KIT.forKid(r.sayView))}</p><div class="choices hidden">${r.options.map(card).join('')}</div>`;
 $('progress').children[run.i]?.classList.add('now');
 await wait(first?300:450);if(!run||run.rounds[run.i]!==r)return;
 await say(...(first?[SOUNDS[0].text]:[]),...r.say);
 tray.querySelector('.choices')?.classList.remove('hidden');
}
async function pick(id,btn){
 if(!run||run.busy)return;const r=run.rounds[run.i];if(tray.querySelector('.choices.hidden'))tray.querySelector('.choices').classList.remove('hidden');
 if(id!==r.answer){run.missed=true;btn.classList.remove('is-wrong');void btn.offsetWidth;btn.classList.add('is-wrong');tone(false);say(SOUNDS[2].text,...r.say.slice(-1));return;}
 run.busy=true;tone(true);burst(btn);btn.classList.add('is-correct');land(id);
 if(!run.missed&&!run.saved)run.first++;if(run.missed&&!run.saved)(run.miss=run.miss||[]).push(r);
 const star=$('progress').children[run.i];star?.classList.remove('now');star?.classList.add(run.missed?'soft':'on');
 await wait(st.scene==='road'?1900:1100);if(!run||run.rounds[run.i]!==r)return;
 run.i++;if(run.i<run.rounds.length)beginRound(false);else finish();
}
function finish(){
 if(run.saved){showDone();return;}
 const n=run.rounds.length,rt=run.first/n,stars=rt>=.9?3:rt>=.6?2:1;
 const opened=()=>({2:open(2),next:!!nextLesson&&Store.unlocked(nextLesson.id,1)}),before=opened();
 Store.record(LID,level,run.id,{stars,ok:run.first,n});
 const after=opened(),news=[...(after[2]&&!before[2]?[t('levelOpened',{n:ar(2)})]:[]),...(after.next&&!before.next?[t('lessonOpened',{title:P(nextLesson,'title')})]:[])];
 run.saved={stars,text:`<span>${t('firstTry',{ok:ar(run.first),n:ar(n)})}</span>`+news.map(x=>`<span class="unlock">${I.icon('spark')}${esc(x)}</span>`).join('')};
 if(!repeatMissed())showDone();
}
// Missed items: one short unscored round of only those, right after the station's score is saved.
function repeatMissed(){
 if(!run.miss?.length)return false;
 run.rounds=run.miss.map(r=>({...r,options:shuffle(r.options)}));run.i=0;face=[];stage.innerHTML=SCENE[st.scene]();
 $('progress').innerHTML=run.rounds.map(()=>`<span class="pstar">${window.HOUSE_ART.icon('star')}</span>`).join('');
 $('progress').setAttribute('aria-label',t('rounds',{n:ar(run.rounds.length)}));
 const me=run;tray.innerHTML='';caption(t('repeatRound'));say(SOUNDS[2].text).then(()=>{if(run===me)beginRound(false);});
 return true;
}
function showDone(){
 const stars=run.saved.stars;
 const idx=L.stations.findIndex(s=>s.id===run.id),last=idx===L.stations.length-1;
 $('done-stars').innerHTML=[1,2,3].map(i=>`<span class="${i<=stars?'on':''}">${window.HOUSE_ART.icon('star')}</span>`).join('');
 $('done-stars').setAttribute('aria-label',t('starsOf3',{n:ar(stars)}));
 $('done-text').innerHTML=run.saved.text;
 $('done-next').hidden=last;KIT.rate(LID,level,run.id);$('done').showModal();say(last?SOUNDS[3].text:SOUNDS[1].text);
}

/* ---------- map ---------- */
function renderMap(){
 $('hero').innerHTML=A.HERO[L.hero]();
 document.querySelectorAll('#levels [data-level]').forEach(b=>{const l=+b.dataset.level,on=l===level,ok=open(l);b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1;b.disabled=!ok;b.classList.toggle('locked',!ok);b.title=ok?'':t('finishLevelToOpen',{n:ar(l-1)});});
 $('stations').innerHTML=L.stations.map((s,i)=>{const best=saved.best[`${level}.${s.id}`]||0;
  return`<div class="station-wrap"><button class="station" type="button" data-station="${s.id}"><span class="station-num">${ar(i+1)}</span>${A.icon(s.icon,'station-icon')}<strong>${esc(P(s,'title'))}</strong><span class="mini-stars" aria-label="${t('starsOf3',{n:ar(best)})}">${[1,2,3].map(k=>`<span class="${k<=best?'on':''}">${window.HOUSE_ART.icon('star')}</span>`).join('')}</span></button><button class="station-info" type="button" data-guide="${s.id}" aria-label="${t('guide')}" title="${t('guide')}">${window.HOUSE_ART.icon('info')}</button></div>`;}).join('');
}
function setLevel(l){if(!open(l))return;level=l;saved.level=l;save();renderMap();}
$('levels').addEventListener('click',e=>{const b=e.target.closest('[data-level]');if(b)setLevel(+b.dataset.level);});
$('levels').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();setLevel(level===1?2:1);$('levels').querySelector(`[data-level="${level}"]`).focus();});
$('stations').addEventListener('click',e=>{const g=e.target.closest('[data-guide]');if(g){KIT.guide(LID,g.dataset.guide,level);return;}const b=e.target.closest('[data-station]');if(b)start(b.dataset.station);});
$('hero').addEventListener('click',()=>say(SOUNDS[0].text));
tray.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)pick(b.dataset.choice,b);});
KIT.dragPick(tray,()=>stage,(id,b)=>pick(id,b));
$('ear').addEventListener('click',()=>run&&say(...run.rounds[run.i].say));
function toMap(){hush();run=null;renderMap();show('map');}
$('back').addEventListener('click',toMap);
$('done-map').addEventListener('click',()=>{$('done').close();toMap();});
$('done-again').addEventListener('click',()=>{$('done').close();start(run.id);});
$('done-next').addEventListener('click',()=>{const i=L.stations.findIndex(s=>s.id===run.id);$('done').close();start(L.stations[i+1].id);});
$('done').addEventListener('cancel',e=>{e.preventDefault();$('done').close();toMap();});
const GOAL_TAG={done:t('tDone'),now:t('tNow'),hard:t('tHard'),later:t('tLater')};
$('open-goals').hidden=!Store.therapist(); // goals are the therapist's
$('open-goals').addEventListener('click',()=>{const g=LESSON.goals||{};
 $('goals-body').innerHTML=[1,2].map(l=>`<section class="goal-level${l===level?' current':''}"><h3>${t('level',{n:ar(l)})} <small>${esc(P(g[l]||{},'unit'))}</small></h3><ul class="goal-list">${(g[l]?.items||[]).map(x=>{const s=Store.goalStatus(LID,l,x);return`<li class="g-${s}">${esc(P(x,'text'))} <span class="g-tag">${GOAL_TAG[s]}</span>${x.speak?` <span class="g-talk">${I.icon('talk')}${t('tTalk')}</span>`:''}</li>`;}).join('')}</ul></section>`).join('')+
  `<p class="b-source">${EN?'Ideas from':'الأفكار من'} MED-EL Lesson Kits for Babies. ${EN?'Words, games and pictures are our own.':'الكلمات والألعاب والرسوم من عنّا.'}</p>`;
 $('goals').showModal();});
document.querySelectorAll('dialog [data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog.goals').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));
renderMap();
{const go=Store.autostart();if(go&&L.stations.some(x=>x.id===go.station)&&open(go.level)){setLevel(go.level);start(go.station);}}
if(new URLSearchParams(location.search).has('test'))window.PLAY_TEST={run:()=>run&&{id:run.id,i:run.i,n:run.rounds.length,round:run.rounds[run.i]},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
