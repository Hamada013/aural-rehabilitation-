'use strict';
/* Lesson 11 · وجوه ومشاعر — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). A big face drawn piece by
   piece (160×160), one small face that takes any hair, glasses, hat and feeling (100×100), sense organs, things and reasons. */
(()=>{
const K='#22445a',SK='#f6d1b4',HAIR={black:'#3d3a3a',yellow:'#f2c14e',brown:'#8a5a3b'};
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const gs=(cx=40,cy=73,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.400" fill="${K}" opacity=".1"/>`;
const hi=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;

/* ---------- the big face, piece by piece ---------- */
const PIECE={
 ears:`<ellipse cx="22" cy="84" rx="14" ry="18" fill="${SK}" ${st}/><ellipse cx="138" cy="84" rx="14" ry="18" fill="${SK}" ${st}/><path d="M20 78q7 4 2 13M140 78q-7 4-2 13" fill="none" ${thin}/>`,
 hair:`<path d="M26 72Q18 10 80 10t54 62q-10-12-16-26-22 10-50-4-18 22-42 30z" fill="#8a5a3b" ${st}/><path d="M50 28q12-8 26-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>`,
 eyes:`<ellipse cx="57" cy="78" rx="12" ry="13" fill="#fff" ${st}/><ellipse cx="103" cy="78" rx="12" ry="13" fill="#fff" ${st}/><circle cx="58" cy="79" r="6.500" fill="${K}"/><circle cx="102" cy="79" r="6.500" fill="${K}"/><circle cx="60" cy="76" r="2.200" fill="#fff"/><circle cx="104" cy="76" r="2.200" fill="#fff"/>`,
 nose:`<path d="M80 86q-9 14-2 18 5 2 9-2" fill="none" ${st}/>`,
 mouth:`<path d="M58 114q22 20 44 0-4 4-22 4t-22-4z" fill="#e5646e" ${st}/>`
};
const CROP={ears:'2 58 156 52',hair:'14 4 132 76',eyes:'42 60 76 36',nose:'68 82 24 26',mouth:'54 106 52 24'};
const head0=`<rect x="66" y="128" width="28" height="32" fill="${SK}" ${st}/><ellipse cx="80" cy="82" rx="54" ry="56" fill="${SK}" ${st}/><circle cx="42" cy="104" r="8" fill="#f2a7b8" opacity=".8"/><circle cx="118" cy="104" r="8" fill="#f2a7b8" opacity=".8"/>`;
const drawn=(have=[],pop='')=>svg('0 0 160 160',(have.includes('ears')?`<g class="${pop==='ears'?'new':''}">${PIECE.ears}</g>`:'')+head0+['hair','eyes','nose','mouth'].filter(p=>have.includes(p)).map(p=>`<g class="${pop===p?'new':''}">${PIECE[p]}</g>`).join(''),'face-art');
const piece=p=>p==='ears'?svg('0 0 100 64',[[26,1],[74,-1]].map(([x,d])=>`<g transform="translate(${x} 32) scale(${d} 1)"><path d="M14-22Q-14-30-18-4-18 20 2 26 12 26 14 18z" fill="${SK}" ${st}/><path d="M8-12Q-8-14-8 0-6 10 4 14" fill="none" ${thin}/></g>`).join(''),'piece-art'):svg(CROP[p],PIECE[p],'piece-art');

/* ---------- one small face ---------- */
const eyesOf={
 open:`<ellipse cx="40" cy="50" rx="5.500" ry="6" fill="#fff" ${thin}/><ellipse cx="60" cy="50" rx="5.500" ry="6" fill="#fff" ${thin}/><circle cx="40" cy="51" r="3" fill="${K}"/><circle cx="60" cy="51" r="3" fill="${K}"/><circle cx="41" cy="50" r="1" fill="#fff"/><circle cx="61" cy="50" r="1" fill="#fff"/>`,
 wide:`<circle cx="40" cy="49" r="8" fill="#fff" ${thin}/><circle cx="60" cy="49" r="8" fill="#fff" ${thin}/><circle cx="40" cy="49" r="2.600" fill="${K}"/><circle cx="60" cy="49" r="2.600" fill="${K}"/>`,
 half:`<path d="M34 51q6-3 12 0-6 6-12 0zM54 51q6-3 12 0-6 6-12 0z" fill="#fff" ${thin}/><circle cx="40" cy="52" r="1.800" fill="${K}"/><circle cx="60" cy="52" r="1.800" fill="${K}"/><path d="M35 57q5 3 10 0M55 57q5 3 10 0" fill="none" stroke="#9b7fd1" stroke-width="1.800" stroke-linecap="round"/>`,
 smile:`<path d="M34 52q6-8 12 0M54 52q6-8 12 0" fill="none" ${st}/>`
};
const FEEL={
 happy:{e:'smile',m:`<path d="M38 62h24q-2 12-12 12t-12-12z" fill="#e5646e" ${st}/>`},
 sad:{e:'open',b:`<path d="M33 41l11-4M67 41l-11-4" ${st}/>`,m:`<path d="M41 70q9-8 18 0" fill="none" ${st}/>`,x:`<path d="M35 58q-4 7 0 9 4-2 0-9z" fill="#7cc4e6" ${thin}/>`},
 angry:{e:'open',b:`<path d="M32 37l13 6M68 37l-13 6" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,m:`<path d="M40 70l5-4 5 4 5-4 5 4" fill="none" ${st}/>`,c:'#e5646e'},
 scared:{e:'wide',b:`<path d="M32 36q6-5 12-1M68 36q-6-5-12-1" fill="none" ${st}/>`,m:`<ellipse cx="50" cy="69" rx="6" ry="7" fill="#7a3b3b" ${st}/>`},
 tired:{e:'half',m:`<ellipse cx="50" cy="69" rx="8" ry="6" fill="#7a3b3b" ${st}/>`,x:`<path d="M78 18h9l-9 10h9" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},
 sick:{e:'half',s:'#dfe3b8',m:`<path d="M42 69q8-4 16 0" fill="none" ${st}/><path d="M57 68l20 10" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M57 68l20 10" stroke="#fff" stroke-width="4.600" stroke-linecap="round"/><path d="M64 71.500l12 6" stroke="#e5646e" stroke-width="2.600" stroke-linecap="round"/>`},
 hungry:{e:'open',m:`<path d="M42 66q8 6 16 0" fill="none" ${st}/><path d="M52 68q3 7 7 1" fill="#e5646e" ${thin}/>`,bub:`<circle cx="83" cy="20" r="6.500" fill="#e5646e" ${thin}/><path d="M83 14q1-4 4-4" fill="none" ${thin}/>`},
 thirsty:{e:'open',m:`<ellipse cx="50" cy="67" rx="6" ry="4" fill="#7a3b3b" ${st}/><path d="M47 69q3 8 6 0z" fill="#e5646e" ${thin}/>`,bub:`<path d="M78 13h10l-1.500 14h-7z" fill="#fff" ${thin}/><path d="M78.700 18h8.600l-1 9h-6.600z" fill="#7cc4e6"/>`}
};
function face({kind='boy',hair='brown',len,g=0,h=0,feel,shirt}){
 len=len||(kind==='girl'?'long':'short');const c=HAIR[hair],F=FEEL[feel]||{},skin=F.s||SK,sh=shirt||(kind==='girl'?'#f2a7b8':'#4f9bd9');
 const back=len==='long'?`<path d="M20 50Q18 14 50 14t30 36l5 40H64V60H36v30H15z" fill="${c}" ${st}/>`:kind==='girl'?`<path d="M20 48Q18 14 50 14t30 34l2 18H18z" fill="${c}" ${st}/>`:'';
 const front=h?`<path d="M23 48q-2-12 2-18h50q4 6 2 18-4-4-5-10H28q-1 6-5 10z" fill="${c}" ${st}/><path d="M22 34Q22 8 50 8t28 26z" fill="#e5646e" ${st}/><path d="M16 35q34-8 68 0 2 5-4 5H20q-6 0-4-5z" fill="#f6c94c" ${st}/>`
  :kind==='girl'?`<path d="M23 50Q20 15 50 15t27 35q-8-6-11-18-16 5-32 5-9 3-11 13z" fill="${c}" ${st}/>`:`<path d="M23 48Q18 14 50 15q32-1 27 33-4-4-6-12-12 4-24-2-10 10-18 2-2 8-6 12z" fill="${c}" ${st}/>`;
 const specs=g?`<circle cx="39" cy="50" r="10" fill="#cdeefa" fill-opacity=".35" ${st}/><circle cx="61" cy="50" r="10" fill="#cdeefa" fill-opacity=".35" ${st}/><path d="M49 50h2M29 49l-5-2M71 49l5-2" ${st}/>`:'';
 return back+`<path d="M22 100q0-18 18-18h20q18 0 18 18z" fill="${sh}" ${st}/><path d="M43 74v10q7 6 14 0V74z" fill="${skin}" ${st}/><circle cx="23" cy="53" r="6" fill="${skin}" ${st}/><circle cx="77" cy="53" r="6" fill="${skin}" ${st}/><ellipse cx="50" cy="53" rx="27" ry="28" fill="${skin}" ${st}/>`+front+(eyesOf[F.e||'open'])+(F.b||'')+`<path d="M50 54q-3 5 1 6" fill="none" ${thin}/>`+`<circle cx="33" cy="63" r="4.500" fill="${F.c||'#f2a7b8'}" opacity=".8"/><circle cx="67" cy="63" r="4.500" fill="${F.c||'#f2a7b8'}" opacity=".8"/>`+(F.m||`<path d="M42 67q8 7 16 0" fill="none" ${st}/>`)+specs+(F.x||'')+(F.bub?`<circle cx="83" cy="20" r="14" fill="#fff" ${thin}/><circle cx="73" cy="35" r="2.600" fill="#fff" ${thin}/>${F.bub}`:'');
}
const person=o=>svg('2 2 96 98',face(o),'person-art');
// 'girl:black:long:1:0' → face
const byId=id=>{const[kind,hair,len,g,h]=id.split(':');return person({kind,hair,len,g:+g,h:+h});};

/* ---------- senses and things (80×80) ---------- */
const ORGAN={
 see:`<path d="M4 40q36-40 72 0-36 40-72 0z" fill="#fff" ${st}/><circle cx="40" cy="40" r="16" fill="#4f9bd9" ${st}/><circle cx="40" cy="40" r="7" fill="${K}"/><circle cx="45" cy="35" r="3" fill="#fff"/><path d="M12 20l6 6M28 10l3 8M52 10l-3 8M68 20l-6 6" ${st}/>`,
 hear:`<path d="M28 66q-6 10 6 10 12-2 14-18 4-8 12-16 10-26-12-34-24-6-30 14-2 8 2 14" fill="${SK}" ${st}/><path d="M30 30q2-12 14-10 12 4 6 18-4 8-12 10 2 10-4 14" fill="none" ${st}/>`,
 smell:`<path d="M46 6q2 30-22 46-8 8 2 14 10 4 18-2 6 8 14 2 10-6 2-16-6-10-4-44z" fill="${SK}" ${st}/><path d="M32 60q4-4 8-1M52 60q-3-3-6-1" fill="none" ${thin}/><path d="M6 70q4-5 0-10M74 70q-4-5 0-10" fill="none" stroke="#6cc08b" stroke-width="3" stroke-linecap="round"/>`,
 touch:`<path d="M24 74q-12-18-18-28 2-8 10-4l8 8V14q0-6 5-6t5 6v22-28q0-6 5-6t5 6v28-24q0-6 5-6t5 6v26-16q0-6 5-6t5 6v28q0 20-8 24z" fill="${SK}" ${st}/>`,
 taste:`<path d="M6 34q18-16 34-6 16-10 34 6-10 22-34 22T6 34z" fill="#e5646e" ${st}/><path d="M12 34q28 10 56 0-8 16-28 16t-28-16z" fill="#7a3b3b" ${thin}/><path d="M26 44q0 30 14 30t14-30q-14-6-28 0z" fill="#f2a7b8" ${st}/><path d="M40 48v16" ${thin}/>`
};
const THING={
 star:gs()+`<path d="M40 6l10 22 24 3-18 16 5 24-21-12-21 12 5-24L6 31l24-3z" fill="#f6c94c" ${st}/>`+hi('M34 26l4-8'),
 rainbow:`<path d="M6 66a34 34 0 0 1 68 0H62a22 22 0 0 0-44 0z" fill="#e5646e" ${st}/><path d="M12 66a28 28 0 0 1 56 0H56a16 16 0 0 0-32 0z" fill="#f6c94c" ${thin}/><path d="M18 66a22 22 0 0 1 44 0H52a12 12 0 0 0-24 0z" fill="#4f9bd9" ${thin}/>`,
 bird:gs()+`<path d="M14 40q2-22 24-22 20 0 22 20l14 6-12 8q-6 14-24 14-22 0-24-26z" fill="#7cc4e6" ${st}/><path d="M14 36L4 40l10 5z" fill="#f08a3c" ${st}/><circle cx="26" cy="32" r="3.200" fill="${K}"/><path d="M34 44q14-4 20 6-12 8-20-6z" fill="#4f9bd9" ${st}/><path d="M34 66v7M44 66v7" ${st}/><path d="M8 18l6 5M20 8l2 8" ${thin}/>`,
 bell:gs()+`<path d="M14 58q8-6 8-22 0-20 18-20t18 20q0 16 8 22z" fill="#f6c94c" ${st}/><circle cx="40" cy="12" r="5" fill="#f6c94c" ${st}/><path d="M32 60q8 14 16 0z" fill="#f08a3c" ${st}/><path d="M8 26q-5 8 0 16M72 26q5 8 0 16" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round"/>`,
 rose:gs(40,75,16)+`<path d="M40 40v34M40 62q-14 0-16-12 14-2 16 12zM40 66q14 0 16-12-14-2-16 12z" fill="#6cc08b" ${st}/><circle cx="40" cy="24" r="19" fill="#e5646e" ${st}/><path d="M40 24q-8-10 4-13 14 4 8 18-10 10-20 2-6-10 0-18" fill="none" ${thin}/>`,
 soap:gs()+`<rect x="10" y="36" width="60" height="32" rx="14" fill="#f2a7b8" ${st}/><path d="M24 52h32" ${thin}/><circle cx="22" cy="24" r="8" fill="#cdeefa" ${thin}/><circle cx="42" cy="18" r="10" fill="#cdeefa" ${thin}/><circle cx="60" cy="26" r="6" fill="#cdeefa" ${thin}/>`,
 teddy:gs()+`<circle cx="22" cy="18" r="9" fill="#c98f5b" ${st}/><circle cx="58" cy="18" r="9" fill="#c98f5b" ${st}/><ellipse cx="40" cy="58" rx="20" ry="16" fill="#c98f5b" ${st}/><ellipse cx="20" cy="54" rx="7" ry="9" fill="#c98f5b" ${st}/><ellipse cx="60" cy="54" rx="7" ry="9" fill="#c98f5b" ${st}/><circle cx="40" cy="30" r="20" fill="#c98f5b" ${st}/><ellipse cx="40" cy="37" rx="9" ry="7" fill="#f1dcc6" ${thin}/><circle cx="33" cy="27" r="2.600" fill="${K}"/><circle cx="47" cy="27" r="2.600" fill="${K}"/><ellipse cx="40" cy="34" rx="3" ry="2.200" fill="${K}"/>`,
 ball:gs()+`<circle cx="40" cy="42" r="28" fill="#4f9bd9" ${st}/><path d="M14 34q26 14 52 0M14 52q26-14 52 0" fill="none" stroke="#f6c94c" stroke-width="5"/>`+hi('M24 26q6-8 14-9'),
 banana:gs()+`<path d="M16 14q4-6 8 0 2 34 46 36 6 4 0 10Q14 66 14 24z" fill="#f6c94c" ${st}/><path d="M22 22q4 28 40 32" fill="none" ${thin}/>`,
 icecream:gs(40,76,10)+`<path d="M22 38h36L40 76z" fill="#e0a878" ${st}/><path d="M28 40l20 18M52 40L32 58" ${thin}/><path d="M18 38q-4-10 6-14 0-16 16-16t16 16q10 4 6 14z" fill="#f2a7b8" ${st}/><circle cx="40" cy="7" r="5" fill="#e5646e" ${st}/>`
};
const organ=id=>svg('0 0 80 80',ORGAN[id],'organ-art'),thing=id=>svg('0 0 80 80',THING[id],'thing-art');
const SP=['#e5646e','#f6c94c','#6cc08b','#4f9bd9','#f2a7b8'];
const spinner=()=>svg('0 0 100 100',`<g class="spinner">${SP.map((c,i)=>{const a=i*1.2566-1.5708,b=a+1.2566,p=(t,r)=>`${(50+r*Math.cos(t)).toFixed(1)} ${(50+r*Math.sin(t)).toFixed(1)}`;return`<path d="M50 50L${p(a,43)}A43 43 0 0 1 ${p(b,43)}z" fill="${c}" ${st}/>`+put(ORGAN[['see','hear','smell','touch','taste'][i]],+p(a+.6283,27).split(' ')[0]-9,+p(a+.6283,27).split(' ')[1]-9,.225);}).join('')}</g><path d="M50 2l7 13H43z" fill="${K}"/><circle cx="50" cy="50" r="9" fill="#fff" ${st}/>`,'spin-art');

/* ---------- reasons (80×80) ---------- */
const WHY={
 gift:gs()+`<rect x="12" y="34" width="56" height="36" rx="4" fill="#4f9bd9" ${st}/><rect x="8" y="24" width="64" height="14" rx="4" fill="#7cc4e6" ${st}/><path d="M40 24v46" stroke="#e5646e" stroke-width="8"/><path d="M40 24Q22 24 24 12q8-6 16 12 8-18 16-12 2 12-16 12z" fill="#e5646e" ${st}/>`,
 toy:gs()+`<path d="M6 52q0-10 8-11l8-12h20l8 12h-6l4 8-6 4 4 6H6z" fill="#e5646e" ${st}/><circle cx="20" cy="60" r="8" fill="#3d4650" ${st}/><circle cx="66" cy="62" r="8" fill="#3d4650" ${st}/><path d="M54 40l8 2 6 12-10-3z" fill="#e5646e" ${st}/><path d="M50 22l3 7M60 20l-3 8M68 28l-7 4" ${st}/>`,
 dark:`<rect x="4" y="6" width="72" height="68" rx="8" fill="#2c3b66" ${st}/><path d="M52 18a14 14 0 1 0 12 20 11 11 0 0 1-12-20z" fill="#f6c94c" ${thin}/><path d="M18 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/><path d="M30 52l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z" fill="#fff"/>`,
 torn:`<path d="M6 10h28l-4 10 6 10-6 12 5 12-4 14H6z" fill="#fffdf7" ${st}/><path d="M44 14h30v58H42l4-14-6-12 6-12-5-10z" fill="#fffdf7" ${st}/><path d="M14 52l8-14 8 12" fill="none" stroke="#6cc08b" stroke-width="3.400"/><circle cx="60" cy="32" r="6" fill="#f6c94c" ${thin}/><path d="M50 60h16" stroke="#4f9bd9" stroke-width="3.400" stroke-linecap="round"/>`,
 spilt:`<path d="M6 66q0-8 16-9 10-8 24-2 26-2 28 8-2 9-34 9T6 66z" fill="#f2a7b8" ${st}/><path d="M28 60L46 12l20 14z" fill="#e0a878" ${st}/><path d="M42 24l14 10M50 16l-6 22" ${thin}/>`,
 plate:gs()+`<ellipse cx="40" cy="46" rx="36" ry="22" fill="#fff" ${st}/><ellipse cx="40" cy="45" rx="22" ry="12" fill="#e3f2fb" ${thin}/><path d="M36 43h.1M44 47h.1" stroke="#c98f5b" stroke-width="3" stroke-linecap="round"/>`
};
const why=id=>svg('0 0 80 80',WHY[id],'why-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fdeef0"/>`+put(face({kind:'girl',hair:'yellow',feel:'happy'}),6,10,1.35)+put(face({kind:'boy',hair:'black',feel:'angry'}),158,10,1.35)+put(face({kind:'boy',hair:'brown',feel:'scared'}),6,128,1.25)+put(face({kind:'girl',hair:'black',feel:'sad',len:'short'}),166,128,1.25),'faces-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 pencil:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',senses:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>',heart:'<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>',same:'<circle cx="8" cy="10" r="4"/><circle cx="16" cy="10" r="4"/><path d="M2 20a6 6 0 0 1 10-3 6 6 0 0 1 10 3"/>',face:'<circle cx="12" cy="12" r="9"/><path d="M8.500 10v.1M15.500 10v.1M8 14.500q4 3.500 8 0"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(THING,{star:'star',rainbow:'rainbow',bird:'bird',bell:'bell',rose:'tulip',soap:'soap',teddy:'bear',ball:'ball',banana:'banana',icecream:'icecream'});
window.REAL_PICS?.(WHY,{gift:'gift'});
window.REAL_PICS?.(ORGAN,{see:'eye',hear:'ear',smell:'nose',touch:'hand',taste:'tongue'});
window.REAL_PICS?.(WHY,{toy:'toy-broken',dark:'dark-room',torn:'torn-drawing',spilt:'spilt-juice',plate:'plate-empty'});
window.FACES_ART={drawn,piece,person,byId,organ,thing,spinner,why,hero,icon,pieces:Object.keys(PIECE),feelings:Object.keys(FEEL),organs:Object.keys(ORGAN),things:Object.keys(THING),reasons:Object.keys(WHY)};
})();
