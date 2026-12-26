'use strict';
/* Lesson 25 · المهن — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): six workers, their workplaces (120×90),
   three tools each (80×80), a child who hammers with hands, feet and head, and a small town. */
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
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;

const H={
 chef:p('M20 46Q4 42 6 28 10 14 24 18 30 4 42 8q12-4 16 10 14-2 16 12 0 12-14 16z','#fffdf7')+p('M20 44h40v24H20z','#fffdf7')+ln('M30 50v12M40 50v12M50 50v12',2,'#c7d0d8'),
 fire:p('M16 50Q14 14 40 14t24 36z','#e5646e')+p('M4 52q36-12 72 0 0 12-10 12-26 6-52 0-10 0-10-12z','#e5646e')+p('M30 24q10-6 20 0v14q-4 8-10 10-6-2-10-10z','#f6c94c')+ln('M40 14v-4',5),
 pirate:p('M4 56Q8 24 24 30 30 8 40 8t16 22q16-6 20 26-36-12-72 0z',D)+el(40,30,9,8,'#fff')+`<circle cx="37" cy="29" r="2.400" fill="${K}"/><circle cx="43" cy="29" r="2.400" fill="${K}"/>`+ln('M30 44l20-6M30 38l20 6',4,'#fff'),
 bike:p('M8 52Q8 16 40 16t32 36q-32-10-64 0z','#4f9bd9')+ln('M24 24l-6 22M40 18v26M56 24l6 22',5,'#cdeefa')+ln('M16 52q6 20 24 20t24-20',3.4)+p('M34 68h12v8H34z','#f6c94c'),
 wizard:p('M16 60Q36 34 46 4q4 10 14 12-8 16 4 44z','#6b5bb0')+p('M4 62q36-14 72 0 0 10-36 10T4 62z','#6b5bb0')+[[38,40],[50,52],[46,26]].map(([x,y])=>`<path d="M${x} ${y-6}l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#f6c94c"/>`).join(''),
 farmer:p('M20 46Q20 16 40 16t20 30z','#f6d58a')+p('M2 50q38-14 76 0 0 10-38 10T2 50z','#f6d58a')+p('M20 40q20-8 40 0v8q-20-8-40 0z','#e5646e')+ln('M10 52h10M60 52h10M30 26l4 6M46 26l-4 6',2,'#c98f5b')
};

const ME='#c7d0d8';
/* ---------- tools (80×80) ---------- */
const TL={
 stetho:ln('M22 10v22q0 18 18 18t18-18V10',6)+ln('M22 10v22q0 18 18 18t18-18V10',3,'#4f9bd9')+ln('M40 50v12',6)+ln('M40 50v12',3,'#4f9bd9')+el(40,68,10,10,ME)+el(22,10,4,4,D)+el(58,10,4,4,D),
 thermo:p('M34 10a6 6 0 0 1 12 0v40a12 12 0 1 1-12 0z','#fffdf7')+el(40,60,8,8,'#e5646e')+p('M38 30h4v26h-4z','#e5646e')+ln('M48 18h5M48 26h5M48 34h5M48 42h5',2),
 bandage:`<g transform="rotate(-35 40 40)">${p('M6 30h68q4 0 4 4v12q0 4-4 4H6q-4 0-4-4V34q0-4 4-4z','#f6d1b4')+p('M28 30h24v20H28z','#fdeee0')+[[34,36],[46,36],[34,44],[46,44],[40,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.600" fill="#c98f5b"/>`).join('')}</g>`,
 book:p('M10 14h52q6 0 6 6v50H16q-6 0-6-6z','#e5646e')+p('M16 62h52v8H16q-6 0-6-4t6-4z','#fffdf7')+ln('M24 26h30M24 36h22',3,'#fff'),
 pencil:`<g transform="rotate(35 40 40)">${p('M32 6h16v54l-8 14-8-14z','#f6c94c')+p('M32 60h16l-8 14z','#f6d1b4')+p('M32 6h16v10H32z','#e5646e')+`<path d="M37 68h6l-3 6z" fill="${K}"/>`}</g>`,
 board:p('M6 10h68v44H6z','#3d6b52')+ln('M16 22q8-6 14 0t14 0M16 36h20',2.6,'#fff')+p('M14 54h10l-6 20h-6zM56 54h10l2 20h-6z','#a87b5a'),
 pan:ln('M48 44L76 30',9)+ln('M48 44L76 30',4.500,'#a87b5a')+el(30,48,26,16,D)+el(30,46,21,11,'#6c7680')+el(26,44,8,4,'#f6c94c'),
 spoon:`<g transform="rotate(30 40 40)">${ln('M40 34v40',8)+ln('M40 34v40',4,WD)+el(40,20,13,17,'#e0b98a')}</g>`,
 pot:p('M10 30h60v32q0 12-12 12H22q-12 0-12-12z','#e5646e')+p('M6 26h68v8H6z','#c7d0d8')+ln('M34 18h12',6)+ln('M2 40h8M70 40h8',6)+ln('M30 12q2-6 0-10M44 12q2-6 0-10',2.4,'#9aa7b2'),
 hose:ln('M14 66Q4 40 30 34t26-20',10)+ln('M14 66Q4 40 30 34t26-20',6,'#e5646e')+p('M50 6h16l6 14H56z',ME)+ln('M72 20l4 6M66 22l2 7M76 14l5 2',2.4,'#4f9bd9'),
 ladder:ln('M24 4v72M56 4v72',6)+ln('M24 4v72M56 4v72',3,'#e5646e')+ln('M24 16h32M24 30h32M24 44h32M24 58h32M24 72h32',5)+ln('M24 16h32M24 30h32M24 44h32M24 58h32M24 72h32',2.4,ME),
 helmet:H.fire? '' : '',
 can:p('M14 34h40v34H14z','#6cc08b')+ln('M54 40l18-14',8)+ln('M54 40l18-14',4,'#6cc08b')+p('M68 22l10-6 2 10z','#6cc08b')+ln('M22 30q12-20 24 0',4)+[[78,34],[80,42],[74,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.400" fill="#7cc4e6"/>`).join(''),
 shovel:gs+ln('M40 8V44',9)+ln('M40 8V44',4.500,WD)+ln('M30 6h20',8)+ln('M30 6h20',4,'#e5646e')+p('M26 40h28v14q-4 14-14 18-10-4-14-18z',ME),
 basket:ln('M14 36Q16 8 40 8t26 28',7)+ln('M14 36Q16 8 40 8t26 28',3,'#e0a878')+el(26,34,8,7,'#fffdf7')+el(42,32,8,7,'#f6e7c8')+el(54,36,7,6,'#fffdf7')+p('M6 36h68l-10 38H16z','#e0a878')+ln('M9 48h62M13 60h54',2),
 scissors:ln('M26 52L54 8M54 52L26 8',10)+ln('M26 52L54 8M54 52L26 8',5,ME)+`<circle cx="22" cy="60" r="11" fill="none" stroke="${K}" stroke-width="9"/><circle cx="22" cy="60" r="11" fill="none" stroke="#e5646e" stroke-width="4.500"/><circle cx="58" cy="60" r="11" fill="none" stroke="${K}" stroke-width="9"/><circle cx="58" cy="60" r="11" fill="none" stroke="#e5646e" stroke-width="4.500"/>`,
 comb:p('M8 30h64v14H8z','#4f9bd9')+ln('M14 44v20M22 44v20M30 44v20M38 44v20M46 44v20M54 44v20M62 44v20M70 44v14',4)+ln('M14 44v20M22 44v20M30 44v20M38 44v20M46 44v20M54 44v20M62 44v20M70 44v14',2,'#4f9bd9'),
 mirror:el(40,32,24,26,'#9aa7b2')+el(40,32,18,20,'#cdeefa')+hi('M30 24q2-8 10-10')+ln('M40 58v18',10)+ln('M40 58v18',5,'#9aa7b2')
};
TL.helmet=H.fire;
const tool=id=>svg('-2 -2 84 84',TL[id],'tool-art');
/* ---------- workers (100×138: one face, clothes and a hat or a tool) ---------- */
const P={
 doctor:['#fffdf7',0,'',ln('M38 82q12 12 24 0',3,'#4f9bd9')+el(50,94,4,4,'#9aa7b2')+p('M46 76h8v26h-8z','#cdeefa')],
 teacher:['#9b7fd1',3,'',put(TL.book,58,68,.42)],
 chef:['#fffdf7',0,H.chef,ln('M40 84h20',3,'#e5646e')],
 fire:['#f08a3c',1,H.fire,ln('M18 92h64',4,'#f6c94c')],
 farmer:['#4f9bd9',2,H.farmer,ln('M38 74v28M62 74v28',4,'#3a6ea5')],
 barber:['#6cc08b',0,'',put(TL.scissors,60,64,.42)+put(TL.comb,8,72,.34)]
};
const worker=id=>{if(!id)return svg('0 -38 100 138',`<rect x="2" y="-36" width="96" height="134" rx="16" fill="#eaf5fb"/>`+p('M12 98q2-28 38-28t38 28z','#b9c6d2')+el(50,45,28,27,'#b9c6d2')+ln('M42 38q2-10 9-10 9 1 8 9-1 5-9 8v6M50 60v.1',6,'#fff'),'worker-art');const[c,k,hat,more]=P[id];
 return svg('0 -38 100 138',`<rect x="2" y="-36" width="96" height="134" rx="16" fill="#eaf5fb"/>`+p('M12 98q2-28 38-28t38 28z',c)+more+`<g transform="translate(-25 -18) scale(1.500)">${face(50,42,k)}</g>`+(hat?put(hat,14,id==='farmer'?-28:-34,.9):''),'worker-art');};
/* ---------- places (120×90) ---------- */
const house=(wall,roof,door,sign)=>`<rect width="120" height="90" rx="12" fill="#cdeefa"/><path d="M0 76h120v2q0 12-12 12H12Q0 90 0 78z" fill="#8fd19e"/>`+p('M16 36h88v42H16z',wall)+p('M8 38L60 8l52 30z',roof)+p('M50 54h20v24H50z',door)+p('M24 46h16v14H24zM80 46h16v14H80z','#cdeefa')+sign;
const PL={
 hospital:house('#fffdf7','#e5646e','#9fd6f2',p('M54 18h12v6h6v12h-6v6H54v-6h-6V24h6z','#e5646e').replace(/M54 18.*?z/,'M55 20h10v6h6v8h-6v6H55v-6h-6v-8h6z')),
 school:house('#f6d58a','#4f9bd9','#a87b5a',ln('M60 8V-2',3)+p('M60 -2h14v8H60z','#e5646e')+`<circle cx="60" cy="27" r="7" fill="#fffdf7" ${st}/>`+ln('M60 23v4l3 2',1.800)),
 restaurant:house('#fdeedd','#f08a3c','#c98f5b',ln('M54 22v14M50 22v6q0 4 4 4M58 22v6q0 4-4 4M66 22v14M66 22q6 2 4 8h-4',2.4)),
 station:house('#e5646e','#3d4650','#c7d0d8',ln('M50 58h20M50 64h20M50 70h20',2)+el(60,26,6,6,'#f6c94c')),
 farm:house('#e5646e','#a33f4b','#fffdf7',ln('M50 54l20 24M70 54L50 78',3,'#e5646e')+el(60,26,7,7,'#fffdf7')),
 barber:house('#fffdf7','#6cc08b','#cdeefa',p('M100 40h8v34h-8z','#fffdf7')+ln('M100 46l8-4M100 54l8-4M100 62l8-4M100 70l8-4',3,'#e5646e')+put(TL.scissors,52,16,.2))
};
const place=(q,w)=>svg('0 0 120 90',PL[q]+(w?`<g transform="translate(70 34) scale(.42)">${P[w]?'':''}</g>`:''),'place-art');
const visit=(q,w)=>svg('0 0 120 90',PL[q]+`<rect x="70" y="30" width="46" height="58" rx="8" fill="#fffffff2" ${thin}/>`+`<g transform="translate(73 46) scale(.4)">${worker(w).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`,'place-art');
/* ---------- the hammering child ---------- */
const ham=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(1.900)">`+ln('M0 0v16',6)+ln('M0 0v16',3,WD)+p('M-8-6h16v8h-16z',ME)+'</g>';
const hammer=(h,f,head)=>svg('4 2 112 126',`<rect width="120" height="130" rx="14" fill="#fdeedd"/><ellipse cx="60" cy="122" rx="40" ry="4" fill="${K}" opacity=".12"/>`+
 ln('M50 86v30M70 86v30',11)+ln('M50 86v30M70 86v30',6,'#4f9bd9')+(f>=1?ham(76,114,-60):'')+(f>=2?ham(44,114,60):'')+p('M44 58h32l4 32H40z','#e5646e')+ln('M46 64L24 84M74 64l22 20',10)+ln('M46 64L24 84M74 64l22 20',5,SK)+(h>=1?ham(98,84,-30):'')+(h>=2?ham(22,84,30):'')+
 `<g transform="translate(10 ${head?-2:2}) scale(1) rotate(${head?-8:0} 50 40)">${face(50,36,0)}</g>`+(head?ln('M84 18q6 6 0 12M90 14q9 10 0 20',2.6,'#f0b04c'):'')+((h+f+(head?1:0))?ln('M10 120l6-4M110 120l-6-4',2.4,'#f0b04c'):''),'hammer-art');
const sleepy=()=>svg('0 0 120 130',`<rect width="120" height="130" rx="14" fill="#2c3b66"/>`+p('M16 84h88v20H16z','#4f9bd9')+p('M10 104h100v8H10z','#a87b5a')+`<g transform="translate(-8 50) scale(.8)">${face(50,36,0).replace(/<circle cx="4[0-9.]+" cy="3[0-9.]+" r="[0-9.]+" fill="#fff"\/>/g,'')}</g>`+ln('M66 40h9l-9 10h9M82 26h7l-7 8h7',3,'#fff'),'hammer-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e7f1f8"/>`+put(PL.hospital,14,128,.95)+put(PL.school,160,128,.95)+`<g transform="translate(40 24) scale(.72)">${worker('chef').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`+`<g transform="translate(186 24) scale(.72)">${worker('fire').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`+put(TL.hammer||'',0,0,1),'jobs-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 work25:'<path d="M3 21V9l9-6 9 6v12zM9 21v-6h6v6"/>',tool25:'<path d="M14 6l4-3 3 3-3 4zM15 9L5 19l-2 2"/>',song24:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',town25:'<path d="M2 21h20M4 21V10h6v11M10 21V5h10v16M13 9h4M13 13h4M6 14h2"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(TL,{thermo:'thermometer',bandage:'plaster',book:'book',pencil:'pen',board:'board',pot:'pot',spoon:'spoon',hose:'hose',ladder:'ladder',shovel:'shovel',basket:'basket-empty',scissors:'scissors',comb:'comb'});
window.REAL_PICS?.(H,{chef:'hat-chef',fire:'hat-fire',pirate:'hat-pirate',bike:'hat-bike',wizard:'hat-wizard',farmer:'hat-farmer'});
window.REAL_PICS?.(TL,{stetho:'stethoscope',pan:'pan',helmet:'hat-fire',can:'watering-can',mirror:'mirror'});
window.JOBS_ART={tool,worker,place,visit,hammer,sleepy,hero,icon,tools:Object.keys(TL),workers:Object.keys(P),places:Object.keys(PL)};
})();
