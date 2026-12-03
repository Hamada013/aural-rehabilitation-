'use strict';
// Lesson 6 · مواصلات. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// (people come from lesson 4's art). Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_TRANSPORT,A=window.TRANSPORT_ART,PEOPLE_ART=window.HOUSE_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='transport';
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
const isAnimal=id=>!!D.animals[id];
const nameOf=id=>P(D.animals[id]||D.vehicles[id]||D.places[id]||D.people[id],'name');
const NAME={veh:nameOf,item:nameOf,place:nameOf,person:nameOf,combo:id=>id.split('+').map(nameOf).join(EN?', ':' و')};
const ART={veh:A.vehicle,item:id=>isAnimal(id)?A.animal(id):A.vehicle(id),place:A.place,person:id=>PEOPLE_ART.person(id),
 combo:id=>`<span class="combo n${id.split('+').length}">${id.split('+').map(v=>A.vehicle(v)).join('')}</span>`};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const held=(kind,id)=>`<div class="held-row"><span class="held" role="img" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</span></div>`;
// the hidden card in the tray (listening first: the child hears it before seeing it)
const backCard=()=>`<div class="deck" aria-hidden="true"><span class="card-back"><b>${EN?'?':'؟'}</b></span></div>`;
// a card flies from the tray to a target and lands there
function fly(html,to,then){
 const from=tray.querySelector('.card-back,.held')?.getBoundingClientRect(),r=to.getBoundingClientRect(),c=document.createElement('span');
 c.className='fly-card';c.innerHTML=html;document.body.append(c);
 const sx=from?from.left:r.left,sy=from?from.top:r.top+200,w=Math.min(r.width,120),h=Math.min(r.height,120);
 c.style.cssText=`left:${sx}px;top:${sy}px;width:${w}px;height:${h}px`;
 tray.querySelector('.card-back')?.classList.add('gone');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${r.left+r.width/2-w/2-sx}px,${r.top+r.height/2-h/2-sy}px) scale(.9)`;c.style.opacity='.4';}));
 setTimeout(()=>{c.remove();then?.();},520);
}
// mix of distractors for Go Fish cards: one shares all but one vehicle, one is different
function comboOptions(ans){
 const all=D.box,parts=ans.split('+'),n=parts.length;
 const swap=[...parts];swap[n-1]=others(all,parts,1)[0];
 const other=shuffle(all).filter(v=>!parts.includes(v)).slice(0,n);
 return shuffle([ans,swap.join('+'),other.join('+')]);
}

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · The posting box: hear the vehicle (play sound first, name last) and post the card in its slot (L1);
 //     Go Fish — find the card with the two (L2) or three (L3) vehicles you heard.
 post:{
  intro:'intro.post',
  rounds(){
   if(level===1)return shuffle(D.box).map(v=>({say:['hook.'+v],steps:[{where:'stage',answer:v,only:'.pslot'}]}));
   const list=level===2?D.pairs:D.triples;
   return shuffle(list.map((p,i)=>({say:[(level===2?'pair.':'tri.')+(i+1)],ans:p.join('+')}))).map(r=>({...r,steps:[{where:'tray',kind:'combo',options:comboOptions(r.ans),answer:r.ans}]}));
  },
  init(){
   if(level===1){stage.innerHTML=`<div class="postbox"><div class="box-lid" aria-hidden="true"></div><div class="slots">${shuffle(D.box).map(v=>`<button class="pslot" type="button" data-choice="${v}" aria-label="${esc(nameOf(v))}" disabled><span class="slit" aria-hidden="true"></span>${A.vehicle(v)}</button>`).join('')}</div></div>`;return;}
   stage.innerHTML=`<div class="fishing"><div class="pond" aria-hidden="true">${Array.from({length:7},(_,i)=>`<span class="fish f${i}"></span>`).join('')}</div><div class="my-cards" id="my-cards"></div></div>`;
  },
  tray(){return level===1?backCard():'';},
  step(r,s,id,btn){
   if(level===1){fly(A.vehicle(id),btn.querySelector('.slit'),()=>{btn.classList.add('posted');});return;}
   const box=$('my-cards');fly(ART.combo(id),box,()=>box.insertAdjacentHTML('beforeend',`<span class="won">${ART.combo(id)}</span>`));
  },
  async finish(){await wait(450);if(level===1)await say('putIn');}
 },
 // 2 · Sort them out: animals or transport. L1 hear one thing; L2 guess from three clues; L3 barrier game on a 3×3 grid.
 sort:{
  intro:'intro.sort',
  rounds(){
   const mix=(x,n)=>shuffle([x,...others([...D.sortAnimals,...D.sortVehicles],[x],n)]);
   const matStep={where:'stage',only:'.mat',say:['mat.ask']};
   if(level===1)return shuffle([...shuffle(D.sortAnimals).slice(0,4),...shuffle(D.sortVehicles).slice(0,4)]).map(x=>({item:x,say:['it.'+x],steps:[{where:'tray',kind:'item',options:mix(x,2),answer:x},{...matStep,answer:'mat:'+(isAnimal(x)?'animals':'transport')}]}));
   if(level===2)return shuffle(D.clues.map((c,i)=>({item:c.item,say:['clue.'+(i+1)],steps:[{where:'tray',kind:'item',options:mix(c.item,2),answer:c.item},{...matStep,answer:'mat:'+(isAnimal(c.item)?'animals':'transport')}]})));
   return D.grid.map((g,i)=>({item:g.item,say:['grid.'+(i+1)],steps:[{where:'tray',kind:'item',options:mix(g.item,2),answer:g.item},{where:'stage',only:'.cell3',answer:`cell:${g.row}-${g.col}`}]}));
  },
  init(){
   if(level<3){stage.innerHTML=`<div class="mats">${['animals','transport'].map(m=>`<button class="mat m-${m}" type="button" data-choice="mat:${m}" aria-label="${esc(P(D.sounds.find(s=>s.key==='mat.'+m),'text'))}" disabled><span class="mat-head">${m==='animals'?A.animal('cat')+A.animal('dog'):A.vehicle('plane')+A.vehicle('bus')}<b>${EN?(m==='animals'?'Animals':'Transport'):(m==='animals'?'حيوانات':'وسائل نقل')}</b></span><span class="mat-items"></span></button>`).join('')}</div>`;return;}
   stage.innerHTML=`<div class="grid3">${[0,1,2].map(r=>[0,1,2].map(c=>`<button class="cell3" type="button" data-choice="cell:${r}-${c}" aria-label="${r+1}·${c+1}" disabled></button>`).join('')).join('')}</div>`;
  },
  tray(r,s){return s.where==='stage'?held('item',r.item):'';},
  step(r,s,id,btn){
   if(s.where==='tray')return;
   const art=ART.item(r.item);
   if(level<3)fly(art,btn,()=>btn.querySelector('.mat-items').insertAdjacentHTML('beforeend',`<span class="sorted">${art}</span>`));
   else fly(art,btn,()=>{btn.innerHTML=art;btn.classList.add('filled','done');});
  },
  async finish(r){await wait(300);if(level<3)await say('mat.'+(isAnimal(r.item)?'animals':'transport'));}
 },
 // 3 · Where does it go: a landscape with road, sky, sea, lake, train track and bridge. L1 hear a vehicle, then choose
 //     where it can go; L2 hear vehicle + place; L3 a short story and a question (who? which vehicle? where?).
 where:{
  intro:'intro.where',
  rounds(){
   const vOpts=v=>shuffle([v,...others(D.whereL1,[v],2)]);
   if(level===1)return shuffle(D.whereL1).map(v=>({veh:v,say:['it.'+v],steps:[{where:'tray',kind:'veh',options:vOpts(v),answer:v},{where:'stage',only:'.zone',answer:D.vehicles[v].places[0],accept:D.vehicles[v].places,say:['where.ask']}]}));
   if(level===2)return shuffle(D.go.map(([v,p],i)=>({veh:v,place:p,say:['go.'+(i+1)],steps:[{where:'tray',kind:'veh',options:vOpts(v),answer:v},{where:'stage',only:'.zone',answer:p}]})));
   return shuffle(D.stories.map((s,i)=>({veh:s.vehicle,place:s.place,say:['story.'+(i+1),'q.'+(i+1)],steps:[{where:'tray',kind:s.kind==='veh'?'veh':s.kind,options:shuffle(s.options),answer:s.answer}]})));
  },
  init(){
   stage.innerHTML=`<div class="land" id="land">${A.land()}${Object.entries(A.ZONES).map(([z,[x,y,w,h]])=>`<button class="zone" type="button" data-choice="${z}" aria-label="${esc(nameOf(z))}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" disabled></button>`).join('')}</div>`;
  },
  tray(r,s){return s.where==='stage'?held('veh',r.veh):'';},
  // each place has three spots; a new vehicle takes the first free one (the oldest one leaves when all are taken)
  park(v,z){const land=$('land');land.querySelectorAll(`.parked[data-v="${v}"]`).forEach(e=>e.remove());
   const here=[...land.querySelectorAll(`.parked.go-${z}`)],used=here.map(e=>+e.dataset.spot);
   let n=A.SPOTS[z].findIndex((_,i)=>!used.includes(i));if(n<0){n=+here[0].dataset.spot;here[0].remove();}
   const[x,y]=A.SPOTS[z][n];
   land.insertAdjacentHTML('beforeend',`<span class="parked go-${z}" data-v="${v}" data-spot="${n}" style="left:${x}%;top:${y}%">${A.vehicle(v)}</span>`);},
  step(r,s,id,btn){if(s.where==='stage'){r.at=id;fly(A.vehicle(r.veh),btn,()=>this.park(r.veh,id));}},
  async finish(r){
   if(level===3){this.park(r.veh,r.place);await wait(700);return;}
   await wait(300);await say('place.'+(r.at||r.place));
  }
 },
 // 4 · It's a long way to the shop: a book. The girl travels island → beach → forest → mountains → station → city → shop;
 //     the child gives her a vehicle for each part (L1 one, choosing between two), two in order (L2), three in order (L3).
 trip:{
  intro:'intro.trip',
  rounds(){
   return D.seq[level].map((legs,i)=>({legs,say:[level===1?'trip1.'+(legs[0]+1):level===2?'trip2.'+(i+1):'trip3.'+(i+1)],
    steps:legs.map(li=>{const l=D.legs[li];return{where:'tray',kind:'veh',options:shuffle(level===1?[l.ans,l.alt]:[l.ans,l.alt,others(D.whereL1,[l.ans,l.alt],1)[0]]),answer:l.ans};})}));
  },
  init(){scene.book=KIT.book(stage);},
  page(from,to,n,legs){
   const lines=[P(D.sounds.find(s=>s.key==='page.'+from),'text'),to?`${EN?'Next stop:':'المحطة التالية:'} ${P(D.trip[to],'name')}`:''];
   scene.book.show({pic:`<div class="trip-pic">${A.trip(from)}<span class="girl">${PEOPLE_ART.person('girl')}</span>${legs?`<span class="trip-slots">${legs.map(()=>'<i class="tslot"></i>').join('')}</span>`:''}</div>`,
    text:`<p class="page-text"><span>${esc(lines[0])}</span><span>${esc(lines[1])}</span></p>`,num:ar(n)});
  },
  round(r){const first=D.legs[r.legs[0]],last=D.legs[r.legs.at(-1)];this.page(first.from,last.to,run.i+1,r.legs);},
  step(r,s,id){const slot=stage.querySelector('.tslot:not(.full)');if(slot){slot.classList.add('full');slot.innerHTML=A.vehicle(id);}
   const g=stage.querySelector('.girl');if(g){g.classList.remove('ride');void g.offsetWidth;g.classList.add('ride');}},
  async finish(r){
   await wait(900);
   if(run.i===run.rounds.length-1&&!run.saved){this.page('shop',null,run.i+2);stage.querySelector('.trip-pic')?.classList.add('arrived');await wait(400);await say('arrive');}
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
  btn.classList.add('is-correct');run.S.step?.(r,s,id,btn);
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
if(new URLSearchParams(location.search).has('test'))window.MY_TRANSPORT_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
