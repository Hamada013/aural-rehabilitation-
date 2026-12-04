'use strict';
// Lesson 24 · الأشكال والأعداد. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_SHAPES,A=window.SHAPES_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='shapes';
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
const two=id=>String(id).split(':'),numName=n=>EN?D.numbersEn[n]:D.numbers[n];
const rhymeName=id=>{const[x,c]=two(id);return(EN?x:D.rhymes[x][2])+(c?(EN?', ':'، ')+D.colours[c][EN?1:0]:'');};
const countName=id=>{const[x,n]=two(id);return EN?`${n} ${D.counted[x]?D.counted[x][2]:x}`:`${numName(n)}، ${D.counted[x]?D.counted[x][1]:''}`;};
const timeName=id=>{const[h,f]=two(id);return EN?(f?`half past ${numName(h)}`:`${numName(h)} o’clock`):`الساعة ${D.hours[h]}${f?' والنصف':''}`;};
const NAME={rhyme:rhymeName,digit:numName,count:countName,day:d=>D.day[d][EN?1:0],thing:t=>D.things[t][EN?1:0]};
const digit=n=>`<b class="digit24 d${n%6}">${ar(n)}</b>`;
const ART={rhyme:id=>A.rhyme(...two(id)),digit,count:id=>{const[x,n]=two(id);return A.count(x,+n);},day:d=>A.day(d),thing:t=>A.thing(t)};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const MARK=`<b>${EN?'?':'؟'}</b>`;
const face=(h,f)=>`<span class="face24">${A.clock(+h,!!f)}${[1,2,3,4,5,6,7,8,9,10,11,12].map(n=>{const t=(n*30-90)*Math.PI/180;return`<i style="left:${(50+36*Math.cos(t)).toFixed(2)}%;top:${(50+36*Math.sin(t)).toFixed(2)}%">${ar(n)}</i>`;}).join('')}</span>`;
const SHAPES=Object.keys(D.shapes),ofShape=s=>shuffle(Object.keys(D.things).filter(t=>D.things[t][2]===s))[0];
const COUNTED=Object.keys(D.counted);

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Counting song: a book. L1 the thing at the end; L2 thing + colour; L3 count back, three numbers, then the rocket.
 song:{
  intro:'intro.song',
  rounds(){
   const RR=Object.keys(D.rhymes),CC=Object.keys(D.colours);
   if(level===1)return D.a1.map(x=>({kind:'rhyme',line:'sing.'+x,say:['sing.'+x],steps:[{where:'tray',kind:'rhyme',options:shuffle([x,...others(RR,[x],2)]),answer:x}]}));
   if(level===2)return D.a2.map(([x,c])=>{const y=others(RR,[x],1)[0],c2=others(CC,[c],1)[0];return{kind:'rhyme',line:`sing2.${x}.${c}`,say:[`sing2.${x}.${c}`],steps:[{where:'tray',kind:'rhyme',options:shuffle([`${x}:${c}`,`${x}:${c2}`,`${y}:${c}`,`${y}:${c2}`]),answer:`${x}:${c}`}]};});
   return D.a3.map(x=>{const o=shuffle([...x,...others([1,2,3,4,5,6,7,8,9,10],x,1)]).map(String),k='back.'+x.join('.');return{kind:'digit',line:k,say:[k],steps:x.map(n=>({where:'tray',kind:'digit',options:o,answer:String(n)}))};});
  },
  init(){scene.book=KIT.book(stage);},
  round(r){r.k=[];const line=P(D.sounds.find(s=>s.key===r.line),'text');
   scene.book.show({pic:`<button class="page-pic pic24" type="button" data-say="${r.line}" aria-label="${esc(line)}">${r.kind==='digit'?A.rocket(false):`<span class="note24">${A.icon('song24')}</span>`}</button>`,text:`<p class="page-text"><span>${esc(line)}</span></p>`,num:ar(run.i+1)});},
  pic(html){const b=stage.querySelector('.bk-pic .page-pic');if(b)b.innerHTML=html;},
  step(r,s,id){if(r.kind==='rhyme')return this.pic(ART.rhyme(id));r.k.push(id);this.pic(`<span class="pad24">${A.rocket(r.k.length===3)}<span class="row24">${r.k.map(digit).join('')}</span></span>`);},
  async finish(r){await wait(450);if(r.kind==='digit'){stage.querySelector('.pad24')?.classList.add('fly24');await say('go');}else if(run.i===run.rounds.length-1)await say('clap');await wait(250);}
 },
 // 2 · Number cards: L1 a number; L2 number + thing; L3 more than… and less than… Two puzzle pieces come together.
 cards:{
  intro:'intro.cards',
  rounds(){
   if(level===1)return shuffle(D.b1).map((n,i)=>({n,x:COUNTED[i%COUNTED.length],say:['have.'+n],steps:[{where:'tray',kind:'digit',options:shuffle([n,...others(D.b1,[n],2)]).map(String),answer:String(n)}]}));
   if(level===2)return shuffle(D.b2).map(([n,x])=>{const m=others([2,3,4,5,6],[n],1)[0],y=others(COUNTED,[x],1)[0];return{n,x,say:[`have2.${n}.${x}`],steps:[{where:'tray',kind:'count',options:shuffle([`${x}:${n}`,`${x}:${m}`,`${y}:${n}`,`${y}:${m}`]),answer:`${x}:${n}`}]};});
   return shuffle(D.b3).map((n,i)=>({n,x:COUNTED[i%COUNTED.length],say:['between.'+n],steps:[{where:'tray',kind:'digit',options:shuffle([n,n-1,n+1,...others([2,3,4,5,6,7,8,9,10,11,12],[n,n-1,n+1],1)]).map(String),answer:String(n)}]}));
  },
  init(){},
  show(a,b){stage.innerHTML=`<div class="puz24 ${a?'join24':''}"><span class="half24 num24">${a||MARK}</span><span class="half24 pix24">${b||''}</span></div>`;},
  round(){this.show();},
  step(r){this.show(digit(r.n),A.count(r.x,r.n));},
  async finish(){await wait(550);await say('fit');await wait(250);}
 },
 // 3 · The clock: L1 the hour; L2 what we do + hour; L3 what we do + hour + half.
 clock:{
  intro:'intro.clock',
  rounds(){
   const HH=[1,2,3,4,5,6,7,8,9,10,11,12],DD=Object.keys(D.day),mk=a=>({where:'stage',only:'.clk24',answer:a});
   const day=d=>({where:'tray',kind:'day',options:shuffle([d,...others(DD,[d],2)]),answer:d});
   if(level===1)return shuffle(D.k1).map(h=>({list:shuffle([h,...others(HH,[h],3)]).map(String),say:['time.'+h],steps:[mk(String(h))]}));
   if(level===2)return shuffle(D.k2).map(([d,h])=>({d,list:shuffle([h,...others(HH,[h],3)]).map(String),say:[`time2.${d}.${h}`],steps:[day(d),mk(String(h))]}));
   return shuffle(D.k3).map(([d,h])=>{const g=others(HH,[h],1)[0];return{d,list:shuffle([`${h}:half`,`${h}`,`${g}:half`,`${g}`]),say:[`time3.${d}.${h}`],steps:[day(d),mk(`${h}:half`)]};});
  },
  init(){},
  round(r){stage.innerHTML=`<div class="clks24">${r.list.map(id=>`<button class="clk24" type="button" data-choice="${id}" aria-label="${esc(timeName(id))}" disabled>${face(...two(id))}</button>`).join('')}</div>`;r.picked=false;},
  tray(r){return r.picked?`<div class="held-row"><span class="held day24">${A.day(r.d)}</span></div>`:'';},
  step(r,s,id,btn){if(s.where==='tray')r.picked=true;else btn.classList.add('right24');},
  async finish(){await wait(400);await say('tick');await wait(250);}
 },
 // 4 · Shapes around me: L1 a shape; L2 two shapes; L3 not… nor… nor…
 sort:{
  intro:'intro.sort',
  rounds(){
   const opts=()=>shuffle(SHAPES.map(ofShape)),find=(o,s)=>o.find(t=>D.things[t][2]===s);
   if(level===2)return shuffle(D.s2).map(([a,b])=>{const o=opts();return{say:[`like2.${a}.${b}`],steps:[{where:'tray',kind:'thing',options:o,answers:[find(o,a),find(o,b)]}]};});
   return shuffle(D.s1).map(s=>{const o=opts();return{say:[(level===1?'like.':'not.')+s],steps:[{where:'tray',kind:'thing',options:o,answer:find(o,s)}]};});
  },
  init(){},
  round(){stage.innerHTML=`<div class="mats24">${SHAPES.map(s=>`<span class="mat24" data-mat="${s}">${A.shape(s)}<span class="on24"></span></span>`).join('')}</div>`;},
  step(r,s,id){const m=stage.querySelector(`[data-mat="${D.things[id][2]}"]`);if(m){m.classList.add('hit24');m.querySelector('.on24').innerHTML=A.thing(id);}},
  async finish(){await wait(500);await say('same');await wait(250);}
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
if(new URLSearchParams(location.search).has('test'))window.MY_SHAPES_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
