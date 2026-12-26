'use strict';
/* Lesson 27 · عائلتي — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): seven family members, a family tree,
   a baby who feels different things and what we give them (80×80), things people hold, and a hand of finger faces. */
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
const figure=m=>{if(window.REAL_IMG)return window.REAL_IMG(m,96,96,2,2);const[c,s]=BODY[m];return`<g transform="translate(${50-50*s} ${98-98*s}) scale(${s})">`+p('M14 98q2-28 36-28t36 28z',c)+(m==='grandpa'?ln('M78 70v28',4,'#a87b5a'):'')+head(m)+'</g>';};
const person=m=>svg('0 -6 100 104',`<rect x="2" y="-4" width="96" height="100" rx="16" fill="#eaf5fb"/>`+figure(m),'person-art');
const tree=(spots={})=>svg('0 0 220 200',`<rect width="220" height="200" rx="18" fill="#e4f4ee"/>`+p('M98 200V110h24v90z','#a87b5a')+ln('M110 130L60 96M110 130l50-34M110 160L50 140M110 160l60-20',8,'#a87b5a')+p('M110 6q90 0 96 60 4 50-96 60T14 66Q20 6 110 6z','#8fd19e')+
 Object.entries({top0:[54,8],top1:[112,8],mid0:[54,68],mid1:[112,68],bot0:[26,128],bot1:[84,128],bot2:[142,128]}).map(([k,[x,y]])=>spots[k]?`<g transform="translate(${x} ${y-8}) scale(.56)">${figure(spots[k])}</g>`:`<circle cx="${x+28}" cy="${y+28}" r="22" fill="#ffffffaa" stroke="${K}" stroke-width="2.400" stroke-dasharray="6 6"/>`).join(''),'tree-art');
/* ---------- the baby and baby things ---------- */
const MOOD={happy:ln('M42 64q8 8 16 0',3),hungry:el(50,66,6,5,'#e5646e'),sleepy:ln('M42 66h16',3),cry:ln('M42 68q8-7 16 0',3),dirty:ln('M42 66q8 4 16 0',3),cold:ln('M42 66l4-3 4 3 4-3 4 3',2.400)};
const baby=mood=>svg('0 0 100 100',`<rect width="100" height="100" rx="16" fill="#fdeef3"/>`+p('M16 100q4-30 34-30t34 30z','#f2a7b8')+el(50,50,26,25,SK)+ln('M50 25q6-8 0-12',3,'#d9a441')+(mood==='sleepy'?ln('M36 50q4 4 8 0M56 50q4 4 8 0',2.400):eye(41,50,3)+eye(59,50,3))+MOOD[mood]+`<circle cx="33" cy="60" r="4" fill="#f2a7b8"/><circle cx="67" cy="60" r="4" fill="#f2a7b8"/>`+(mood==='cry'?`<path d="M38 56q-5 9 0 11 5-2 0-11zM62 56q-5 9 0 11 5-2 0-11z" fill="#7cc4e6" ${thin}/>`:'')+(mood==='dirty'?[[30,36],[66,40],[44,74]].map(([x,y])=>el(x,y,4,3,'#8a6a48')).join(''):'')+(mood==='cold'?ln('M8 20l6 6M14 20l-6 6M86 14l6 6M92 14l-6 6',2.400,'#4f9bd9'):'')+(mood==='sleepy'?ln('M72 22h8l-8 8h8',2.400,'#4f74a8'):''),'baby-art');
const BI={bottle:p('M30 26h20v44q0 6-6 6h-8q-6 0-6-6z','#fffdf7')+p('M32 44h16v26q0 4-4 4h-8q-4 0-4-4z','#fffdf7')+p('M32 48h16v22q0 4-4 4h-8q-4 0-4-4z','#f6f1e4')+p('M28 20h24v8H28z','#7cc4e6')+p('M34 6q6-6 12 0v14H34z','#f6c94c')+ln('M36 40h6M36 52h6M36 64h6',2),
 bib:p('M20 20q20 18 40 0 10 14 6 34-4 22-26 22T14 54q-4-20 6-34z','#7cc4e6')+el(40,22,10,8,'#fff')+el(40,52,8,8,'#f6c94c'),
 nappy:p('M8 24h64q-2 30-14 40-8 8-18 8t-18-8Q10 54 8 24z','#fffdf7')+p('M6 22h12v10H6zM62 22h12v10H62z','#7cc4e6')+ln('M30 50q10 6 20 0',2,'#c7d0d8'),
 cot:p('M8 22h8v54H8zM64 22h8v54h-8z','#a87b5a')+p('M14 58h52v10H14z','#c98f5b')+ln('M22 30v28M32 30v28M42 30v28M52 30v28M16 30h48',3,'#c98f5b')+p('M18 48q20-8 42 2v8H18z','#f2a7b8'),
 rattle:ln('M48 46l20 24',8)+ln('M48 46l20 24',4,'#f6c94c')+el(36,32,22,22,'#e5646e')+el(36,32,13,13,'#f2a7b8')+[[24,24],[44,20],[30,44]].map(([x,y])=>el(x,y,3,3,'#fff')).join(''),
 bath:p('M6 34h68q0 26-14 34H20Q6 60 6 34z','#7cc4e6')+p('M10 34q30-8 60 0',W)+[[20,26],[34,22],[52,24],[62,28]].map(([x,y],i)=>el(x,y,5,5,'#fff')).join('')+p('M18 66l-4 8M62 66l4 8',D),
 blanket:p('M10 16h60l-4 52H14z','#9b7fd1')+ln('M14 30h52M14 44h52M14 58h52',2.400,'#b9a6e2')+ln('M30 16v52M50 16v52',2.400,'#b9a6e2'),
 pram:p('M14 20q0 30 30 30h26V34q0-22-26-22z','#4f9bd9')+p('M14 20q14 0 30 14V12q-20-2-30 8z','#2f78b7')+ln('M70 34l8-12',4)+[24,62].map(x=>el(x,68,9,9,D)+el(x,68,3,3,GREY)).join('')+ln('M24 50l2 10M62 50l-2 10',3)};
const thing=id=>svg('-2 -2 84 84',BI[id],'thing-art');
/* ---------- things people hold ---------- */
const HD={ball:BALL,book:BOOK,apple:APPLE,flower:TH.flower('#f2a7b8'),cup:TH.cup('#6cc08b'),balloon:TH.balloon('#f6c94c')};
const holds=(m,items)=>svg('0 -6 100 140',`<rect x="2" y="-4" width="96" height="136" rx="16" fill="#eaf5fb"/>`+`<g transform="translate(0 32)">${figure(m)}</g>`+items.map((x,i)=>put(HD[x],(items.length===1?32:items.length===2?10+i*46:4+i*31),2,items.length===1?.42:items.length===2?.4:.36)).join(''),'holds-art');
const hold=x=>svg('-2 -2 84 84',HD[x],'hold-art');
/* ---------- the finger family: a hand with five faces ---------- */
const FING=['dad','mum','brother','sister','baby'];
const hand=(show=[])=>svg('0 0 160 160',`<rect width="160" height="160" rx="16" fill="#fdeedd"/>`+p('M20 104q0-14 14-16h96q12 2 12 16v20q-4 30-60 32-60-2-62-32z',SK)+
 FING.map((m,i)=>{const x=[30,58,86,114,140][i],top=[70,22,14,22,46][i],w=i===4?20:24;return p(`M${x-w/2} 110V${top+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0V110z`,SK)+(show.includes(m)?`<g transform="translate(${x-31} ${top-10}) scale(.62)">${el(50,42,26,26,'#fffdf7')+head(m,50,42)}</g>`:el(x,top+8,w/4,w/5,'#f6c0a0'));}).join(''),'hand-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fdf0e6"/>`+['grandpa','grandma','dad','mum','sister','baby'].map((m,i)=>`<g transform="translate(${[18,108,198,18,108,198][i]} ${i<3?16:128}) scale(.86)">${figure(m)}</g>`).join(''),'family-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 tree27:'<path d="M12 22v-8M12 14L7 9M12 14l5-5M12 3a6 6 0 0 0-6 6 4 4 0 0 0 4 4h4a4 4 0 0 0 4-4 6 6 0 0 0-6-6z"/>',baby27:'<circle cx="12" cy="9" r="5"/><path d="M5 21q1-7 7-7t7 7M12 4q2-2 3 0"/>',who27:'<circle cx="8" cy="8" r="4"/><path d="M2 20q0-7 6-7M14 10h7v10h-7z"/>',hand27:'<path d="M7 21v-9M7 12V5a1.500 1.500 0 0 1 3 0v6V3a1.500 1.500 0 0 1 3 0v8V4a1.500 1.500 0 0 1 3 0v8V7a1.500 1.500 0 0 1 3 0v8q0 6-6 6H9q-2 0-2-2"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(BI,{nappy:'nappy',bath:'bath',blanket:'blanket',pram:'pram'});
window.REAL_PICS?.(HD,{ball:'ball',book:'book',apple:'apple',flower:'flower',cup:'glass',balloon:'balloon'});
window.REAL_PICS?.(BI,{bottle:'bottle',bib:'bib',cot:'cot',rattle:'rattle'});
window.FAMILY_ART={person,tree,baby,thing,holds,hold,hand,hero,icon,members:Object.keys(BODY),moods:Object.keys(MOOD),things:Object.keys(BI),held:Object.keys(HD),fingers:FING};
})();
