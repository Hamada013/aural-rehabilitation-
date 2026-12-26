'use strict';
/* Lesson 29 · الحكايات الخيالية — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): castle pieces, six story
   characters who can feel things, six animals (the horse, fox and mouse come from lesson 8), what they do, and places. */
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



const GREY='#c7d0d8';

const GOLD='#f6c94c';
/* ---------- castle pieces ---------- */
const PC={triangle:c=>p('M40 8l32 60H8z',c),square:c=>p('M12 12h56v56H12z',c),rectangle:c=>p('M22 6h36v68H22z',c),arch:c=>p('M14 72V40a26 26 0 0 1 52 0v32z',c)};
const piece=(id,c)=>svg('-2 -2 84 84',PC[id](COL[c]||c),'piece-art');
// castle slots: [shape, x, y, scale]
const SLOT={wall:['square',40,62,1.4],left:['rectangle',8,48,1.1],right:['rectangle',132,48,1.1],roofL:['triangle',22,4,.75],roofR:['triangle',146,4,.75],door:['arch',72,104,.7]};
const castle=(have={})=>svg('0 0 200 180',`<rect width="200" height="180" rx="16" fill="#e6f0fb"/><path d="M0 164h200v4q0 12-12 12H12Q0 180 0 168z" fill="#8fd19e"/>`+Object.entries(SLOT).map(([k,[sh,x,y,s]])=>have[k]?put(PC[sh](COL[have[k]]||have[k]),x,y,s):`<g transform="translate(${x} ${y}) scale(${s})"><path d="${PC[sh]('#000').match(/d="([^"]+)"/)[1]}" fill="#ffffff99" stroke="${K}" stroke-width="2.400" stroke-dasharray="6 6"/></g>`).join('')+(have.roofL&&have.roofR&&have.wall?ln('M100 62V34',3)+p('M100 34l18 6-18 6z','#e5646e'):''),'castle-art');
/* ---------- characters, who can feel things ---------- */
const MOUTH={happy:(x,y)=>ln(`M${x-6} ${y+9}q6 6 12 0`,2.400),sad:(x,y)=>ln(`M${x-6} ${y+12}q6-6 12 0`,2.400),scared:(x,y)=>el(x,y+11,4,5,'#3d4650'),angry:(x,y)=>ln(`M${x-6} ${y+11}h12`,2.400)+ln(`M${x-11} ${y-6}l7 3M${x+11} ${y-6}l-7 3`,2.400)};
const mood=(m,x,y,k)=>face(x,y,k).replace(/<path d="M[0-9.]+ [0-9.]+q5 5 10 0"[^>]*>/,'')+MOUTH[m](x,y)+(m==='sad'?`<path d="M${x-9} ${y+6}q-3 6 0 8 3-2 0-8z" fill="#7cc4e6"/>`:'')+(m==='scared'?ln(`M${x+20} ${y-14}l4-4M${x+24} ${y-6}h5`,2,'#4f9bd9'):'');
const CROWN=x=>p(`M${x-16} 26l4-16 8 9 4-12 4 12 8-9 4 16z`,GOLD)+el(x,18,2.4,2.4,'#e5646e');
const CH={
 king:['#e5646e',0,x=>CROWN(x),x=>ln(`M${x-18} 66h36`,3,GOLD)],
 queen:['#9b7fd1',3,x=>CROWN(x),x=>''],
 princess:['#f2a7b8',3,x=>p(`M${x-10} 22l4-8 6 6 6-6 4 8z`,GOLD),x=>''],
 knight:[GREY,0,x=>p(`M${x-20} 40q0-26 20-26t20 26v8h-6v-8q-4-10-14-10t-14 10v8h-6z`,'#9aa7b2')+p(`M${x+4} 12l10-8 2 10z`,'#e5646e'),x=>p(`M${x-10} 70l10 8 10-8v20H${x-10}z`,'#e5646e')],
 fairy:['#7cc4e6',1,x=>`<path d="M${x-30} 60q-20-20 0-34 14 10 10 30zM${x+30} 60q20-20 0-34-14 10-10 30z" fill="#cdeefa" ${thin}/>`+p(`M${x-6} 18l6-8 6 8-6 4z`,GOLD),x=>''],
 wizard:['#6b5bb0',0,x=>put(p('M16 60Q36 34 46 4q4 10 14 12-8 16 4 44z','#6b5bb0')+p('M4 62q36-14 72 0 0 10-36 10T4 62z','#6b5bb0')+[[38,40],[50,52],[46,26]].map(([x,y])=>`<path d="M${x} ${y-6}l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#f6c94c"/>`).join(''),x-23,-10,.58),x=>ln(`M${x-6} 50q6 22 12 0`,6,'#e8ecef')]
};
const person=(id,m='happy',x=50)=>{const[c,k,hat,more]=CH[id];return(id==='fairy'?hat(x):'')+p(`M${x-36} 98q2-28 36-28t36 28z`,c)+more(x)+mood(m,x,42,k)+(id!=='fairy'?hat(x):'');};
const who=(id,m='happy')=>svg('0 -10 100 108',`<rect x="2" y="-8" width="96" height="104" rx="16" fill="#f3ecfb"/>`+person(id,m),'who-art');
/* ---------- animals ---------- */
const AN={
 dragon:p('M78 40q14-6 18 10-8 0-12 6z','#6cc08b')+p('M30 30q-14-24-26-14 8 6 12 20zM62 26q6-24 22-20-8 8-8 22z','#8fd19e')+p('M14 58q0-30 30-30t34 26q0 24-32 24T14 58z','#6cc08b')+p('M22 44l6-10 6 8 6-10 6 10','none')+ln('M30 36l4-6 4 6 4-6 4 6',3,'#f08a3c')+p('M2 50q-2-14 14-16 12 0 14 12-2 14-14 14T2 50z','#6cc08b')+eye(10,44,3)+ln('M0 54h8',2)+ln('M22 76v8M60 76v8',6)+ln('M22 76v8M60 76v8',3,'#6cc08b'),
 frog:el(40,52,30,22,'#6cc08b')+el(24,26,11,11,'#6cc08b')+el(56,26,11,11,'#6cc08b')+eye(24,26,4.2)+eye(56,26,4.2)+ln('M26 56q14 10 28 0',2.600)+el(18,72,10,5,'#5aa576')+el(62,72,10,5,'#5aa576'),
 owl:p('M18 26q-6-20 10-14 12-6 24 0 16-6 10 14 10 30-4 42-12 10-34 10T14 56q-6-18 4-30z','#a87b5a')+el(30,36,11,11,'#fffdf7')+el(52,36,11,11,'#fffdf7')+eye(30,36,4.6)+eye(52,36,4.6)+p('M41 44l-4 8h8z',GOLD)+p('M24 56q17 10 34 0v10q-17 8-34 0z','#e0b98a')
};
const OLD=['horse','fox','mouse'];
const beast=id=>OLD.includes(id)?window.ANIMALS_ART.animal(id):svg('-4 -4 108 96',AN[id],'beast-art');
const inner=id=>OLD.includes(id)?window.ANIMALS_ART.animal(id).replace(/^<svg/,'<svg x="0" y="0" width="100" height="100"'):`<svg x="0" y="0" width="100" height="100" viewBox="-4 -4 108 96">${AN[id]}</svg>`;
/* ---------- doing things (160×110): who + what + animal ---------- */
const DO={
 carry:(w,a)=>`<g transform="translate(4 10)">${person(w)}</g>`+`<g transform="translate(76 26) scale(.56)">${inner(a)}</g>`+ln('M40 96L84 76M66 100l22-18',8)+ln('M40 96L84 76M66 100l22-18',4,SK),
 catch:(w,a)=>`<g transform="translate(4 10)">${person(w)}</g>`+ln('M78 90L104 40',4,'#a87b5a')+`<path d="M98 26q32-6 46 14-6 30-36 30-22-10-10-44z" fill="#fffdf766" stroke="${K}" stroke-width="2"/>`+ln('M102 36l30 26M112 30l20 34M124 28l8 38',1.200,'#9aa7b2')+`<g transform="translate(104 30) scale(.36)">${inner(a)}</g>`,
 chase:(w,a)=>`<g transform="translate(4 10) skewX(-6)">${person(w)}</g>`+ln('M2 40h12M0 54h10M2 68h12',3,'#f0b04c')+`<g transform="translate(96 40) scale(.6)">${inner(a)}</g>`+ln('M150 30h8M152 44h6',3,'#f0b04c'),
 feed:(w,a)=>`<g transform="translate(4 10)">${person(w)}</g>`+p('M76 80h34l-4 16H80z','#4f9bd9')+p('M78 80q4-10 12-8 8-8 18 0z','#f0b04c')+`<g transform="translate(104 34) scale(.56)">${inner(a)}</g>`
};
const doing=(w,v,a)=>svg('0 0 160 110',`<rect width="160" height="110" rx="12" fill="#fdf6e6"/><path d="M0 96h160v2q0 12-12 12H12Q0 110 0 98z" fill="#e0d4b8"/>`+DO[v](w,a),'doing-art');
/* ---------- places (120×90) ---------- */
const PL={
 castle:['#e6f0fb',put(PC.square('#c7d0d8'),36,34,.6)+put(PC.rectangle('#b7c0c8'),18,28,.6)+put(PC.rectangle('#b7c0c8'),66,28,.6)+put(PC.triangle('#4f9bd9'),23,5,.4)+put(PC.triangle('#4f9bd9'),71,5,.4)+put(PC.arch('#8a6a48'),50,58,.25)],
 forest:['#e4f4ee',[[10,30],[40,20],[70,32],[92,22]].map(([x,y])=>p(`M${x+12} ${y}l16 30h-8l10 20H${x-6}l10-20h-8z`,'#3f9a62')+p(`M${x+9} ${y+50}h6v12h-6z`,'#a87b5a')).join('')],
 mountain:['#cdeefa',p('M0 82L40 20l26 40 18-24 36 46z','#9aa7b2')+p('M40 20l10 16-6-2-4 6-4-6-6 2z','#fff')],
 cave:['#e7ebef',p('M4 84q0-60 56-60t56 60z','#9aa7b2')+p('M34 84q0-34 26-34t26 34z','#3d4650')],
 lake:['#cdeefa',`<ellipse cx="60" cy="62" rx="52" ry="18" fill="#7cc4e6" ${st}/>`+ln('M30 60q6-4 12 0M66 66q6-4 12 0',2,'#fff')+p('M10 44h4v14h-4z','#3f9a62')],
 bridge:['#cdeefa',`<path d="M0 66q30-10 60 0t60 0v24H0z" fill="#7cc4e6"/>`+p('M6 60q54-34 108 0v8q-54-30-108 0z','#a87b5a')+ln('M20 52v-10M40 44V32M60 40V28M80 44V32M100 52v-10',3,'#8a6a48')]
};
const place=(q,w,m)=>svg('0 0 120 90',`<rect width="120" height="90" rx="12" fill="${PL[q][0]}"/><path d="M0 82h120v-2" fill="none"/>`+PL[q][1]+(w?`<g transform="translate(68 40) scale(.5)">${person(w,m||'happy')}</g>`:''),'place-art');
const feel=(w,m)=>svg('0 -10 100 108',`<rect x="2" y="-8" width="96" height="104" rx="16" fill="#fdf3e6"/>`+person(w,m),'who-art');
const cube=(front)=>svg('0 0 120 120',`<path d="M60 8l46 24v52l-46 28-46-28V32z" fill="#fffdf7" ${st}/>`+ln('M14 32l46 26 46-26M60 58v54',2.6)+(front?'':ln('M48 30q6-10 12 0 0 6-6 8v4M54 48v.1',4,'#9b7fd1')),'cube-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#efe8fb"/><path d="M0 214q75-18 150 0t150 0v8q0 28-28 28H28q-28 0-28-28z" fill="#8fd19e"/>`+put(PC.square('#c7d0d8'),104,104,1.15)+put(PC.rectangle('#b7c0c8'),60,92,1.1)+put(PC.rectangle('#b7c0c8'),188,92,1.1)+put(PC.triangle('#4f9bd9'),74,47,.75)+put(PC.triangle('#4f9bd9'),202,47,.75)+put(PC.arch('#8a6a48'),134,164,.45)+ln('M150 104V70',3)+p('M150 70l20 6-20 6z','#e5646e')+`<g transform="translate(8 128) scale(.8)">${AN.dragon}</g>`+`<g transform="translate(212 136) scale(.9)">${person('princess')}</g>`,'tales-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 castle29:'<path d="M3 21V8h3V5h3v3h6V5h3v3h3v13zM10 21v-5h4v5"/>',cube29:'<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',act29:'<path d="M5 20l5-8 4 3 5-9M15 6h4v4"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(AN,{frog:'frog',owl:'owl'},100,92);
window.REAL_PICS?.(AN,{dragon:'dragon'},100,92);
window.TALES_ART={piece,castle,who,beast,doing,place,feel,cube,hero,icon,pieces:Object.keys(PC),slots:Object.keys(SLOT),slotShape:Object.fromEntries(Object.entries(SLOT).map(([k,v])=>[k,v[0]])),people:Object.keys(CH),animals:[...Object.keys(AN),...OLD],verbs:Object.keys(DO),places:Object.keys(PL),moods:Object.keys(MOUTH)};
})();
