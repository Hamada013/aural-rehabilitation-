'use strict';
/* Shared pieces for every lesson game (load after assets/store.js):
   - ar(n): Arabic-Indic digits; esc(s): HTML escape.
   - burst(el): a little star burst from an element (skipped when the device asks for less motion).
   - rate(lessonId, level, station): fills the therapist rating box (#rate in the station-done sheet) with that level's goals
     for the station, each with 20/40/60/80% buttons (80% = goal done). Shown only in therapist mode (side list switch).
   - book(stage): an open story book, read like an Arabic book. Wide screens show two pages (picture on the left page,
     text on the right page); tall screens show one page (picture above text). show(page) turns forward (the left page
     lifts and turns over to the right), back()/forward() let the child look at earlier pages again. page: {pic, text, num?, cls?}.
   - bookTools(bk, round, {icon, last}): the tray under a story page: back, the therapist's «كرّر ✓» tick (therapist mode only;
     it does not record — the therapist taps it when the child repeats the page) and next.
   - swipe(el, onForward, onBack): a horizontal swipe on a touch screen; forward = finger moves to the right (Arabic books).
   - dragPick(from, target, pick): drag a choice ([data-choice]) out of `from` and drop it on target() to choose it
     (tapping still works). */
(()=>{
const S=window.AURAL_STORE;
const I=window.AURAL_I18N,t=I.t,P=I.pick,EN=I.lang==='en',ar=I.num;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// The kid's picture: the drawn head from the shared accounts window (the same one as on the dashboard).
const face=k=>window.SuiteAccounts?.avatarFor(k)?.outerHTML||I.avatar(k.avatar);
// Spoken Arabic: the dialect's line for a sound number of this lesson (assets/dialects/<id>.js). Written text stays standard.
const DIALECT='sy',LESSON_DIR=location.pathname.split('/').at(-2);
function spoken(s){
 const d=window.AURAL_DIALECTS?.[DIALECT],girl=S?.girl()&&d?.girl[LESSON_DIR]?.[s.n];
 return EN?{file:`en/${s.n}`,text:s.textEn||s.text}:{file:`${DIALECT}/${s.n}${girl?'f':''}`,text:girl||d?.lines[LESSON_DIR]?.[s.n]||s.text};
}
// The written line for this child: the girl's wording (assets/girl-lines.js) when the account is a girl's, else null.
const girlLine=text=>!EN&&S?.girl()&&window.AURAL_GIRL?.[text]||null;
const forKid=text=>girlLine(text)||(!EN&&S?.girl()&&window.AURAL_GIRL_SHOWN?.[text])||text;
// Started from «اليوم»: one big tap first, because browsers play no sound before a touch.
function tapToStart(title,go){
 const b=document.createElement('button');b.type='button';b.className='tap-start';b.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>${esc(title)}</span>`;
 b.onclick=()=>{b.remove();go();};document.body.append(b);b.focus();
}
function burst(el){
 if(still())return;
 const r=el.getBoundingClientRect(),b=document.createElement('span');b.className='burst';b.setAttribute('aria-hidden','true');
 b.style.left=r.left+r.width/2+'px';b.style.top=r.top+r.height/2+'px';
 b.innerHTML=Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2+Math.random()*.4,d=r.width*.55+Math.random()*24;return`<i style="--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px"></i>`;}).join('');
 document.body.append(b);setTimeout(()=>b.remove(),800);
}

function rate(lessonId,level,station){
 const box=document.getElementById('rate');if(!box)return;
 const on=!!S&&S.therapist();box.hidden=!on;box.closest('dialog')?.classList.toggle('rating',on);if(!on)return;
 const l=(window.AURAL_LESSONS||[]).find(x=>x.id===lessonId),items=l?.goals?.[level]?.items||[];
 let list=items.filter(g=>!g.stations||g.stations.includes(station));if(!list.length)list=items;
 const draw=()=>{box.querySelector('ul').innerHTML=list.map(g=>{const i=items.indexOf(g),cur=S.rating(lessonId,level,g)?.pct;
  return`<li><p>${esc(P(g,'text'))}</p><div class="pcts" role="group" aria-label="${t('rateAria')}">${[20,40,60,80].map(v=>`<button type="button" class="p${v}" data-i="${i}" data-v="${v}" aria-pressed="${cur===v}">${ar(v)}%</button>`).join('')}</div></li>`;}).join('');};
 box.querySelector('h3').innerHTML=`${I.icon('steth')}${t('rateTitle')} <small>${t('rateHint')}</small>`;
 draw();
 box.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const g=items[+b.dataset.i],v=+b.dataset.v,cur=S.rating(lessonId,level,g)?.pct;
  S.rate(lessonId,level,g,cur===v?null:v);draw();if(v===80&&cur!==80)burst(box.querySelector(`[data-i="${b.dataset.i}"][data-v="80"]`));};
}

function book(stage){
 const pages=[],token=String(Math.random());let at=-1,shown=null,mode='';stage.dataset.book=token;
 const wide=()=>stage.clientWidth>stage.clientHeight*1.1;
 const half=(p,side)=>side==='pic'?`<div class="bk-page bk-pic">${p.pic}</div>`:`<div class="bk-page bk-text">${p.text}${p.num?`<span class="page-num">${p.num}</span>`:''}</div>`;
 const whole=(p,cls='')=>`<div class="bk bk-single ${cls}">${half(p,'pic')}${half(p,'text')}</div>`;
 function draw(p,dir){
  const prev=shown;shown=p;mode=wide()?'spread':'single';
  stage.innerHTML=`<div class="bk bk-${mode} ${p.cls||''}">${half(p,'pic')}${half(p,'text')}<span class="corner" aria-hidden="true"></span></div>`;
  if(!prev||!dir||still())return;
  // The turn: solid paper pages laid over the new spread. The old page on the landing side stays until the turning
  // leaf covers it; the leaf shows the old page on its front and the new page on its back; light and a cast shadow
  // make it read as paper. Arabic books turn forward to the right, English books to the left.
  const bk=stage.querySelector('.bk'),sr=stage.getBoundingClientRect(),T=mode==='spread'?900:650;
  const rect=(...els)=>{const rs=els.map(e=>e.getBoundingClientRect()),l=Math.min(...rs.map(r=>r.left)),t=Math.min(...rs.map(r=>r.top)),r=Math.max(...rs.map(r=>r.right)),b=Math.max(...rs.map(r=>r.bottom));
   return`left:${l-sr.left}px;top:${t-sr.top}px;width:${r-l}px;height:${b-t}px`;};
  const layer=(cls,els,html)=>{const d=document.createElement('div');d.className='turn '+cls;d.style.cssText=rect(...els)+`;--t:${T}ms`;d.setAttribute('aria-hidden','true');d.innerHTML=html;stage.append(d);setTimeout(()=>d.remove(),T+80);};
  const face=(html,cls)=>`<div class="face ${cls}">${html}<i class="light"></i></div>`;
  const L=bk.querySelector('.bk-pic'),R=bk.querySelector('.bk-text');
  if(mode==='spread'){
   const toR=(dir==='next')!==EN,from=toR?L:R,to=toR?R:L,fs=toR?'pic':'text',ts=toR?'text':'pic';
   layer('stay',[to],half(prev,ts));
   layer('cast '+(toR?'cast-r':'cast-l'),[from],'');
   layer('leaf '+(toR?'to-r':'to-l'),[from],face(half(prev,fs),'front')+face(half(p,ts),'back'));
  }else{
   // one page: forward folds the page away over the spine; back folds the earlier page in again
   const sp=EN?'sl':'sr',sheet=x=>`<div class="sheet1">${half(x,'pic')}${half(x,'text')}</div>`;
   if(dir==='next'){layer('cast '+(EN?'cast-l':'cast-r'),[L,R],'');layer('fold out '+sp,[L,R],face(sheet(prev),'front'));}
   else{layer('stay',[L,R],sheet(prev));layer('fold in '+sp,[L,R],face(sheet(p),'front'));}
  }
 }
 // Turning the iPad (or resizing) switches between one and two pages.
 new ResizeObserver(()=>{if(stage.dataset.book===token&&stage.querySelector('.bk')&&shown&&mode!==(wide()?'spread':'single'))draw(shown,null);}).observe(stage);
 return{
  show(p){pages.push(p);at=pages.length-1;draw(p,pages.length>1?'next':null);},
  back(){if(at<=0)return false;at--;draw(pages[at],'back');return true;},
  forward(){if(at>=pages.length-1)return false;at++;draw(pages[at],'next');return true;},
  get browsing(){return at<pages.length-1;},
  get canBack(){return at>0;}
 };
}

const SAID='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="m8.5 10.5 2.3 2.3 4.7-4.8"/></svg>';
function bookTools(bk,r,{icon,last}){
 const th=!!S&&S.therapist(),browse=!!bk?.browsing,end=!browse&&last;
 return`<button class="tool prev" type="button" id="page-prev" aria-label="${t('pagePrev')}" title="${t('pagePrev')}"${bk?.canBack?'':' disabled'}>${icon('prev')}</button>`+
  (th&&!browse&&!r.noTick?`<button class="tool tick" type="button" id="tick" aria-pressed="${!!r.repeated}" aria-label="${t('childRepeated')}" title="${t('childRepeated')}">${SAID}<span>${t('said')}</span></button>`:'')+
  `<button class="tool next${end?' end':''}" type="button" id="page-next" aria-label="${end?t('storyEnd'):t('pageNext')}" title="${end?t('storyEnd'):t('pageNext')}">${icon(end?'check':'next')}</button>`;
}

/* Parents' guide for one station: a sheet with the level tabs, what the child learns, how to play it at home, examples of
   what to say and a tip, plus share (system share sheet / WhatsApp / copy). Content: window.AURAL_GUIDES[lesson][station][level][ar|en]. */
function guide(lessonId,stationId,level=1){
 const G=window.AURAL_GUIDES?.[lessonId]?.[stationId];if(!G)return;
 const l=(window.AURAL_LESSONS||[]).find(x=>x.id===lessonId),st=l?.stations.find(s=>s.id===stationId);
 let d=document.getElementById('guide');
 if(!d){d=document.createElement('dialog');d.id='guide';d.className='sheet guide';d.setAttribute('aria-labelledby','guide-title');document.body.append(d);
  d.addEventListener('click',e=>{if(e.target===d)d.close();});}
 let lv=level;
 const text=()=>{const g=G[lv][EN?'en':'ar'];return`${t('shareHeader',{lesson:P(l,'title'),station:P(st,'title'),lv:ar(lv)})}\n\n${t('gGoal')}\n${g.goal}\n\n${t('gHome')}\n${g.home.map((x,i)=>`${ar(i+1)}. ${x}`).join('\n')}\n\n${t('gSay')}\n${g.say.map(x=>`• ${x}`).join('\n')}\n\n${t('gTip')}\n${g.tip}`;};
 const draw=()=>{const g=G[lv][EN?'en':'ar'];
  d.innerHTML=`<div class="sheet-head"><h2 id="guide-title">${esc(t('guideFor',{station:P(st,'title')}))}</h2><button class="icon-button" type="button" data-x aria-label="${t('close')}">${I.icon('close')}</button></div>
   <div class="g-tabs" role="tablist">${Object.keys(G).map(Number).map(v=>`<button type="button" role="tab" data-lv="${v}" aria-selected="${v===lv}">${t('gLevel',{n:ar(v)})}</button>`).join('')}</div>
   <section class="g-card g-goal"><h3>${I.icon('goal')}${t('gGoal')}</h3><p>${esc(g.goal)}</p></section>
   <section class="g-card"><h3>${I.icon('home')}${t('gHome')}</h3><ol>${g.home.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
   <section class="g-card g-say"><h3>${I.icon('chat')}${t('gSay')}</h3><ul>${g.say.map(x=>`<li>${EN?'“':'«'}${esc(x)}${EN?'”':'»'}</li>`).join('')}</ul></section>
   <section class="g-card g-tip"><h3>${I.icon('bulb')}${t('gTip')}</h3><p>${esc(g.tip)}</p></section>
   <div class="g-actions"><button class="g-share" type="button" data-share>${SHARE}${t('gShare')}</button><a class="g-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text())}">${WA}${t('whatsapp')}</a></div>`;};
 d.onclick=async e=>{
  if(e.target.closest('[data-x]')){d.close();return;}
  const tab=e.target.closest('[data-lv]');if(tab){lv=+tab.dataset.lv;draw();return;}
  if(e.target.closest('[data-share]')){const x=text();
   try{if(navigator.share){await navigator.share({title:t('guide'),text:x});return;}}catch(err){if(err.name==='AbortError')return;}
   try{await navigator.clipboard.writeText(x);e.target.closest('[data-share]').lastChild.textContent=' '+t('gShared');}catch{}}
 };
 draw();d.showModal();
}
const SHARE='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>';
const WA='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 2.5 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg>';

function dragPick(from,target,pick){
 let d=null;
 const clear=()=>{if(!d)return;d.ghost?.remove();d.b.classList.remove('dragging');target()?.classList.remove('drop-ready');d=null;};
 from.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-choice]');if(!b||b.disabled||(e.pointerType==='mouse'&&e.button))return;d={b,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null};});
 addEventListener('pointermove',e=>{
  if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.ghost){if(Math.hypot(dx,dy)<12)return;const r=d.b.getBoundingClientRect(),g=d.b.cloneNode(true);
   g.removeAttribute('data-choice');g.classList.add('drag-ghost');g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
   document.body.append(g);d.ghost=g;d.b.classList.add('dragging');target()?.classList.add('drop-ready');}
  d.ghost.style.transform=`translate(${dx}px,${dy}px) scale(1.08) rotate(-4deg)`;
 });
 addEventListener('pointerup',e=>{
  if(!d||e.pointerId!==d.id)return;const{b,ghost}=d;
  if(!ghost){d=null;return;} // a tap: the normal click handles it
  const t=target(),r=t?.getBoundingClientRect(),inside=r&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
  clear();
  const stop=ev=>{ev.stopPropagation();ev.preventDefault();};from.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>from.removeEventListener('click',stop,{capture:true}),350);
  if(inside)pick(b.dataset.choice,b);
 });
 addEventListener('pointercancel',clear);
}

function swipe(el,onForward,onBack){
 let x0=null,y0=0,t0=0;
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;x0=e.clientX;y0=e.clientY;t0=Date.now();});
 el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
  if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5||Date.now()-t0>900)return;((dx>0)!==EN?onForward:onBack)?.();});
 el.addEventListener('pointercancel',()=>x0=null);
}
window.AURAL_KIT={ar,esc,t,P,EN,face,girlLine,forKid,spoken,DIALECT,tapToStart,burst,rate,book,bookTools,guide,swipe,dragPick};
})();
