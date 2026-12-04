/* «لوحة الطفل» — a visual board of one child, for the therapist (footer tab «لوحة الطفل»; parents see a simpler board without goals):
   words learned, goals being worked on, the last three goals achieved, one bar per lesson (a colour per level)
   and the last 14 days of practice. Reads the same saved progress as the report (assets/store.js). */
(()=>{
'use strict';
const S=window.AURAL_STORE,LESSONS=window.AURAL_LESSONS||[],WORDS=window.AURAL_WORDS||{},PASS=80;
const EN=()=>document.documentElement.lang==='en',T=(a,e)=>EN()?e:a;
const num=n=>EN()?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const title=l=>EN()&&l.titleEn?l.titleEn:l.title;
const COL=['#6cc08b','#4f9bd9','#9b7fd1'];
// Parents see the child's words, days, stars and lesson bars; goals and achievement details stay therapist-only.
const PARENT=()=>{if(S.therapist())return false;if(document.body?.classList.contains('speech-parent'))return true;try{return JSON.parse(localStorage.getItem('speech-entry-v1'))?.mode==='parent';}catch{return false;}};
const STAR='<svg viewBox="0 0 24 24"><path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/></svg>';
const day=t=>new Date(t).toISOString().slice(0,10);
const fmt=t=>new Date(t).toLocaleDateString(EN()?'en-GB':'ar-SY-u-nu-arab',{day:'numeric',month:'short'});

function levelPct(l,v,kid){const st=l.stations.map(s=>S.station(l.id,v,s.id,kid));return Math.round(st.reduce((a,s)=>a+(s.tries?s.pct:0),0)/st.length);}
function played(l,v,kid){return l.stations.some(s=>S.station(l.id,v,s.id,kid).tries);}
function goalsOf(kid){
 const now=S.now(kid),out=[];
 for(const l of LESSONS)for(let v=1;v<=(l.levels||3);v++){
  const active=played(l,v,kid)||(now&&now.lesson.id===l.id&&now.level===v);if(!active)continue;
  (l.goals?.[v]?.items||[]).forEach(g=>{const st=S.goalStatus(l.id,v,g,kid);
   const ids=g.stations||l.stations.map(s=>s.id),r=S.rating(l.id,v,g,kid);
   const when=Math.max(r?.t||0,...ids.map(s=>S.station(l.id,v,s,kid).last));
   out.push({l,v,g,st,when});});
 }
 return out;
}
function render(){
 const kid=S.current();if(!kid)return'';const id=kid.id,log=S.log(id);
 const learned=LESSONS.filter(l=>l.stations.every(s=>S.station(l.id,1,s.id,id).pct>=PASS)).sort((a,b)=>Math.max(...b.stations.map(s=>S.station(b.id,1,s.id,id).last))-Math.max(...a.stations.map(s=>S.station(a.id,1,s.id,id).last)));
 const seen=new Set(),words=learned.flatMap(l=>(WORDS[l.id]||[]).map(w=>({w:EN()&&w[1]?w[1]:w[0],c:l.tint||'#e7f6ec'}))).filter(x=>!seen.has(x.w)&&seen.add(x.w));
 const goals=goalsOf(id),now=goals.filter(x=>x.st==='now'||x.st==='hard'),done=goals.filter(x=>x.st==='done').sort((a,b)=>b.when-a.when);
 const days=new Set(log.map(r=>day(r.t))).size,par=PARENT();
 let streak=0;{const set=new Set(log.map(r=>day(r.t)));let t=Date.now();if(!set.has(day(t)))t-=864e5;while(set.has(day(t))){streak++;t-=864e5;}}
 const totals=LESSONS.reduce((a,l)=>{const x=S.stars(l.id,id);return[a[0]+x.got,a[1]+x.max];},[0,0]),ring=totals[1]?totals[0]/totals[1]:0;
 const cur=S.now(id);
 const tile=(n,a,e,c,ic)=>`<div class="kb-tile" style="--c:${c}"><span class="kb-ic">${ic}</span><b data-count="${n}">${num(n)}</b><span>${T(a,e)}</span></div>`;
 const I={f:'<svg viewBox="0 0 24 24"><path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 3s1-3 1-6z"/></svg>',w:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h13"/></svg>',d:'<svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7"/></svg>',n:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',c:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>'};
 const goalRow=x=>`<li class="kb-goal ${x.st}"><span class="kb-dot"></span><span><b>${esc(EN()&&x.g.textEn?x.g.textEn:x.g.text)}</b><small>${esc(title(x.l))} · ${T('المستوى','Level')} ${num(x.v)}${x.st==='hard'?' · '+T('يحتاج دعماً','needs support'):''}</small></span></li>`;
 // last 14 days
 const today=new Date();today.setHours(12,0,0,0);const D=[...Array(14)].map((_,i)=>{const t=today.getTime()-(13-i)*864e5;return{t,n:log.filter(r=>day(r.t)===day(t)).length};}),max=Math.max(3,...D.map(d=>d.n));
 const bars=LESSONS.map((l,i)=>{const lv=l.levels||3,p=[1,2,3].slice(0,lv).map(v=>levelPct(l,v,id)),any=p.some(x=>x>0);
  const st=S.stars(l.id,id);return`<li class="kb-bar${any?'':' idle'}"><span class="kb-name"><img src="${esc(l.cover)}" alt=""><span>${num(i+1)}. ${esc(title(l))}</span></span><span class="kb-track" role="img" aria-label="${esc(title(l))}: ${par?(any?T('بدأ','started'):T('لم يبدأ بعد','not started yet')):p.map((x,j)=>T('المستوى ','Level ')+num(j+1)+' '+num(x)+'%').join('، ')}">${p.map((x,j)=>`<span class="kb-seg" style="--w:${x}%;--c:${COL[j]}"><i></i></span>`).join('')}</span><span class="kb-bs">${st.got?STAR+num(st.got):''}</span></li>`;}).join('');
 const R=34,C=2*Math.PI*R;
 return`<div class="kb-top"><div class="kb-head"><span class="kb-ring" style="--p:${(C*(1-ring)).toFixed(1)};--C:${C.toFixed(1)}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${R}" class="kb-ring-bg"/><circle cx="40" cy="40" r="${R}" class="kb-ring-fg"/></svg><span class="kb-av">${window.AURAL_I18N?.avatar?window.AURAL_I18N.avatar(kid.avatar):''}</span></span><div><h3>${esc(kid.name)}</h3><p class="kb-stars">${STAR}<b>${num(totals[0])}</b> ${T('نجمة','stars')}</p>${streak>1?`<p class="kb-streak">${I.f}${T(`${num(streak)} أيام متتالية`,`${streak} days in a row`)}</p>`:''}</div></div>
 ${cur?`<div class="kb-now"><img src="${esc(cur.lesson.cover)}" alt=""><div><small>${T('يتدرّب الآن على','Practising now')}</small><b>${esc(title(cur.lesson))}</b><span>${T('المستوى','Level')} ${num(cur.level)}</span></div></div>`:''}</div>
 <div class="kb-tiles${par?' three':''}">${tile(words.length,'كلمة تعلّمها','words learned','#6cc08b',I.w)}${par?tile(totals[0],'نجمة','stars','#f0a63c',STAR.replace('<svg','<svg class="kb-st"')):tile(done.length,'هدفاً تحقّق','goals achieved','#f0a63c',I.d)+tile(now.length,'نعمل عليها','goals now','#4f9bd9',I.n)}${tile(days,'يوم تدريب','days practised','#9b7fd1',I.c)}</div>
 <section class="kb-card"><h4>${T('الكلمات التي تعلّمها','Words learned')}</h4>${words.length?`<div class="kb-words">${words.slice(0,30).map((x,i)=>`<span style="--i:${i};--t:${x.c}">${esc(x.w)}</span>`).join('')}${words.length>30?`<span class="more">+${num(words.length-30)}</span>`:''}</div>`:`<p class="kb-empty">${T('تظهر الكلمات هنا عندما ينجح في المستوى الأول من درس (٨٠٪).','Words appear here once a lesson’s level 1 is passed (80%).')}</p>`}</section>
${par?'':`<div class="kb-two"><section class="kb-card"><h4>${T('أهداف نعمل عليها الآن','Goals we are working on')}</h4>${now.length?`<ul class="kb-goals">${now.slice(0,6).map(goalRow).join('')}</ul>`:`<p class="kb-empty">${T('لا أهداف بعد.','No goals yet.')}</p>`}</section>
 <section class="kb-card"><h4>${T('آخر ثلاثة أهداف تحقّقت','Last three goals achieved')}</h4>${done.length?`<ul class="kb-goals">${done.slice(0,3).map(x=>goalRow(x).replace('</small>',` · ${fmt(x.when)}</small>`)).join('')}</ul>`:`<p class="kb-empty">${T('لم يتحقّق هدف بعد.','No goal achieved yet.')}</p>`}</section></div>`}
 <section class="kb-card"><h4>${T('آخر أسبوعين','The last two weeks')}</h4><div class="kb-days">${D.map(d=>`<span class="kb-day" title="${fmt(d.t)}"><i style="--h:${Math.round(d.n/max*100)}%"></i><small>${num(new Date(d.t).getDate())}</small></span>`).join('')}</div></section>
 <section class="kb-card"><h4>${T('الدروس','Lessons')}</h4><div class="kb-key">${COL.map((c,j)=>`<span><i style="background:${c}"></i>${T('المستوى','Level')} ${num(j+1)}</span>`).join('')}</div><ul class="kb-bars">${bars}</ul></section>`;
}
let dlg;
function open(){
 if(!dlg){dlg=document.createElement('dialog');dlg.className='sheet kb-sheet';dlg.id='kid-board';dlg.setAttribute('aria-labelledby','kb-title');document.body.append(dlg);
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-kb-close]'))dlg.close();});}
 dlg.dir=EN()?'ltr':'rtl';
 dlg.innerHTML=`<div class="sheet-head"><h2 id="kb-title">${T('لوحة الطفل','Child board')}</h2><button class="icon-button" type="button" data-kb-close aria-label="${T('إغلاق','Close')}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="kb-body">${render()}</div>`;
 dlg.showModal();requestAnimationFrame(()=>requestAnimationFrame(()=>dlg.classList.add('kb-in')));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)dlg.querySelectorAll('[data-count]').forEach(b=>{const n=+b.dataset.count,t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/700);b.textContent=num(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);});
 dlg.addEventListener('close',()=>dlg.classList.remove('kb-in'),{once:true});
}
document.getElementById('open-board')?.addEventListener('click',open);
window.AURAL_BOARD={open,render};
})();
