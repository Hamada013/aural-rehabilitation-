'use strict';
// Lesson 5 · مطبخي. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// (people come from lesson 4's art). Shared pieces (rating, page flip, swipe, burst) come from assets/kit.js.
(()=>{
const D=window.MY_KITCHEN,A=window.KITCHEN_ART,PEOPLE_ART=window.HOUSE_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='my-kitchen';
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
const page=id=>D.book.find(p=>p.id===id);
const NAME={cloth:id=>{const[w,c]=id.split(':');return EN?P(D.wear[w],'name').replace(/^the /,`the ${P(D.wearColors[c],'name')} `):`${P(D.wear[w],'name')} ${P(D.wearColors[c],'name')}`;},item:id=>P(D.items[id],'name'),food:id=>P(D.foods[id],'name'),tool:id=>P(D.tools[id],'name'),place:id=>P(D.hatPlaces[id],'name'),person:id=>P(D.people[id],'name'),num:n=>`${EN?'number':'الرقم'} ${ar(n)}`,pic:id=>page(id).lines.join(' '),button:c=>P(D.buttons[c],'name')};
const ART={cloth:id=>{const[w,c]=id.split(':');return A.cloth(w,c);},item:A.item,food:A.food,tool:A.tool,place:A.hatPlace,person:id=>PEOPLE_ART.person(id),num:n=>`<b class="num">${ar(n)}</b>`,pic:id=>A.scene(id),button:A.button};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Things in the kitchen: hidden cards land on the same picture (L1), two buttons in your colour (L2), guess from use (L3).
 things:{
  intro:'intro.things',keep:true, // the repeat round keeps the board and the chosen colour
  async init(){
   const board=level===1?D.board1:D.board2;
   stage.innerHTML=`<div class="board" style="--rows:${board.length/4}">${board.map(id=>`<button class="cell" type="button" data-choice="${id}" aria-label="${esc(P(D.items[id],'name'))}" disabled>${A.item(id)}</button>`).join('')}</div>`;
   if(level!==2)return;
   tray.innerHTML=`<div class="choices">${Object.keys(D.buttons).map(c=>card('button',c)).join('')}</div>`;
   say('fav.color');
   scene.color=await new Promise(res=>{tray.onclick=e=>{const b=e.target.closest('[data-choice]');if(!b)return;tray.onclick=null;tone(true);burst(b);b.classList.add('is-correct');res(b.dataset.choice);};});
   await wait(500);
  },
  rounds(){
   if(level===1)return shuffle(D.board1).slice(0,D.roundsL1).map(id=>({say:['item.'+id],cards:[id],steps:[{where:'stage',answer:id}]}));
   if(level===2)return shuffle(D.find).map(f=>({say:[f.say],cards:f.items,steps:[{where:'stage',answers:f.items}]}));
   return shuffle(D.board2).slice(0,D.roundsL3).map(id=>({say:['desc.'+id],cards:[id],steps:[{where:'stage',answer:id}]}));
  },
  round(){stage.querySelectorAll('.cell').forEach(c=>{c.classList.remove('covered','done','is-correct');c.querySelectorAll('.cover,.marker').forEach(x=>x.remove());});},
  tray(r){return level===2?`<div class="held-row">${r.cards.map(()=>`<span class="hand-button">${A.button(scene.color)}</span>`).join('')}</div>`:`<div class="deck" aria-hidden="true">${r.cards.map(()=>`<span class="card-back"><b>${EN?'?':'؟'}</b></span>`).join('')}</div>`;},
  step(r,s,id,btn){
   if(level===2){tray.querySelector('.hand-button:not(.used)')?.classList.add('used');btn.insertAdjacentHTML('beforeend',`<span class="marker">${A.button(scene.color)}</span>`);return;}
   // the hidden card turns over and flies onto the same picture
   const from=tray.querySelector('.card-back')?.getBoundingClientRect(),to=btn.getBoundingClientRect(),c=document.createElement('span');
   c.className='fly-card';c.innerHTML=A.item(id);document.body.append(c);
   const sx=from?from.left:to.left,sy=from?from.top:to.top+200;
   c.style.cssText=`left:${sx}px;top:${sy}px;width:${to.width}px;height:${to.height}px`;
   tray.querySelector('.card-back')?.classList.add('gone');
   requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${to.left-sx}px,${to.top-sy}px) rotate(-4deg)`;}));
   setTimeout(()=>{c.remove();btn.classList.add('covered');btn.insertAdjacentHTML('beforeend',`<span class="cover">${A.item(id)}</span>`);},520);
  },
  async finish(){await wait(500);if(level===1)await say('same');await wait(250);}
 },
 // 2 · The cookie book: turn pages like a real book; L1 boy/girl on the cover, L2 find the page number, L3 before/after.
 book:{
  intro:'intro.book',manual:true,
  rounds(){
   const cover={id:'cover',cover:true,say:['book.cover'],steps:[],repeated:false};
   if(level===1){const who=Math.random()<.5?'girl':'boy';cover.say=['book.cover','cover.'+who];cover.steps=[{where:'stage',answer:who}];cover.noTick=true;}
   const pages=D.book.map((p,i)=>{const n=i+1,r={...p,n,repeated:false,say:['book.'+p.id],steps:[]};
    if(level===2&&n>1){r.hidden=true;r.say=['num.'+n];r.steps=[{where:'tray',kind:'num',options:shuffle([n,...others([...Array(10)].map((_,k)=>k+1),[n,1],2)]),answer:n}];}
    if(level===3&&p.ask){r.say=['book.'+p.id,'ask.'+p.id];r.steps=[{where:'tray',kind:'pic',options:shuffle([p.ask.answer,p.ask.other]),answer:p.ask.answer}];}
    return r;});
   return[cover,...pages,{id:'catch',auto:true,say:['catch'],steps:[{where:'stage',taps:D.catchCount}]}];
  },
  init(){scene.book=KIT.book(stage);},
  round(r){
   if(r.id==='catch'){stage.dataset.book='';stage.innerHTML=`<div class="run-scene">${[0,1,2,3,4].map(i=>`<button class="runner r${i}" type="button" data-choice="cookie" aria-label="${EN?'cookie':'بسكويتة'}" disabled>${A.cookie(i%2?'girl':'boy')}</button>`).join('')}</div>`;return;}
   if(r.hidden)return; // level 2: the page turns once the child finds its number
   this.show(r);
  },
  // an open book: picture on the left page (tap it to hear the page's words), text on the right page
  show(r){
   scene.book.show(r.cover
    ?{cls:'cover-book',pic:`<div class="cover-kids">${['boy','girl'].map(k=>`<button class="cover-kid" type="button" data-choice="${k}" aria-label="${esc(P(D.people[k],'name'))}" disabled>${A.cookie(k)}</button>`).join('')}</div>`,text:`<h2 class="book-title">${EN?'The cookie<br>story':'قصة<br>البسكويت'}</h2>`}
    :{pic:`<button class="page-pic" type="button" data-say="${level===1?'word.'+r.id:level===2?'phrase.'+r.id:'book.'+r.id}" aria-label="${esc(P(r,'lines').join(' '))}">${A.scene(r.id)}</button>`,
      text:`<p class="page-text"><span>${esc(KIT.forKid(P(r,'lines')[0]))}</span><span>${esc(KIT.forKid(P(r,'lines')[1]))}</span></p>`,num:ar(r.n)});
  },
  step(r,s,id,btn){
   if(s.kind==='num'){this.show(r);setTimeout(()=>say('book.'+r.id),450);}
   if(s.taps){btn.classList.add('caught');}
  },
  tools(r){return KIT.bookTools(scene.book,r,{icon:A.icon,last:false});},
  async finish(r){if(r.id==='catch'){await say('yum');}}
 },
 // 3 · Chef's hat: hear the direction, pick the tool (and where); the paper becomes a hat that lands on the kid's picture.
 dress:{
  intro:'intro.dress',
  rounds(){return D.dress[level].map(d=>({...d,say:[d.say],steps:d.steps.map(x=>{
   if(x.off)return{where:'stage',answer:'off:'+x.off,only:'.worn'};
   const c=x.color||D.wear[x.on].def,ans=`${x.on}:${c}`,otherWear=others(Object.keys(D.wear),[x.on],2);
   // level 1: three different things; levels 2–3: same thing in another colour + another thing in the same colour
   const opts=level===1?[ans,...otherWear.map(w=>`${w}:${D.wear[w].def}`)]:[ans,`${x.on}:${others(Object.keys(D.wearColors),[c,'white'],1)[0]}`,`${otherWear[0]}:${c}`];
   return{where:'tray',kind:'cloth',options:shuffle(opts),answer:ans};})}));},
  init(){scene.worn={...D.dressStart[level]};this.draw();},
  // repeat round: dress the chef as he was when this direction came
  round(r){if(!run.saved)return;const w={...D.dressStart[level]};for(const d of D.dress[level]){if(d.say===r.say[0])break;for(const x of d.steps){if(x.off)delete w[x.off];else w[x.on]=x.color||D.wear[x.on].def;}}scene.worn=w;this.draw();},
  draw(pop=''){
   const layers=['apron','scarf','mitts','hat'].filter(w=>scene.worn[w]).map(w=>`<button class="worn w-${w}${w===pop?' pop':''}" type="button" data-choice="off:${w}" aria-label="${esc(P(D.wear[w],'name'))}" disabled>${A.wear(w,scene.worn[w])}</button>`).join('');
   stage.innerHTML=`<div class="dress-stage"><div class="chef-fig" id="chef">${A.chef()}${layers}${scene.cooking?A.pot():''}</div></div>`;
  },
  step(r,s,id,btn){
   if(id.startsWith('off:')){const w=id.slice(4);btn.classList.add('flying');setTimeout(()=>{delete scene.worn[w];if(run?.id==='dress')this.draw();},420);return;}
   const[w,c]=id.split(':');scene.worn[w]=c;this.draw(w);
  },
  async finish(){
   await wait(500);
   if(run.i===run.rounds.length-1&&!run.saved){scene.cooking=true;this.draw();stage.querySelector('.chef-fig').classList.add('cooking');await say('cook');}
  }
 },
 // 4 · Chef's jobs: the dice roll inside a box the child can't see into — listen, then put a chef's hat on the job.
 jobs:{
  intro:'intro.jobs',
  rounds(){return shuffle(D.jobs[level]).map(j=>{const steps=[];
   if(level===1){steps.push({where:'stage',answer:'mat:'+j.verb,only:'.mat-head'});steps.push({where:'stage',answer:`${j.verb}:${j.food}`,only:`.mat[data-mat="${j.verb}"] .food`,say:['food.'+j.food]});}
   else{if(level===3)steps.push({where:'tray',kind:'person',options:shuffle([j.person,...others(Object.keys(D.people),[j.person],2)]),answer:j.person});steps.push({where:'stage',answer:`${j.verb}:${j.food}`,only:'.food'});}
   return{...j,say:level===1?['verb.'+j.verb]:[j.say],steps};});},
  init(){const mats=level===1?['cut','wash']:['cut','wash','cook'];
   stage.innerHTML=`<div class="mats" style="--n:${mats.length}">${mats.map(m=>`<div class="mat" data-mat="${m}"><button class="mat-head" type="button" data-choice="mat:${m}" aria-label="${esc(P(D.verbs[m],'name'))}" disabled>${A.item(D.verbs[m].icon)}</button><div class="foods">${D.foodOrder.map(f=>`<button class="food" type="button" data-choice="${m}:${f}" aria-label="${esc(P(D.verbs[m],'name')+' '+P(D.foods[f],'name'))}" disabled>${A.food(f)}</button>`).join('')}</div></div>`).join('')}</div>`;},
  round(r){stage.querySelectorAll('.mat').forEach(m=>m.classList.remove('away'));scene.rolled=false;},
  tray(r,s){const dice=[...(level===3?['person']:[]),'verb','food'];
   const html=`<div class="dicebox${scene.rolled?'':' rolling'}" aria-hidden="true">${dice.map((d,i)=>`<span class="die d${i}"></span>`).join('')}${A.box()}</div>`;scene.rolled=true;return html;},
  step(r,s,id,btn){
   if(id.startsWith('mat:')){const m=id.slice(4);stage.querySelectorAll('.mat').forEach(x=>x.classList.toggle('away',x.dataset.mat!==m));return;}
   if(s.kind==='person')return;
   btn.classList.add('hatted','done');btn.insertAdjacentHTML('beforeend',`<span class="hat-on">${A.miniHat()}</span>`);
  },
  async finish(r){ // open the box: show what the dice said
   const faces=[...(level===3?[PEOPLE_ART.person(r.person)]:[]),A.item(D.verbs[r.verb].icon),A.food(r.food)];
   tray.innerHTML=`<div class="dice-faces">${faces.map(f=>`<span class="face">${f}</span>`).join('')}</div>`;
   stage.querySelectorAll('.mat').forEach(m=>m.classList.remove('away'));
   await wait(1300);
  }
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
 if(first)await say(S.intro,'listen',...r.say);else say(...r.say);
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
 const ok=s.taps?id==='cookie':s.answers?s.answers.includes(id)&&!run.got.includes(id):String(id)===String(s.answer);
 if(!ok){
  run.missed=true;btn.classList.remove('is-wrong');void btn.offsetWidth;btn.classList.add('is-wrong');tone(false);
  say('again',...stepSay());return;
 }
 tone(true);burst(btn);
 if(s.answers||s.taps){run.got.push(id);btn.classList.add('done');btn.disabled=true;run.S.step?.(r,s,id,btn);if(run.got.length<(s.taps||s.answers.length))return;}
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
 if(run.id==='book'&&r.repeated)run.repeated++;
 run.i++;
 if(run.i<run.rounds.length)beginRound(false);else finishStation();
}
// The book's pages the therapist ticks for repeating (all pages except the cover and the catching game).
const tickPages=()=>run.rounds.filter(r=>!r.auto&&!r.noTick).length;
function rating(){
 // the repeat tick only exists in therapist mode; without it, reading the book gets full stars
 if(run.id==='book'&&level<3){if(!Store.therapist())return 3;const r=run.repeated/tickPages();return r>=.9?3:r>=.6?2:1;}
 const r=run.first/run.rounds.length;return r>=.9?3:r>=.6?2:1;
}
const opened=()=>({2:open(2),3:open(3),next:!!nextLesson&&Store.unlocked(nextLesson.id,1)});
function finishStation(){
 if(run.saved){showDone();return;}
 const stars=rating(),book=run.id==='book',th=Store.therapist(),n=book&&level<3?tickPages():run.rounds.length,before=opened();
 Store.record(LID,level,run.id,{stars,ok:book&&level<3?(th?run.repeated:n):run.first,n});
 const after=opened(),news=[...[2,3].filter(l=>after[l]&&!before[l]).map(l=>t('levelOpened',{n:ar(l)})),...(after.next&&!before.next?[t('lessonOpened',{title:P(nextLesson,'title')})]:[])];
 run.saved={stars,text:(book&&level<3?[th?t('repeated',{ok:ar(run.repeated),n:ar(n)}):t('readAll')]:[t('firstTry',{ok:ar(run.first),n:ar(run.rounds.length)})]).map(x=>`<span>${x}</span>`).join('')+news.map(x=>`<span class="unlock">${I.icon('spark')}${esc(x)}</span>`).join('')};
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
tray.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b&&!tray.onclick)pick(b.dataset.choice,b);});
stage.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b&&!b.disabled)pick(b.dataset.choice,b);});
// Swipe the story book like an Arabic book: finger to the right = next page, to the left = the page before.
KIT.swipe(stage,()=>{if(run&&run.id==='book')$('page-next')?.click();},()=>{if(run&&run.id==='book')$('page-prev')?.click();});
stage.addEventListener('click',e=>{const p=e.target.closest('.page-pic[data-say]');if(p)say(p.dataset.say);});
// Touch screens: drag a card from the tray onto the picture (or onto the chef) to choose it; tapping still works.
KIT.dragPick(tray,()=>$('chef')||stage,(id,b)=>{if(!tray.onclick)pick(id,b);});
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
if(new URLSearchParams(location.search).has('test'))window.MY_KITCHEN_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
