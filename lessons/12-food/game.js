'use strict';
// Lesson 12 · طعامنا. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_FOOD,A=window.FOOD_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='food';
const $=id=>document.getElementById(id),{ar,esc,burst}=KIT,I=window.AURAL_I18N,t=I.t,P=I.pick,EN=I.lang==='en';
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const others=(pool,not,n)=>shuffle(pool.filter(x=>!not.includes(x))).slice(0,n);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',A.icon(e.dataset.icon)));

/* ---------- the kid playing and their saved progress; no kid or a locked lesson goes back to the road map ---------- */
const kid=Store.current();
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

/* ---------- pictures and names for every kind of choice ---------- */
const two=id=>id.split(':'),FN=f=>(D.foods[f]||D.utensils[f])[EN?1:0];
const NAME={food:FN,tool:FN,eater:id=>{const[w,f]=two(id);return`${D.names[w][EN?1:0]}، ${FN(f)}`;}};
const ART={food:A.food,tool:A.tool,eater:id=>A.eats(...two(id))};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const FOODS=Object.keys(D.foods),MARK=`<b>${EN?'?':'؟'}</b>`;
const foods=(x,n,extra)=>({where:'tray',kind:'food',options:shuffle([...x,...others(FOODS,x,n)]),...(x.length>1?{answers:x}:{answer:x[0]}),...extra});

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · I like it: L1 the food, then like or not; L2 two foods + like or not; L3 two foods «لكن» a third.
 like:{
  intro:'intro.like',
  rounds(){
   const side=(y,x)=>({where:'stage',only:'.side12',answer:y?'yes':'no',...x});
   if(level===1)return shuffle(D.l1).map(([f,y])=>({say:['this.'+f],steps:[foods([f],2),side(y,{say:[y?'yes':'no']})]}));
   if(level===2)return shuffle(D.l2).map(([a,b,y])=>({say:[`both.${a}.${b}`],steps:[foods([a,b],2),side(y)]}));
   return shuffle(D.l3).map(([a,b,c,y])=>{const o=shuffle([a,b,c,...others(FOODS,[a,b,c],1)]),x={where:'tray',kind:'food',options:o};
    const pair={...x,answers:[a,b],into:y?'yes':'no'},one={...x,answer:c,into:y?'no':'yes'};
    return{say:[`but.${a}.${b}.${c}`],steps:[pair,{...one,say:[y?'q.dislike':'q.like']}]};});
  },
  init(){},
  glow(r){const s=r.steps[run.step];stage.querySelectorAll('.side12').forEach(b=>b.classList.toggle('glow',!!s?.into&&s.into===b.dataset.choice));},
  round(r){r.held=[];const side=(id,feel,l)=>`<button class="side12 s-${id}" type="button" data-choice="${id}" aria-label="${l}" disabled><span class="mood12">${A.sami(feel)}</span><span class="shelf12" id="in-${id}"></span></button>`;
   stage.innerHTML=`<div class="mat12">${side('yes','happy',EN?'I like it':'أحبّه')}${side('no','unsure',EN?'I don’t like it':'لا أحبّه')}</div>`;this.glow(r);},
  tray(r){return`<div class="held-row">${r.held.map(f=>`<span class="held">${A.food(f)}</span>`).join('')}</div>`;},
  drop(id,f){$('in-'+id).insertAdjacentHTML('beforeend',`<span class="pop12">${A.food(f)}</span>`);},
  step(r,s,id){if(s.where==='stage'){r.held.forEach(f=>this.drop(id,f));return;}
   if(s.into){this.drop(s.into,id);const n=r.steps[run.step+1];if(n&&(!s.answers||run.got.length===s.answers.length))setTimeout(()=>{if(cur()===r)this.glow(r);},600);}else r.held.push(id);},
  async finish(){await wait(800);}
 },
 // 2 · What will you eat: a folded paper with four meals. L1 the meal, then the food; L2 food + meal; L3 clues + meal.
 meal:{
  intro:'intro.meal',
  rounds(){
   const meal=(m,x)=>({where:'stage',only:'.flap12',answer:m,...x});
   if(level===1)return shuffle(D.e1).map(([m,f])=>({f,say:['time.'+m],steps:[meal(m),foods([f],2,{say:['eat.'+f]})]}));
   if(level===2)return shuffle(D.e2).map(([f,m])=>({f,say:[`for.${f}.${m}`],steps:[foods([f],2),meal(m)]}));
   return shuffle(D.e3).map(([f,m,o])=>({f,say:[`clue.${f}.${m}`],steps:[{where:'tray',kind:'food',options:shuffle([f,...o]),answer:f},meal(m)]}));
  },
  init(){},
  round(){stage.innerHTML=`<div class="paper12">${A.meals.map(m=>`<button class="flap12" type="button" data-choice="${m}" aria-label="${esc(D.meals[m][EN?1:0])}" disabled>${A.meal(m)}</button>`).join('')}<span class="heart12" id="heart12">${MARK}</span></div>`;},
  step(r,s,id){if(s.where==='tray'){$('heart12').classList.add('full');$('heart12').innerHTML=A.food(id);}},
  async finish(){stage.querySelector('.paper12').classList.add('fold');await say('yum');await wait(500);}
 },
 // 3 · Make a plate: L1 a food or a utensil; L2 who + food; L3 who + two foods.
 plate:{
  intro:'intro.plate',
  rounds(){
   if(level===1)return shuffle(D.p1).map(x=>({say:['put.'+x],steps:[D.utensils[x]?{where:'tray',kind:'tool',options:shuffle(Object.keys(D.utensils)),answer:x}:foods([x],2)]}));
   const who=w=>({where:'stage',only:'.guest12',answer:w});
   return shuffle(level===2?D.p2:D.p3).map(([w,...f])=>({w,say:[`want${level===3?2:''}.${[w,...f].join('.')}`],steps:[who(w),foods(f,2)]}));
  },
  init(){scene.foods=[];scene.tools=[];},
  paint(pop){stage.innerHTML=`<div class="table12"><span class="plate12">${A.plate()}<span class="onplate12">${scene.foods.map(f=>`<i class="${f===pop?'pop12':''}">${A.food(f)}</i>`).join('')}</span></span><span class="rack12">${A.tools.map(x=>`<i class="${scene.tools.includes(x)?'on':''}">${scene.tools.includes(x)?A.tool(x):''}</i>`).join('')}</span></div>`;},
  round(){if(level===1){this.paint();return;}
   stage.innerHTML=`<div class="guests12">${Object.keys(D.people).map(w=>`<button class="guest12" type="button" data-choice="${w}" aria-label="${esc(D.people[w][EN?2:0])}" disabled>${A.person(w)}<span class="own12"></span></button>`).join('')}</div>`;},
  step(r,s,id,btn){
   if(level===1){(D.utensils[id]?scene.tools:scene.foods).push(id);this.paint(id);return;}
   if(s.where==='stage'){btn.classList.add('chosen');stage.querySelector('.guests12').classList.add('picked');return;}
   stage.querySelector('.chosen .own12').insertAdjacentHTML('beforeend',`<span class="pop12">${A.food(id)}</span>`);},
  async finish(){await wait(300);if(level>1||run.i===run.rounds.length-1)await say('yum');await wait(300);}
 },
 // 4 · The food book (our own): L1 the food; L2 who + food; L3 remember the page before.
 book:{
  intro:'intro.book',
  rounds(){
   const all=D.book.map(x=>x[1]),boys=['rami','basem','mousa','karim'],girl=w=>!boys.includes(w);
   const pick=f=>({where:'tray',kind:'food',options:shuffle([f,...others(all,[f],2)]),answer:f});
   return D.book.map(([w,f],i)=>{
    if(level===1)return{w,f,say:['page.'+w,'q.picture'],steps:[pick(f)]};
    if(level===2){const o=shuffle(D.book.filter(x=>girl(x[0])!==girl(w)))[0][0],g=others(all,[f],1)[0];return{w,f,say:['page.'+w,'q.picture'],steps:[{where:'tray',kind:'eater',options:shuffle([`${w}:${f}`,`${o}:${f}`,`${w}:${g}`,`${o}:${g}`]),answer:`${w}:${f}`}]};}
    const[pw,pf]=D.book[i?i-1:0];return{w,f,say:['page.'+w,'ate.'+pw],steps:[{...pick(pf),options:shuffle([pf,...(i?[f]:[]),...others(all,[pf,f],i?1:2)])}]};
   });
  },
  init(){scene.book=KIT.book(stage);},
  round(r){const line=P(D.sounds.find(s=>s.key==='page.'+r.w),'text');
   scene.book.show({pic:`<button class="page-pic" type="button" data-say="page.${r.w}" aria-label="${esc(line)}"><span class="ask12">${A.icon('food')}</span></button>`,text:`<p class="page-text"><span>${esc(line)}</span></p>`,num:ar(D.book.findIndex(x=>x[0]===r.w)+1)});},
  step(r){const b=stage.querySelector('.bk-pic .page-pic');if(b)b.innerHTML=A.eats(r.w,r.f);},
  async finish(){await wait(1000);}
 }
};

/* ---------- one play-through of a station ---------- */
let run=null;
const cur=()=>run.rounds[run.i];
const stepSay=()=>{const r=cur(),s=r.steps[run.step];return s?.say||r.say;};
function show(id){for(const s of ['map','play'])$(s).hidden=s!==id;}
async function start(id){
 hush();const S=ST[id];run={id,S,rounds:S.rounds(),i:0,first:0,repeated:0,busy:true,got:[]};scene={};const me=run;
 show('play');stage.innerHTML='';tray.innerHTML='';stage.classList.remove('choose');
 $('progress').innerHTML=run.rounds.map(()=>`<span class="pstar">${A.icon('star')}</span>`).join('');
 $('progress').setAttribute('aria-label',t('rounds',{n:ar(run.rounds.length)}));
 await S.init?.();if(run!==me)return;
 beginRound(true);
}
async function beginRound(first){
 const r=cur(),S=run.S;run.step=0;run.missed=false;run.busy=false;run.got=[];
 S.round?.(r);renderStep();
 $('progress').children[run.i]?.classList.add('now');
 await wait(first?250:350);if(!run||cur()!==r)return;
 await(first?say(S.intro,'listen',...r.say):say(...r.say));if(run&&cur()===r)S.heard?.();
}
function renderStep(){
 const r=cur(),s=r.steps[run.step],S=run.S;
 stage.querySelectorAll('[data-choice]').forEach(b=>b.disabled=!(s&&s.where==='stage'&&(!s.only||b.matches(s.only)))||b.classList.contains('done'));
 stage.classList.toggle('choose',!!(s&&s.where==='stage'));
 if(!s){tray.innerHTML=S.tools&&!r.auto?S.tools(r):'';bindTools(r);return;}
 tray.innerHTML=s.where==='tray'?`<div class="choices">${s.options.map(o=>card(s.kind,o)).join('')}</div>`:(S.tray?.(r,s)||'');
}
function bindTools(r){
 const tick=$('tick'),next=$('page-next'),prev=$('page-prev'),bk=scene.book;if(!next)return;
 if(tick)tick.onclick=()=>{r.repeated=!r.repeated;tick.setAttribute('aria-pressed',r.repeated);if(r.repeated)tone(true);};
 if(prev)prev.onclick=()=>{hush();if(bk?.back())renderStep();};
 next.onclick=()=>{hush();if(bk?.browsing){bk.forward();renderStep();return;}completeRound(true);};
}
async function pick(id,btn){
 if(!run||run.busy)return;
 const r=cur(),s=r.steps[run.step];if(!s)return;
 const ok=s.accept?s.accept.includes(id):s.answers?s.answers.includes(id)&&!run.got.includes(id):String(id)===String(s.answer);
 if(!ok){
  run.missed=true;btn.classList.remove('is-wrong');void btn.offsetWidth;btn.classList.add('is-wrong');tone(false);
  run.S.wrong?.(id,btn);say('again',...stepSay());return;
 }
 tone(true);burst(btn);
 if(s.answers){run.got.push(id);btn.classList.add('done');btn.disabled=true;run.S.step?.(r,s,id,btn);if(run.got.length<s.answers.length)return;}
 else{btn.classList.add('is-correct');run.S.step?.(r,s,id,btn);}
 run.busy=true;await wait(550);if(!run||cur()!==r)return;
 run.step++;run.got=[];
 if(run.step<r.steps.length){run.busy=false;renderStep();const ns=r.steps[run.step];if(ns.say)say(...ns.say);return;}
 if(!run.missed&&!run.saved)run.first++;
 if(run.S.manual&&!r.auto){run.busy=false;renderStep();return;}
 hush();await run.S.finish?.(r);if(!run||cur()!==r)return;
 completeRound(!run.missed);
}
function completeRound(gold){
 if(run.missed&&!run.saved&&!run.S.manual)(run.miss=run.miss||[]).push(cur());
 const r=cur(),star=$('progress').children[run.i];star?.classList.remove('now');star?.classList.add(gold&&!run.missed?'on':'soft');
 run.i++;
 if(run.i<run.rounds.length)beginRound(false);else finishStation();
}
function rating(){const r=run.first/run.rounds.length;return r>=.9?3:r>=.6?2:1;}
const opened=()=>({2:open(2),3:open(3),next:!!nextLesson&&Store.unlocked(nextLesson.id,1)});
function finishStation(){
 if(run.saved){showDone();return;}
 const stars=rating(),n=run.rounds.length,before=opened();
 Store.record(LID,level,run.id,{stars,ok:run.first,n});
 const after=opened(),news=[...[2,3].filter(l=>after[l]&&!before[l]).map(l=>t('levelOpened',{n:ar(l)})),...(after.next&&!before.next?[t('lessonOpened',{title:P(nextLesson,'title')})]:[])];
 run.saved={stars,text:([t('firstTry',{ok:ar(run.first),n:ar(run.rounds.length)})]).map(x=>`<span>${x}</span>`).join('')+news.map(x=>`<span class="unlock">${I.icon('spark')}${esc(x)}</span>`).join('')};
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
 KIT.rate(LID,level,run.id);
 $('done').showModal();say(last&&all?'done':'bravo');
}

/* ---------- map screen ---------- */
function renderMap(){
 $('hero').innerHTML=A.hero();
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
tray.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)pick(b.dataset.choice,b);});
stage.addEventListener('click',e=>{const p=e.target.closest('.page-pic[data-say]');if(p){say(p.dataset.say);return;}const b=e.target.closest('[data-choice]');if(b&&!b.disabled)pick(b.dataset.choice,b);});
KIT.swipe(stage,()=>{if(run?.S.manual)$('page-next')?.click();},()=>{if(run?.S.manual)$('page-prev')?.click();});
// Touch screens: drag a card from the tray onto the picture to choose it; tapping still works.
KIT.dragPick(tray,()=>stage,(id,b)=>pick(id,b));
$('ear').addEventListener('click',()=>run&&say(...stepSay()));
function toMap(){hush();run=null;renderMap();show('map');}
$('back').addEventListener('click',toMap);
$('done-map').addEventListener('click',()=>{$('done').close();toMap();});
$('done-again').addEventListener('click',()=>{$('done').close();start(run.id);});
$('done-next').addEventListener('click',()=>{const i=D.stations.findIndex(s=>s.id===run.id);$('done').close();start(D.stations[i+1].id);});
$('done').addEventListener('cancel',e=>{e.preventDefault();$('done').close();toMap();});

/* ---------- goals (shared with the dashboard), with this kid's status for each ---------- */
const GOAL_TAG={done:t('tDone'),now:t('tNow'),hard:t('tHard'),later:t('tLater')};
const lesson=(window.AURAL_LESSONS||[]).find(l=>l.id===LID);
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
if(new URLSearchParams(location.search).has('test'))window.MY_FOOD_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
