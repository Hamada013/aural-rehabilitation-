'use strict';
/* Lesson 22 · القبّعات والأحذية — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): hats and their owners,
   hiding places (120×90), rhyming words (80×80), shoes in any colour (80×80) and shapes. */
(()=>{
const K='#22445a';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const limb=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const el=(cx,cy,rx,ry,c,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${st} ${x}/>`;
const eye=(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x+1}" cy="${y-1.1}" r="1.1" fill="#fff"/>`;
const nose=(x,y,c=K)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="2.4" fill="${c}"/>`;
const hi=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
const ground0=`<ellipse cx="54" cy="93" rx="38" ry="4" fill="${K}" opacity=".1"/>`;
const legs4=(c,y=70,w=7)=>[40,52,70,82].map((x,i)=>limb(`M${x} ${y}V88`,c,w)).join('');
const smile=(x,y)=>`<path d="M${x} ${y}q4 4 8 1" fill="none" ${thin}/>`;





const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const W='#fffdf7',G='#9aa7b2',D='#3d4650',SK='#f6d1b4',T='#e0b070',GY='#b7c0c8';
const COL={red:'#e5646e',blue:'#4f9bd9',yellow:'#f6c94c',green:'#6cc08b',orange:'#f08a3c'};
/* ---------- sea animals ---------- */

Object.assign(COL,{pink:'#f2a7b8'});

Object.assign(COL,{pink:'#f2a7b8'});
const CC=c=>COL[c]||c,WD='#c98f5b';
/* ---------- hats (80×80) ---------- */
const H={
 chef:p('M20 46Q4 42 6 28 10 14 24 18 30 4 42 8q12-4 16 10 14-2 16 12 0 12-14 16z','#fffdf7')+p('M20 44h40v24H20z','#fffdf7')+ln('M30 50v12M40 50v12M50 50v12',2,'#c7d0d8'),
 fire:p('M16 50Q14 14 40 14t24 36z','#e5646e')+p('M4 52q36-12 72 0 0 12-10 12-26 6-52 0-10 0-10-12z','#e5646e')+p('M30 24q10-6 20 0v14q-4 8-10 10-6-2-10-10z','#f6c94c')+ln('M40 14v-4',5),
 pirate:p('M4 56Q8 24 24 30 30 8 40 8t16 22q16-6 20 26-36-12-72 0z',D)+el(40,30,9,8,'#fff')+`<circle cx="37" cy="29" r="2.400" fill="${K}"/><circle cx="43" cy="29" r="2.400" fill="${K}"/>`+ln('M30 44l20-6M30 38l20 6',4,'#fff'),
 bike:p('M8 52Q8 16 40 16t32 36q-32-10-64 0z','#4f9bd9')+ln('M24 24l-6 22M40 18v26M56 24l6 22',5,'#cdeefa')+ln('M16 52q6 20 24 20t24-20',3.4)+p('M34 68h12v8H34z','#f6c94c'),
 wizard:p('M16 60Q36 34 46 4q4 10 14 12-8 16 4 44z','#6b5bb0')+p('M4 62q36-14 72 0 0 10-36 10T4 62z','#6b5bb0')+[[38,40],[50,52],[46,26]].map(([x,y])=>`<path d="M${x} ${y-6}l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#f6c94c"/>`).join(''),
 farmer:p('M20 46Q20 16 40 16t20 30z','#f6d58a')+p('M2 50q38-14 76 0 0 10-38 10T2 50z','#f6d58a')+p('M20 40q20-8 40 0v8q-20-8-40 0z','#e5646e')+ln('M10 52h10M60 52h10M30 26l4 6M46 26l-4 6',2,'#c98f5b')
};
const hat=id=>svg('-2 -2 84 84',H[id],'hat-art');
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;

const OWN={chef:['#fffdf7',0],fire:['#f08a3c',0],pirate:['#e5646e',3],bike:['#6cc08b',1],wizard:['#6b5bb0',2],farmer:['#4f9bd9',0]};
const owner=(id,on)=>!id?svg('0 -38 100 138',`<rect x="2" y="-36" width="96" height="134" rx="16" fill="#eaf5fb"/>`+p('M12 98q2-28 38-28t38 28z','#b9c6d2')+el(50,45,28,27,'#b9c6d2')+ln('M42 38q2-10 9-10 9 1 8 9-1 5-9 8v6M50 60v.1',6,'#fff'),'owner-art'):svg('0 -38 100 138',`<rect x="2" y="-36" width="96" height="134" rx="16" fill="#eaf5fb"/>`+p('M12 98q2-28 38-28t38 28z',OWN[id][0])+`<g transform="translate(-25 -18) scale(1.500)">${face(50,42,OWN[id][1])}</g>`+(on?put(H[id],14,id==='farmer'||id==='bike'?-28:-34,.9):''),'owner-art');
const tree=(c,extra='')=>p('M56 80V46h10v34z','#a87b5a')+(c?p('M61 8q24 0 26 22 4 24-26 24T35 30Q37 8 61 8z',c):ln('M61 48V16M61 34L44 18M61 34l18-16M61 26l-9-12M61 26l10-12',5,'#a87b5a'))+extra;

const SCN={
 tree:['#8fd19e',x=>p('M52 82V50h14v32z','#a87b5a')+p('M59 24q32 0 34 20 2 18-34 18T25 44q2-20 34-20z','#8fd19e')+put(x,42,-2,.46)],
 bench:['#8fd19e',x=>put(x,42,48,.44)+p('M14 34h92v10H14zM14 18h92v10H14z',WD)+p('M20 44h8v38h-8zM92 44h8v38h-8zM22 28h6v6h-6zM92 28h6v6h-6z','#a87b5a')],
 box:['#f3dfb0',x=>p('M26 48L10 34l22-6 12 14zM94 48l16-14-22-6-12 14z','#e0b98a')+put(x,38,12,.55)+p('M26 46h68v38H26z',WD)+ln('M50 64h20',4)],
 rock:['#8fd19e',x=>put(x,60,20,.6)+p('M14 84q-4-34 24-38 28-6 44 18 12 12 8 20z','#b7c0c8')+ln('M32 58q8-4 14-2M56 68l8-2',2.400)]
};
const place=(q,h)=>svg('0 0 120 90',`<rect width="120" height="90" rx="12" fill="#cdeefa"/><path d="M0 70q30-8 60 0t60 0v8q0 12-12 12H12Q0 90 0 78z" fill="${SCN[q][0]}"/>`+SCN[q][1](h?H[h]:''),'place-art');
/* ---------- rhyming words (80×80) ---------- */
const gs=`<ellipse cx="40" cy="75" rx="26" ry="3.400" fill="${K}" opacity=".1"/>`;
const W2={
 door:p('M16 4h48v70H16z','#e5646e')+ln('M26 14h28v18H26zM26 42h28v22H26z',2)+`<circle cx="57" cy="40" r="3" fill="#f6c94c"/>`,
 book:p('M14 8h46q6 0 6 6v58H20q-6 0-6-6z','#4f9bd9')+p('M20 62h46v10H20q-6 0-6-5t6-5z','#fffdf7')+ln('M26 22h28M26 32h20',3,'#fff'),
 crow:gs+ln('M36 60v12M46 60v12',3.4,'#f08a3c')+p('M62 40q14 8 14 22-18 0-26-8z',D)+p('M16 26q2-16 18-16 14 0 18 14 16 4 14 22-4 16-24 16-22 0-24-22z',D)+p('M18 24L2 30l16 6z','#f08a3c')+`<circle cx="28" cy="24" r="4.500" fill="#fff"/><circle cx="27" cy="24" r="2.200" fill="${K}"/>`+ln('M36 40q14 0 22 8',2.4,'#8f9aa5'),
 fire:gs+ln('M16 72L64 60M64 72L16 60',11)+ln('M16 72L64 60M64 72L16 60',6,'#a87b5a')+p('M40 6q26 24 20 42-4 12-20 12T20 48Q16 34 28 26q2 8 8 8Q30 18 40 6z','#f08a3c')+p('M40 34q12 12 8 18-4 6-8 6t-8-6q-2-8 8-18z','#f6c94c'),
 donkey:p('M22 30Q10 14 14 2q12 4 18 22zM58 30q12-16 8-28-12 4-18 22z','#b7a18d')+p('M20 26q20-12 40 0 4 22-4 40-16 14-32 0-8-18-4-40z','#b7a18d')+el(40,60,17,14,'#f3e6d6')+eye(31,38,3.6)+eye(49,38,3.6)+`<circle cx="34" cy="58" r="2.400" fill="${K}"/><circle cx="46" cy="58" r="2.400" fill="${K}"/>`+ln('M34 66q6 4 12 0',2)+p('M34 22q0-14 6-16 6 2 6 16-6 4-12 0z','#6b4a32'),
 train:p('M28 24h46v36H28z','#e5646e')+p('M44 8h30v20H44z','#4f9bd9')+p('M50 13h18v10H50z','#cdeefa')+p('M6 34h26v26H6z','#e5646e')+p('M12 16h12v18H12z',D)+p('M2 58h74v6H2z',D)+[18,40,62].map(x=>el(x,66,9,9,'#f6c94c')).join(''),
 lemon:p('M8 44q2-26 32-28l8-6 2 8q22 8 22 24t-20 24q-24 8-38-8z','#f6c94c')+p('M50 14q8-12 22-8-4 12-18 12z','#6cc08b')+hi('M22 38q4-10 14-13'),
 olive:ln('M36 8q10 16 4 30',3,'#3f9a62')+p('M38 16q14-12 30-4-12 14-28 10z','#6cc08b')+p('M16 56q0-20 16-20t16 20-16 20-16-20z','#7d9a3f')+p('M42 48q0-18 15-18t15 18-15 18-15-18z','#7d9a3f')+hi('M23 52q2-8 7-9')+hi('M49 44q2-8 6-8'),
 soap:p('M10 40q0-12 12-12h36q12 0 12 12v16q0 12-12 12H22q-12 0-12-12z','#f2a7b8')+p('M22 40h36v16H22z','#f8cdd7')+[[18,20,8],[40,12,6],[58,22,7],[68,10,4]].map(([x,y,r])=>el(x,y,r,r,'#e3f2fb')).join(''),
 tree:gs+p('M34 74V46h12v28z','#a87b5a')+p('M40 4q28 0 30 24 2 24-30 24T10 28Q12 4 40 4z','#6cc08b'),
 cow:p('M14 26Q2 22 4 14q12-2 18 8zM66 26q12-4 10-12-12-2-18 8z','#fffdf7')+p('M20 14Q16 6 22 2q8 4 8 12zM60 14q4-8-2-12-8 4-8 12z','#f6d58a')+p('M18 20q22-14 44 0 4 22-6 40-16 12-32 0-10-18-6-40z','#fffdf7')+p('M44 14q14 0 18 10 0 14-8 16-12-6-10-26z',D)+el(40,60,20,13,'#f2a7b8')+eye(30,34,3.6)+`<circle cx="52" cy="34" r="3.600" fill="#fff"/><circle cx="52" cy="34" r="2.200" fill="${K}"/>`+`<circle cx="33" cy="58" r="2.600" fill="${K}"/><circle cx="47" cy="58" r="2.600" fill="${K}"/>`,
 pen:p('M12 70l4-18L54 10l14 12-38 42z','#4f9bd9')+p('M12 70l4-18 14 12z','#f6d1b4')+`<path d="M12 70l2-8 6 5z" fill="${K}"/>`+p('M48 16l14 12 6-6L54 10z','#f6c94c'),
 flag:ln('M16 6v70',7)+ln('M16 6v70',3,'#a87b5a')+p('M18 8q14-6 26 0t26 0v34q-14 6-26 0t-26 0z','#6cc08b')+p('M36 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','#f6c94c'),
 dog:p('M16 24Q2 30 8 54q10 4 14-8zM64 24q14 6 8 30-10 4-14-8z','#a87b5a')+p('M16 28q2-20 24-20t24 20q4 40-24 42T16 28z','#e0b98a')+el(40,54,15,12,'#fffdf7')+eye(30,36,3.8)+eye(50,36,3.8)+el(40,48,6,4.5,D)+ln('M40 53v5M33 60q7 6 14 0',2.2),
 whale:put(p('M82 48Q80 26 92 20q-2 10 2 14 6-4 8-12 6 18-8 30z','#4f74a8')+p('M2 54Q4 22 46 24t46 24q0 34-44 34Q6 82 2 54z','#5f87bd')+p('M2 54q20 14 56 10-4 16-22 18Q4 78 2 54z',W)+ln('M12 64q8 6 16 8M24 64q8 6 16 8M38 66q4 4 8 6',2)+eye(30,46,3.4)+ln('M44 18Q38 4 28 8M44 18Q50 4 60 8',4,'#4f9bd9')+ln('M44 18v6',4,'#4f9bd9'),-1,6,.76),
 box:gs+p('M8 34h64v38H8z',WD)+p('M4 22h72v14H4z','#e0b98a')+ln('M40 22v50',3),
 cloud:p('M18 60Q2 58 6 44q4-10 14-8 2-18 20-18 16 0 20 14 16-2 16 14 0 14-16 14z','#e3f2fb')+hi('M24 40q4-12 14-13'),
 flower:ln('M40 44v30',4.5,'#3f9a62')+p('M40 64q-16 0-18-14 16 0 18 14z','#6cc08b')+[[0,-15],[14,-5],[9,12],[-9,12],[-14,-5]].map(([a,b])=>el(40+a,30+b,10,10,'#e5646e')).join('')+el(40,30,9,9,'#f6c94c')
};
const word=id=>svg('-2 -2 84 84',W2[id],'word-art');
/* ---------- shoes: one shoe in any colour (80×80, toe right) ---------- */
const SH={
 rain:c=>p('M16 4h26v38q2 10 20 12 14 2 14 14H16z',c)+p('M14 4h30v12H14z',W)+p('M14 66h62v8H14z',D)+[[24,28],[34,36],[24,46],[34,56],[52,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join(''),
 run:c=>p('M8 62V26q12 6 24-6 8 22 34 26 12 2 12 16z',c)+p('M6 60h72v10H6z',W)+ln('M34 28l-9 7M41 37l-9 7',3.4,W)+ln('M14 52q16 2 26-4',3,W),
 home:c=>p('M6 60q-4-18 10-20 30-4 46 4 16 6 14 16z',c)+p('M4 58h74v10H4z',W)+p('M54 40q-2-24 8-26 8 10 2 28zM42 38q-8-20 2-26 10 6 8 26z',W)+eye(60,48,2.6)+`<circle cx="70" cy="54" r="3" fill="#e5646e"/>`,
 swim:c=>p('M6 34q10-10 24-4l8 4 34-18q8 22 4 44L38 52l-8 4Q12 62 6 50z',c)+el(18,42,9,8,D)+ln('M42 40l30-8M42 46l32 4',2.600),
 snow:c=>p('M18 14h28v28q2 10 18 12 14 2 14 14H18z',c)+p('M12 10q4-8 10-4 4-6 10-2 6-4 10 2 8-2 8 6t-8 8H20q-10 0-8-10z',W)+p('M16 64h62v10H16z',D)+ln('M32 30h14M32 40h15',3,W),
 party:c=>p('M10 20q6-4 10 2 10 22 34 26 20 4 22 14H48Q30 46 18 40l-2 30h-7z',c)+p('M44 60h34v6H44z',D)+`<circle cx="58" cy="52" r="5" fill="#f6c94c" ${thin}/>`
};
const shoe=(id,c)=>svg('-2 -2 84 84',SH[id](CC(c||'blue')),'shoe-art');
const pair=(id,c)=>svg('0 0 170 90',`<rect width="170" height="90" rx="18" fill="#fdeedd"/>`+put(SH[id](CC(c||'blue')),88,4,1)+`<g transform="translate(82 4) scale(-1 1)">${SH[id](CC(c||'blue'))}</g>`,'pair-art');
const half=svg('0 0 170 90',`<rect width="170" height="90" rx="18" fill="#fdeedd"/>`+[[10],[90]].map(([x])=>`<rect x="${x}" y="8" width="70" height="74" rx="16" fill="#fff8ee" stroke="#d9a878" stroke-width="1.600" stroke-dasharray="5 5"/>`).join(''),'pair-art');
/* ---------- shapes ---------- */
const SP={circle:c=>el(40,40,32,32,c),square:c=>p('M10 10h60v60H10z',c),triangle:c=>p('M40 6l36 64H4z',c),star:c=>p('M40 3l11 24 26 3-19 18 5 27-23-13-23 13 5-27L3 30l26-3z',c)};
const shape=(id,c)=>svg('-2 -2 84 84',SP[id](CC(c||'yellow')),'shape-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e9f1fb"/>`+put(H.chef,22,20,1)+put(H.wizard,112,14,1.05)+put(H.fire,206,24,.95)+put(SH.rain(COL.yellow),18,140,1.1)+put(SH.run(COL.red),112,144,1.05)+put(SH.party(COL.pink),204,142,1),'hats-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 hat22:'<path d="M7 15q0-10 5-10t5 10M2 16q10-4 20 0-10 5-20 0z"/>',word22:'<path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5"/>',shoe22:'<path d="M4 6v12h17q0-5-6-6-4-1-5-6-3 2-6 0z"/>',box22:'<circle cx="7" cy="7" r="4"/><path d="M13 3h8v8h-8zM7 13l5 8H2zM17 13v8"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',hat:'<path d="M7 15q0-10 5-10t5 10M2 16q10-4 20 0-10 5-20 0z"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(W2,{door:'door-closed',book:'book',crow:'crow',fire:'hot',donkey:'donkey',train:'train',lemon:'lemon',soap:'soap',tree:'tree',cow:'cow',pen:'pen',dog:'dog',whale:'whale',box:'box',cloud:'cloud',flower:'flower'});
window.REAL_PICS?.(H,{chef:'hat-chef',fire:'hat-fire',pirate:'hat-pirate',bike:'hat-bike',wizard:'hat-wizard',farmer:'hat-farmer'});
window.REAL_PICS?.(W2,{olive:'olives',flag:'flag'});
window.HATS_ART={hat,owner,place,word,shoe,pair,half,shape,hero,icon,hats:Object.keys(H),places:Object.keys(SCN),words:Object.keys(W2),shoes:Object.keys(SH),shapes:Object.keys(SP),colours:Object.keys(COL)};
})();
