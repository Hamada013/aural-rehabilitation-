'use strict';
/* Lesson 23 · الألوان — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): things in any colour (80×80),
   the rainbow (200×120), animals doing things in places (120×90), and foods (80×80). */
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
/* ---------- things in any colour ---------- */
const TH={
 balloon:c=>ln('M40 58q10 8 0 14t2 8',2.2)+p('M40 4q24 0 24 26 0 20-20 26h-8Q16 50 16 30 16 4 40 4z',c)+p('M40 54l7 9H33z',c)+hi('M25 26q2-12 12-13'),
 car:c=>p('M16 36q6-18 16-18h16q10 0 18 18 12 2 12 14v10H2V48q0-10 14-12z',c)+p('M24 35q4-11 10-11h4v11zM43 24h5q6 0 11 11H43z','#cdeefa')+[20,60].map(x=>el(x,60,10,10,D)+el(x,60,4,4,'#c7d0d8')).join('')+p('M70 44h7v7h-7z','#fffdf7'),
 fish:c=>p('M52 40l24-18q-5 18 0 36z',c)+p('M32 20q12-10 22 2z',c)+p('M3 40q22-34 54-6 3 6 0 12-32 28-54-6z',c)+ln('M26 24q8 16 0 32',2.4)+eye(16,36,3.6)+ln('M7 46q4 3 8 0',2),
 cup:c=>ln('M58 28q18-2 16 12-2 12-20 12',11)+ln('M58 28q18-2 16 12-2 12-20 12',5.6,c)+p('M10 18h52q0 44-18 50H28Q10 62 10 18z',c)+`<ellipse cx="36" cy="18" rx="26" ry="5" fill="#fffdf7" ${st}/>`+hi('M20 32q1 14 7 22'),
 star:c=>p('M40 3l11 24 26 3-19 18 5 27-23-13-23 13 5-27L3 30l26-3z',c),
 flower:c=>ln('M40 46v30',4.5,'#3f9a62')+p('M40 68q-16 0-18-14 16 0 18 14z','#6cc08b')+[[0,-17],[16,-5],[10,13],[-10,13],[-16,-5]].map(([a,b])=>el(40+a,28+b,11.500,11.500,c)).join('')+el(40,28,9,9,'#fffdf7')
};
const thing=(id,c,z)=>{const k=z==='small'?.46:1;return svg('-3 -3 86 86',put(TH[id](V(c)),40-40*k,40-40*k,k),'thing-art');};
/* ---------- the rainbow ---------- */
const BOW=['red','orange','yellow','green','blue','violet'];
const arc=(r)=>`M${100-r} 106A${r} ${r} 0 0 1 ${100+r} 106`;
const cloud=x=>p(`M${x} 116q-12-1-9-12 3-8 12-6 3-12 16-11 10 1 12 11 12-1 11 9-1 9-10 9z`,'#fffdf7');
const rainbow=(have,done)=>svg('-4 0 208 122',BOW.map((c,i)=>{const r=90-i*11,on=have.includes(c);return`<path d="${arc(r)}" fill="none" stroke="${K}" stroke-width="13.600"/><path d="${arc(r)}" fill="none" stroke="${on?COL[c]:'#fffdf7'}" stroke-width="10" ${''}/>`;}).join('')+(done?cloud(16)+cloud(158):''),'bow-art');
const strip=c=>svg('0 0 80 80',`<path d="M10 22l7-6 8 5 8-6 8 6 8-5 8 5 7-5 6 6v36l-6 6-8-5-8 6-8-6-8 5-8-5-8 6-6-6z" fill="${COL[c]}" ${st}/>`,'strip-art');
/* ---------- colourful sentences: animal + action + place ---------- */
const AN={cat:'#8f9aa5',dog:'#c98f5b',rabbit:'#fffdf7',mouse:'#c7b7d8'};
const ears=(a,c)=>({cat:p('M-22-6L-20-30-6-19zM22-6L20-30 6-19z',c),dog:'',rabbit:p('M-14-14q-8-24 0-30 10 4 8 28zM14-14q8-24 0-30-10 4-8 28z',c),mouse:el(-20,-18,13,13,c)+el(20,-18,13,13,c)+el(-20,-18,7,7,'#f2a7b8')+el(20,-18,7,7,'#f2a7b8')})[a];
const faceA=(a,v)=>{const c=AN[a],E=v==='sleep'?ln('M-13 0q4 4 8 0M5 0q4 4 8 0',2.4):eye(-9,-1,3.4)+eye(9,-1,3.4),M=v==='cry'?ln('M-6 14q6-6 12 0',2.4):v==='eat'?el(0,13,6,6,'#e5646e'):ln('M-6 11q6 5 12 0',2.4);
 return ears(a,c)+el(0,0,24,21,c)+(a==='dog'?p('M-20-12q-14 4-10 26 8 4 12-8zM20-12q14 4 10 26-8 4-12-8z','#8a5a3b'):'')+E+el(0,6,4,3,a==='mouse'?'#f2a7b8':D)+M+(a==='dog'||a==='rabbit'?'':ln('M-14 7l-12-2M-14 10l-12 2M14 7l12-2M14 10l12 2',1.4))+(v==='cry'?`<path d="M-12 5q-7 10 0 13 6-3 0-13zM12 5q-6 10 0 13 7-3 0-13z" fill="#7cc4e6" ${thin}/>`:'');};
const pose=(a,v)=>{const c=AN[a],t=(x,y)=>a==='rabbit'?el(x,y,6,6,c):ln(`M${x} ${y}q16 2 14-18`,9)+ln(`M${x} ${y}q16 2 14-18`,4.5,c);
 if(v==='sleep')return t(86,74)+el(62,72,30,15,c)+`<g transform="translate(40 62)">${faceA(a,v)}</g>`+ln('M70 34h9l-9 9h9M86 18h11l-11 11h11',3,'#4f74a8');
 const dy=v==='jump'?-12:0,body=t(74,72)+el(58,70,19,16,c)+(v==='jump'?ln('M46 80l-10 9M70 80l10 9',9)+ln('M46 80l-10 9M70 80l10 9',4.5,c):el(47,84,8,5,c)+el(69,84,8,5,c));
 return `<g transform="translate(0 ${dy})">${body}<g transform="translate(58 44)">${faceA(a,v)}</g></g>`+(v==='jump'?ln('M30 88h16M70 88h16M24 74v8M94 74v8',3,'#f0b04c'):'')+(v==='eat'?p('M36 72h44l-6 16H42z','#4f9bd9')+p('M38 72q4-10 12-7 6-8 14 0 10-3 14 7z','#f0b04c'):'');};
const BG={
 garden:`<rect width="120" height="90" rx="12" fill="#cdeefa"/><path d="M0 62q30-6 60 0t60 0v16q0 12-12 12H12Q0 90 0 78z" fill="#8fd19e"/>`+p('M98 70V44h8v26z','#a87b5a')+p('M102 10q16 0 16 20 0 16-16 16T86 30q0-20 16-20z','#6cc08b')+[[10,60,'#e5646e'],[22,68,'#f6c94c']].map(([x,y,c])=>ln(`M${x} ${y}v12`,2.4,'#3f9a62')+el(x,y,5,5,c)).join(''),
 kitchen:`<rect width="120" height="90" rx="12" fill="#fdeedd"/><path d="M0 74h120v4q0 12-12 12H12Q0 90 0 78z" fill="#e0b98a"/>`+p('M86 24h32v50H86z','#e3f2fb')+ln('M86 44h32M91 30v8M91 50v10',2.4)+p('M4 46h26v28H4z','#c98f5b')+p('M2 40h30v7H2z','#fffdf7')+p('M8 28h16v12H8z','#e5646e')+ln('M6 28h20',4),
 room:`<rect width="120" height="90" rx="12" fill="#dfe3f7"/><path d="M0 74h120v4q0 12-12 12H12Q0 90 0 78z" fill="#b9a6d8"/>`+p('M6 8h30v30H6z','#2c3b66')+p('M24 14a9 9 0 1 0 5 14 8 8 0 0 1-5-14z','#f6c94c')+p('M88 34h8v44h-8z','#a87b5a')+p('M94 52h26v22H94z','#e5646e')+p('M96 44h14v10H96z','#fffdf7')
};
const scene=(a,v,q)=>svg('0 0 120 90',(q?BG[q]:`<rect width="120" height="90" rx="12" fill="#f4f8fc"/>`)+`<g transform="${q?'translate(14 18) scale(.74)':'translate(10 13) scale(.78)'}">${pose(a,v)}</g>`,'scene-art');
/* ---------- foods ---------- */
const FO={
 apple:c=>p('M40 22q-26-10-32 16 0 36 24 36 4-2 8-2t8 2q24 0 24-36-6-26-32-16z',c)+ln('M40 22q-1-10 6-16',3.4,'#a87b5a')+p('M44 14q10-12 22-6-6 12-22 6z','#6cc08b')+hi('M18 38q3-10 12-11'),
 carrot:()=>p('M54 26Q40 8 46 2q10 4 12 16 4-14 14-14 4 8-8 18 12-4 14 4-6 10-18 6z','#6cc08b')+p('M36 24q12-8 22 2 8 10 2 22Q40 70 6 76 8 46 36 24z','#f08a3c')+ln('M36 36l10 6M26 48l10 6M20 60l6 4',2),
 banana:()=>p('M14 10l8-4 4 6q2 34 46 42l4 8q-20 16-44 4Q6 52 14 10z','#f6c94c')+ln('M20 20q6 34 44 42',2)+p('M13 10l9-5 3 6-10 4z','#8a6a48'),
 cucumber:()=>p('M10 70Q-4 56 16 34T58 8q16-4 18 12-4 16-24 34T10 70z','#6cc08b')+ln('M20 58Q34 42 62 22',2.4,'#3f9a62')+[[24,46],[38,32],[36,54],[54,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#3f9a62"/>`).join(''),
 grape:c=>ln('M40 16V6',4,'#a87b5a')+p('M42 10q12-8 22 0-10 10-22 0z','#6cc08b')+[[22,26],[40,24],[58,26],[30,41],[50,41],[40,56],[40,68]].map(([x,y])=>el(x,y,10,10,c)).join(''),
 pear:c=>ln('M42 14q0-8 6-10',3.4,'#a87b5a')+p('M40 12q14 0 14 18 16 14 14 28-4 18-28 18T12 58q-2-14 14-28 0-18 14-18z',c)+hi('M22 48q2-10 8-14')
};
const FC={apple:'red',carrot:'orange',banana:'yellow',cucumber:'green',grape:'violet',pear:'green'};
const food=(id,c)=>svg('-2 -2 84 84',FO[id](V(c||FC[id])),'food-art');
const PL={2:[[-2,16,.5],[42,16,.5]],3:[[20,-2,.5],[-2,40,.5],[42,40,.5]],4:[[-2,-2,.5],[42,-2,.5],[-2,42,.5],[42,42,.5]]};
const foods=(id,n,c)=>svg('-4 -4 88 88',PL[n].map(([x,y,s])=>put(FO[id](V(c||FC[id])),x,y,s)).join(''),'food-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e6f4fb"/>`+`<g transform="translate(30 10) scale(1.200)">${BOW.map((c,i)=>{const r=90-i*11;return`<path d="${arc(r)}" fill="none" stroke="${K}" stroke-width="13.600"/><path d="${arc(r)}" fill="none" stroke="${COL[c]}" stroke-width="10"/>`;}).join('')}${cloud(6)+cloud(160)}</g>`+put(TH.balloon(COL.red),30,158,1)+put(TH.star(COL.yellow),112,160,.95)+put(TH.fish(COL.blue),200,160,1),'colours-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 bingo23:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 3v18M3 12h18M5 8l2 2 3-4"/>',bow23:'<path d="M2 19a10 10 0 0 1 20 0M6 19a6 6 0 0 1 12 0M10 19a2 2 0 0 1 4 0"/>',say23:'<rect x="2" y="7" width="6" height="10" rx="1.500"/><rect x="9.500" y="7" width="6" height="10" rx="1.500"/><rect x="17" y="7" width="5" height="10" rx="1.500"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
window.COLOURS_ART={thing,rainbow,strip,scene,food,foods,hero,icon,things:Object.keys(TH),bow:BOW,animals:Object.keys(AN),places:Object.keys(BG),foodList:Object.keys(FO)};
})();
