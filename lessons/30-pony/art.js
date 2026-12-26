'use strict';
/* Lesson 30 · سامي يركب المهر — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): Sami, Mama, Baba, Arnoob the
   toy rabbit, the striped cat, horses, story things (80×80) and the story's pages (160×110). Our own pictures, not the book's. */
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
const HORSE=(c='#a87b5a',s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${c==='#8a5a3b'?REAL_IMG('horse',100,94):`<g transform="translate(100 0) scale(-1 1)">${REAL_IMG('pony',100,94)}</g>`}</g>`:`<g transform="scale(${s})">`+ln('M20 56v34M30 58v32M66 58v32M76 56v34',9)+ln('M20 56v34M30 58v32M66 58v32M76 56v34',5,c)+ln('M84 46q14 6 10 30',6,'#5c3b23')+el(48,48,36,18,c)+p('M16 44Q8 30 6 14q8-14 22-6 4 10-2 28z',c)+p('M4 16q-6 8 0 14 6 2 10-2',c)+ln('M12 8q8 6 16 6M14 16q6 6 14 4',3,'#5c3b23')+p('M16 2l3 8-6-2z',c)+eye(14,14,2.400)+'</g>';
const CAR=(c='#e5646e',s=1)=>window.REAL_IMG?`<g transform="scale(${s})">${REAL_IMG('car',80,72,0,6)}</g>`:`<g transform="scale(${s})">`+(c=>p('M16 36q6-18 16-18h16q10 0 18 18 12 2 12 14v10H2V48q0-10 14-12z',c)+p('M24 35q4-11 10-11h4v11zM43 24h5q6 0 11 11H43z','#cdeefa')+[20,60].map(x=>el(x,60,10,10,D)+el(x,60,4,4,'#c7d0d8')).join('')+p('M70 44h7v7h-7z','#fffdf7'))(c)+'</g>';
const OB={
 carrot:p('M54 26Q40 8 46 2q10 4 12 16 4-14 14-14 4 8-8 18 12-4 14 4-6 10-18 6z','#6cc08b')+p('M36 24q12-8 22 2 8 10 2 22Q40 70 6 76 8 46 36 24z','#f08a3c')+ln('M36 36l10 6M26 48l10 6M20 60l6 4',2),
 brush:p('M14 30h52v14H14z','#c98f5b')+ln('M18 44v14M26 44v14M34 44v14M42 44v14M50 44v14M58 44v14',3,'#5c3b23')+p('M24 22h32v10H24z','#a87b5a'),
 hay:p('M8 34h64v36H8z','#f6d58a')+ln('M14 40l6 24M26 38l-4 26M38 40l6 24M50 38l-4 26M62 40l4 24',2,'#d9a441')+ln('M8 46h64M8 58h64',2.400,'#a87b5a'),
 helmet:p('M10 52Q10 16 40 16t30 36q-30-10-60 0z','#e5646e')+ln('M24 24l-6 22M40 18v26M56 24l6 22',4,'#fff')+ln('M14 52q6 18 26 18t26-18',3),
 saddle:p('M10 44q30-26 60 0l-6 14H16z','#8a5a3b')+p('M30 30q10-8 20 0','#a87b5a')+ln('M36 58v16M44 58v16',3)+el(40,76,6,3,GREY),
 car:CAR('#e5646e',1),pony:HORSE('#d9b48a',.8),horse:HORSE('#8a5a3b',.8),cat:put(CAT(1.4),2,8),rabbit:put(RAB(1.3),8,0)
};
const obj=id=>svg('-2 -2 84 84',OB[id],'obj-art');
const ground=(sky,grass)=>`<rect width="160" height="110" rx="12" fill="${sky}"/><path d="M0 86q40-6 80 0t80 0v12q0 12-12 12H12Q0 110 0 98z" fill="${grass}"/>`;
const fence=ln('M0 74h160M0 62h160',3,'#a87b5a')+[10,40,70,100,130].map(x=>ln(`M${x} 56v30`,4,'#8a5a3b')).join('');
const scene=b=>svg('0 0 160 110',b,'scene-art');

/* ---------- the pony story's pages (160×110) ---------- */
window.REAL_PICS?.(OB,{carrot:'carrot',car:'car'});
window.REAL_PICS?.(OB,{brush:'horse-brush',hay:'hay',helmet:'hat-bike',saddle:'saddle',pony:'pony',horse:'horse',cat:'cat',rabbit:'toy-rabbit'});
const SC={
 hello:ground('#cdeefa','#8fd19e')+put(CAR('#4f9bd9',.55),110,52)+put(body('sami','wave'),40,6,.72)+put(RAB(.66),86,56),
 car:ground('#cdeefa','#c7d0d8')+ln('M0 92h160',2,'#fff')+put(CAR('#4f9bd9',1.3),36,window.REAL_IMG?28:34)+`<g transform="translate(${window.REAL_IMG?'65 57) scale(.26':'70 30) scale(.32'})">${head('brother',50,42)}</g>`+ln('M8 60h18M4 70h20',3,'#9aa7b2'),
 arrive:ground('#cdeefa','#8fd19e')+fence+put(body('dad','wave'),100,2,.72)+put(OB.helmet,74,44,.32)+put(body('sami','out'),40,4,.8)+put(RAB(.62),14,62),
 brush:ground('#f3e6d0','#d9c39a')+put(HORSE('#d9b48a',.95),50,20)+put(body('sami','out'),12,8,.7)+put(OB.brush,34,48,.3)+put(CAT(.7),114,64),
 pony:ground('#cdeefa','#8fd19e')+put(HORSE('#d9b48a',1.12),24,6)+ln('M10 32l-4-6M18 26l-2-6',2,'#f0b04c'),
 ride:ground('#cdeefa','#8fd19e')+fence+put(body('sami','up'),72,16,.56)+put(HORSE('#d9b48a',.95),32,22)+put(body('dad','out'),116,6,.66)+ln('M30 30q-6-6-2-12',2.400,'#f0b04c'),
 carrot:ground('#f3e6d0','#d9c39a')+put(HORSE('#d9b48a',.95),48,20)+put(OB.carrot,30,40,.4)+put(CAT(.62),8,66)+`<g transform="translate(124 40) scale(.5)">${RAB(1)}</g>`+put(OB.hay,112,64,.55),
 hay:ground('#f3e6d0','#d9c39a')+put(body('sami','out'),14,6,.74)+(window.REAL_IMG?put(RAB(1),84,18):'')+(window.REAL_IMG?'':put(p('M86 50q-4-18 2-20t4 20M98 50q2-18 8-18t-2 20','#fffdf7'),0,26))+put(OB.hay,64,36,1),
 big:ground('#cdeefa','#8fd19e')+put(body('dad','out'),82,6,.52)+put(body('sami','up'),64,14,.42)+put(HORSE('#8a5a3b',.95),34,18)+ln('M8 104l6-6M24 104l6-6',3,'#f0b04c'),
 home:ground('#fde9c8','#8fd19e')+put(CAR('#4f9bd9',.7),8,44)+put(body('dad','wave'),104,4,.7)+`<g transform="translate(96 68) scale(.44)">${RAB(1)}</g>`+put(HORSE('#d9b48a',.5),56,56)
};
const who=id=>HEAD[id]?svg(id==='sami'?'6 -6 44 66':'4 -8 56 80',body(id,'wave'),'who-art'):obj(id);
const page=id=>scene(SC[id]);
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e8f4fb"/><path d="M0 200q150-22 300 0v22q0 28-28 28H28q-28 0-28-28z" fill="#8fd19e"/>`+put(body('sami','up'),132,46,1.18)+put(HORSE('#d9b48a',2),48,58)+put(RAB(1.2),232,150),'pony-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 story30:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',words30:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',events30:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15l4-4 3 3 3-4 3 5"/>',order30:'<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.PONY_ART={obj,who,page,hero,icon,objects:Object.keys(OB),pages:Object.keys(SC)};
})();
