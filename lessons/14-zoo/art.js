'use strict';
/* Lesson 14 · حديقة الحيوان — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). Zoo animals 100×100, side
   view facing left; what each one does in the song; coloured cages; things that are not animals. */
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


const G='#9aa7b2',LG='#c7d0d8',T='#e0b070',B='#a8754c',W='#fffdf7',D='#3d4650',Y='#f6c94c',O='#f08a3c',GR='#58ad76',P='#f2a7b8';
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const legs=(c,y=66,w=10,xs=[38,50,72,84])=>xs.map(x=>limb(`M${x} ${y}V86`,c,w)).join('');
/* ---------- animals ---------- */
const AN={
 lion:limb('M82 54Q96 48 92 30',T,4)+el(92,27,6,7,'#8d5a2e')+legs(T,66,9,[44,56,74,84])+el(62,58,28,17,T)+p('M30 14q10-8 16 2 12 0 11 12 9 8 1 16 3 12-9 14-5 10-16 4-10 5-15-4-12-1-11-13-8-8 1-16-2-12 10-13 4-6 12-2z','#8d5a2e')+el(32,38,17,17,T)+el(20,22,0,0,T)+eye(25,34)+eye(39,34)+`<path d="M28 43h8l-4 5z" fill="${K}"/>`+ln('M32 48v3M26 53q6 2 6-2 0 4 6 2',1.8),
 elephant:limb('M88 48Q96 54 94 64',G,3)+legs(G,64,14,[44,56,74,84])+el(62,50,30,24,G)+hi('M54 32q12-5 22 2')+el(30,42,20,20,G)+`<path d="M16 48Q8 60 12 74q2 8 10 6" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M16 48Q8 60 12 74q2 8 10 6" fill="none" stroke="${G}" stroke-width="11" stroke-linecap="round"/><path d="M24 60q-4 10-16 10" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M24 60q-4 10-16 10" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>`+p('M38 24q24-6 24 18 0 18-14 18-12-6-12-20z','#b6c0c9')+eye(24,38),
 giraffe:limb('M84 62Q94 66 92 78',Y,3)+legs(Y,66,6,[46,55,72,80])+limb('M50 58L30 18',Y,14)+el(64,62,22,13,Y)+p('M38 4q10 2 8 12-6 10-18 10L12 28Q4 28 5 20q10-10 22-16z',Y)+limb('M30 8V2',Y,3)+limb('M38 7L40 1',Y,3)+p('M44 10q10-4 10 3-4 5-10 3z',Y)+eye(28,14)+`<g fill="#b5713f"><circle cx="40" cy="32" r="3.500"/><circle cx="45" cy="44" r="3.500"/><circle cx="38" cy="42" r="2.400"/><circle cx="56" cy="58" r="4"/><circle cx="68" cy="56" r="4"/><circle cx="76" cy="62" r="4"/><circle cx="64" cy="68" r="3.500"/></g>`+ln('M9 24q4 1 6-1',1.6),
 monkey:ln('M74 76Q98 74 92 48Q86 34 78 44',8)+ln('M74 76Q98 74 92 48Q86 34 78 44',4,B)+limb('M46 80L34 88',B,9)+limb('M66 82L80 88',B,9)+el(56,66,20,20,B)+el(52,70,11,13,'#f1dcc6')+limb('M40 60L22 74',B,8)+limb('M70 58L80 70',B,8)+el(24,34,8,9,'#f1dcc6')+el(72,34,8,9,'#f1dcc6')+el(48,34,24,22,B)+p('M48 22q8-6 14 2 4 10-2 14-2 14-12 14t-12-14q-6-4-2-14 6-8 14-2z','#f1dcc6')+eye(42,30)+eye(54,30)+ln('M45 39v.1M51 39v.1',3)+ln('M40 44q8 6 16 0',2),
 bear:legs(B,66,13,[40,52,72,82])+el(62,56,30,22,B)+hi('M52 40q12-5 22 1')+el(18,20,8,8,B)+el(42,18,8,8,B)+el(29,38,21,20,B)+el(20,46,12,9,'#e0c3a3')+eye(22,34)+eye(36,34)+nose(14,42)+smile(13,49),
 tiger:limb('M84 54Q98 50 92 30',O,6)+ln('M95 44l-6-2M96 36l-7 1',3)+legs(O,66,10,[42,54,72,82])+el(62,56,29,18,O)+`<g fill="none" stroke="${K}" stroke-width="3.600" stroke-linecap="round"><path d="M54 40v12M64 38v14M74 41v11M84 46v9M58 72V62M70 73V63"/></g>`+el(18,22,8,8,O)+el(44,22,8,8,O)+el(31,40,22,20,O)+p('M31 46q10 0 12 8-6 6-12 6t-12-6q2-8 12-8z',W)+eye(23,36)+eye(39,36)+`<path d="M27 46h8l-4 5z" fill="${K}"/>`+ln('M31 21v7M24 23l2 5M38 23l-2 5M10 40h6M11 46h6M46 40h6M45 46h6',2.6),
 zebra:limb('M86 50Q96 58 92 70',D,4)+legs(W,64,7,[42,53,74,84])+limb('M46 54L34 32',W,18)+el(62,56,27,16,W)+p('M32 10q22 4 22 34-10 0-14-12-8-8-8-22z',D)+p('M20 16q14-6 20 6 2 10-8 16L16 48Q4 50 5 42q4-18 15-26z',W)+p('M5 42q2-6 8-5 6 6 2 11-9 2-10-6z',D)+p('M24 16L24 4l10 10z',W)+eye(22,26)+`<g fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round"><path d="M52 44v14M61 41v18M70 41v18M79 45v14M56 70v-5M68 71v-6M38 38l8-4M40 46l10-3"/></g>`+ln('M38 74h9M49 78h9M70 74h9M80 78h9',3,D),
 camel:limb('M88 50Q96 58 92 68',T,3)+legs(T,62,7,[46,56,76,85])+p('M36 62Q34 40 50 40q4-24 18-24t16 26q10 4 6 18-4 10-26 10-24 2-28-8z',T)+limb('M44 54Q28 62 24 30',T,10)+p('M34 16q6 8 0 16-8 6-20 4-8-2-6-10 8-14 26-10z',T)+p('M33 15q4-9 10-4-1 8-7 9z',T)+eye(24,22)+ln('M10 30q5 2 9-1',1.8)+hi('M62 26q4-5 9-3'),
 crocodile:p('M4 56q4-6 22-6 4-10 14-8 8 0 10 6 18-2 30 4 12 6 18 20-16-2-24 2-4 8-38 8-14 0-18-10Q8 76 4 70z',GR)+p('M44 50l5-8 5 8 5-8 5 8 5-7 5 9 5-6 4 10','#3f8f5c')+limb('M42 78V88H34',GR,7)+limb('M68 78V88H60',GR,7)+p('M4 62h26l-3 5-4-4-3 5-4-5-3 5-4-5-3 4z',W)+eye(34,46)+ln('M8 53v.1',3.4),
 kangaroo:limb('M76 76Q92 90 98 84',T,8)+limb('M66 80L58 88H40',T,9)+p('M44 40q6-10 14 0 2 10 12 14 18 8 14 24-6 12-22 10-18-2-20-22-4-14 2-26z',T)+limb('M46 54L34 62',T,5)+p('M42 66q10-2 16 2 0 14-10 14-8-4-6-16z','#f1dcc6')+el(50,64,5,5,T)+p('M34 14q16 0 18 14 0 12-12 14-16 2-22-6 2-16 16-22z',T)+p('M36 18L32 0q8 2 12 16zM46 18q2-14 8-16 4 10-2 20z',T)+eye(34,26)+nose(20,34)+smile(22,38),
 rhino:limb('M88 50Q96 56 94 64',LG,3)+legs(LG,64,13,[44,56,74,84])+el(62,52,30,22,LG)+hi('M54 36q12-5 22 1')+p('M44 30q14 8 10 26-8 10-22 10L14 72Q4 72 5 62q2-12 12-18 8-14 27-14z',LG)+p('M10 56Q0 44 2 32q10 6 16 16z',W)+p('M20 46q-4-8-2-14 6 4 9 10z',W)+p('M38 32l2-14q10 4 6 18z',LG)+eye(28,48)+ln('M10 66q5 1 8-2M8 60v.1',1.8),
 seal:p('M74 78q14-8 22-4-2 8-10 10 6 4 4 8-10 0-18-8z',G)+p('M28 34q12-4 16 14 4 16 24 22 16 6 14 14-4 6-40 6-18 0-20-12-4-26-2-36z',G)+limb('M40 80L28 88',G,8)+el(28,30,18,17,G)+el(18,36,10,8,'#d8dfe5')+eye(24,26)+nose(10,33)+ln('M16 38l-12-1M16 41l-11 3',1.6)+hi('M38 54q4 10 12 16'),
 flamingo:ln('M54 62V88',7)+ln('M54 62V88',3,P)+ln('M62 62L74 72L62 80',7)+ln('M62 62L74 72L62 80',3,P)+p('M36 54q4-16 24-16 22 2 32 12-6 14-28 16-24 0-28-12z',P)+p('M60 46q18 0 24 8-14 8-24 2z','#ef8f8f')+limb('M42 52Q26 48 34 34Q42 22 32 16',P,8)+el(28,16,11,10,P)+p('M18 14Q6 16 8 28q6 2 8-2 2-4 8-6z',W)+p('M8 28q6 2 8-2l-7-3z',D)+eye(26,13)+ln('M48 89h10',4),
 panda:legs(D,70,12,[36,78])+el(56,64,28,24,W)+limb('M38 58Q28 70 34 78',D,12)+limb('M76 58Q86 70 78 78',D,12)+el(28,16,10,10,D)+el(70,16,10,10,D)+el(49,34,28,25,W)+`<ellipse cx="38" cy="33" rx="7" ry="9" fill="${D}" transform="rotate(20 38 33)"/><ellipse cx="60" cy="33" rx="7" ry="9" fill="${D}" transform="rotate(-20 60 33)"/><circle cx="39" cy="33" r="2.600" fill="#fff"/><circle cx="59" cy="33" r="2.600" fill="#fff"/>`+nose(49,44)+ln('M44 49q5 4 10 0',2)
};
const shade=`<ellipse cx="54" cy="93" rx="38" ry="4" fill="${K}" opacity=".1"/>`;
const body=id=>shade+AN[id];
const animal=id=>svg('-2 -6 108 104',body(id),'animal-art');
/* ---------- not animals (100×100) ---------- */
const OB={
 tree:p('M44 92q4-18 2-38h14q-2 20 4 38z',B)+p('M30 58Q12 52 20 38 14 20 34 18q12-16 32-6 22 0 20 20 10 14-4 24-12 8-22 2-16 8-30 0z','#6cc08b'),
 ball:el(50,54,36,36,'#e5646e')+`<path d="M16 44q34 18 68 0M16 66q34-18 68 0" fill="none" stroke="#fff" stroke-width="6"/>`,
 shoe:p('M12 78V44q12 6 24-6 8 22 36 26 18 2 18 14z','#4f9bd9')+p('M10 76h82v10H10z',W)+ln('M40 46l-8 6M48 54l-8 6',3,'#fff'),
 car:p('M6 72q0-14 14-16l12-20h30l16 20q16 2 16 16z','#e5646e')+p('M38 42h10v14H30zM54 42h6l10 14H54z','#cdeefa')+el(28,74,10,10,D)+el(74,74,10,10,D)
};
const thing=id=>svg('0 0 100 100',shade+OB[id],'thing-art');
/* ---------- the song: what each animal does (160×110) ---------- */
const bg=(g='#8fd0a5')=>`<rect width="160" height="110" rx="10" fill="#cdeefa"/><path d="M0 82q80-10 160 0v28H0z" fill="${g}"/>`;
const at=(id,x,y,s)=>put(AN[id],x,y,s);
const DO={
 monkey:bg()+`<path d="M0 16q80 10 160-4" fill="none" stroke="${K}" stroke-width="12"/><path d="M0 16q80 10 160-4" fill="none" stroke="${B}" stroke-width="7"/><g transform="rotate(180 80 55)">`+at('monkey',30,0,1)+`</g><path d="M36 36q-8 6-4 14M128 60q8 6 2 14" fill="none" ${st}/>`,
 elephant:bg()+at('elephant',44,0,1.05)+`<g fill="#4f9bd9" ${thin}><path d="M46 84q-6-8 0-14 6 6 0 14z"/><path d="M34 74q-6-8 0-14 6 6 0 14z"/><path d="M28 92q-6-8 0-14 6 6 0 14z"/></g>`,
 giraffe:bg()+p('M10 92V50h12v42z',B)+p('M0 52Q-6 26 12 20q16-8 28 4 14 2 12 16-2 12-18 12z','#6cc08b')+at('giraffe',52,10,.98)+p('M44 30q8-6 14 0-6 6-14 0z','#6cc08b'),
 seal:bg('#7cc4e6')+at('seal',42,10,.95)+el(44,12,13,13,'#e5646e')+`<path d="M34 8q10 6 20 0M34 18q10-6 20 0" fill="none" stroke="#fff" stroke-width="3"/>`+ln('M14 92q8-8 16 0M112 98q8-8 16 0',3,'#fff'),
 rhino:bg()+at('rhino',50,2,1.05)+ln('M48 84q-8 0-12 6M42 74q-10 0-14 6M46 94q-8 2-14 8',3,'#fff')+p('M28 92q-8 0-8 6 2 8 12 6 10 2 12-6 0-8-8-8-4-4-8 2z',W),
 kangaroo:bg()+at('kangaroo',34,8,.88)+ln('M50 96q10-6 20 0M84 98q10-6 20 0M30 88q4-12 12-14M112 92q8-4 8-14',3.4)
};
const does=id=>svg('0 0 160 110',DO[id],'does-art');
/* ---------- cages ---------- */
const COL={red:'#e5646e',blue:'#4f9bd9',green:'#6cc08b',yellow:'#f6c94c'};
const SH={circle:'<circle cx="60" cy="60" r="52"',square:'<rect x="8" y="8" width="104" height="104" rx="10"',triangle:'<path d="M60 4L118 112H2z"',star:'<path d="M60 4l17 36 40 5-29 28 7 41-35-20-35 20 7-41L3 45l40-5z"'};
const cage=(s,c='green',inner='')=>svg('0 0 120 120',`${SH[s]} fill="${c==='none'?'#fff':COL[c]}" fill-opacity=".28" stroke="${c==='none'?K:COL[c]}" stroke-width="7" stroke-linejoin="round" stroke-dasharray="14 7"/>`+(inner?put(AN[inner],s==='triangle'?33:30,s==='triangle'?48:34,.56):''),'cage-art');
const ticket=()=>svg('0 0 100 60',p('M4 6h92v14q-8 2-8 10t8 10v14H4V40q8-2 8-10T4 20z','#e5646e')+`<rect x="22" y="14" width="56" height="32" rx="4" fill="#fffdf7" ${thin}/><path d="M50 18l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#f6c94c" ${thin}/>`,'ticket-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e6f5e9"/><path d="M0 196q150-24 300 0v26q0 28-28 28H28q-28 0-28-28z" fill="#8fd0a5"/>`+put(AN.giraffe,180,28,1.15)+put(AN.elephant,10,50,1.25)+put(AN.lion,92,126,1.1)+put(AN.monkey,206,146,.85),'zoo-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 map14:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',path:'<path d="M5 19q8 0 8-6t6-8"/><circle cx="5" cy="19" r="2.500"/><circle cx="19" cy="5" r="2.500"/>',cards:'<rect x="4" y="6" width="10" height="14" rx="2"/><path d="M9 4h9a2 2 0 0 1 2 2v11M9 11v.1M9 15v-1"/>',zoo:'<circle cx="12" cy="13" r="7"/><circle cx="6" cy="6" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M9.500 12v.1M14.500 12v.1M10 16q2 2 4 0"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(AN,{lion:'lion',elephant:'elephant',giraffe:'giraffe',bear:'brown-bear',tiger:'tiger',zebra:'zebra',crocodile:'crocodile',kangaroo:'kangaroo',rhino:'rhino',seal:'seal',flamingo:'flamingo',panda:'panda'},100);
window.REAL_PICS?.(OB,{tree:'tree',ball:'ball',shoe:'shoes',car:'car'},100);
window.REAL_PICS?.(AN,{monkey:'monkey',camel:'camel'},100);
window.ZOO_ART={animal,thing,does,cage,ticket,hero,icon,animals:Object.keys(AN),things:Object.keys(OB),acts:Object.keys(DO),colours:Object.keys(COL),shapes:Object.keys(SH)};
})();
