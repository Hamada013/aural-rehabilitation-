'use strict';
// Lesson 8 · الحيوانات. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_ANIMALS,A=window.ANIMALS_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='animals';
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
const two=id=>id.split(':');
const nameOf=id=>P(D.animals[id]||D.foods[id]||D.placeNames[id]||{name:id},'name');
const sizeName=id=>{const[k,s]=two(id);return EN?nameOf(k).replace('the ',s==='big'?'the big ':'the little '):`${nameOf(k)} ${s==='big'?(D.animals[k].f?'الكبيرة':'الكبير'):(D.animals[k].f?'الصغيرة':'الصغير')}`;};
const pieceName=id=>{const[k,p]=two(id);return EN?`${nameOf(k)}’s ${D.parts[p].nameEn}`:`${D.parts[p].name} ${nameOf(k)}`;};
const NAME={animal:nameOf,food:nameOf,place:nameOf,sized:sizeName,piece:pieceName,pair:id=>id.split('+').map(nameOf).join(EN?', ':' و')};
const ART={animal:id=>A.animal(id),food:A.food,place:A.place,sized:id=>A.sized(...two(id)),piece:id=>A.part(...two(id)),pair:id=>`<span class="combo">${id.split('+').map(k=>A.animal(k)).join('')}</span>`};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const held=(kind,id)=>`<div class="held-row"><span class="held" role="img" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</span></div>`;
const IDS=Object.keys(D.animals);
const otherKind=k=>others(Object.keys(D.eats).filter(x=>D.kind[x]!==D.kind[k]),[k],2);

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · The wheel: it spins, the child hears an animal while the cards are face up, then they turn over (L1);
 //     L2 the card with the two animals, or the big / little one; L3 «I have… who has…?»: answer the question, not the first part.
 match:{
  intro:'intro.match',
  rounds(){
   if(level===1)return shuffle(D.match1).slice(0,6).map(k=>({k,cards:shuffle([k,...others(D.match1,[k],3)]),say:['find.'+k],steps:[{where:'stage',only:'.mcard',answer:k}]}));
   if(level===2)return shuffle([...D.pairs.map(([x,y],i)=>{const o=others(IDS,[x,y],2);return{say:['pair.'+(i+1)],steps:[{where:'tray',kind:'pair',options:shuffle([`${x}+${y}`,`${x}+${o[0]}`,`${o[1]}+${y}`]),answer:`${x}+${y}`}]};}),
    ...D.sizedRounds.map(([k,s],i)=>{const n=s==='big'?'small':'big',o=others(IDS,[k],1)[0];return{say:['size.'+(i+1)],steps:[{where:'tray',kind:'sized',options:shuffle([`${k}:${s}`,`${k}:${n}`,`${o}:${s}`]),answer:`${k}:${s}`}]};})]);
   return D.chain.map(([h,hs,q,qs],i)=>({say:['chain.'+(i+1)],steps:[{where:'tray',kind:'sized',options:shuffle([`${q}:${qs}`,`${h}:${hs}`,`${q}:${qs==='big'?'small':'big'}`]),answer:`${q}:${qs}`}]}));
  },
  init(){if(level>1)stage.innerHTML=`<div class="table"><div class="wheel">${A.wheel()}</div><div class="won-row" id="won"></div></div>`;},
  round(r){
   stage.querySelector('.wheel')?.classList.remove('spin');void stage.offsetWidth;stage.querySelector('.wheel')?.classList.add('spin');
   if(level===1)stage.innerHTML=`<div class="mboard">${r.cards.map(k=>`<button class="mcard up" type="button" data-choice="${k}" aria-label="${esc(nameOf(k))}" disabled><span class="face-a">${A.animal(k)}</span><span class="face-b"><b>${EN?'?':'؟'}</b></span></button>`).join('')}</div>`;
  },
  // the cards turn over once the child has heard the name
  heard(){if(level===1)stage.querySelectorAll('.mcard:not(.is-correct)').forEach(c=>c.classList.remove('up'));},
  wrong(id,btn){if(level!==1)return;btn.classList.add('up');setTimeout(()=>{if(!btn.classList.contains('is-correct'))btn.classList.remove('up');},1100);},
  tray(){return level===1?`<div class="wheel spin">${A.wheel()}</div>`:'';},
  step(r,s,id,btn){if(level===1){btn.classList.add('up');return;}$('won')?.insertAdjacentHTML('beforeend',`<span class="won">${ART[s.kind](id)}</span>`);},
  async finish(){await wait(450);if(level===1)await say('same');}
 },
 // 2 · Whose piece is it: the animals have lost some parts. L1 one part; L2 animal + part; L3 animal + two parts.
 parts:{
  intro:'intro.parts',
  rounds(){
   if(level===1)return shuffle(D.parts1).map(([k,p])=>({on:[k],hide:{[k]:[...A.PARTS[k]]},say:['part.'+p],steps:[{where:'tray',kind:'piece',options:shuffle(A.PARTS[k].map(x=>`${k}:${x}`)),answer:`${k}:${p}`}]}));
   if(level===2)return shuffle(D.parts2.map(([k,p,o],i)=>{const p2=others(A.PARTS[k],[p],1)[0],op=A.PARTS[o].includes(p)?p:A.PARTS[o][0];
    return{on:shuffle([k,o]),hide:{[k]:[p,p2],[o]:[op]},say:['piece.'+(i+1)],steps:[{where:'tray',kind:'piece',options:shuffle([`${k}:${p}`,`${k}:${p2}`,`${o}:${op}`]),answer:`${k}:${p}`}]};}));
   return shuffle(D.parts3.map(([k,p,q,o],i)=>{const p3=A.PARTS[k].find(x=>x!==p&&x!==q),op=A.PARTS[o].includes(p)?p:A.PARTS[o][0];
    return{on:shuffle([k,o]),hide:{[k]:[p,q,p3],[o]:[op]},say:['two.'+(i+1)],steps:[{where:'tray',kind:'piece',options:shuffle([`${k}:${p}`,`${k}:${q}`,`${k}:${p3}`,`${o}:${op}`]),answers:[`${k}:${p}`,`${k}:${q}`]}]};}));
  },
  draw(r,pop=''){stage.innerHTML=`<div class="pair n${r.on.length}">${r.on.map(k=>`<div class="beast">${A.animal(k,r.left[k],pop.startsWith(k+':')?pop.split(':')[1]:'')}</div>`).join('')}</div>`;},
  round(r){r.left=Object.fromEntries(Object.entries(r.hide).map(([k,v])=>[k,[...v]]));this.draw(r);},
  step(r,s,id){const[k,p]=two(id);r.left[k]=r.left[k].filter(x=>x!==p);this.draw(r,id);},
  async finish(r){r.left={};r.on.forEach(k=>r.left[k]=[]);await wait(700);this.draw(r);await wait(600);}
 },
 // 3 · What does it eat: L1 hear a food, then who eats it; L2 animal + food (real or funny); L3 three clues, then its food.
 eat:{
  intro:'intro.eat',
  rounds(){
   const foodsOf=k=>otherKind(k).map(x=>D.eats[x]);
   if(level===1)return shuffle(D.eat1).map(k=>{const f=D.eats[k];return{k,f,say:['food.'+f],steps:[{where:'tray',kind:'food',options:shuffle([f,...foodsOf(k)]),answer:f},{where:'tray',kind:'animal',options:shuffle([k,...otherKind(k)]),answer:k,say:['who.eats']}]};});
   if(level===2)return shuffle(D.eat2.map(([k,f],i)=>({k,f,say:['want.'+(i+1)],steps:[{where:'tray',kind:'animal',options:shuffle([k,...others(Object.keys(D.eats),[k],2)]),answer:k},{where:'tray',kind:'food',options:shuffle([f,...others(Object.keys(D.foods),[f],2)]),answer:f}]})));
   return shuffle(D.eat3.map((k,i)=>({k,f:D.eats[k],say:['clue.'+(i+1)],steps:[{where:'tray',kind:'animal',options:shuffle([k,...otherKind(k)]),answer:k},{where:'tray',kind:'food',options:shuffle([D.eats[k],...foodsOf(k)]),answer:D.eats[k],say:['what.eats']}]})));
  },
  round(){stage.innerHTML=`<div class="dinner"><div class="guest" id="guest"><b>${EN?'?':'؟'}</b></div><div class="plate" id="plate"></div></div>`;},
  step(r,s,id){if(s.kind==='food')$('plate').innerHTML=`<span class="pop">${A.food(id)}</span>`;else{$('guest').innerHTML=`<span class="pop">${A.animal(id)}</span>`;}},
  async finish(r){$('guest').classList.add('chew');$('plate').classList.add('eaten');await wait(900);if(level!==2)await say('yum.'+r.k);await wait(200);}
 },
 // 4 · Who is hiding: a book. L1 hear the animal; L2 animal + place; L3 find the rhyme, then remember where.
 hide:{
  intro:'intro.hide',manual:true,
  rounds(){const ids=D.book.map(b=>b.k),places=D.book.map(b=>b.p);
   return D.book.map(b=>{const an={where:'tray',kind:'animal',options:shuffle([b.k,...others(ids,level===3?D.soundsLike.find(g=>g.includes(b.k)):[b.k],2)]),answer:b.k},pl=w=>({where:'tray',kind:'place',options:shuffle([b.p,...others(places,[b.p],2)]),answer:b.p,...w});
    if(level===1)return{b,say:['ask.'+b.p,'it.'+b.k],steps:[an]};
    if(level===2)return{b,blind:true,say:['says.'+b.p],steps:[an,pl({})]};
    return{b,say:EN?['rhyme.'+b.p]:['ask.'+b.p,'rhyme.'+b.p],steps:[an,pl({say:['where.was']})]};});},
  init(){scene.book=KIT.book(stage);},
  page(r,shown){const b=r.b,s=D.sounds.find(x=>x.key===(shown?'says.':'ask.')+b.p),line=P(s,'text');
   return{pic:`<button class="page-pic" type="button" data-say="${shown?'says.':'ask.'}${b.p}" aria-label="${esc(line)}">${r.blind&&!shown?`<span class="mystery"><b>${EN?'?':'؟'}</b></span>`:A.hide(b.k,b.p,shown)}</button>`,
    text:`<p class="page-text"><span>${r.blind&&!shown?(EN?'Who? Where?':'من؟ وأين؟'):esc(line)}</span></p>`,num:ar(run.i+1)};},
  round(r){r.repeated=false;scene.book.show(this.page(r,false));},
  step(r,s){ // the thing moves and the animal comes out after the last answer
   if(r.steps.indexOf(s)<r.steps.length-1)return;
   const pic=stage.querySelector('.bk-pic'),txt=stage.querySelector('.bk-text .page-text'),pg=this.page(r,false);
   if(r.blind){pic.innerHTML=this.page(r,true).pic;}
   pic.querySelector('.page-pic')?.setAttribute('data-say','says.'+r.b.p);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{pic.querySelector('.hider')?.classList.add('out');const cv=pic.querySelector('.cover');cv?.classList.remove('wobble');if(r.b.p==='bag')cv?.classList.add('lift');pic.querySelector('.cloth')?.classList.add('gone');}));
   if(txt)txt.innerHTML=`<span>${esc(P(D.sounds.find(x=>x.key==='says.'+r.b.p),'text'))}</span>`;
   setTimeout(()=>{if(run&&cur()===r)say('says.'+r.b.p,...(run.i===run.rounds.length-1?['wow']:[]));},700);
  },
  tools(r){return KIT.bookTools(scene.book,r,{icon:A.icon,last:run.i+1>=run.rounds.length});}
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
if(new URLSearchParams(location.search).has('test'))window.MY_ANIMALS_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
