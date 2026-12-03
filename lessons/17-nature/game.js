'use strict';
// Lesson 17 · الطبيعة. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_NATURE,A=window.NATURE_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='nature';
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

/* ---------- pictures and names for every kind of choice (the movements come from lesson 10, the senses from lesson 11) ---------- */
const BODY=window.BODY_ART,SENSE=window.FACES_ART,two=id=>id.split(':');
const thingName=(k,n,c)=>{const d=D.things[k];return EN?`${n>1?n+' ':''}${c?D.looks[c][1]+' ':''}${n>1?d[5]:d[4]}`:`${n>1?ar(n)+' ':''}${n>1?d[3]:d[0]}${c?' '+D.looks[c][0]:''}`;};
const NAME={thing:id=>{const[k,n,c]=two(id);return thingName(k,+n,c);},verb:v=>EN?D.verbs[v][1]:KIT.forKid(D.verbs[v][0]),organ:s=>D.senses[s][EN?1:0],noticed:t=>D.noticed[t][EN?1:0]};
const ART={thing:id=>{const[k,n,c]=two(id);return A.nature(k,+n,c);},verb:BODY.act,organ:SENSE.organ,noticed:A.sense};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const tile=(id,art,label)=>`<button class="tile17" type="button" data-choice="${id}" aria-label="${esc(label)}" disabled>${art}</button>`;
const MARK=`<b>${EN?'?':'؟'}</b>`,quad=x=>`<div class="quad17">${x}</div>`;
const spot=id=>{const[q,l]=two(id);return`${D.preps[q][EN?1:0]} ${D.places[l][EN?1:0]}`;};

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Who has: four children hold cards. L1 the thing; L2 how many + thing; L3 answer the question, one or many.
 who:{
  intro:'intro.who',
  rounds(){
   const on=a=>({where:'stage',only:'.holder17',answer:a}),id=(k,n)=>`${k}:${n}`;
   if(level===1)return shuffle(D.w1).map(k=>({cards:shuffle([k,...others(D.w1,[k],3)]).map(x=>id(x,1)),say:['who.'+k],steps:[on(id(k,1))]}));
   const PK=['tree','leaf','flower','stone','stick','seed'];
   if(level===2)return shuffle(D.w2).map(([k,n])=>{const k2=others(PK,[k],1)[0],n2=5-n;return{cards:shuffle([id(k,n),id(k,n2),id(k2,n),id(k2,n2)]),say:[`who2.${k}.${n}`],steps:[on(id(k,n))]};});
   return shuffle(D.w3).map(([a,b])=>{const[k,n]=two(b);return{cards:shuffle([b,id(k,n==='1'?3:1),a,id(two(a)[0],two(a)[1]==='1'?3:1)]),say:[`who3.${a}.${b}`],steps:[on(b)]};});
  },
  init(){},
  round(r){const f=shuffle([0,1,2,3]);stage.innerHTML=`<div class="ring17">${r.cards.map((x,i)=>`<button class="holder17" type="button" data-choice="${x}" aria-label="${esc(NAME.thing(x))}" disabled><span class="face17">${A.kid(f[i])}</span><span class="held17">${ART.thing(x)}</span></button>`).join('')}</div>`;},
  step(r,s,id,btn){btn.classList.add('right17');},
  async finish(){await wait(250);await say('me');await wait(250);}
 },
 // 2 · The walk: L1 the place; L2 how to move + place; L3 how + behind, in front of or beside + place.
 walk:{
  intro:'intro.walk',
  rounds(){
   const VB=Object.keys(D.verbs),PL=Object.keys(D.places),verb=v=>({where:'tray',kind:'verb',options:shuffle([v,...others(VB,[v],2)]),answer:v});
   if(level===1)return shuffle(D.g1).map(l=>({list:shuffle([l,...others(PL,[l],3)]),say:['go.'+l],steps:[{where:'stage',only:'.tile17',answer:l}]}));
   if(level===2)return shuffle(D.g2).map(([v,l])=>({v,list:shuffle([l,...others(PL,[l],3)]),say:[`go2.${v}.${l}`],steps:[verb(v),{where:'stage',only:'.tile17',answer:l}]}));
   return shuffle(D.g3).map(([v,q,l])=>{const l2=others(['tree','rock','cave','mountain'],[l],1)[0],q2=others(Object.keys(D.preps),[q],1)[0],id=(a,b)=>`${a}:${b}`;return{v,spots:shuffle([id(q,l),id(q2,l),id(q,l2),id(q2,l2)]),say:[`go3.${v}.${q}.${l}`],steps:[verb(v),{where:'stage',only:'.tile17',answer:id(q,l)}]};});
  },
  init(){},
  round(r){stage.innerHTML=quad(r.list?r.list.map(l=>tile(l,A.place(l),D.places[l][EN?1:0])).join(''):r.spots.map(x=>tile(x,A.there(...two(x)),spot(x))).join(''));},
  tray(r){return r.v?`<div class="held-row"><span class="held">${BODY.act(r.v)}</span></div>`:'';},
  step(r,s,id,btn){if(s.where!=='stage')return;btn.classList.add('right17');if(r.list)btn.innerHTML=A.arrive(id);},
  async finish(){await wait(450);await say('here');await wait(250);}
 },
 // 3 · Senses in nature: L1 what we notice; L2 sense + thing; L3 the thing, what we can and what we cannot.
 sense:{
  intro:'intro.sense',
  rounds(){
   const TH=Object.keys(D.noticed),SN=Object.keys(D.senses),thing=t=>({where:'tray',kind:'noticed',options:shuffle([t,...others(TH,[t],2)]),answer:t}),org=(s,x)=>({where:'tray',kind:'organ',options:shuffle([s,...others(SN,[s],2)]),answer:s,...x});
   if(level===1)return shuffle(D.f1).map(([s,t])=>({n:1,s,say:[`sen.${s}.${t}`],steps:[thing(t)]}));
   if(level===2)return shuffle(D.f2).map(([s,t])=>({n:2,say:[`sen2.${s}.${t}`],steps:[org(s),thing(t)]}));
   return shuffle(D.f3).map(([t,a,b])=>{const o=shuffle([a,b,...others(SN,[a,b],1)]);return{n:3,say:[`sen3.${t}.${a}.${b}`],steps:[thing(t),{...org(a,{say:['q.can']}),options:o},{...org(b,{say:['q.cannot']}),options:o,not:true}]};});
  },
  init(){},
  round(r){r.k=0;stage.innerHTML=`<div class="pods17 n${r.n}">${Array.from({length:r.n},(_,i)=>`<span class="pod17${r.n===3&&i===2?' not17':r.n===3&&i===1?' can17':''}">${MARK}</span>`).join('')}</div>`;},
  step(r,s,id){const p=stage.querySelectorAll('.pod17')[r.k++];p.classList.add('full');p.innerHTML=ART[s.kind](id)+(s.not?'<svg class="cross17" viewBox="0 0 80 80" aria-hidden="true"><path d="M12 12L68 68" stroke="#d9534f" stroke-width="8" stroke-linecap="round"/></svg>':'');},
  async finish(r){await wait(300);if(r.n>1)await say(...r.say);await wait(450);}
 },
 // 4 · My collection: a counting book. L1 the thing; L2 thing + how it looks; L3 how many + thing + how it looks.
 book:{
  intro:'intro.book',
  rounds(){
   const id=(k,n,c)=>`${k}:${n}${c?':'+c:''}`,pick=(a,o)=>({where:'tray',kind:'thing',options:shuffle([a,...o]),answer:a});
   const CO={leaf:['yellow','red','green'],flower:['blue','pink','red','yellow'],stone:['big','small'],stick:['long','short']},swap=k=>k==='leaf'?'flower':k==='flower'?'leaf':k==='stone'?'stick':'stone';
   const look=(k,c)=>CO[k].includes(c)?c:k==='stone'?'big':k==='stick'?'long':CO[k][0];
   if(level===1)return D.b1.map(k=>({a:id(k,1),line:'got.'+k,say:['got.'+k],steps:[pick(id(k,1),others(D.b1,[k],2).map(x=>id(x,1)))]}));
   if(level===2)return D.b2.map(([k,c])=>{const c2=others(CO[k],[c],1)[0],k2=swap(k);return{a:id(k,3,c),line:`got2.${k}.${c}`,say:[`got2.${k}.${c}`],steps:[pick(id(k,3,c),[id(k,3,c2),id(k2,3,look(k2,c)),id(k2,3,others(CO[k2],[look(k2,c)],1)[0])])]};});
   return D.b3.map(([n,k,c])=>{const c2=others(CO[k],[c],1)[0],n2=others([3,4,5],[n],1)[0],k2=swap(k);return{a:id(k,n,c),line:`got3.${n}.${k}.${c}`,say:[`got3.${n}.${k}.${c}`],steps:[pick(id(k,n,c),[id(k,n2,c),id(k,n,c2),id(k2,n,look(k2,c))])]};});
  },
  init(){scene.book=KIT.book(stage);},
  round(r){const line=P(D.sounds.find(s=>s.key===r.line),'text');
   scene.book.show({pic:`<button class="page-pic" type="button" data-say="${r.line}" aria-label="${esc(line)}"><span class="ask17">${A.icon('basket17')}</span></button>`,text:`<p class="page-text"><span>${esc(line)}</span></p>`,num:ar(run.i+1)});},
  step(r){const b=stage.querySelector('.bk-pic .page-pic');if(b)b.innerHTML=ART.thing(r.a);},
  async finish(){await wait(700);if(run.i===run.rounds.length-1)await say('basket');await wait(300);}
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
if(new URLSearchParams(location.search).has('test'))window.MY_NATURE_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
