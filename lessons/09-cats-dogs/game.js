'use strict';
// Lesson 9 · قطط وكلاب. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_PETS,A=window.PETS_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='pets';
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
const sp=id=>id.split(':');
const NAME={kind:k=>P(D.animals[k],'name'),act:id=>{const[k,v,n]=sp(id);return EN?`${D.animals[k][n==='2'?'pl':'nameEn']} ${D.verbs[v][4]}`:`${n==='2'?D.animals[k].two:D.animals[k].name} ${D.verbs[v][(D.animals[k].f?0:1)+(n==='2'?2:0)]}`;},
 cat:id=>{const[c,z]=sp(id);return EN?`the ${z?(z==='big'?'big ':'little '):''}${D.catColours[c][1]} cat`:`القطة ${z?(z==='big'?'الكبيرة ':'الصغيرة '):''}${D.catColours[c][0]}`;},crayon:c=>D.crayons[c][EN?1:0].replace('بال','ال'),furn:f=>D.furniture[f][EN?1:0],
 dog:id=>{const[c,f,z]=sp(id);return EN?`the ${z==='small'?'little ':'big '}${D.dogColours[c][1]} dog ${D.features[f][1]}`:`الكلب ${z==='small'?'الصغير':'الكبير'} ${D.dogColours[c][0]} الذي ${D.features[f][0]}`;}};
const ART={kind:k=>A.pet(k,k==='cat'?'grey':'brown','sit'),act:id=>{const[k,v,n]=sp(id),c=k==='cat'?'grey':'brown';return n==='2'?A.two(k,c,v):A.pet(k,c,v);},cat:id=>{const[c,z]=sp(id);return z?A.sized('cat',c,z):A.pet('cat',c,'sit');},crayon:A.crayon};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const VERBS=Object.keys(D.verbs),CRAY=Object.keys(D.crayons);

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const grid=(ids,cls)=>`<div class="pgrid n${ids.length}">${ids.map(id=>`<button class="pcard ${cls||''}" type="button" data-choice="${id}" aria-label="${esc(NAME.act(id))}" disabled>${ART.act(id)}</button>`).join('')}</div>`;
// a line heard once, before the first round only: the listen button and a wrong choice repeat the sentence, not the opener
const opener=(r,key)=>{r.say=r.say.filter(k=>k!==key);if(run.i||run.saved)return;r.steps[0].say=r.say;r.say=[key,...r.say];};
const ST={
 // 1 · What is it doing: L1 the animal (by its sound) or the verb; L2 animal + verb; L3 animal + one or two + verb.
 //     The right picture gets a button, like the kit's card game.
 doing:{
  intro:'intro.doing',
  rounds(){
   if(level===1)return shuffle(D.l1).map(([k,v],i)=>{const o=others(VERBS,[v],3);
    if(i%3===2){const n=k==='cat'?'dog':'cat';return{say:['have.'+k],ids:shuffle([`${k}:${v}`,`${n}:${v}`]),steps:[{where:'stage',only:'.pcard',answer:`${k}:${v}`}]};}
    return{say:[`do.${k}.${v}`],ids:shuffle([v,...o].map(x=>`${k}:${x}`)),steps:[{where:'stage',only:'.pcard',answer:`${k}:${v}`}]};});
   if(level===2)return shuffle(D.l2).map(([k,v])=>{const n=k==='cat'?'dog':'cat',o=others(VERBS,[v],1)[0];return{say:[`is.${k}.${v}`],ids:shuffle([`${k}:${v}`,`${n}:${v}`,`${k}:${o}`,`${n}:${o}`]),steps:[{where:'stage',only:'.pcard',answer:`${k}:${v}`}]};});
   return shuffle(D.l3).map(([k,c,v])=>{const n=k==='cat'?'dog':'cat',o=others(['sleep','jump','play','eat'],[v],1)[0],m=c===2?1:2;return{say:[`num.${k}.${c}.${v}`],ids:shuffle([`${k}:${v}:${c}`,`${k}:${v}:${m}`,`${n}:${v}:${c}`,`${k}:${o}:${c}`]),steps:[{where:'stage',only:'.pcard',answer:`${k}:${v}:${c}`}]};});
  },
  init(){},
  round(r){stage.innerHTML=grid(r.ids);},
  step(r,s,id,btn){btn.insertAdjacentHTML('beforeend',`<span class="button-on" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`);},
  async finish(){await wait(700);}
 },
 // 2 · The dog shop: a little song, then a description; the dog that was asked for goes home in a basket.
 shop:{
  intro:'intro.shop',
  rounds(){
   const one=(say,ids,ans)=>({say,ids:shuffle(ids),steps:[{where:'stage',only:'.sdog',answer:ans}]}),CO=Object.keys(D.dogColours),FE=D.s1;
   if(level===1)return shuffle(D.s1).map((f,i)=>{const c=CO[i%3];return one(['shop1.'+f],[f,...others(FE,[f],2)].map(x=>`${c}:${x}:big`),`${c}:${f}:big`);});
   if(level===2)return shuffle(D.s2).map(([c,f])=>one([`shop2.${c}.${f}`],[`${c}:${f}:big`,`${c}:${others(FE,[f],1)[0]}:big`,`${others(CO,[c],1)[0]}:${f}:big`],`${c}:${f}:big`));
   return shuffle(D.s3).map(([z,c,f])=>{const y=z==='big'?'small':'big';return one([`shop3.${z}.${c}.${f}`],[`${c}:${f}:${z}`,`${c}:${f}:${y}`,`${c}:${others(FE,[f],1)[0]}:${z}`,`${others(CO,[c],1)[0]}:${f}:${z}`],`${c}:${f}:${z}`);});
  },
  async init(){scene.home=0;},
  round(r){stage.innerHTML=`<div class="shopfront"><div class="awning" aria-hidden="true"></div><div class="dogs n${r.ids.length}">${r.ids.map(id=>{const[c,f,z]=sp(id);return`<button class="sdog f-${f}" type="button" data-choice="${id}" aria-label="${esc(NAME.dog(id))}" disabled>${A.shopDog(c,f,z)}</button>`;}).join('')}</div></div>`;
   opener(r,'song');},
  step(r,s,id,btn){btn.classList.add('going');},
  async finish(){await wait(500);await say('home');}
 },
 // 3 · Where is the cat: L1 the furniture; L2 cat colour + furniture; L3 size + colour + furniture.
 where:{
  intro:'intro.where',
  rounds(){
   const FS=D.w1,room=f=>shuffle([f,...others(FS,[f],3)]),fs=f=>({where:'stage',only:'.furn',answer:f}),CS=Object.keys(D.catColours);
   if(level===1)return shuffle(D.w1).map(f=>({f,cat:{col:'orange',size:'big'},room:room(f),say:['under.'+f],steps:[fs(f)]}));
   if(level===2)return shuffle(D.w2).map(([c,f])=>({f,cat:{col:c,size:'big'},room:room(f),say:[`under2.${c}.${f}`],steps:[{where:'tray',kind:'cat',options:shuffle(CS),answer:c},fs(f)]}));
   return shuffle(D.w3).map(([z,c,f])=>{const y=z==='big'?'small':'big',o=others(CS,[c],1)[0];return{f,cat:{col:c,size:z},room:room(f),say:[`under3.${z}.${c}.${f}`],steps:[{where:'tray',kind:'cat',options:shuffle([`${c}:${z}`,`${c}:${y}`,`${o}:${z}`]),answer:`${c}:${z}`},fs(f)]};});
  },
  init(){},
  round(r){stage.innerHTML=`<div class="room4">${r.room.map(f=>`<button class="furn" type="button" data-choice="${f}" aria-label="${esc(NAME.furn(f))}" disabled>${A.furniture(f)}</button>`).join('')}</div>`;
   opener(r,'eyes');},
  step(r,s,id,btn){if(s.where==='stage')btn.innerHTML=A.found(id,r.cat);else{scene.held=id;}},
  tray(r,s){return s.where==='stage'&&level>1?`<div class="held-row"><span class="held">${ART.cat(level===2?r.cat.col:r.cat.col+':'+r.cat.size)}</span></div>`:'';},
  async finish(){await wait(500);await say('found');}
 },
 // 4 · Colouring: L1 a part; L2 cat or dog + part; L3 cat or dog + part + crayon. The colours stay until the end.
 colour:{
  intro:'intro.colour',
  rounds(){
   const tap=(k,p)=>({where:'stage',only:'.spot',answer:`${k}:${p}`});
   if(level===1){const k=Math.random()<.5?'cat':'dog';return shuffle(D.k1).map((p,i)=>({on:[k],pen:CRAY[i%4],say:['col1.'+p],steps:[tap(k,p)]}));}
   if(level===2)return shuffle(D.k2).map(([k,p],i)=>({on:['cat','dog'],pen:CRAY[i%4],say:[`col2.${k}.${p}`],steps:[tap(k,p)]}));
   return shuffle(D.k3).map(([k,p,c])=>({on:['cat','dog'],pen:c,say:[`col3.${k}.${p}.${c}`],steps:[{where:'tray',kind:'crayon',options:shuffle(CRAY),answer:c},tap(k,p)]}));
  },
  init(){scene.paint={cat:{},dog:{}};},
  draw(r){stage.innerHTML=`<div class="easel n${r.on.length}">${r.on.map(k=>`<div class="sheet-pic">${A.colouring(k,scene.paint[k])}${Object.entries(A.SPOT[k]).map(([p,[x,y,w,h]])=>`<button class="spot" type="button" data-choice="${k}:${p}" aria-label="${esc(EN?`${D.animals[k].nameEn}’s ${D.parts[p][2]}`:`${D.parts[p][1]} ${D.animals[k].name}`)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" disabled></button>`).join('')}</div>`).join('')}</div>`;},
  round(r){this.draw(r);},
  tray(r){return`<div class="held-row"><span class="held pen">${A.crayon(r.pen)}</span></div>`;},
  step(r,s,id){if(s.where==='tray')return;const[k,p]=sp(id);scene.paint[k][p]=A.CRAYON[r.pen];this.draw(r);},
  async finish(){await wait(500);if(run.i===run.rounds.length-1&&!run.saved)await say('pretty');}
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
if(new URLSearchParams(location.search).has('test'))window.MY_PETS_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
