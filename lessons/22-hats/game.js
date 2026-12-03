'use strict';
// Lesson 22 · القبّعات والأحذية. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_HATS,A=window.HATS_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='hats';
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
const two=id=>id.split(':'),HN=h=>D.hats[h][EN?1:0],CN=c=>D.colours[c][EN?3:0];
const shoeName=id=>{const[x,c]=two(id);return(EN?'shoe, ':'حذاء، ')+D.shoes[x][EN?2:0]+(c?(EN?', ':'، ')+CN(c):'');};
const shapeName=id=>{const[x,n,c]=two(id);return D.shapes[x][EN?1:0]+(c?(EN?', ':'، ')+CN(c):'')+(n!=='0'?' '+ar(n):'');};
const OWN={rain:'yellow',run:'red',home:'blue',swim:'green',snow:'blue',party:'pink'},FILL={circle:'blue',square:'green',triangle:'yellow',star:'red'};
const NAME={hat:HN,word:w=>D.words[w][EN?1:0],shoe:shoeName};
const ART={hat:h=>A.hat(h),word:w=>A.word(w),shoe:id=>{const[x,c]=two(id);return A.shoe(x,c||OWN[x]);}};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const COLS=Object.keys(D.colours),ALLW=Object.keys(D.words),MARK=`<b>${EN?'?':'؟'}</b>`;
const group=w=>D.rhymes.find(g=>g.includes(w))||[w];

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Find the hat: L1 whose hat; L2 whose + where; L3 the person who does something + where.
 hats:{
  intro:'intro.hats',
  rounds(){
   const HH=Object.keys(D.hats),PP=Object.keys(D.places);
   if(level===1)return shuffle(D.a1).map(h=>({h,say:['hat.'+h],steps:[{where:'tray',kind:'hat',options:shuffle([h,...others(HH,[h],2)]),answer:h}]}));
   return shuffle(D['a'+level]).map(([h,q])=>{const h2=others(HH,[h],1)[0],q2=others(PP,[q],1)[0];return{list:shuffle([[h,q],[h,q2],[h2,q],[h2,q2]].map(x=>x.join(':'))),say:[`hat${level}.${h}.${q}`],steps:[{where:'stage',only:'.park22',answer:`${h}:${q}`}]};});
  },
  init(){},
  round(r){stage.innerHTML=r.h?`<div class="owner22">${A.owner()}</div>`:`<div class="parks22">${r.list.map(id=>{const[h,q]=two(id);return`<button class="park22" type="button" data-choice="${id}" aria-label="${esc(HN(h)+(EN?', ':'، ')+D.places[q][EN?1:0])}" disabled>${A.place(q,h)}</button>`;}).join('')}</div>`;},
  step(r,s,id,btn){if(r.h)stage.innerHTML=`<div class="owner22 on22">${A.owner(r.h,true)}</div>`;else btn.classList.add('got22');},
  async finish(){await wait(500);await say('found');await wait(250);}
 },
 // 2 · Words that sound alike: L1 the last word; L2 same ending; L3 same ending + first sound.
 words:{
  intro:'intro.words',
  rounds(){
   const far=(x,n,not=[])=>others(ALLW.filter(w=>!group(x).includes(w)&&!not.includes(w)),[x],n);
   if(level===1)return shuffle(D.b1).map(x=>{const z=x[x.length-1];return{x:z,line:'same.'+z,say:['same.'+z],steps:[{where:'tray',kind:'word',options:shuffle([z,...far(z,2)]),answer:z}]};});
   if(level===2)return shuffle(D.b2).map(([m,x])=>({m,x,line:`like.${m}.${x}`,say:[`like.${m}.${x}`],steps:[{where:'tray',kind:'word',options:shuffle([x,...far(x,2)]),answer:x}]}));
   return shuffle(D.b3).map(([m,x,,d])=>{const r=others(group(x),[m,x],1),o=[x,...r,d];return{m,x,line:`start.${m}.${x}`,say:[`start.${m}.${x}`],steps:[{where:'tray',kind:'word',options:shuffle([...o,...far(x,4-o.length,[d,'fire','whale'])]),answer:x}]};});
  },
  init(){scene.book=KIT.book(stage);},
  round(r){const line=P(D.sounds.find(s=>s.key===r.line),'text'),model=r.m&&!EN?A.word(r.m):`<span class="note22">${A.icon('word22')}</span>`;
   scene.book.show({pic:`<button class="page-pic pic22" type="button" data-say="${r.line}" aria-label="${esc(line)}">${model}</button>`,text:`<p class="page-text"><span>${esc(line)}</span></p>`,num:ar(run.i+1)});},
  step(r,s,id){const b=stage.querySelector('.bk-pic .page-pic');if(b)b.innerHTML=r.m&&!EN?`<span class="two22">${A.word(r.m)}${A.word(id)}</span>`:A.word(id);},
  async finish(){await wait(500);await say('rhyme');await wait(250);}
 },
 // 3 · Pairs of shoes: L1 where; L2 what we do + where; L3 colour + what we do + where.
 shoes:{
  intro:'intro.shoes',
  rounds(){
   const SS=Object.keys(D.shoes);
   if(level<3)return shuffle(D.d1).map(x=>({say:[(level===1?'wear.':'wear2.')+x],steps:[{where:'tray',kind:'shoe',options:shuffle([x,...others(SS,[x],level+1)]),answer:x}]}));
   return shuffle(D.d3).map(([c,x])=>{const c2=others(COLS,[c],1)[0],[y]=others(SS,[x],1);return{say:[`wear3.${c}.${x}`],steps:[{where:'tray',kind:'shoe',options:shuffle([`${x}:${c}`,`${x}:${c2}`,`${y}:${c}`,`${y}:${c2}`]),answer:`${x}:${c}`}]};});
  },
  init(){},
  round(){stage.innerHTML=`<div class="pair22">${A.half}</div>`;},
  step(r,s,id){const[x,c]=two(id);stage.innerHTML=`<div class="pair22 on22">${A.pair(x,c||OWN[x])}</div>`;},
  async finish(){await wait(500);await say('pair');await wait(250);}
 },
 // 4 · The hidden shoe: L1 shape; L2 shape + number; L3 shape + colour + number.
 hide:{
  intro:'intro.hide',
  rounds(){
   const SS=Object.keys(D.shapes),mk=(key,a,list)=>({list:shuffle(list.map(x=>x.join(':'))),say:[key],steps:[{where:'stage',only:'.lid22',answer:a.join(':')}]}),num=n=>others([1,2,3],[n],1)[0];
   if(level===1)return shuffle(D.f1).map(x=>mk('under.'+x,[x,0],SS.map(y=>[y,0])));
   if(level===2)return shuffle(D.f2).map(([x,n])=>{const y=others(SS,[x],1)[0],m=num(n);return mk(`under2.${x}.${n}`,[x,n],[[x,n],[x,m],[y,n],[y,m]]);});
   return shuffle(D.f3).map(([x,c,n])=>{const y=others(SS,[x],1)[0],m=num(n),k=others(COLS,[c],1)[0];return mk(`under3.${x}.${c}.${n}`,[x,n,c],[[x,n,c],[x,m,c],[x,n,k],[y,n,c]]);});
  },
  init(){},
  round(r){stage.innerHTML=`<div class="lids22">${r.list.map(id=>{const[x,n,c]=two(id);return`<button class="lid22" type="button" data-choice="${id}" aria-label="${esc(shapeName(id))}" disabled><span class="top22">${A.shape(x,c||(n==='0'?FILL[x]:'orange'))}${n!=='0'?`<b class="${x==='triangle'?'low22':''}">${ar(n)}</b>`:''}</span></button>`;}).join('')}</div>`;},
  step(r,s,id,btn){btn.classList.add('open22');btn.insertAdjacentHTML('afterbegin',`<span class="in22">${A.shoe('run','red')}</span>`);},
  async finish(){await wait(500);await say('peek');await wait(300);}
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
if(new URLSearchParams(location.search).has('test'))window.MY_HATS_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
