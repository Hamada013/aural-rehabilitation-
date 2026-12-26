'use strict';
// Lesson 7 · الباصات. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// (people come from lesson 4's art). Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_BUSES,A=window.BUSES_ART,PEOPLE_ART=window.HOUSE_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='buses';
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
 if(url){player.src=url;if(key.startsWith('verse.'))scene.bar?.follow(player);await new Promise(res=>{player.onended=player.onerror=player.onpause=res;player.play().catch(res);});}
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
const passId=p=>`${p.kind}-${p.hair}-${p.shirt}`,passOf=id=>{const[kind,hair,shirt]=id.split('-');return{kind,hair,shirt};};
const verse=id=>D.song.find(v=>v.id===id);
const passName=id=>{const p=passOf(id);return EN?`the ${p.kind} with ${D.hair[p.hair].en} hair and a ${P(D.colors[p.shirt],'name')} top`:p.kind==='girl'?`البنت التي شعرها ${D.hair[p.hair].ar} وتلبس كنزة ${D.colors[p.shirt].fem}`:`الولد الذي شعره ${D.hair[p.hair].ar} ويلبس كنزة ${D.colors[p.shirt].fem}`;};
const NAME={part:id=>P(D.parts[id],'name'),pass:passName,spart:id=>EN?verse(id).partEn:verse(id).part,sact:id=>EN?verse(id).actEn:verse(id).act,
 dice:n=>ar(n),person:id=>P(D.people[id],'name'),thing:id=>P(D.things[id],'name')};
const ART={part:A.part,pass:id=>A.passenger(passOf(id)),spart:A.songPart,sact:A.songAct,dice:n=>A.dice(+n),person:id=>PEOPLE_ART.person(id),thing:A.thing};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
// the hidden card in the tray (listening first: the child hears it before seeing it)
const backCard=()=>`<div class="deck" aria-hidden="true"><span class="card-back"><b>${EN?'?':'؟'}</b></span></div>`;
// a card flies from the tray to a target and lands there
function fly(html,to,then){
 const from=tray.querySelector('.card-back,.choice.is-correct,.choice.done')?.getBoundingClientRect(),r=to.getBoundingClientRect(),c=document.createElement('span');
 c.className='fly-card';c.innerHTML=html;document.body.append(c);
 const sx=from?from.left:r.left,sy=from?from.top:r.top+200,w=Math.min(r.width,110),h=Math.min(r.height,110);
 c.style.cssText=`left:${sx}px;top:${sy}px;width:${w}px;height:${h}px`;
 tray.querySelector('.card-back')?.classList.add('gone');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${r.left+r.width/2-w/2-sx}px,${r.top+r.height/2-h/2-sy}px) scale(.85)`;c.style.opacity='.35';}));
 setTimeout(()=>{c.remove();then?.();},520);
}
// the trip board: 13 squares (home + 12 places) in a snake, 4 per row, then the finish flag
const BOARD=['home',...D.road],cell=i=>{const r=Math.floor(i/4),c=r%2?3-i%4:i%4;return{r,c,x:(c+.5)*25,y:(r+.5)*25};};

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const PARTS=Object.keys(D.parts);
const ST={
 // 1 · Build the bus: drag the part you hear onto the bus (L1 one, L2 two); L3 seat the passenger you hear described.
 build:{
  intro:'intro.build',
  rounds(){
   if(level===1)return shuffle(PARTS).map(k=>({say:['part.'+k],steps:[{where:'tray',kind:'part',options:shuffle([k,...others(PARTS,[k],2)]),answer:k}]}));
   if(level===2)return D.two.map((tw,i)=>({say:['two.'+(i+1)],steps:[{where:'tray',kind:'part',options:shuffle([...tw,...others(PARTS,tw,1)]),answers:tw}]}));
   const pool={kind:['girl','boy'],hair:Object.keys(D.hair),shirt:Object.keys(D.shirts)},swap=(p,k)=>({...p,[k]:others(pool[k],[p[k]],1)[0]});
   return shuffle(D.pass).map(p=>{const i=D.pass.indexOf(p),opts=[p,swap(p,'shirt'),swap(p,'hair'),swap(p,'kind')].map(passId);
    return{p,say:['pass.'+(i+1)],steps:[{where:'tray',kind:'pass',options:shuffle([...new Set(opts)]),answer:passId(p)}]};});
  },
  init(){scene.parts=level===3?Object.fromEntries(PARTS.map(k=>[k,1])):{};scene.people=[];this.draw();},
  draw(pop=''){stage.innerHTML=`<div class="bus-stage" id="bus-drop">${A.bus('yellow',scene.parts,scene.people,pop)}</div>`;scene.people.forEach(p=>delete p.pop);},
  step(r,s,id){
   const target=$('bus-drop');
   if(s.kind==='pass'){fly(A.passenger(passOf(id)),target,()=>{scene.people.push({...passOf(id),pop:1});this.draw();});return;}
   fly(A.part(id),target,()=>{scene.parts[id]=1;this.draw(id);});
  },
  async finish(){
   await wait(650);
   if(run.i===run.rounds.length-1&&!run.saved){stage.querySelector('.bus-stage')?.classList.add('drive');await say('busReady');}
  }
 },
 // 2 · The wheels on the bus: every verse is a bar of picture cards that moves with the song (assets/song-bar.js; tap it to hear
 //     the verse again). In English, where the song is spoken, it is a song book.
 //     L1 which part was the verse about; L2 the part, then what it does; L3 what did we sing before this one.
 song:{
  intro:'intro.song',
  rounds(){const ids=D.song.map(v=>v.id),opts=x=>shuffle([x,...others(ids,[x],2)]);
   return D.song.map((v,i)=>{
    if(level===1)return{v,say:['verse.'+v.id,'ask.which'],steps:[{where:'tray',kind:'spart',options:opts(v.id),answer:v.id}]};
    if(level===2)return{v,say:['verse.'+v.id,'ask.which'],steps:[{where:'tray',kind:'spart',options:opts(v.id),answer:v.id},{where:'tray',kind:'sact',options:opts(v.id),answer:v.id,say:['ask.how']}]};
    return i?{v,say:['verse.'+v.id,'before.'+v.id],steps:[{where:'tray',kind:'spart',options:opts(ids[i-1]),answer:ids[i-1]}]}
            :{v,say:['verse.'+v.id,'ask.which'],steps:[{where:'tray',kind:'spart',options:opts(v.id),answer:v.id}]};});},
  init(){scene.bar=window.AURAL_SONG_BAR?.verse(stage,i=>say('verse.'+D.song[i].id));if(!scene.bar)scene.book=KIT.book(stage);},
  round(r){if(scene.bar){scene.bar.show(D.song.indexOf(r.v));return;}
   const L=EN?r.v.en:r.v.ar;
   scene.book.show({pic:`<button class="page-pic" type="button" data-say="verse.${r.v.id}" aria-label="${esc(L.join(' '))}">${A.song(r.v.id)}</button>`,
    text:`<p class="page-text"><span>${esc(L[0])}</span><span>${esc(L[1])}</span></p>`,num:ar(run.i+1)});},
  async finish(){await wait(500);}
 },
 // 3 · Bus cards: find the puzzle half that matches what you hear; the other half flies in and they lock together.
 //     L1 colour; L2 number + colour; L3 part + number + colour.
 cards:{
  intro:'intro.cards',
  rounds(){
   if(level===1)return shuffle(D.l1colors).map(c=>({id:c,say:['col.'+c],steps:[{where:'stage',only:'.pz',answer:c}]}));
   const n6=[1,2,3,4,5,6],c6=Object.keys(D.colors),c4=['red','blue','yellow','green'],p3=['wheels','windows','light'];
   if(level===2)return D.nc.map((x,i)=>{const id=`${x.n}-${x.c}`,near=x.n<6?x.n+1:x.n-1;
    const opts=[id,`${x.n}-${others(c6,[x.c],1)[0]}`,`${near}-${x.c}`,`${others(n6,[x.n,near],1)[0]}-${others(c6,[x.c],1)[0]}`];
    return{id,say:['num.'+(i+1)],opts:shuffle([...new Set(opts)]),steps:[{where:'stage',only:'.pz',answer:id}]};});
   return D.pnc.map((x,i)=>{const id=`${x.p}-${x.n}-${x.c}`;
    const opts=[id,`${others(p3,[x.p],1)[0]}-${x.n}-${x.c}`,`${x.p}-${others([1,2,3],[x.n],1)[0]}-${x.c}`,`${x.p}-${x.n}-${others(c4,[x.c],1)[0]}`];
    return{id,say:['pnc.'+(i+1)],opts:shuffle([...new Set(opts)]),steps:[{where:'stage',only:'.pz',answer:id}]};});
  },
  init(){if(level===1)this.board(shuffle(D.l1colors));},
  // a puzzle card: the picture half the child chooses, and the matching half that joins it
  pz(id){
   let pic,half;
   if(level===1){pic=A.busCard(id);half=A.busCard(id);}
   else if(level===2){const[n,c]=id.split('-');pic=A.buses(+n,c);half=`<b class="num">${ar(n)}</b>`;}
   else{const[p,n,c]=id.split('-');pic=A.chips(p,+n,c);half=`<b class="num ring" style="--c:${D.colors[c].hex}">${ar(n)}</b>`;}
   return`<button class="pz" type="button" data-choice="${esc(id)}" aria-label="${esc(this.label(id))}" disabled><span class="pz-l">${pic}</span><span class="pz-r">${half}</span></button>`;
  },
  label(id){if(level===1)return P(D.colors[id],'name');return id.split('-').map(x=>D.colors[x]?P(D.colors[x],'name'):D.parts[x]?P(D.parts[x],'name'):ar(x)).join(' ');},
  board(ids){stage.innerHTML=`<div class="pz-board n${ids.length}">${ids.map(id=>this.pz(id)).join('')}</div>`;},
  round(r){if(level>1)this.board(r.opts);},
  tray(){return backCard();},
  step(r,s,id,btn){fly(btn.querySelector('.pz-r').innerHTML,btn.querySelector('.pz-r'),()=>btn.classList.add('joined','done'));},
  async finish(){await wait(500);await say('same');}
 },
 // 4 · The bus trip: a board game through the town. L1 hear where the bus stops and tap it; L2 which bus (colour) and
 //     how far (dice); L3 who got off, where, and why.
 journey:{
  intro:'intro.journey',
  rounds(){
   if(level===1)return shuffle(D.road).slice(0,6).map(k=>({to:k,say:['stop.'+k],steps:[{where:'stage',only:'.tile',answer:k}]}));
   if(level===2)return D.moves.map((m,i)=>({m,say:['move.'+(i+1)],steps:[{where:'stage',only:'.token',answer:'tok:'+m.c},{where:'tray',kind:'dice',options:shuffle([m.n,...others([1,2,3,4,5,6],[m.n],2)]),answer:m.n,say:['roll']}]}));
   return D.trips.map((tr,i)=>({tr,to:tr.place,say:['trip.'+(i+1)],steps:[
    {where:'tray',kind:'person',options:shuffle([tr.who,...others(Object.keys(D.people),[tr.who],2)]),answer:tr.who,say:['trip.who']},
    {where:'stage',only:'.tile',answer:tr.place,say:['trip.where']},
    {where:'tray',kind:'thing',options:shuffle([tr.thing,...others(Object.keys(D.things),[tr.thing],2)]),answer:tr.thing,say:['trip.why']}]}));
  },
  init(){
   scene.at=level===2?{red:0,blue:0,yellow:0}:{yellow:0};
   const road=[...BOARD.keys(),13].map(i=>{const c=cell(i);return`${c.x} ${c.y}`;}).join(' L');
   stage.innerHTML=`<div class="board" id="board"><svg class="road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="r1" d="M${road}"/><path class="r2" d="M${road}"/></svg>${BOARD.map((k,i)=>{const c=cell(i);return`<button class="tile${k==='home'?' start':''}" type="button" data-choice="${k}" aria-label="${esc(k==='home'?(EN?'home':'البيت'):P(D.places[k],'name'))}" style="left:${c.c*25}%;top:${c.r*25}%" disabled>${A.place(k)}</button>`;}).join('')}<span class="finish" style="left:${cell(13).c*25}%;top:${cell(13).r*25}%">${A.icon('flag')}</span>${Object.keys(scene.at).map(c=>`<button class="token t-${c}" type="button" data-choice="tok:${c}" aria-label="${esc(P(D.colors[c],'name'))}" disabled>${A.token(c)}</button>`).join('')}</div>`;
   this.place();
  },
  // stand each bus on its square (several on one square sit side by side)
  place(){const by={};Object.entries(scene.at).forEach(([c,i])=>(by[i]=by[i]||[]).push(c));
   const SPOT={1:[[0,5]],2:[[-6,-3],[6,4]],3:[[-6,-4],[6,-4],[0,5]]};
   Object.entries(by).forEach(([i,cs])=>cs.forEach((c,j)=>{const p=cell(+i),el=stage.querySelector('.t-'+c),[dx,dy]=SPOT[cs.length][j];if(el){el.style.left=`${p.x+dx}%`;el.style.top=`${p.y+dy}%`;}}));},
  // hop square by square, counting each hop
  async drive(c,to){
   const from=scene.at[c],dir=to>from?1:-1;
   for(let i=from;i!==to;i+=dir){scene.at[c]=i+dir;this.place();const p=cell(i+dir),b=$('board');
    b?.insertAdjacentHTML('beforeend',`<span class="hop" style="left:${p.x}%;top:${p.y-8}%">${ar(Math.abs(i+dir-from))}</span>`);
    tone(true);await wait(330);}
   stage.querySelectorAll('.hop').forEach(e=>e.remove());
  },
  step(r,s,id){
   if(s.kind==='dice'){const c=r.m.c;scene.going=this.drive(c,Math.min(scene.at[c]+(+id),BOARD.length-1));return;}
   if(level===1||(level===3&&s.where==='stage'))scene.going=this.drive('yellow',BOARD.indexOf(id));
  },
  async finish(r){
   await scene.going;await wait(300);
   if(level===2){await say('at.'+BOARD[scene.at[r.m.c]]);return;}
   if(level===1)await say('at.'+r.to);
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
 const ok=s.accept?s.accept.includes(id):s.answers?s.answers.includes(id)&&!run.got.includes(id):String(id)===String(s.answer);
 if(!ok){
  run.missed=true;btn.classList.remove('is-wrong');void btn.offsetWidth;btn.classList.add('is-wrong');tone(false);
  say('again',...stepSay());return;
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
stage.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b&&!b.disabled)pick(b.dataset.choice,b);});
// Touch screens: drag a card from the tray onto the picture to choose it; tapping still works.
KIT.dragPick(tray,()=>$('bus-drop')||stage,(id,b)=>pick(id,b));
stage.addEventListener('click',e=>{const p=e.target.closest('.page-pic[data-say]');if(p)say(p.dataset.say);});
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
if(new URLSearchParams(location.search).has('test'))window.MY_BUSES_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
