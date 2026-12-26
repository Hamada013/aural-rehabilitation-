'use strict';
/* Lesson 26 · رجال الإطفاء — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): a fire engine built from parts,
   the fire station's rooms, children (standing, kneeling, in a wheelchair), little firefighters, and equipment (80×80). */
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

/* ---------- the fire engine (200×120), parts drawn or shown as a dashed outline ---------- */
const DASH=`fill="#fffdf7" stroke="${K}" stroke-width="2.4" stroke-dasharray="6 6"`;
const PT={
 window:[p('M134 40h28l14 22h-42z','#cdeefa'),`<path d="M134 40h28l14 22h-42z" ${DASH}/>`],
 door:[p('M132 66h40v24h-40z','#e5646e')+ln('M138 76h8',3),`<path d="M132 66h40v24h-40z" ${DASH}/>`],
 wheel:[[48,152].map(x=>el(x,98,15,15,D)+el(x,98,6,6,ME)).join(''),[48,152].map(x=>`<circle cx="${x}" cy="98" r="15" ${DASH}/>`).join('')],
 ladder:[ln('M24 30L118 20M24 40L118 30',5)+ln('M24 30L118 20M24 40L118 30',2.6,ME)+[36,52,68,84,100].map(x=>ln(`M${x} ${29-(x-24)/9.4}v10`,3)).join(''),`<path d="M24 28L118 18v14L24 42z" ${DASH}/>`],
 siren:[p('M120 30q0-12 10-12t10 12z','#4f9bd9')+ln('M114 14l-4-4M130 10V4M146 14l4-4',3,'#4f9bd9'),`<path d="M120 30q0-12 10-12t10 12z" ${DASH}/>`],
 hose:[el(86,72,14,14,'#e5646e')+el(86,72,7,7,'#c94b55')+ln('M100 72q10 0 12 10',5,'#e5646e'),`<circle cx="86" cy="72" r="14" ${DASH}/>`]
};
const truck=(have=Object.keys(PT),vroom)=>svg('0 0 200 124',`<rect width="200" height="124" rx="16" fill="#e6f2fa"/><path d="M0 108h200v4q0 12-12 12H12Q0 124 0 112z" fill="#c7d0d8"/>`+p('M10 44h118v52H10z','#e5646e')+p('M128 36h36q10 0 16 10l12 22v28h-64z','#e5646e')+p('M10 82h182v10H10z','#f6d58a')+Object.entries(PT).map(([k,v])=>have.includes(k)?v[0]:v[1]).join('')+(vroom?ln('M2 60h-0M4 70h-0',4):''),'truck-art');
const part=id=>svg({window:'124 30 62 46',door:'124 56 56 46',wheel:'30 80 36 36',ladder:'20 10 102 36',siren:'104 0 52 40',hose:'66 52 52 46'}[id],`<rect x="0" y="0" width="200" height="124" fill="#fffdf7"/>`+PT[id][0],'part-art');
/* ---------- the fire station (rooms 100×80 each) ---------- */
const ROOM={
 kitchen:['#fdeedd',p('M8 50h40v26H8z','#c98f5b')+p('M6 44h44v8H6z','#fffdf7')+p('M60 20h30v56H60z','#e3f2fb')+ln('M60 42h30M66 28v8M66 50v10',2.4)+p('M18 32h20v12H18z','#e5646e')+ln('M16 32h24',4)],
 bedroom:['#e9e4f7',p('M6 46h8v30H6zM86 54h8v22h-8z','#a87b5a')+p('M14 58h72v12H14z','#c98f5b')+p('M14 50h24v10H14z','#fffdf7')+p('M36 52q24-6 50 2v6H36z','#4f9bd9')+p('M58 10h28v22H58z','#2c3b66')+el(72,20,5,5,'#f6c94c')],
 garage:['#e7ebef',p('M6 6h88v6H6z','#e5646e')+put(p('M10 44h118v52H10z','#e5646e')+p('M128 36h36q10 0 16 10l12 22v28h-64z','#e5646e')+p('M134 40h28l14 22h-42z','#cdeefa')+[48,152].map(x=>el(x,98,15,15,D)).join(''),4,26,.46)],
 office:['#e4f4ee',p('M10 48h60v6H10z','#c98f5b')+p('M16 54h6v22h-6zM58 54h6v22h-6z','#a87b5a')+p('M24 26h30v22H24z','#3d4650')+p('M27 29h24v16H27z','#7cc4e6')+p('M74 30h16v46H74z','#6cc08b')+el(82,22,9,9,'#6cc08b')]
};
const room=(id,kid)=>svg('0 0 100 80',`<rect width="100" height="80" fill="${ROOM[id][0]}"/>`+ROOM[id][1]+(kid?put(KID(...kid),30,6,.52):''),'room-art');
/* ---------- children: boy / girl × standing / kneeling / wheelchair (80×120) ---------- */
const KID=(g,pose)=>{const shirt=g==='girl'?'#f2a7b8':'#6cc08b',pants='#4f9bd9',hair=g==='girl'?3:0;let b='';
 if(pose==='stand')b=ln('M32 82v30M48 82v30',11)+ln('M32 82v30M48 82v30',6,pants)+p('M24 112h14v6H24zM42 112h14v6H42z',D);
 if(pose==='kneel')b=ln('M32 82l-4 20h24M48 82l4 20h16',11)+ln('M32 82l-4 20h24M48 82l4 20h16',6,pants);
 if(pose==='chair')b=ln('M14 56v40h46',7)+ln('M14 56v40h46',3.6,'#9aa7b2')+ln('M30 92h26v20',11)+ln('M30 92h26v20',6,pants)+p('M50 110h14v6H50z',D)+`<circle cx="30" cy="100" r="19" fill="#ffffff55" stroke="${K}" stroke-width="5"/><circle cx="30" cy="100" r="19" fill="none" stroke="#9aa7b2" stroke-width="2.6"/>`+ln('M30 81v38M11 100h38',1.6,'#9aa7b2')+el(30,100,3,3,D)+el(66,114,4,4,D);
 const top=pose==='chair'?10:0;
 return b+`<g transform="translate(0 ${top})">`+p('M22 50h36l4 36H18z',shirt)+ln('M24 56L12 78M56 56l12 22',9)+ln('M24 56L12 78M56 56l12 22',4.500,SK)+(g==='girl'?p('M20 30q-6 26 6 26h28q12 0 6-26z',HAIR[3]):'')+`<g transform="translate(-10 -2)">${face(50,30,hair)}</g>`+'</g>';};
const kid=(g,pose)=>svg('0 0 80 120',KID(g,pose),'kid-art');
const station=(kids={})=>svg('0 0 212 182',`<rect width="212" height="182" rx="14" fill="#a33f4b"/>`+p('M6 10h200v8H6z','#e5646e')+['kitchen','bedroom','garage','office'].map((r,i)=>`<g transform="translate(${6+(i%2)*102} ${20+Math.floor(i/2)*82})">${room(r,kids[r]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`).join(''),'station-art');
/* ---------- little firefighters ---------- */
const FF=(c='#f08a3c')=>p('M12 60q2-22 22-22t22 22z',c)+ln('M14 52h40',3,'#f6c94c')+`<g transform="translate(-16 -6) scale(1)">${face(50,28,0)}</g>`+put(H.fire,14,-6,.5);
const crew=(n,act)=>{const s=n>3?.62:.78,w=68*s,x0=(140-n*w)/2;let o='';for(let i=0;i<n;i++)o+=put(FF(),x0+i*w,act?18:30,s);
 const extra={hose:ln('M4 76q40 8 132 0',9)+ln('M4 76q40 8 132 0',5,'#e5646e'),ladder:put(TL.ladder,112,6,.7),water:[[116,20],[126,30],[118,40],[130,48]].map(([x,y])=>el(x,y,4,6,'#7cc4e6')).join('')+ln('M10 76q40 8 104 0',7,'#e5646e')}[act]||'';
 return svg('0 0 140 100',`<rect width="140" height="100" rx="12" fill="#fdeedd"/>`+o+extra,'crew-art');};
/* ---------- equipment ---------- */
const EQ={helmet:H.fire,boots:put(p('M16 4h24v40q2 8 18 10 10 2 10 14H16z','#3d4650')+p('M14 4h28v10H14z','#f6c94c')+p('M14 66h56v7H14z',D),-6,2,.8)+put(p('M16 4h24v40q2 8 18 10 10 2 10 14H16z','#3d4650')+p('M14 4h28v10H14z','#f6c94c')+p('M14 66h56v7H14z',D),24,10,.8),
 hose:TL.hose,ladder:TL.ladder,extinguisher:p('M28 22h24v50q0 4-4 4H32q-4 0-4-4z','#e5646e')+p('M32 12h16v10H32z',D)+ln('M48 16q14 0 18 14',6)+ln('M48 16q14 0 18 14',3,D)+p('M34 40h12v14H34z','#fffdf7'),
 torch:`<g transform="rotate(-30 40 40)">${p('M32 30h16v42H32z','#f6c94c')+p('M26 14h28l-6 16H32z','#3d4650')+el(40,14,14,4,'#fff7c2')}</g>`+ln('M54 12l10-8M60 22l14-2',3,'#f6c94c'),
 jacket:p('M24 12Q26 2 40 2t16 10l14 8 8 36-13 4-5-20v32H20V40l-5 20-13-4 8-36z','#f08a3c')+ln('M22 50h36M20 60h40',4,'#f6c94c')+ln('M40 14v58',2.6)};
const equip=id=>svg('-2 -2 84 84',EQ[id],'equip-art');
const REF={table:p('M8 40h84v10H8z','#c98f5b')+p('M14 50h8v30h-8zM78 50h8v30h-8z','#a87b5a'),chair:p('M30 10h8v70h-8z','#a87b5a')+p('M30 46h40v8H30z','#c98f5b')+p('M62 54h8v26h-8z','#a87b5a'),box:p('M18 40h64v40H18z','#c98f5b')+ln('M18 40h64',3)+ln('M50 40v40',2,'#a87b5a')};
const POS={on:[30,6,.4],under:[30,52,.36],beside:[66,36,.42]};
const spot=(it,pos,ref)=>{const[x,y,s]=POS[pos];return svg('0 0 120 90',`<rect width="120" height="90" rx="12" fill="#f4f8fc"/><path d="M0 82h120v8H0z" fill="#e0e6ec"/>`+(window.REAL_IMG&&pos==='under'&&ref==='table'?put(REF.table,6,2,.95)+put(EQ[it],43,38,.31):put(REF[ref],pos==='beside'?-6:6,2,.95)+put(EQ[it],x+(pos==='beside'?14:0),pos==='on'?Math.max(2,y+(ref==='chair'?16:ref==='box'?6:0)):y+(pos==='under'?(ref==='box'?0:0):0),s)),'spot-art');};
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fde9e4"/>`+`<g transform="translate(40 118) scale(1.100)">${truck().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`+put(FF(),40,8,1.2)+put(FF(),140,8,1.2)+put(EQ.helmet,212,20,.9),'fire-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 truck26:'<path d="M2 17V9h11v8M13 11h5l3 4v2H2"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 6l9-3"/>',house26:'<path d="M3 21V9l9-6 9 6v12zM3 13h18M12 13v8"/>',song24:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',find26:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
window.REAL_PICS?.(EQ,{helmet:'hat-fire',boots:'rain-boots',hose:'hose',ladder:'ladder',extinguisher:'extinguisher',torch:'torch',jacket:'fire-jacket'});
window.REAL_PICS?.(REF,{table:'table',chair:'chair'});
if(window.REAL_IMG)REF.box=REAL_IMG('box',72,56,4,26);
window.FIRE_ART={truck,part,room,kid,station,crew,equip,spot,hero,icon,parts:Object.keys(PT),rooms:Object.keys(ROOM),equipment:Object.keys(EQ),refs:Object.keys(REF),positions:Object.keys(POS)};
})();
