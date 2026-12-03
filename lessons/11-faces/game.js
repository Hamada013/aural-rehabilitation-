'use strict';
// Lesson 11 · وجوه ومشاعر. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_FACES,A=window.FACES_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='faces';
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
const FN=(w,f)=>EN?D.feelings[f][2]:D.feelings[f][w==='girl'?1:0],two=id=>id.split(':');
const NAME={part:p=>D.parts[p][EN?1:0],organ:s=>D.senses[s][EN?1:0],thing:x=>D.things[x][EN?1:0],mood:id=>{const[w,f]=two(id);return`${D.people[w][EN?1:0]} ${FN(w,f)}`;},why:y=>D.reasons[y][EN?1:0]};
const LOOK={boy:{kind:'boy',hair:'brown'},girl:{kind:'girl',hair:'yellow'}};
const ART={part:A.piece,organ:A.organ,thing:A.thing,mood:id=>{const[w,f]=two(id);return A.person({...LOOK[w],feel:f});},why:A.why};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const MARK=`<b>${EN?'?':'؟'}</b>`;
// what a face looks like, for screen readers
const faceName=id=>{const[k,c,len,g,h]=id.split(':');const col={black:['أسود','black'],yellow:['أصفر','yellow'],brown:['بنّي','brown']}[c];
 return EN?`${k}, ${len} ${col[1]} hair${+g?', glasses':''}${+h?', hat':''}`:`${D.people[k][0]}، شعر ${col[0]} ${len==='long'?'طويل':'قصير'}${+g?'، نظارة':''}${+h?'، قبعة':''}`;};

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Draw a face: L1 one part (the same face grows); L2 two parts; L3 two parts, then a third.
 draw:{
  intro:'intro.draw',
  rounds(){
   if(level===1){const L=shuffle(D.d1);return L.map((p,i)=>({p,say:['draw.'+p],steps:[{where:'tray',kind:'part',options:shuffle([p,...[...shuffle(L.slice(i+1)),...shuffle(L.slice(0,i))].slice(0,2)]),answer:p}]}));}
   const opts=x=>shuffle([...x,...others(D.d1,x,4-x.length)]);
   if(level===2)return shuffle(D.d2).map(x=>({say:['draw2.'+x.join('.')],steps:[{where:'tray',kind:'part',options:opts(x),answers:x}]}));
   return shuffle(D.d3).map(([a,b,c])=>{const o=opts([a,b,c]);return{say:[`draw3.${a}.${b}.${c}`],steps:[{where:'tray',kind:'part',options:o,answers:[a,b]},{where:'tray',kind:'part',options:o,answer:c}]};});
  },
  init(){scene.have=[];},
  paint(pop){stage.innerHTML=`<div class="easel11"><span class="paper11">${A.drawn(scene.have,pop)}</span></div>`;},
  round(){if(level>1)scene.have=[];this.paint();},
  step(r,s,id){scene.have=[...new Set([...scene.have,id])];this.paint(id);},
  async finish(){if(level>1||run.i===run.rounds.length-1){scene.have=A.pieces;await wait(400);this.paint();stage.querySelector('.paper11').classList.add('cheer');await say('face.done');await wait(300);}}
 },
 // 2 · The five senses: L1 the sense word; L2 the sense + the thing; L3 the sense + two things.
 senses:{
  intro:'intro.senses',
  rounds(){
   const organs=(s,n)=>({where:'tray',kind:'organ',options:shuffle([s,...others(A.organs,[s],n)]),answer:s}),all=A.things;
   if(level===1)return shuffle(D.n1).map(([s,x])=>({s,x:[x],say:['sense.'+s],steps:[organs(s,2)]}));
   const mate=D.n3.slice(0,5);
   if(level===2)return shuffle(D.n2).map(([s,x])=>{const m=mate.find(y=>y.includes(x)).slice(1).find(y=>y!==x);return{s,x:[x],say:[`sense2.${s}.${x}`],steps:[organs(s,2),{where:'tray',kind:'thing',options:shuffle([x,m,...others(all,[x,m],1)]),answer:x}]};});
   return shuffle(D.n3).map(([s,a,b])=>({s,x:[a,b],say:[`sense3.${s}.${a}.${b}`],steps:[organs(s,2),{where:'tray',kind:'thing',options:shuffle([a,b,...others(all,[a,b],2)]),answers:[a,b]}]}));
  },
  init(){},
  round(r){r.n=0;stage.innerHTML=`<div class="sense"><div class="dial">${A.spinner()}</div><div class="found11">${r.x.map(()=>`<span class="pod">${MARK}</span>`).join('')}</div></div>`;},
  drop(x,n){const p=stage.querySelectorAll('.pod')[n];p.classList.add('full');p.innerHTML=A.thing(x);},
  step(r,s,id){if(s.kind==='thing'){this.drop(id,r.n++);return;}
   const d=stage.querySelector('.dial');d.classList.add('won11');d.innerHTML=A.organ(id);},
  async finish(r){if(level===1){this.drop(r.x[0],0);await say(`sense2.${r.s}.${r.x[0]}`);}await wait(800);}
 },
 // 3 · Feelings: L1 the feeling; L2 who + feeling; L3 who + feeling + why.
 feel:{
  intro:'intro.feel',
  rounds(){
   const mood=(w,f,n)=>{const g=others(D.f1,[f],2);return{where:'tray',kind:'mood',options:shuffle(n?[`${w}:${f}`,`${w==='boy'?'girl':'boy'}:${f}`,`${w}:${g[0]}`,`${w==='boy'?'girl':'boy'}:${g[0]}`]:[`${w}:${f}`,...g.map(x=>`${w}:${x}`)]),answer:`${w}:${f}`};};
   if(level===1)return shuffle(D.f1).map(f=>({say:['feel.'+f],steps:[mood('boy',f)]}));
   if(level===2)return shuffle(D.f2).map(([w,f])=>({say:[`feel2.${w}.${f}`],steps:[mood(w,f,1)]}));
   const near={toy:['spilt','torn'],spilt:['toy','torn'],torn:['toy','spilt']};
   return shuffle(D.f3).map(([w,f,y])=>({y,say:[`feel3.${w}.${f}.${y}`],steps:[mood(w,f,1),{where:'tray',kind:'why',options:shuffle([y,...(near[y]||others(Object.keys(D.reasons),[y],2))]),answer:y,say:['q.why']}]}));
  },
  init(){},
  round(r){stage.innerHTML=`<div class="mirrors n${r.y?2:1}"><div class="mirror" id="mirror">${MARK}</div>${r.y?`<div class="mirror cause" id="cause">${MARK}</div>`:''}</div>`;},
  step(r,s,id){const m=$(s.kind==='why'?'cause':'mirror');m.classList.add('full');m.innerHTML=ART[s.kind](id);if(s.kind==='mood')m.dataset.feel=two(id)[1];},
  async finish(r){if(r.y)await say(...r.say);await wait(850);}
 },
 // 4 · Who is it: L1 one feature; L2 boy or girl + feature (some with «لا»); L3 three features.
 same:{
  intro:'intro.same',
  rounds(){return shuffle(Object.entries(D.faces[level-1])).map(([k,list])=>({list,say:[`${['who','who2','who3'][level-1]}.${k}`],steps:[{where:'stage',only:'.look',answer:list[0]}]}));},
  init(){},
  round(r){stage.innerHTML=`<div class="looks n${r.list.length}">${shuffle(r.list).map(id=>`<button class="look" type="button" data-choice="${id}" aria-label="${esc(faceName(id))}" disabled>${A.byId(id)}</button>`).join('')}</div>`;},
  tray(){return`<div class="held-row"><span class="lens">${A.icon('same')}</span></div>`;},
  step(){stage.querySelector('.looks').classList.add('solved');},
  async finish(){await wait(350);await say('found');await wait(250);}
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
if(new URLSearchParams(location.search).has('test'))window.MY_FACES_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
