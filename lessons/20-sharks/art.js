'use strict';
/* Lesson 20 · القرش والحوت — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): sea animals (100×100) and
   their close-ups in the ship's window, the things the shark ate (80×80), craft cards, and the whale we build. */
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

Object.assign(AN,{
 squid:()=>['M40 62Q30 78 36 94','M47 64Q44 80 46 92','M54 64Q58 80 54 92','M60 62Q72 78 64 94'].map(d=>ln(d,9)+ln(d,4.5,'#ef8f8f')).join('')+p('M32 26L14 40l20 6zM68 26l18 14-20 6z','#e5646e')+p('M50 2Q72 24 68 52q-2 16-18 16t-18-16Q28 24 50 2z','#ef8f8f')+el(41,50,6,7,'#fff')+el(59,50,6,7,'#fff')+`<circle cx="41" cy="52" r="3" fill="${K}"/><circle cx="59" cy="52" r="3" fill="${K}"/>`+ln('M45 60q5 4 10 0',2),
 shell:()=>p('M38 82h24l6 12H32z','#f0b04c')+p('M50 88Q8 74 6 40q4-12 14-10 4-14 16-12 8-14 14-14t14 14q12-2 16 12 10-2 14 10-2 34-44 48z','#f6d58a')+ln('M50 86V16M46 84L24 34M54 84l22-50M44 84L12 50M56 84l32-34',2.4)
});
const animal=id=>svg('-4 -4 108 108',AN[id](),'sea-art');
const VIEW={whale:'0 26 56 56',shark:'0 34 46 46',turtle:'34 22 50 50',octopus:'4 50 52 52',crab:'0 0 44 44',dolphin:'0 32 42 42',fish:'56 24 46 46',seahorse:'24 60 44 44'};
// the ship's window: closed, a close-up, or the whole animal
const port=(id,mode)=>{const v=id&&mode==='part'?VIEW[id].split(' ').map(Number):[-14,-14,128,128],k=104/v[2];
 return svg('0 0 160 160',`<rect width="160" height="160" rx="16" fill="#c98f5b"/>`+ln('M4 40h152M4 80h152M4 120h152',2,'#a87b5a')+`<circle cx="80" cy="80" r="68" fill="#a87b5a" ${st}/>`+[[80,20],[122,38],[140,80],[122,122],[80,140],[38,122],[20,80],[38,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#c7d0d8" ${thin}/>`).join('')+
 `<clipPath id="pc20"><circle cx="80" cy="80" r="52"/></clipPath><circle cx="80" cy="80" r="52" fill="${mode==='closed'?'#3f7fa8':'#9fd6f2'}"/>`+(mode==='closed'?ln('M60 62q4-18 22-18 20 2 18 18-2 10-20 18v10M80 108v.1',9,'#fff'):`<g clip-path="url(#pc20)">${put(AN0[id](),28-v[0]*k,28-v[1]*k,k)}</g>`)+`<circle cx="80" cy="80" r="52" fill="none" ${st}/>`,'port-art');};
/* ---------- what the shark ate (80×80) ---------- */
const gs=`<ellipse cx="40" cy="75" rx="26" ry="3.400" fill="${K}" opacity=".1"/>`,WD='#c98f5b',ME='#c7d0d8';
const hand=(x,f)=>put(p('M8 66V40q-10-4-8-14 8-2 10 8V12q0-8 10-8t16 8q6 6 4 18L32 66z',"#e5646e")+p('M5 62h30v12H5z','#f2a7b8'),x,4,f);
const TH={
 hat:gs+p('M16 46Q16 12 40 12t24 34z','#f6c94c')+p('M4 48q36-12 72 0 0 10-8 12-28 8-56 0-8-2-8-12z','#f6c94c')+p('M16 40q24-8 48 0v8q-24-8-48 0z','#e5646e'),
 sweater:p('M28 10q12 8 24 0l14 8 10 40-12 3-6-24v34H22V37l-6 24-12-3 10-40z','#6cc08b')+ln('M22 62h36M28 11q12 9 24 0M22 34h36M22 44h36',2.400),
 trousers:p('M20 8h40l6 66H46l-6-42-6 42H14z','#4f9bd9')+ln('M20 16h40M40 16v14',2.400),
 gloves:hand(2,.92)+`<g transform="translate(80 0) scale(-1 1)">${hand(2,.92)}</g>`,
 hammer:gs+ln('M40 22V70',12)+ln('M40 22V70',6.800,WD)+p('M14 10h40q14 0 16 14-10-6-16-4v6H14z',ME),
 saw:p('M28 30l48-6v22l-4-4-4 6-5-5-5 6-5-5-5 6-5-5-5 6-10-2z',ME)+p('M6 26q12-10 26 2v24q-12 8-24 2-10-12-2-28zM14 34q-4 8 0 12 6 2 10-2v-8q-4-4-10-2z','#e5646e','fill-rule="evenodd"'),
 scissors:ln('M26 52L54 8M54 52L26 8',10)+ln('M26 52L54 8M54 52L26 8',5,ME)+`<circle cx="22" cy="60" r="11" fill="none" stroke="${K}" stroke-width="9"/><circle cx="22" cy="60" r="11" fill="none" stroke="#4f9bd9" stroke-width="4.500"/><circle cx="58" cy="60" r="11" fill="none" stroke="${K}" stroke-width="9"/><circle cx="58" cy="60" r="11" fill="none" stroke="#4f9bd9" stroke-width="4.500"/>`,
 shovel:gs+ln('M40 14V46',9)+ln('M40 14V46',4.500,WD)+ln('M28 8h24',9)+ln('M28 8h24',4.500,'#e5646e')+p('M24 42h32v14q-4 14-16 18-12-4-16-18z',ME),
 table:gs+p('M14 36h8v36h-8zM58 36h8v36h-8z',WD)+p('M4 24h72v14H4z','#e0b98a'),
 chair:gs+p('M20 4h8v68h-8zM52 46h8v26h-8z',WD)+p('M24 8h8v34h-8z','#e0b98a')+p('M18 40h46v10H18z','#e5646e'),
 bed:gs+p('M6 18h8v54H6zM66 40h8v32h-8z',WD)+p('M14 44h52v18H14z','#7cc4e6')+p('M16 34h20v12H16z','#fffdf7')+p('M34 40q18-4 32 2v12H34z','#4f9bd9'),
 wardrobe:gs+p('M14 4h52v66H14z',WD)+p('M20 10h18v48H20zM42 10h18v48H42z','#e0b98a')+`<circle cx="35" cy="36" r="2.200" fill="${K}"/><circle cx="45" cy="36" r="2.200" fill="${K}"/>`+p('M18 70h8v6h-8zM54 70h8v6h-8z',WD)
};
const thing=id=>svg('0 0 80 80',TH[id],'thing-art');
// big shark with a see-through tummy (300×170): the eaten things are drawn inside
const SPOT=[[92,62],[150,62],[206,66]];
const shark=(list=[])=>svg('0 0 320 180',`<rect width="320" height="180" rx="24" fill="#d9f0fb"/>`+p('M130 46Q150 6 190 6q-12 26 4 48z',G)+p('M268 82l46-46q0 32-10 46 10 14 10 46-30-10-46-32z',G)+p('M6 96q40-58 130-58 100 4 142 46-30 64-130 64Q50 148 6 96z',G)+p('M60 128q90 24 170-6-30 26-84 26-54 0-86-20z','#fffdf7')+`<ellipse cx="180" cy="92" rx="94" ry="42" fill="#fffdf7" opacity=".75"/>`+p('M16 108l46 4-8 14-8-10-8 12-8-12-6 8z','#fffdf7')+eye(58,82,6)+list.slice(-3).map((t,i)=>put(TH[t],SPOT[i][0],SPOT[i][1],.72)).join(''),'shark-art');
/* ---------- making a whale ---------- */
const TOOL={cut:put(TH.scissors,0,0,1),glue:p('M26 34h28l6 8v30H20V42z','#fffdf7')+p('M32 20h16v14H32z','#f08a3c')+p('M37 4h6l4 16H33z','#f6c94c')+p('M20 50h40v12H20z','#4f9bd9'),draw:p('M12 68l4-18L54 8l14 12-38 42z','#f6c94c')+p('M12 68l4-18 14 12z','#f6d1b4')+`<path d="M12 68l2-8 6 5z" fill="${K}"/>`+p('M48 14l14 12 6-6L54 8z','#e5646e'),colour:ln('M62 8L38 42',10)+ln('M62 8L38 42',5.500,WD)+p('M40 36l8 7q-4 22-38 30 12-10 12-22 4-14 18-15z','#e5646e'),erase:p('M8 52L44 12l26 22-36 40H20z','#f2a7b8')+p('M8 52l14-15 26 22-14 15H20z','#fffdf7')};
const PART={tail:p('M40 44Q4 46 6 14q22 0 34 18Q52 14 74 14q2 32-34 30zM32 42h16l-2 30H34z','#5f87bd'),eye:el(40,40,26,28,'#fff')+`<circle cx="36" cy="44" r="13" fill="${K}"/><circle cx="31" cy="38" r="4" fill="#fff"/>`,mouth:p('M6 28q34 18 68 0-4 40-34 40T6 28z','#e5646e')+p('M22 54q18-10 36 0-6 12-18 12t-18-12z','#f2a7b8'),fin:p('M18 8q44 10 50 64Q22 66 12 34z','#4f74a8')};
const craft=id=>{const[v,q]=id.split(':');return svg('0 0 80 80',q?`<rect x="2" y="2" width="76" height="76" rx="12" fill="#e4f4ee"/>`+put(PART[q],4,4,.6)+put(TOOL[v],38,36,.5):TOOL[v],'craft-art');};
const PW=`stroke="${K}" stroke-width="3" stroke-dasharray="7 7" fill="#fffdf7" opacity=".8"`;
const build=(s,water)=>svg('0 0 240 180',`<rect width="240" height="180" rx="24" fill="#d9f0fb"/>`+(s.includes('tail')?p('M176 100q30-6 26-48 14 2 16 18 10-10 18-6-2 44-54 60z','#4f74a8'):`<path d="M176 100q30-6 26-48 14 2 16 18 10-10 18-6-2 44-54 60z" ${PW}/>`)+p('M12 104Q16 46 96 48t96 52q-6 58-92 58-84 0-88-54z','#7aa3d6')+p('M14 112q40 26 130 10-4 30-50 34-74 0-80-44z','#fffdf7')+(s.includes('eye')?el(62,86,10,11,'#fff')+`<circle cx="60" cy="88" r="6" fill="${K}"/>`:`<circle cx="62" cy="86" r="10" ${PW}/>`)+(s.includes('mouth')?ln('M22 112q22 18 48 10',5,'#e5646e'):`<path d="M22 112q22 18 48 10" stroke="${K}" stroke-width="3" stroke-dasharray="6 7" fill="none"/>`)+(s.includes('fin')?p('M104 112q10 34 40 42 6-26-10-44z','#4f74a8'):`<path d="M104 112q10 34 40 42 6-26-10-44z" ${PW}/>`)+(water?ln('M96 44Q84 10 62 20M96 44q2-34 0-36M96 44q12-34 34-24',7,'#4f9bd9'):''),'build-art');
const mark=y=>svg('0 0 80 80',`<circle cx="40" cy="40" r="34" fill="${y?'#6cc08b':'#f0b04c'}" ${st}/>`+(y?ln('M24 41l11 12 22-25',8,'#fff'):ln('M28 28l24 24M52 28L28 52',8,'#fff')),'mark-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#cfe9f8"/><path d="M0 214q75-18 150 0t150 0v8q0 28-28 28H28q-28 0-28-28z" fill="#f3dfb0"/>`+put(AN.whale(),20,4,1.4)+put(AN.shark(),132,96,1.5)+put(AN.squid(),200,12,.85)+put(AN.shell(),34,172,.6)+put(AN.fish(),66,136,.5),'sharks-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 shark20:'<path d="M2 15q6-7 13-6l4-5v7l3 8-7-3q-8 4-13-1zM8 13v.1"/>',port20:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',cards20:'<rect x="3" y="6" width="10" height="14" rx="2"/><path d="M9 3h10a2 2 0 0 1 2 2v12"/>',scissors20:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 16L18 3M16 16L6 3"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',fish:'<path d="M3 12q6-9 13-2l5-4v12l-5-4q-7 7-13-2zM8 11v.1"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
const AN0={...AN};window.REAL_PICS?.(AN,{fish:'sea-fish',crab:'crab',dolphin:'dolphin',jelly:'jelly',octopus:'octopus',seahorse:'seahorse',seal:'seal',turtle:'sea-turtle',shark:'shark',star:'starfish',whale:'whale'},100);
window.REAL_PICS?.(TH,{hat:'hat',sweater:'sweater',trousers:'trousers',gloves:'gloves',hammer:'hammer',scissors:'scissors',shovel:'shovel',table:'table',chair:'chair',bed:'bed',wardrobe:'wardrobe'});
window.REAL_PICS?.(TH,{saw:'saw'});
window.REAL_PICS?.(TOOL,{cut:'scissors',glue:'glue',draw:'pen',colour:'paintbrush',erase:'eraser'});
window.SHARKS_ART={animal,port,thing,shark,craft,build,mark,hero,icon,animals:Object.keys(AN),things:Object.keys(TH),views:Object.keys(VIEW),tools:Object.keys(TOOL),parts:Object.keys(PART)};
})();
