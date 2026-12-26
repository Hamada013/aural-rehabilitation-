'use strict';
/* Lesson 32 · سيران عند النهر — original SVG pictures in the app's style. Food comes from lesson 12 (../12-food/art.js, loaded first). */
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

COL.violet='#9b7fd1';const V=c=>COL[c]||c;

const TH={
 balloon:c=>ln('M40 58q10 8 0 14t2 8',2.2)+p('M40 4q24 0 24 26 0 20-20 26h-8Q16 50 16 30 16 4 40 4z',c)+p('M40 54l7 9H33z',c)+hi('M25 26q2-12 12-13'),
 car:c=>p('M16 36q6-18 16-18h16q10 0 18 18 12 2 12 14v10H2V48q0-10 14-12z',c)+p('M24 35q4-11 10-11h4v11zM43 24h5q6 0 11 11H43z','#cdeefa')+[20,60].map(x=>el(x,60,10,10,D)+el(x,60,4,4,'#c7d0d8')).join('')+p('M70 44h7v7h-7z','#fffdf7'),
 fish:c=>p('M52 40l24-18q-5 18 0 36z',c)+p('M32 20q12-10 22 2z',c)+p('M3 40q22-34 54-6 3 6 0 12-32 28-54-6z',c)+ln('M26 24q8 16 0 32',2.4)+eye(16,36,3.6)+ln('M7 46q4 3 8 0',2),
 cup:c=>ln('M58 28q18-2 16 12-2 12-20 12',11)+ln('M58 28q18-2 16 12-2 12-20 12',5.6,c)+p('M10 18h52q0 44-18 50H28Q10 62 10 18z',c)+`<ellipse cx="36" cy="18" rx="26" ry="5" fill="#fffdf7" ${st}/>`+hi('M20 32q1 14 7 22'),
 star:c=>p('M40 3l11 24 26 3-19 18 5 27-23-13-23 13 5-27L3 30l26-3z',c),
 flower:c=>ln('M40 46v30',4.5,'#3f9a62')+p('M40 68q-16 0-18-14 16 0 18 14z','#6cc08b')+[[0,-17],[16,-5],[10,13],[-10,13],[-16,-5]].map(([a,b])=>el(40+a,28+b,11.500,11.500,c)).join('')+el(40,28,9,9,'#fffdf7')
};

const gs=`<ellipse cx="40" cy="75" rx="26" ry="3.400" fill="${K}" opacity=".1"/>`;
/* ---------- the counting rhyme ---------- */
const R={
 eye:c=>p('M2 42Q40 4 78 42 40 76 2 42z','#fff')+el(40,41,19,19,c)+`<circle cx="40" cy="41" r="9" fill="${K}"/><circle cx="35" cy="35" r="4" fill="#fff"/>`+ln('M14 28L6 18M28 18l-4-11M52 18l4-11M66 28l8-10',3),
 hat:c=>p('M18 46Q18 12 40 12t22 34z',c)+p('M4 48q36-14 72 0 2 12-10 14-26 8-52 0-12-2-10-14z',c)+p('M18 40q22-8 44 0v8q-22-8-44 0z',W),
 cat:c=>p('M14 34L10 4l22 14zM66 34l4-30-22 14z',c)+el(40,44,31,28,c)+eye(28,40,4.4)+eye(52,40,4.4)+p('M35 50h10l-5 6z','#e5646e')+ln('M40 56q-5 8-11 3M40 56q5 8 11 3M16 50L2 46M16 56L2 60M64 50l14-4M64 56l14 4',2.2),
 pomegranate:c=>p('M30 18l-4-14 10 6 4-8 4 8 10-6-4 14z',c)+el(40,46,31,29,c)+p('M48 34q18 2 16 20-10 14-24 8-6-18 8-28z','#fdeef0')+[[48,44],[56,46],[50,54],[58,54]].map(([x,y])=>el(x,y,3.6,4.200,'#e5646e')).join('')+hi('M18 40q2-10 10-14'),
 tree:c=>gs+p('M34 74V46h12v28z','#a87b5a')+p('M40 4q28 0 30 24 2 24-30 24T10 28Q12 4 40 4z',c)
};
const RC={eye:'blue',hat:'red',cat:'orange',pomegranate:'red',tree:'green'};
const BALL=el(40,42,30,30,W)+p('M40 28l13 10-5 15H32l-5-15z',D)+ln('M40 28V13M53 38l14-6M48 53l9 13M32 53l-9 13M27 38l-14-6',2.4);
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;


const APPLE=(c=>p('M40 22q-26-10-32 16 0 36 24 36 4-2 8-2t8 2q24 0 24-36-6-26-32-16z',c)+ln('M40 22q-1-10 6-16',3.4,'#a87b5a')+p('M44 14q10-12 22-6-6 12-22 6z','#6cc08b')+hi('M18 38q3-10 12-11'))('#e5646e'),BOOK=p('M10 14h52q6 0 6 6v50H16q-6 0-6-6z','#e5646e')+p('M16 62h52v8H16q-6 0-6-4t6-4z','#fffdf7')+ln('M24 26h30M24 36h22',3,'#fff');
/* ---------- family members: a head on a body (100×138), sized by age ---------- */
const GREY='#c7d0d8';
const head=(m,x=50,y=42)=>{const glasses=ln(`M${x-13} ${y+1}h6M${x+7} ${y+1}h6M${x-7} ${y+1}q7-4 14 0`,1.600)+`<circle cx="${x-7}" cy="${y+2}" r="5.500" fill="none" ${thin}/><circle cx="${x+7}" cy="${y+2}" r="5.500" fill="none" ${thin}/>`;
 const F={grandpa:face(x,y,0).replace(/#6b4a32/g,'#e8ecef')+glasses+ln(`M${x-7} ${y+12}q7-3 14 0`,3,'#e8ecef'),grandma:el(x,y-21,9,8,GREY)+face(x,y,1).replace(/#3d4650/g,GREY)+glasses,dad:face(x,y,0)+ln(`M${x-6} ${y+8}q6-3 12 0`,3,'#6b4a32'),mum:face(x,y,3),brother:face(x,y,2),sister:face(x,y,1)+el(x-22,y-6,6,9,HAIR[1])+el(x+22,y-6,6,9,HAIR[1])+p(`M${x+10} ${y-20}l8-4v8z`,'#e5646e'),baby:el(x,y,17,16,SK)+ln(`M${x} ${y-16}q4-6 0-8`,2.6,'#d9a441')+eye(x-6,y+2,2.4)+eye(x+6,y+2,2.4)+el(x,y+9,3,2.4,'#f2a7b8')+`<circle cx="${x-11}" cy="${y+7}" r="2.600" fill="#f2a7b8"/><circle cx="${x+11}" cy="${y+7}" r="2.600" fill="#f2a7b8"/>`};
 return F[m];};
const BODY={grandpa:['#8a6a48',1],grandma:['#9b7fd1',1],dad:['#4f9bd9',1],mum:['#e5646e',1],brother:['#6cc08b',.82],sister:['#f6c94c',.82],baby:['#f2a7b8',.72]};
const figure=m=>{const[c,s]=BODY[m];return`<g transform="translate(${50-50*s} ${98-98*s}) scale(${s})">`+p('M14 98q2-28 36-28t36 28z',c)+(m==='grandpa'?ln('M78 70v28',4,'#a87b5a'):'')+head(m)+'</g>';};

/* ---------- shared story pieces: people (full body), Arnoob the toy rabbit, the striped cat, horses, a car ---------- */
const HEAD={sami:'brother',mum:'mum',dad:'dad',girl:'sister',granny:'grandma'};
const SHIRT={sami:'#6cc08b',mum:'#e5646e',dad:'#4f9bd9',girl:'#f6c94c',granny:'#9b7fd1'};
// a standing person, 60 wide × 120 high; arms: 'down' | 'up' | 'out' | 'wave'
const body=(who,arms='down',s=1)=>{const c=SHIRT[who],tall=who==='sami'||who==='girl'?.82:1,A={down:['M18 52L10 82','M42 52l8 30'],up:['M18 52L6 22','M42 52l12-30'],out:['M18 52L0 62','M42 52l18 10'],wave:['M18 52L10 82','M42 52l14-26']}[arms];
 return`<g transform="scale(${s*tall}) translate(0 ${120*(1-tall)/tall*0})">`+ln('M24 92v26M36 92v26',10)+ln('M24 92v26M36 92v26',5.5,who==='mum'||who==='girl'||who==='granny'?'#3d4650':'#4f74a8')+p('M14 46h32l4 50H10z',c)+A.map(d=>ln(d,9)+ln(d,4.5,SK)).join('')+`<g transform="translate(-20 -18) scale(1)">${head(HEAD[who],50,42)}</g>`+'</g>';};
// Cards in the story pages too; the covers (made without cards) keep the drawings.
const RAB=(s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${REAL_IMG('toy-rabbit',48,72,0,0)}</g>`:`<g transform="scale(${s})">`+p('M10 22Q4 0 12 0t8 22zM26 22q-2-22 6-22t6 22z','#fffdf7')+p('M12 6q0 10 2 14M30 6q0 10-2 14','none')+el(24,30,15,14,'#fffdf7')+eye(19,29,2.200)+eye(29,29,2.200)+el(24,35,2.500,2,'#f2a7b8')+p('M12 42h24l3 18H9z','#e5646e')+p('M12 58h10v12H12zM26 58h10v12H26z','#4f9bd9')+'</g>';
const CAT=(s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${REAL_IMG('cat',60,60,0,0)}</g>`:`<g transform="scale(${s})">`+ln('M44 40q14-4 12-22',6)+ln('M44 40q14-4 12-22',3,'#f08a3c')+el(30,44,20,14,'#f08a3c')+ln('M22 34v18M30 32v22M38 34v18',2.400,'#c2621f')+p('M6 18L8 4l8 8zM26 18L24 4l-8 8z','#f08a3c')+el(16,22,12,11,'#f08a3c')+eye(12,21,2)+eye(20,21,2)+el(16,26,2,1.600,'#e5646e')+ln('M4 26l-6-1M28 26l6-1',1.200)+'</g>';
const HORSE=(c='#a87b5a',s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${c==='#8a5a3b'?REAL_IMG('horse',100,94):`<g transform="translate(100 0) scale(-1 1)">${REAL_IMG('pony',100,94)}</g>`}</g>`:`<g transform="scale(${s})">`+ln('M20 56v34M30 58v32M66 58v32M76 56v34',9)+ln('M20 56v34M30 58v32M66 58v32M76 56v34',5,c)+p('M84 46q14 6 12 28',c,'fill="none"')+ln('M84 46q14 6 10 30',6,'#5c3b23')+el(48,48,36,18,c)+p('M16 44Q8 30 6 14q8-14 22-6 4 10-2 28z',c)+p('M4 16q-6 8 0 14 6 2 10-2',c)+ln('M12 8q8 6 16 6M14 16q6 6 14 4',3,'#5c3b23')+p('M16 2l3 8-6-2z',c)+eye(14,14,2.400)+'</g>';
const CAR=(c='#e5646e',s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${REAL_IMG('car',80,72,0,6)}</g>`:`<g transform="scale(${s})">`+(c=>p('M16 36q6-18 16-18h16q10 0 18 18 12 2 12 14v10H2V48q0-10 14-12z',c)+p('M24 35q4-11 10-11h4v11zM43 24h5q6 0 11 11H43z','#cdeefa')+[20,60].map(x=>el(x,60,10,10,D)+el(x,60,4,4,'#c7d0d8')).join('')+p('M70 44h7v7h-7z','#fffdf7'))(c)+'</g>';

Object.assign(HEAD,{salma:'sister'});Object.assign(SHIRT,{salma:'#f2a7b8'});
const F=(id,x,y,w)=>window.FOOD_ART.food(id).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
const OB={
 watermelon:F('watermelon',0,0,80),
 rug:p('M18 34h56l-12 28H6z','#e5646e')+ln('M15 41h56M9 55h56',4,'#f6c94c')+ln('M6 62l-4 4M18 34l-4-4M62 62l-4 4M74 34l-4-4',2),
 grill:ln('M20 56l-6 18M60 56l6 18',4)+p('M12 40h56l-4 16H16z','#3d4650')+el(26,40,5,3,'#f08a3c')+el(40,39,6,3,'#e5646e')+el(54,40,5,3,'#f08a3c')+ln('M12 38h56',2.400,'#9aa7b2')+ln('M30 30q-4-8 2-14M46 30q-4-8 2-16',2,'#9aa7b2'),
 ball:el(40,42,26,26,'#4f9bd9')+p('M40 16q-12 26 0 52M14 42q26-10 52 0','none')+ln('M40 16q-12 26 0 52M14 42q26-10 52 0',2.400,'#fffdf7')+ln('M28 26q4-4 10-5',2,'#fff','opacity=".6"'),
 net:ln('M10 74L40 40',6)+ln('M10 74L40 40',3,'#c98f5b')+el(54,28,20,16,'none')+p('M36 34q10 30 26 26 12-6 8-36','#cdeefa')+ln('M42 40l20 12M50 46l14-18M44 50l22-6',1.400)+el(54,28,20,16,'none'),
 gun:p('M12 30h48l8 6v10H12z','#f6c94c')+p('M22 46h14l-4 22H18z','#f08a3c')+p('M40 22h12v8H40z','#4f9bd9')+ln('M70 40q6-2 10 4',2.400,'#7cc4e6'),
 teapot:p('M18 34h40q4 30-20 34-24-4-20-34z','#6cc08b')+ln('M58 42q12-4 14-14',6)+ln('M58 42q12-4 14-14',3,'#6cc08b')+p('M18 44q-12 0-10 12 2 8 12 4','none')+ln('M18 44q-12 0-10 12 2 8 12 4',3)+p('M28 34q10-12 20 0z','#6cc08b')+el(38,22,4,3,'#6cc08b'),
 basket:p('M10 36h60l-6 34H16z','#c98f5b')+ln('M14 46h52M16 56h48M26 36l3 34M40 36v34M54 36l-3 34',2,'#8a5a3b')+ln('M20 36q20-34 40 0',4),
 car:CAR('#e5646e',1)
};
const obj=id=>svg('-2 -2 84 84',OB[id],'obj-art');
const scene=b=>svg('0 0 160 110',b,'scene-art');
const out=(sky='#cdeefa')=>`<rect width="160" height="110" rx="12" fill="${sky}"/><path d="M0 70h160v28q0 12-12 12H12Q0 110 0 98z" fill="#8fd19e"/>`;
const river=(y=86)=>`<path d="M0 ${y}q40-8 80 0t80 0v${110-y-12}q0 12-12 12H12Q0 110 0 98z" fill="#7cc4e6"/>`+ln(`M14 ${y+10}h16M70 ${y+14}h20M120 ${y+8}h18`,2,'#fff','opacity=".7"');
const tree=(x,y,s=1)=>put(ln('M20 60V30',8,'#8a5a3b')+el(20,24,22,20,'#6cc08b')+el(8,32,12,10,'#6cc08b')+el(32,32,12,10,'#6cc08b'),x,y,s);
const sun=el(140,16,10,10,'#f6c94c');
window.REAL_PICS?.(OB,{watermelon:'watermelon',ball:'ball',teapot:'kettle',car:'car'});
window.REAL_PICS?.(OB,{rug:'picnic-blanket',grill:'grill',net:'net',gun:'water-pistol',basket:'picnic-basket'});
const SC={
 arrive:out()+sun+tree(-4,10,.9)+put(CAR('#e5646e',.7),24,40)+put(body('dad','out'),62,8,.62)+put(body('mum','out'),92,10,.6)+put(body('sami','wave'),122,20,.52),
 stones:out()+sun+river(62)+[14,46,78,110,140].map(x=>el(x,84,13,6,'#c7d0d8')).join('')+put(body('salma','out'),66,22,.5)+put(body('dad','out'),6,8,.52)+put(OB.basket,24,46,.28),
 rug:out()+tree(108,8,1)+put(OB.rug,20,46,.8)+put(body('mum','out'),14,8,.66)+put(body('sami','wave'),84,20,.56),
 grill:out()+sun+put(OB.grill,70,34,.9)+put(body('dad','out'),18,2,.72),
 tea:out()+put(OB.rug,14,44,.9)+put(OB.teapot,70,50,.5)+el(56,84,6,4,'#fffdf7')+el(108,84,6,4,'#fffdf7')+put(body('mum','out'),106,2,.66),
 net:out()+sun+river(64)+put(body('sami','out'),10,2,.66)+put(OB.net,40,30,.9)+put(p('M4 14q14-14 30 0-16 14-30 0z','#f08a3c')+p('M32 14l10-8v16z','#f08a3c')+eye(12,12,2)+ln('M8 10q4-4 10-4',1.600,'#fff','opacity=".6"'),100,78,.9),
 gun:out()+sun+put(body('sami','out'),10,12,.62)+put(OB.gun,30,48,.42)+ln('M64 66q30-30 52-14',3,'#4f9bd9','stroke-dasharray="6 5"')+put(body('dad','up'),104,10,.66),
 ball:out()+sun+put(body('sami','up'),14,10,.62)+put(body('salma','up'),108,14,.56)+put(OB.ball,64,4,.4)+ln('M60 30q20-20 40 0',2,'#9aa7b2','stroke-dasharray="4 4"'),
 melon:out()+put(OB.rug,24,46,.9)+F('watermelon',62,60,36)+put(body('dad','out'),8,4,.64)+put(body('salma','out'),112,18,.52)+put(RAB(.5),96,62),
 home:out('#fbd9a8')+el(30,20,12,12,'#f08a3c')+put(CAR('#e5646e',.8),74,36)+put(body('mum','out'),14,6,.66)+put(OB.rug,30,40,.4)
};
const page=id=>scene(SC[id]);
const who=id=>HEAD[id]?svg(id==='sami'?'6 -6 44 66':'4 -8 56 80',body(id,'wave'),'who-art'):obj(id==='rabbit'?'rabbit':id);
OB.rabbit=put(RAB(1.3),8,0);
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#cdeefa"/><path d="M0 150h300v72q0 28-28 28H28Q0 250 0 222z" fill="#8fd19e"/>`+put(OB.rug,90,140,1.8)+put(body('sami','wave'),30,30,1.3)+F('watermelon',140,130,70)+put(OB.teapot,210,140,.9),'picnic-hero');
const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 story30:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',words30:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',events30:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15l4-4 3 3 3-4 3 5"/>',order30:'<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.PICNIC_ART={obj,who,page,hero,icon,objects:Object.keys(OB),pages:Object.keys(SC)};
})();
