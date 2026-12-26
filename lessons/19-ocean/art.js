'use strict';
/* Lesson 19 · البحر — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): sea animals (100×100, facing left),
   true relative sizes, pictures of opposites (80×80), and the fishing story (160×120). */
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
const AN={
 fish:(c='orange')=>p('M66 50l28-20q-6 20 0 40z',COL[c])+p('M40 28q14-12 24 2z',COL[c])+p('M4 50q26-40 66-4 2 4 0 8-40 36-66-4z',COL[c])+p('M28 28q8 22 0 44 6 4 12 4 8-26 0-52-6 0-12 4z',W)+eye(18,44,4)+ln('M8 56q5 3 9 0',2),
 crab:()=>ln('M26 62L8 72M28 72L14 84M74 62L92 72M72 72L86 84',5)+ln('M26 50Q10 46 12 32',10)+ln('M26 50Q10 46 12 32',5,'#e5646e')+ln('M74 50Q90 46 88 32',10)+ln('M74 50Q90 46 88 32',5,'#e5646e')+p('M2 26q0-16 12-18l0 10 10-8q4 16-8 22-10 2-14-6z','#e5646e')+p('M98 26q0-16-12-18l0 10-10-8q-4 16 8 22 10 2 14-6z','#e5646e')+ln('M40 46V34M60 46V34',4)+el(50,62,28,20,'#e5646e')+el(40,32,6,6,'#fff')+el(60,32,6,6,'#fff')+`<circle cx="40" cy="33" r="2.600" fill="${K}"/><circle cx="60" cy="33" r="2.600" fill="${K}"/>`+ln('M42 68q8 6 16 0',2.4),
 dolphin:()=>p('M44 28q4-18 20-20-4 12 2 22z','#4f9bd9')+p('M84 48q4-16 14-20 2 12-2 20 6 8 4 20-12-4-18-12z','#4f9bd9')+p('M2 58q10-4 16-8 16-26 46-18 18 6 26 20-14 18-44 20-24 0-32-8-8 0-12-6z','#7cc4e6')+p('M18 62q30 8 56 0-12 12-34 10-18-2-22-10z',W)+p('M40 68q-4 14-16 18-2-10 4-18z','#4f9bd9')+eye(24,50,3.4)+ln('M6 60q8 2 14-1',2),
 jelly:()=>ln('M30 54Q22 70 32 78T28 96M44 56Q38 72 46 80T42 98M58 56Q64 72 56 80T60 98M72 54Q80 70 70 78T74 96',9)+ln('M30 54Q22 70 32 78T28 96M44 56Q38 72 46 80T42 98M58 56Q64 72 56 80T60 98M72 54Q80 70 70 78T74 96',4.500,'#f2a7b8')+p('M12 54Q12 8 50 8t38 46q-6 8-13 0-6 8-12 0-7 8-13 0-6 8-13 0-6 8-12 0-7 8-13 0z','#f2a7b8')+eye(40,38,3.6)+eye(60,38,3.6)+ln('M44 46q6 5 12 0',2)+hi('M26 30q6-10 16-13'),
 octopus:()=>['M34 60Q14 60 12 78Q12 92 22 88','M42 66Q30 80 34 94','M58 66Q70 80 66 94','M66 60Q86 60 88 78Q88 92 78 88'].map(d=>ln(d,14)+ln(d,9,'#9b7fd1')).join('')+p('M20 44Q18 6 50 6t30 38q2 22-12 26H32q-14-4-12-26z','#9b7fd1')+el(40,42,7,8,'#fff')+el(60,42,7,8,'#fff')+`<circle cx="40" cy="44" r="3.400" fill="${K}"/><circle cx="60" cy="44" r="3.400" fill="${K}"/>`+ln('M42 58q8 6 16 0',2.4),
 seahorse:()=>p('M58 42q16 2 14 18-10 2-16-6z',COL.yellow)+p('M30 30L6 36l1 8 26 2q-2 10 4 18 8 12 2 18-8 4-6-4-10 0-8 10 6 12 20 8 16-8 12-26-6-12 0-24 10-20-4-34-16-10-24 6z','#f0b04c')+p('M34 14l2-12 8 8 8-6 0 10z',COL.yellow)+eye(38,28,3.6)+ln('M48 52l8-2M46 62l9-1M50 72l8 1',2),
 seal:()=>p('M74 78q14-8 22-4-2 8-10 10 6 4 4 8-10 0-18-8z',G)+p('M28 34q12-4 16 14 4 16 24 22 16 6 14 14-4 6-40 6-18 0-20-12-4-26-2-36z',G)+limb('M40 80L28 88',G,8)+el(28,30,18,17,G)+el(18,36,10,8,'#d8dfe5')+eye(24,26)+nose(10,33)+ln('M16 38l-12-1M16 41l-11 3',1.6)+hi('M38 54q4 10 12 16'),
 turtle:()=>p('M34 70q-14 12-26 12 2-14 18-20zM62 70q10 14 22 16 2-14-12-22z','#6cc08b')+p('M30 46q-12-18-24-18 0 14 14 24z','#6cc08b')+el(14,56,13,11,'#6cc08b')+p('M20 60Q24 24 56 24t36 36q-18 16-36 16T20 60z','#a87b5a')+p('M44 36h22l8 14-10 14H46L36 50z','#c98f5b')+ln('M44 36l-8-8M66 36l8-6M74 50h16M36 50H22M46 64l-6 8M64 64l6 8',2)+eye(9,53,2.800)+ln('M5 60q4 2 7 0',1.800),
 shark:()=>p('M44 32Q50 8 66 6q-4 14 2 26z',G)+p('M80 48l18-22q0 16-4 24 4 12 4 24-12-4-20-18z',G)+p('M2 56q20-28 52-26 20 4 32 20-14 24-46 24Q14 74 2 56z',G)+p('M2 56q28 10 74 4-14 14-36 14Q14 74 2 56z',W)+p('M10 58l26 2-5 7-4-5-4 5-4-6-4 4z',W)+p('M46 66q0 14-12 22-4-12 2-22z',G)+eye(24,46,3.400)+ln('M44 44v10M50 45v9',2),
 star:()=>p('M50 4l13 29 33 4-25 21 8 33-29-17-29 17 8-33L4 37l33-4z','#f08a3c')+eye(42,46,3.4)+eye(58,46,3.4)+ln('M42 56q8 7 16 0',2.4)+ln('M50 16v.1M22 42v.1M78 42v.1M34 78v.1M66 78v.1',5,'#c9641f'),
 whale:()=>p('M82 48Q80 26 92 20q-2 10 2 14 6-4 8-12 6 18-8 30z','#4f74a8')+p('M2 54Q4 22 46 24t46 24q0 34-44 34Q6 82 2 54z','#5f87bd')+p('M2 54q20 14 56 10-4 16-22 18Q4 78 2 54z',W)+ln('M12 64q8 6 16 8M24 64q8 6 16 8M38 66q4 4 8 6',2)+eye(30,46,3.4)+ln('M44 18Q38 4 28 8M44 18Q50 4 60 8',4,'#4f9bd9')+ln('M44 18v6',4,'#4f9bd9')
};
const SEA=`<rect x="-4" y="-4" width="108" height="108" rx="16" fill="#d9f0fb"/>`;
const animal=(id,c)=>svg('-4 -4 108 108',AN[id](c),'sea-art');
// true relative sizes, so «أكبر» and «أصغر» can be seen
const SIZE={star:.3,turtle:.42,seal:.55,dolphin:.7,shark:.86,whale:1};
const sized=(id,s)=>{const k=s==='big'?1:s==='small'?.42:SIZE[id];return svg('-8 -8 116 116',`<rect x="-8" y="-8" width="116" height="116" rx="14" fill="#d9f0fb"/><path d="M-8 96h116v12H-8z" fill="#f3dfb0"/>`+put(AN[id](),50-50*k,96-92*k+(k>1?3:0),k),'sized-art');};
const COUNT={1:[[10,12,.8]],2:[[0,0,.52],[46,46,.52]],3:[[0,0,.5],[50,14,.5],[14,54,.5]],4:[[0,0,.48],[52,0,.48],[0,50,.48],[52,50,.48]],5:[[0,0,.42],[56,0,.42],[28,30,.42],[0,58,.42],[56,58,.42]]};
const school=(n,c='orange')=>svg('-4 -4 108 108',SEA+COUNT[n].map(([x,y,s])=>put(AN.fish(c),x,y,s)).join(''),'school-art');
/* ---------- opposites (80×80) ---------- */
const gs=`<ellipse cx="40" cy="75" rx="26" ry="3.400" fill="${K}" opacity=".1"/>`,frame=(c,b)=>`<rect x="3" y="3" width="74" height="74" rx="12" fill="${c}" ${st}/>`+b;
const fruit=(x,y)=>put(p('M40 22q-26-10-30 16 2 34 22 34 4-2 8-2t8 2q20 0 22-34-4-26-30-16z','#e5646e'),x,y,.3);
const mud=(l)=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#8a6a48"/>`).join('');
const spark=ln('M66 10v10M61 15h10M12 60v8M8 64h8',2.600,'#f0b04c');
const shirt=p('M26 14q14 10 28 0l22 12-8 18-10-4v34H22V40l-10 4-8-18z','#7cc4e6'),shoe=p('M8 66V30q12 6 24-6 8 22 34 26 12 2 12 16z','#f2a7b8')+p('M6 64h72v8H6z',W)+ln('M36 34l-8 6M44 42l-8 6',3,W);
const cup=p('M16 16h48l-6 56H22z','#e3f2fb'),basketB=ln('M14 36Q16 6 40 6t26 30',7)+ln('M14 36Q16 6 40 6t26 30',3,'#e0a878'),basketF=p('M6 36h68l-10 38H16z','#e0a878')+ln('M9 48h62M13 60h54M28 36l4 38M52 36l-4 38',2);
const O={
 day:frame('#cdeefa',el(40,36,15,15,'#f6c94c')+ln('M40 10v6M40 56v6M14 36h6M60 36h6M22 18l4 4M54 50l4 4M58 18l-4 4M26 50l-4 4',3.400)),
 night:frame('#2c3b66',p('M50 16a22 22 0 1 0 14 34 18 18 0 0 1-14-34z','#f6c94c')+`<path d="M20 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`),
 hot:gs+ln('M16 72L64 60M64 72L16 60',11)+ln('M16 72L64 60M64 72L16 60',6,'#a87b5a')+p('M40 6q26 24 20 42-4 12-20 12T20 48Q16 34 28 26q2 8 8 8Q30 18 40 6z','#f08a3c')+p('M40 34q12 12 8 18-4 6-8 6t-8-6q-2-8 8-18z','#f6c94c'),
 cold:gs+p('M20 72q-12-6-6-18-4-14 12-18 2-16 14-16t14 16q16 4 12 18 6 12-6 18z','#e3f2fb')+el(40,20,13,13,'#fff')+eye(36,18,2)+eye(44,18,2)+p('M40 22l10 3-10 2z','#f08a3c')+p('M26 32q14 8 28 0l1 7q-15 8-30 0z','#e5646e')+`<circle cx="40" cy="50" r="2.600" fill="${K}"/><circle cx="40" cy="60" r="2.600" fill="${K}"/>`,
 heavy:gs+p('M8 72q-4-30 18-46 24-12 42 10 12 18 8 36z',GY)+ln('M24 42q8-8 18-6M56 54l8-4',2.400),
 light:p('M14 70Q16 20 66 8q4 44-40 50z','#fff')+ln('M10 76Q26 46 58 18M28 50l-2-14M36 40l-1-14M34 46h16M44 34h14',2.200),
 'door:open':p('M14 6h52v68H14z','#3d4650')+p('M14 6L40 16v66L14 74z','#e5646e')+`<circle cx="34" cy="48" r="2.800" fill="#f6c94c"/>`,
 'door:closed':p('M14 6h52v68H14z','#e5646e')+ln('M24 16h32v18H24zM24 44h32v22H24z',2)+`<circle cx="58" cy="42" r="3" fill="#f6c94c"/>`,
 'box:open':gs+p('M10 36L2 20l26-6 12 14zM70 36l8-16-26-6-12 14z','#e0b98a')+p('M10 36h60v36H10z','#c98f5b')+p('M10 36h60l-8-8H18z','#6b4a32'),
 'box:closed':gs+p('M8 34h64v38H8z','#c98f5b')+p('M4 22h72v14H4z','#e0b98a')+ln('M40 22v50',3),
 'cup:full':gs+cup+p('M18 28h44l-5 42H23z','#7cc4e6')+ln('M22 28q6 4 12 0t12 0 12 0',2,'#fff'),
 'cup:empty':gs+cup+hi('M24 24l3 34'),
 'basket:full':gs+basketB+fruit(8,16)+fruit(40,16)+fruit(24,10)+basketF,
 'basket:empty':gs+basketB+p('M6 36q34-14 68 0z','#8a6a48')+basketF,
 'shirt:clean':shirt+spark,'shirt:dirty':shirt+mud([[34,44,7],[48,56,6],[44,32,4],[30,62,4]]),
 'shoe:clean':gs+shoe+spark,'shoe:dirty':gs+shoe+mud([[24,52,7],[46,58,6],[62,62,5],[16,40,4]])
};
const opposite=id=>svg('0 0 80 80',O[id],'opp-art');
/* ---------- the fishing story (160×120) ---------- */
const kidHead=(hair,c)=>el(40,40,24,24,SK)+(hair==='long'?p('M16 44Q10 12 40 12t24 32l4 22H56V36q-14 2-22-8-6 10-10 10v28H12z',c):p('M16 38Q14 12 40 12t24 26q-10-2-14-12-12 8-34 12z',c))+eye(32,42)+eye(48,42)+ln('M33 52q7 6 14 0',2)+`<circle cx="26" cy="50" r="3.600" fill="#f2a7b8"/><circle cx="54" cy="50" r="3.600" fill="#f2a7b8"/>`;
const child=ln('M18 56V74M32 56V74',10)+ln('M18 56V74M32 56V74',5,'#4f9bd9')+p('M11 36q14-8 28 0l3 22H8z','#e5646e')+ln('M11 40L3 54M39 40l8 14',9)+ln('M11 40L3 54M39 40l8 14',5,SK)+put(kidHead('short','#8a5a3b'),3,-6,.55);

const back=`<rect width="160" height="120" rx="12" fill="#cdeefa"/><path d="M0 74q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0v34q0 12-12 12H12q-12 0-12-12z" fill="#7cc4e6"/>`+p('M92 70h68v12H92z','#c98f5b')+p('M102 82h8v38h-8zM142 82h8v38h-8z','#a87b5a');
const boy=put(child,102,-4,1),rod=ln('M110 46L62 8',4,'#a87b5a');
const SC={
 wait:back+boy+rod+ln('M62 8V84',2)+el(62,82,4,5,'#e5646e'),
 catch:back+boy+rod+ln('M62 8V34',2)+put(AN.fish(),34,30,.55)+ln('M40 92q8-6 16 0M66 92q8-6 16 0M52 80l-4-8M72 80l4-8',3,'#fff'),
 bite:`<rect width="160" height="120" rx="12" fill="#fdeef0"/>`+p('M160 30H110q-12 0-12 12l-30 6q-8 4-2 12l32 2q4 22 24 22h38z',SK)+ln('M98 62q10 2 14 10M110 66q10 2 12 10',2.400)+put(AN.fish(),76,26,-.8).replace('scale(-0.8)','scale(-.8 .8)')+ln('M72 24l-6-10M84 22V10M60 34l-10-6',4,'#e5646e'),
 cry:`<rect width="160" height="120" rx="12" fill="#e3f2fb"/>`+put(kidHead('short','#8a5a3b').replace(/<path d="M33 52q7 6 14 0"/,'<path d="M33 56q7-7 14 0"')+`<path d="M28 48q-6 10 0 13 6-3 0-13zM54 48q-6 10 0 13 6-3 0-13z" fill="#7cc4e6" ${thin}/>`,26,-2,1.350),
 free:back+boy+put(AN.fish(),22,64,.6)+ln('M100 40Q80 34 66 56M66 56l0-9M66 56l8-4',4,'#e5646e'),
 heal:`<rect width="160" height="120" rx="12" fill="#e4f4ee"/>`+p('M160 34H104q-14 0-14 12L40 50q-10 4-2 14l52 2q4 24 26 24h44z',SK)+p('M48 46h26v24H48z','#f0d0a8')+`<path d="M56 52h10v12H56z" fill="#fff"/>`+p('M30 22q-10-12-16 0 0 8 16 16 16-8 16-16-6-12-16 0z','#e5646e')
};
const story=id=>svg('0 0 160 120',SC[id],'story-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#d9f0fb"/><path d="M0 214q75-18 150 0t150 0v8q0 28-28 28H28q-28 0-28-28z" fill="#f3dfb0"/>`+put(AN.whale(),16,8,1.45)+put(AN.octopus(),190,44,1)+put(AN.turtle(),40,138,.9)+put(AN.fish(),146,128,.75)+put(AN.star(),222,166,.6)+put(AN.crab(),146,186,.55),'ocean-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 sea19:'<path d="M2 14q3-3 5 0t5 0 5 0 5 0M2 19q3-3 5 0t5 0 5 0 5 0M6 8q4-5 9-1l4-2v5l-4-2q-5 4-9 0z"/>',size19:'<circle cx="5" cy="16" r="2.500"/><circle cx="16" cy="12" r="6.500"/>',rod19:'<path d="M4 21L16 3q3 8 2 13a2.500 2.500 0 0 1-5 0"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',fish:'<path d="M3 12q6-9 13-2l5-4v12l-5-4q-7 7-13-2zM8 11v.1"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(AN,{fish:'sea-fish',crab:'crab',dolphin:'dolphin',jelly:'jelly',octopus:'octopus',seahorse:'seahorse',seal:'seal',turtle:'sea-turtle',shark:'shark',star:'starfish',whale:'whale'},100);
window.REAL_PICS?.(O,{day:'day',night:'night',hot:'hot',cold:'cold',heavy:'heavy',light:'light','door:open':'door-open','door:closed':'door-closed','cup:full':'water-full','cup:empty':'glass','basket:full':'basket-full','basket:empty':'basket-empty','shirt:clean':'shirt-clean','shirt:dirty':'shirt-dirty'});
window.REAL_PICS?.(O,{'box:open':'box-open','box:closed':'box','shoe:clean':'shoe-clean','shoe:dirty':'shoe-dirty'});
window.OCEAN_ART={animal,sized,school,opposite,story,hero,icon,animals:Object.keys(AN),sizes:Object.keys(SIZE),opposites:Object.keys(O),scenes:Object.keys(SC),colours:Object.keys(COL)};
})();
