'use strict';
// Lesson 15 · القرود. Four listening stations, three levels. Content lives in data.js, pictures in art.js
// Shared pieces (rating, book, swipe, drag, burst) come from assets/kit.js.
(()=>{
const D=window.MY_MONKEYS,A=window.MONKEYS_ART,KIT=window.AURAL_KIT,Store=window.AURAL_STORE,LID='monkeys';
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
const NAME={part:id=>{const[x,z]=two(id),d=D.parts[x],i=z==='s'?1:0;return z==='n'?(EN?d[1]:d[0]):EN?`${d[3][i]} ${d[1]}`:`${d[0]} ${d[2][i]}`;},act:v=>D.acts[v][EN?1:0],count:n=>ar(+n),shirt:c=>D.colours[c][EN?1:0],down:id=>{const[c,d]=two(id);return`${D.colours[c][EN?1:0]}، ${D.downs[d][EN?1:0]}`;}};
const ART={part:id=>A.piece(...two(id)),act:A.act,count:n=>A.tree(+n),shirt:A.shirt,down:id=>A.down(...two(id))};
const card=(kind,id)=>`<button class="choice k-${kind}" type="button" data-choice="${esc(id)}" aria-label="${esc(NAME[kind](id))}">${ART[kind](id)}</button>`;
const tile=(id,art,label)=>`<button class="tile15" type="button" data-choice="${id}" aria-label="${esc(label)}" disabled>${art}</button>`;
const quad=list=>`<div class="quad15">${list}</div>`,MARK=`<span class="tick15"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M16 14q4-6 8 0 2 34 46 36 6 4 0 10Q14 66 14 24z" fill="#f6c94c" stroke="#22445a" stroke-width="2.6" stroke-linejoin="round"/></svg></span>`;
const doing=id=>{const[n,v,o]=two(id);return EN?`${+n===1?'the monkey is':'the monkeys are'} ${D.verbs[v][2]} ${D.objects[o][1]}`:`${+n===1?'القرد':'القرود'} ${D.verbs[v][+n===1?0:1]} ${D.objects[o][0]}`;};
const placed=id=>{const[a,n,q,f]=two(id);return EN?`${n} ${a==='monkey'?'monkey':D.animals[a][4]} ${D.preps[q][1]} ${D.furniture[f][1]}`:`${a==='monkey'?'القرد':D.animals[a][n-1]} ${D.preps[q][0]} ${D.furniture[f][0]}`;};

/* ---------- the four stations ---------- */
const stage=$('stage'),tray=$('tray');
let scene={};
const ST={
 // 1 · Make a monkey: L1 one part (the same monkey grows); L2 size + part; L3 two parts before, or after, a third.
 make:{
  intro:'intro.make',
  rounds(){
   const ids=x=>x.map(p=>p+':n'),step=(x,o)=>({where:'tray',kind:'part',options:o,...(x.length>1?{answers:ids(x)}:{answer:ids(x)[0]})});
   if(level===1){const L=shuffle(D.m1);return L.map((p,i)=>({say:['part.'+p],steps:[step([p],shuffle(ids([p,...[...shuffle(L.slice(i+1)),...shuffle(L.slice(0,i))].slice(0,2)])))]}));}
   if(level===2)return shuffle(D.m2).map(([p,z])=>{const q=p==='ears'?'tail':others(['tail','arms','legs'],[p],1)[0];return{q,start:D.m1.filter(x=>x!==p&&x!==q),say:[`size.${p}.${z}`],steps:[{where:'tray',kind:'part',options:shuffle([p+':l',p+':s',q+':l',q+':s']),answer:p+(z?':s':':l')}]};});
   return shuffle(D.m3).map(([w,a,b,c])=>{const o=shuffle(ids([a,b,c,...others(D.m1,[a,b,c],1)])),one=step([a],o),pair=step([b,c],o);return{say:[`${w}.${a}.${b}.${c}`],steps:w==='before'?[pair,one]:[one,pair]};});
  },
  init(){scene.have={};},
  paint(pop){stage.innerHTML=`<div class="make15">${A.built(scene.have,pop)}</div>`;},
  round(r){if(level>1)scene.have=Object.fromEntries((r.start||[]).map(p=>[p,'n']));this.paint();},
  step(r,s,id){const[p,z]=two(id);scene.have={...scene.have,[p]:z};this.paint(p);},
  async finish(r){if(level===1&&run.i<run.rounds.length-1)return;await wait(350);for(const p of D.m1)scene.have[p]=scene.have[p]||'n';this.paint();stage.querySelector('.make15').classList.add('go');await say('hello');await wait(300);}
 },
 // 2 · Monkey cards: L1 the verb; L2 verb + object; L3 one or many + verb + object.
 cards:{
  intro:'intro.cards',
  rounds(){
   if(level===1)return shuffle(D.k1).map(v=>({say:['do.'+v],steps:[{where:'tray',kind:'act',options:shuffle([v,...others(D.k1,[v],2)]),answer:v}]}));
   const VB=Object.keys(D.verbs),OB=Object.keys(D.objects);
   return shuffle(level===2?D.k2.map(x=>[1,...x]):D.k3).map(([n,v,o])=>{const v2=others(VB,[v],1)[0],o2=others(OB,[o],1)[0],id=(...x)=>x.join(':');
    return{list:shuffle([id(n,v,o),id(n,v2,o),id(n,v,o2),level===3?id(3-n,v,o):id(n,v2,o2)]),say:[level===2?`do2.${v}.${o}`:`do3.${n}.${v}.${o}`],steps:[{where:'stage',only:'.tile15',answer:id(n,v,o)}]};});
  },
  init(){},
  round(r){stage.innerHTML=r.list?quad(r.list.map(id=>{const[n,v,o]=two(id);return tile(id,A.does(v,o,+n),doing(id));}).join('')):`<div class="peek15"><b>${EN?'?':'؟'}</b></div>`;},
  step(r,s,id,btn){if(s.where==='tray'){const p=stage.querySelector('.peek15');p.classList.add('full');p.innerHTML=A.act(id);}else{btn.classList.add('right15');btn.insertAdjacentHTML('beforeend',MARK);}},
  async finish(){await wait(350);await say('banana');await wait(250);}
 },
 // 3 · Monkeys in the tree: a counting song book. L1 how many; L2 colour + action; L3 three colours in order.
 song:{
  intro:'intro.song',
  rounds(){
   const CO=Object.keys(D.colours);
   if(level===1)return D.s1.map(n=>({n,line:'tree.'+n,say:['tree.'+n],steps:[{where:'tray',kind:'count',options:shuffle([n,...others(D.s1,[n],2)]).map(String),answer:String(n)}]}));
   if(level===2)return D.s2.map(([c,d],i)=>{const c2=others(CO,[c],1)[0],d2=others(Object.keys(D.downs),[d],1)[0];return{c,d,n:5-i,line:`down.${c}.${d}`,say:[`down.${c}.${d}`],steps:[{where:'tray',kind:'down',options:shuffle([`${c}:${d}`,`${c2}:${d}`,`${c}:${d2}`,`${c2}:${d2}`]),answer:`${c}:${d}`}]};});
   return D.s3.map((x,i)=>{const o=shuffle([...x,...others(CO,x,1)]);return{x,n:5,line:'row.'+x.join('.'),say:['row.'+x.join('.')],steps:x.map(a=>({where:'tray',kind:'shirt',options:o,answer:a}))};});
  },
  init(){scene.book=KIT.book(stage);},
  round(r){r.k=0;const line=P(D.sounds.find(s=>s.key===r.line),'text');
   scene.book.show({pic:`<button class="page-pic" type="button" data-say="${r.line}" aria-label="${esc(line)}"><span class="note15">${A.icon('monkey')}</span></button>`,text:`<p class="page-text"><span>${esc(line)}</span></p>`,num:ar(run.i+1)});},
  step(r,s,id){const b=stage.querySelector('.bk-pic .page-pic');if(!b)return;
   if(r.x)b.innerHTML=`<span class="line15">${r.x.slice(0,++r.k).map(c=>A.shirt(c)).join('')}</span>`;else b.innerHTML=r.c?A.down(r.c,r.d):A.tree(r.n);},
  async finish(){await wait(450);if(level===1)await say('climb');await wait(500);}
 },
 // 4 · Where is it: L1 the furniture; L2 preposition + furniture; L3 how many + animal + place.
 where:{
  intro:'intro.where',
  rounds(){
   const id=(...x)=>x.join(':');
   if(level===1)return shuffle(D.w1).map(f=>({f,list:shuffle([f,...others(D.w1,[f],3)]),say:['near.'+f],steps:[{where:'stage',only:'.tile15',answer:f}]}));
   if(level===2)return shuffle(D.w2).map(([q,f,f2,q2])=>({pics:shuffle([id('monkey',1,q,f),id('monkey',1,q,f2),id('monkey',1,q2,f),id('monkey',1,q2,f2)]),say:[`at.${q}.${f}`],steps:[{where:'stage',only:'.tile15',answer:id('monkey',1,q,f)}]}));
   const swap={under:['table','bed'],on:['bed','sofa','table'],behind:['sofa','bed']};
   return shuffle(D.w3).map(([a,n,q,f])=>{const a2=others(Object.keys(D.animals),q==='behind'?[a,'mouse']:[a],1)[0],f2=others(swap[q],[f],1)[0];return{pics:shuffle([id(a,n,q,f),id(a2,n,q,f),id(a,5-n,q,f),id(a,n,q,f2)]),say:[`at3.${n}.${a}.${q}.${f}`],steps:[{where:'stage',only:'.tile15',answer:id(a,n,q,f)}]};});
  },
  init(){},
  round(r){stage.innerHTML=quad(r.list?r.list.map(f=>tile(f,A.fur(f),D.furniture[f][EN?1:0])).join(''):r.pics.map(id=>{const[a,n,q,f]=two(id);return tile(id,A.place(a,+n,q,f),placed(id));}).join(''));},
  step(r,s,id,btn){btn.classList.add('right15');if(r.f)btn.innerHTML=A.hidden(r.f);},
  async finish(){await wait(450);await say(level===3?'funny':'found');await wait(250);}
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
if(new URLSearchParams(location.search).has('test'))window.MY_MONKEYS_TEST={run:()=>run&&{id:run.id,i:run.i,step:run.step,busy:run.busy,got:run.got,round:cur()},level:()=>level};
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{scope:'../../'}).catch(()=>{}));
})();
