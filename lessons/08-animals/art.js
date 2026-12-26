'use strict';
/* Lesson 8 · الحيوانات — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). Animals are 100×100, side view,
   facing left, drawn in layers so a part (tail, ears, legs, eye, horns) can be taken away and put back. Food 80×80; hiding
   places 160×110. */
(()=>{
const K='#22445a';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
const limb=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const el=(cx,cy,rx,ry,c,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${st} ${x}/>`;
const eye=(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x+1}" cy="${y-1.1}" r="1.1" fill="#fff"/>`;
const nose=(x,y,c=K)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="2.4" fill="${c}"/>`;
const hi=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
const ground=`<ellipse cx="54" cy="93" rx="38" ry="4" fill="${K}" opacity=".1"/>`;
const legs4=(c,y=70,w=7)=>[40,52,70,82].map((x,i)=>limb(`M${x} ${y}V88`,c,w)).join('');
const smile=(x,y)=>`<path d="M${x} ${y}q4 4 8 1" fill="none" ${thin}/>`;

/* ---------- animals: layers in drawing order; the named ones are the parts ---------- */
const G='#9aa7b2',B='#c98f5b',W='#fffdf7';
const AN={
 cat:{tail:limb('M82 58Q98 52 92 34Q89 24 80 28',G,6),legs:legs4(G),body:el(60,60,28,17,G)+hi('M48 49q10-4 18 0'),head:el(28,40,20,18,G),ears:`<path d="M14 30L12 8l16 14z" fill="${G}" ${st}/><path d="M32 22L48 10l-3 24z" fill="${G}" ${st}/><path d="M16 23l-1-8 7 6zM39 21l6-5-1 9z" fill="#f2a7b8"/>`,eye:eye(22,38),face:nose(11,45,'#e5646e')+smile(12,49)+`<path d="M18 46l14-2M18 49l14 2" ${thin}/>`},
 dog:{tail:limb('M84 54Q94 50 94 36',B,6),legs:legs4(B),body:el(60,60,28,16,B)+hi('M48 50q10-4 18 0'),head:el(30,38,19,17,B)+el(16,44,12,9,'#f1dcc6'),ears:`<path d="M34 22q16 0 14 22-2 10-10 8-8-4-8-18z" fill="#8d5f3e" ${st}/>`,eye:eye(23,34),face:nose(6,41)+smile(10,48)},
 horse:{tail:limb('M86 50Q98 58 92 76','#6b4a32',8),legs:legs4(B,66,7),body:limb('M44 54L34 28',B,20)+el(62,56,27,16,B)+hi('M52 46q10-3 18 0'),mane:`<path d="M30 10q18 2 24 34-12 2-14-10-8-6-12-18z" fill="#6b4a32" ${st}/>`,head:`<path d="M20 14q14-6 22 6 2 12-10 18L14 50Q4 50 4 42q0-6 6-12z" fill="${B}" ${st}/>`,ears:`<path d="M24 14L24 2l10 10z" fill="${B}" ${st}/><path d="M32 13l6-10 4 14z" fill="${B}" ${st}/>`,eye:eye(22,24),face:`<circle cx="9" cy="42" r="1.8" fill="${K}"/><path d="M10 48q4 1 7-2" fill="none" ${thin}/>`},
 cow:{tail:`<path d="M86 50Q96 56 92 72" fill="none" ${st}/>`+el(92,76,4,6,'#3d4650'),legs:legs4(W,68,8),body:el(60,56,29,18,W)+`<path d="M52 41q14-4 16 8-4 10-14 6-8-6-2-14zM76 52q10-2 11 6-2 10-10 8-6-6-1-14z" fill="#3d4650"/>`+el(66,74,8,5,'#f2a7b8'),head:el(28,38,17,18,W)+`<path d="M30 21q14 2 14 16-8 4-14-4z" fill="#3d4650"/>`+el(16,48,13,10,'#f2a7b8'),ears:`<path d="M44 30q14-6 14 4-4 8-14 4z" fill="#fff" ${st}/>`,horns:limb('M22 21Q14 16 17 7','#c7d0d8',4)+limb('M36 20Q46 16 43 6','#c7d0d8',4),eye:eye(21,34),face:`<ellipse cx="10" cy="47" rx="1.8" ry="2.6" fill="${K}"/><ellipse cx="18" cy="46" rx="1.8" ry="2.6" fill="${K}"/><path d="M10 54q5 2 9 0" fill="none" ${thin}/>`},
 sheep:{tail:el(88,54,8,7,W),legs:legs4('#3d4650',70,5),body:`<path d="M34 62q-8-10 2-16 0-12 12-10 6-8 16-3 12-4 16 6 12 2 8 14 6 10-4 14-4 10-14 6-8 6-16 0-12 4-16-5z" fill="${W}" ${st}/><path d="M52 52q4 5 9 0M66 60q4 5 9 0" fill="none" ${thin} opacity=".5"/>`,head:el(24,44,14,16,'#f6d1b4')+`<path d="M14 32q-2-10 8-10 8-6 14 2 8 4 2 12-6 4-10-1-8 5-14-3z" fill="${W}" ${st}/>`,ears:`<path d="M36 38q14-4 14 5-6 7-14 2z" fill="#f6d1b4" ${st}/>`,eye:eye(20,43),face:nose(13,52,'#e5646e')+smile(14,55)},
 goat:{tail:`<path d="M86 50q10-10 10-16 2 12-6 22z" fill="${W}" ${st}/>`,legs:legs4(W,68,6),body:el(60,58,27,16,W),head:el(28,40,17,15,W)+el(17,46,10,8,W),beard:`<path d="M16 52q2 16 10 16 2-8 2-14z" fill="#e3e9ee" ${st}/>`,ears:`<path d="M42 36q14 0 14 8-8 6-15 0z" fill="#f2a7b8" ${st}/>`,horns:limb('M24 26Q26 10 42 8','#a87b5a',4)+limb('M34 27Q40 16 52 18','#a87b5a',4),eye:eye(24,37),face:nose(9,44,'#e5646e')+smile(11,50)},
 rabbit:{tail:el(88,70,9,9,W),legs:limb('M44 76L36 88',W,7)+limb('M74 82H58',W,9),body:el(62,66,26,20,W)+`<path d="M74 60q14 8 4 22" fill="none" ${thin}/>`,head:el(32,52,18,16,W),ears:`<path d="M28 38Q14 8 24 4q10 0 12 32z" fill="${W}" ${st}/><path d="M38 38Q40 6 52 8q8 6-6 34z" fill="${W}" ${st}/><path d="M28 30q-5-14-3-20 5 3 6 20zM43 32q0-14 6-18 1 8-4 20z" fill="#f2a7b8"/>`,eye:eye(26,48),face:nose(15,55,'#e5646e')+smile(16,59)+`<path d="M22 57l14-2M22 60l14 2" ${thin}/>`},
 mouse:{tail:limb('M82 76Q96 80 92 64Q90 54 82 52','#f2a7b8',3),legs:limb('M46 80V88','#f2a7b8',4)+limb('M72 82V88','#f2a7b8',4),body:`<path d="M6 66q14-22 38-22 40 0 42 28 0 12-14 12H30Q10 82 6 66z" fill="#c7d0d8" ${st}/>`+hi('M50 52q14 0 22 8'),head:'',ears:el(44,38,15,15,'#c7d0d8')+`<circle cx="44" cy="38" r="9" fill="#f2a7b8"/>`,eye:eye(26,60),face:nose(6,66,'#e5646e')+`<path d="M18 68l12-2M18 72l12 2" ${thin}/>`},
 fox:{tail:`<path d="M80 62q4-28 14-30 10 18-2 38-6 8-12 2z" fill="#f08a3c" ${st}/><path d="M94 32q8 8 5 20-6-6-12-4 2-10 7-16z" fill="#fff" ${st}/>`,legs:legs4('#8d4a2a',72,6),body:el(60,62,26,14,'#f08a3c')+hi('M48 54q10-3 18 0'),head:`<path d="M2 48Q14 24 34 22q16 4 14 22-4 14-22 14Q10 58 2 48z" fill="#f08a3c" ${st}/><path d="M2 48q16-2 24 10Q10 58 2 48z" fill="#fff" ${st}/>`,ears:`<path d="M20 28L18 6l18 17z" fill="#f08a3c" ${st}/><path d="M36 23L50 8v24z" fill="#f08a3c" ${st}/><path d="M22 20l-1-7 7 6z" fill="${K}"/>`,eye:eye(25,38),face:nose(4,47)},
 deer:{tail:`<path d="M84 48q12-2 10 12-8 4-12-2z" fill="${W}" ${st}/>`,legs:legs4('#b98a5e',64,5),body:limb('M42 52L32 34','#b98a5e',14)+el(62,54,25,14,'#b98a5e')+`<g fill="#fff"><circle cx="58" cy="48" r="2.4"/><circle cx="68" cy="50" r="2.4"/><circle cx="76" cy="56" r="2.4"/><circle cx="64" cy="58" r="2.4"/></g>`,head:`<path d="M14 24q14-6 22 2 2 12-8 16L10 46q-6-2-5-8z" fill="#b98a5e" ${st}/>`,ears:`<path d="M36 28q12-10 15-3-2 10-13 9z" fill="#f2a7b8" ${st}/>`,horns:`<g fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"><path d="M24 22Q16 12 20 2M19 12l-8-4M32 22q6-8 14-18M39 13l10 0"/></g><g fill="none" stroke="#a87b5a" stroke-width="3" stroke-linecap="round"><path d="M24 22Q16 12 20 2M19 12l-8-4M32 22q6-8 14-18M39 13l10 0"/></g>`,eye:eye(22,31),face:nose(7,40)},
 squirrel:{tail:`<path d="M70 86q32-4 26-38Q90 18 66 24q-10 8 0 16 10-6 12 6-2 14-14 24z" fill="#b5713f" ${st}/><path d="M80 34q10 10 6 28" fill="none" stroke="#e0a878" stroke-width="4" stroke-linecap="round"/>`,legs:limb('M34 64L22 66','#b5713f',5)+limb('M56 86H36','#b5713f',7),body:el(52,66,18,22,'#b5713f')+el(44,68,8,14,'#f1dcc6'),head:el(34,38,18,16,'#b5713f')+el(24,44,9,7,'#f1dcc6'),ears:`<path d="M28 24L28 8l12 14z" fill="#b5713f" ${st}/><path d="M40 24L50 12l1 18z" fill="#b5713f" ${st}/>`,eye:eye(30,35),face:nose(17,42)+smile(18,46)},
 duck:{tail:`<path d="M82 60q16-8 14-18-12 2-20 10z" fill="#f6c94c" ${st}/>`,legs:limb('M52 78V88H44','#f08a3c',4)+limb('M66 78V88H58','#f08a3c',4),body:el(60,62,28,20,'#f6c94c')+`<path d="M52 58q18-6 24 6-14 12-24-6z" fill="#e8b530" ${st}/>`,head:el(34,36,17,16,'#f6c94c'),beak:`<path d="M20 34L2 40l2 6 18-1z" fill="#f08a3c" ${st}/><path d="M4 43h16" ${thin}/>`,eye:eye(30,32),face:''}
};
const PARTS={cat:['tail','ears','legs'],dog:['tail','ears','legs'],horse:['tail','ears','legs'],cow:['tail','horns','legs'],sheep:['tail','ears','legs'],goat:['tail','horns','legs'],rabbit:['tail','ears','legs'],mouse:['tail','ears','legs'],fox:['tail','ears','legs'],deer:['tail','horns','legs'],squirrel:['tail','ears','legs'],duck:['tail','beak','legs']};
const ORDER=['tail','legs','body','mane','horns','head','beard','ears','beak','eye','face'];
const layers=(id,hide=[],pop='')=>ORDER.filter(k=>AN[id][k]).map(k=>{const x=AN[id][k];
 if(!PARTS[id].includes(k))return x;
 return hide.includes(k)?`<g class="ghost" opacity=".13">${x}</g>`:`<g class="part${k===pop?' pop':''}">${x}</g>`;}).join('');
const RI=window.REAL_IMG;
const animal=(id,hide,pop)=>svg('0 0 100 100',hide===undefined&&pop===undefined&&RI?RI(id,100):ground+layers(id,hide,pop),'animal-art');
const sized=(id,size)=>{const s=size==='big'?1:.5;return svg('0 0 100 100',`<path d="M4 94h92" stroke="#8fd0a5" stroke-width="5" stroke-linecap="round"/>`+put(RI?RI(id,100):ground+layers(id),size==='big'?0:25,size==='big'?0:46,s),'animal-art');};
// one part on its own, large: the box each part sits in
const BOX={tail:{cat:'72 18 28 48',dog:'76 26 26 38',horse:'76 40 28 46',cow:'78 40 26 46',sheep:'74 40 28 28',goat:'78 26 26 36',rabbit:'74 56 28 28',mouse:'72 40 34 46',fox:'70 24 36 54',deer:'74 40 28 30',squirrel:'52 16 50 76',duck:'70 36 32 32'},
 ears:{cat:'6 2 48 40',dog:'22 14 34 46',horse:'16 -4 34 28',sheep:'28 26 30 28',rabbit:'10 -2 52 52',mouse:'22 16 44 44',fox:'10 0 48 40',squirrel:'20 2 40 36'},
 horns:{cow:'8 0 46 30',goat:'14 0 48 34',deer:'4 -4 52 32'},beak:{duck:'-4 26 32 28'}};
const part=(id,p)=>svg(p==='legs'?(['rabbit','squirrel'].includes(id)?(id==='rabbit'?'24 66 62 32':'12 56 56 40'):'30 58 64 40'):BOX[p][id],AN[id][p],'part-art');

/* ---------- food (80×80) ---------- */
const gs=`<ellipse cx="40" cy="72" rx="28" ry="3.4" fill="${K}" opacity=".1"/>`;
const FOOD={
 fish:gs+`<path d="M56 40l18-14v28z" fill="#4f9bd9" ${st}/><path d="M6 40q16-24 36-20 14 4 18 20-4 16-18 20Q22 64 6 40z" fill="#7cc4e6" ${st}/>${eye(20,36)}<path d="M32 26q8 14 0 28M42 30q5 10 0 20" fill="none" ${thin}/>`,
 bone:gs+`<path d="M20 50q-12-2-8-12 4-6 10-3 2-10 12-6 4 4 2 8l14-5q0-10 10-10 8 2 6 10 8 2 6 10-4 8-12 4-2 10-12 7-5-4-3-9l-14 5q2 10-8 10-6-2-3-9z" fill="${W}" ${st}/>`,
 hay:gs+`<path d="M8 66q0-40 32-46 32 6 32 46z" fill="#f6c94c" ${st}/><path d="M20 60l6-18M32 60l2-26M46 60l-2-24M58 60l-6-16M26 34l8-6M44 28l10 8" fill="none" stroke="#b98a2e" stroke-width="2.4" stroke-linecap="round"/>`,
 grass:gs+`<path d="M14 68Q10 40 4 30q16 8 20 30Q24 30 20 14q16 16 16 46Q40 26 46 10q6 20 2 50Q56 34 66 24q0 22-8 38 8-14 18-18-2 16-12 24z" fill="#6cc08b" ${st}/>`,
 carrot:gs+`<path d="M50 24Q48 6 56 4q4 8 0 18 10-12 18-6-2 10-16 12z" fill="#6cc08b" ${st}/><path d="M46 22q14 0 14 14Q44 62 10 70q4-34 36-48z" fill="#f08a3c" ${st}/><path d="M36 34l8 6M26 46l8 6M44 50l-6-4" ${thin}/>`,
 cheese:gs+`<path d="M6 44L54 18q18 6 20 26v22H6z" fill="#f6c94c" ${st}/><path d="M6 44h68" ${st}/><g fill="#e0a93a" ${thin}><circle cx="24" cy="55" r="5"/><circle cx="48" cy="58" r="4"/><circle cx="62" cy="51" r="3.4"/><circle cx="50" cy="33" r="4"/></g>`,
 chicken:gs+`<path d="M30 62v8M44 62v8" stroke="#f08a3c" stroke-width="4" stroke-linecap="round"/><path d="M14 26q0-14 14-14t14 14q2 10 14 6 12-6 16-14 6 20-4 34-10 14-28 14Q14 64 14 40z" fill="#fff" ${st}/><path d="M20 14q0-8 5-6 2-5 6-1 5-2 4 6z" fill="#e5646e" ${st}/><path d="M14 26L4 30l10 4z" fill="#f08a3c" ${st}/><path d="M15 36q-4 8 2 8 4-2 2-8z" fill="#e5646e" ${thin}/>${eye(24,24)}<path d="M36 42q12 12 24-2" fill="none" ${st}/>`,
 walnut:gs+`<ellipse cx="40" cy="44" rx="27" ry="24" fill="#c98f5b" ${st}/><path d="M40 20q-6 24 0 48M24 32q8 6 2 14 8 4 4 12M56 32q-8 6-2 14-8 4-4 12" fill="none" ${thin}/><path d="M22 34q4-8 10-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
 leaves:gs+`<path d="M10 66Q40 50 66 14" fill="none" stroke="#a87b5a" stroke-width="5" stroke-linecap="round"/><g fill="#6cc08b" ${st}><path d="M24 58Q8 52 8 36q18 2 20 18zM38 46Q24 38 26 20q16 6 16 22zM36 52q16-10 28 0-12 14-28 6zM50 38q10-14 24-8-4 14-20 14z"/></g>`,
 corn:gs+`<path d="M28 60Q22 26 40 8q18 18 12 52z" fill="#f6c94c" ${st}/><path d="M33 22h14M30 32h20M29 42h22M30 52h20M36 14v46M44 14v46" ${thin} opacity=".55"/><path d="M40 72Q14 66 14 34q16 8 20 30zM40 72q26-6 26-38-16 8-20 30z" fill="#6cc08b" ${st}/>`
};
const food=id=>svg('0 0 80 80',FOOD[id]||'','food-art');

/* ---------- hiding places (160×110): background, the animal, then the thing in front ---------- */
const bg=`<rect width="160" height="110" rx="6" fill="#cdeefa"/><rect y="84" width="160" height="26" fill="#8fd0a5"/><path d="M12 20q0-7 8-6 3-6 9-3 7-1 7 5 6 0 5 6H14q-3 0-2-2z" fill="#fff" opacity=".9"/>`;
const wheel=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#3d4650" ${st}/><circle cx="${x}" cy="${y}" r="3.6" fill="#c7d0d8"/>`;
const PL={
 car:`<path d="M34 88V72q0-8 8-9l12-3 12-18q3-4 10-4h18q8 0 11 5l11 17 10 3q8 2 8 10v15z" fill="#e5646e" ${st}/><path d="M60 60l9-14h12v14zM86 46h10q3 0 5 4l6 10H86z" fill="#cdeefa" ${thin}/>${wheel(56,90)}${wheel(112,90)}`,
 boat:`<path d="M0 88q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0v22H0z" fill="#4f9bd9" ${thin}/><path d="M80 66V14l34 42z" fill="#fff" ${st}/><path d="M76 66V20L50 58z" fill="#e5646e" ${st}/><path d="M36 68h92l-14 26H52z" fill="#c98f5b" ${st}/><path d="M42 78h80" stroke="#a87b5a" stroke-width="3"/>`,
 tree:`<path d="M66 100q8-8 6-40h20q-2 32 6 40z" fill="#a87b5a" ${st}/><path d="M36 60Q22 52 32 38 28 20 50 20q10-18 32-10 22-8 32 10 20 2 14 20 10 16-8 22-12 10-26 2-14 8-28 0-16 8-30-4z" fill="#6cc08b" ${st}/><path d="M52 34q4-8 12-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,
 field:`<rect x="0" y="80" width="160" height="30" fill="#6cc08b"/><path d="M28 96V24h104v72" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M28 96V24h104v72" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M32 40h96M32 54h96M32 68h96M32 82h96M46 28v66M60 28v66M74 28v66M88 28v66M102 28v66M116 28v66" stroke="#fff" stroke-width="1.8" opacity=".9"/><circle cx="126" cy="96" r="9" fill="#fff" ${st}/><path d="M126 91l5 4-2 6h-6l-2-6z" fill="${K}"/>`,
 bag:`<path d="M62 46V34q0-10 18-10t18 10v12" fill="none" stroke="${K}" stroke-width="8"/><path d="M62 46V34q0-10 18-10t18 10v12" fill="none" stroke="#a87b5a" stroke-width="3.4"/><rect x="36" y="44" width="88" height="54" rx="12" fill="#4f9bd9" ${st}/><path d="M36 64h88" ${st}/><rect x="72" y="58" width="16" height="13" rx="3" fill="#f6c94c" ${st}/>`,
 shop:`<rect x="34" y="40" width="92" height="60" fill="#fff8ec" ${st}/><path d="M28 40l8-20h88l8 20z" fill="#e5646e" ${st}/><path d="M28 40q0 10 13 10t13-10q0 10 13 10t13-10q0 10 13 10t13-10q0 10 13 10t13-10" fill="#fff" ${st}/><rect x="42" y="58" width="26" height="42" fill="#c98f5b" ${st}/><circle cx="62" cy="80" r="2" fill="${K}"/><rect x="76" y="58" width="42" height="24" fill="#cdeefa" ${st}/><g ${thin}><circle cx="86" cy="76" r="5" fill="#e5646e"/><circle cx="97" cy="76" r="5" fill="#f6c94c"/><circle cx="108" cy="76" r="5" fill="#6cc08b"/></g>`,
 door:`<rect x="48" y="12" width="64" height="90" rx="3" fill="#a87b5a" ${st}/><rect x="54" y="18" width="52" height="84" fill="#4fb3a8" ${st}/><g fill="#3f9a90" ${thin}><rect x="61" y="26" width="38" height="28" rx="3"/><rect x="61" y="62" width="38" height="30" rx="3"/></g><circle cx="100" cy="58" r="3.4" fill="#f6c94c" ${thin}/>`
};
// move: where the animal goes when it is found (dx, dy); 'lift' raises the thing instead
const MOVE={car:'-50px,-4px',boat:'-52px,-6px',tree:'-46px,6px',field:'0px,0px',bag:'lift',shop:'-50px,4px',door:'-46px,4px'};
const hide=(a,p,shown)=>svg('0 0 160 110',bg+(p==='field'?PL.field:'')+`<g class="hider${shown?' out':''}${p==='field'?' inside':''}" style="--mv:${MOVE[p]==='lift'?'0px,0px':MOVE[p]}">${put(RI?RI(a,100):layers(a),52,44,.56)}</g>`+(p==='field'?`<g class="cloth${shown?' gone':''}"><path d="M44 46q36-18 72 0v54H44z" fill="#f6c94c" ${st}/><path d="M60 50v46M80 44v54M100 50v46" ${thin}/></g>`:`<g class="cover${shown&&MOVE[p]==='lift'?' lift':''}${shown?'':' wobble'}">${PL[p]}</g>`),'hide-art');
const place=p=>svg('24 4 112 104',bg+PL[p],'place-art');

/* ---------- the wheel, the hidden card, the lesson picture ---------- */
const C6=['#e5646e','#f6c94c','#6cc08b','#4f9bd9','#f08a3c','#f2a7b8'];
const wheelArt=()=>svg('0 0 100 100',`<g class="spinner">${C6.map((c,i)=>{const a=i*Math.PI/3,b=a+Math.PI/3,x=r=>50+42*Math.cos(r),y=r=>50+42*Math.sin(r);return`<path d="M50 50L${x(a).toFixed(1)} ${y(a).toFixed(1)}A42 42 0 0 1 ${x(b).toFixed(1)} ${y(b).toFixed(1)}z" fill="${c}" ${st}/>`;}).join('')}</g><path d="M50 4l7 14H43z" fill="${K}"/><circle cx="50" cy="50" r="15" fill="#fff" ${st}/>`,'wheel-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#cdeefa"/><path d="M0 130q70-40 150-8t150-10v138H0z" fill="#8fd0a5"/><circle cx="250" cy="46" r="24" fill="#f6c94c" ${st}/><path d="M30 60q0-14 16-12 6-12 18-6 14-2 14 10 12 0 10 12H36q-6 0-6-4z" fill="#fff" ${thin}/>${put(layers('cow'),10,66,1.15)}${put(layers('horse'),168,56,1.2)}${put(layers('duck'),8,158,.82)}${put(layers('rabbit'),110,142,.95)}${put(layers('cat'),208,160,.8)}`,'animals-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 wheel:'<circle cx="12" cy="13" r="8"/><path d="M12 13V5M12 13l7 4M12 13l-7 4M10 2h4l-2 3z"/>',piece:'<path d="M4 8h5a2.2 2.2 0 1 1 4 0h5v5a2.2 2.2 0 1 0 0 4v4H4z"/>',eat:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M9 8q-2-2 0-4M15 8q-2-2 0-4"/>',hide:'<path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>',
 paw:'<circle cx="6" cy="11" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="18" cy="11" r="2"/><path d="M12 11c-3 0-5.500 3-5 6 .6 2.600 3 1.500 5 1.500s4.400 1.100 5-1.500c.5-3-2-6-5-6z"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(FOOD,{fish:'fish',grass:'grass',carrot:'carrot',cheese:'cheese',chicken:'chicken',leaves:'leaves',corn:'corn'});
window.REAL_PICS?.(FOOD,{bone:'bone',hay:'hay',walnut:'walnut'});
window.ANIMALS_ART={animal,sized,part,food,hide,place,wheel:wheelArt,hero,icon,PARTS,animals:Object.keys(AN),foods:Object.keys(FOOD),places:Object.keys(PL)};
})();
