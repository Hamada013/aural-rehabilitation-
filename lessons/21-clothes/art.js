'use strict';
/* Lesson 21 · الملابس — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): clothes in any colour (80×80),
   children holding a card, the four seasons and things to do, a child to dress, and the song's dancers. */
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
const mir=b=>b+`<g transform="translate(80 0) scale(-1 1)">${b}</g>`;
const I={
 shirt:c=>p('M26 12q14 12 28 0l22 14-9 17-9-4v33H22V39l-9 4-9-17z',c)+ln('M26 12q14 14 28 0',2.6)+ln('M15 24l6 14M65 24l-6 14',1.8),
 sweater:c=>p('M28 8h24l14 10 11 42-13 4-6-22v30H22V42l-6 22-13-4 11-42z',c)+p('M28 8q12 8 24 0v8q-12 8-24 0z',W)+ln('M22 64h36M30 64v8M40 64v8M50 64v8M24 34q8 6 16 0t16 0',2),
 trousers:c=>p('M20 6h40l6 68H46l-6-42-6 42H14z',c)+ln('M20 15h40M40 15v14M16 66h18M46 66h18',2),
 shorts:c=>p('M16 18h48l10 42H44l-4-20-4 20H6z',c)+ln('M16 27h48M40 27v12M7 52h30M43 52h30',2),
 hat:c=>p('M18 46Q18 12 40 12t22 34z',c)+p('M4 48q36-14 72 0 2 12-10 14-26 8-52 0-12-2-10-14z',c)+p('M18 40q22-8 44 0v8q-22-8-44 0z',W),
 beanie:c=>`<circle cx="40" cy="12" r="9" fill="${W}" ${st}/>`+p('M12 54Q12 18 40 18t28 36z',c)+p('M8 50h64v18H8z',W)+ln('M20 50v18M32 50v18M44 50v18M56 50v18M18 36q22-8 44 0',2),
 socks:c=>put(p('M14 8h22v34l-6 8q-10 14-22 10-8-6 0-16l6-8z',c)+p('M14 8h22v9H14z',W),2,2,.92)+put(p('M14 8h22v34l-6 8q-10 14-22 10-8-6 0-16l6-8z',c)+p('M14 8h22v9H14z',W),38,14,.92),
 shoes:c=>put(p('M8 66V30q12 6 24-6 8 22 34 26 12 2 12 16z',c)+p('M6 64h72v8H6z',W)+ln('M36 34l-8 6M44 42l-8 6',3,W),0,-12,.66)+put(p('M8 66V30q12 6 24-6 8 22 34 26 12 2 12 16z',c)+p('M6 64h72v8H6z',W)+ln('M36 34l-8 6M44 42l-8 6',3,W),26,24,.66),
 sandals:c=>mir(p('M8 40Q4 12 20 10t16 28q0 34-14 34T8 40z','#e0b98a')+ln('M8 38L22 24L36 38',9)+ln('M8 38L22 24L36 38',4.5,c)+ln('M11 58h22',9)+ln('M11 58h22',4.5,c)),
 boots:c=>put(p('M16 4h24v40q2 8 18 10 10 2 10 14H16z',c)+p('M14 4h28v10H14z',W)+p('M14 66h56v7H14z',D),-10,0,.78)+put(p('M16 4h24v40q2 8 18 10 10 2 10 14H16z',c)+p('M14 4h28v10H14z',W)+p('M14 66h56v7H14z',D),24,18,.78),
 dress:c=>p('M26 6h8q6 8 12 0h8l2 24 18 42q-34 8-68 0l18-42z',c)+ln('M24 30q16 5 32 0M32 36l-6 36M48 36l6 36',2),
 skirt:c=>p('M22 14h36l16 50q-34 10-68 0z',c)+ln('M20 23h40M32 24l-6 42M40 24v43M48 24l6 42',2),
 coat:c=>p('M24 12Q26 2 40 2t16 10l14 8 8 36-13 4-5-20v32H20V40l-5 20-13-4 8-36z',c)+p('M26 14q14 10 28 0-4-8-14-8t-14 8z',W)+ln('M40 20v52',2.6)+`<circle cx="46" cy="34" r="2.600" fill="${K}"/><circle cx="46" cy="46" r="2.600" fill="${K}"/><circle cx="46" cy="58" r="2.600" fill="${K}"/>`+ln('M25 54h9M50 64h4',2.6),
 gloves:c=>mir(put(p('M8 66V40q-10-4-8-14 8-2 10 8V12q0-8 10-8t16 8q6 6 4 18L32 66z',c)+p('M5 62h30v12H5z',W),2,4,.92)),
 scarf:c=>p('M12 20q28-16 56 0 6 14-4 18-24 8-48 0-10-4-4-18z',c)+p('M44 34h18l6 36H48z',c)+ln('M50 70v6M56 70v6M62 70v6M48 56h18M22 18l4 20M54 18l-4 20',2.4)
};
const CC=c=>COL[c]||c;
const item=(id,c='blue')=>svg('-2 -2 84 84',I[id](CC(c)),'item-art');
const PL={1:[[10,10,.75]],2:[[-1,-1,.55],[37,37,.55]],3:[[20,0,.48],[0,40,.48],[40,40,.48]]};
const many=(n,id,c)=>svg('-3 -3 86 86',PL[n].map(([x,y,s])=>put(I[id](CC(c)),x,y,s)).join(''),'many-art');
/* ---------- children ---------- */
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;
const kid=k=>svg('0 0 80 60',p('M12 62q2-20 28-20t28 20z',['#e5646e','#4f9bd9','#6cc08b','#f6c94c'][k])+face(40,27,k),'kid-art');
const arm=(d,c)=>ln(d,11)+ln(d,6,c),leg=(x,c,y=0)=>p(`M${x} ${96+y}h15l1 20h-16z`,c)+p(`M${x-2} ${115+y}h20v9h-20z`,D);
const A2={clap:['M34 70Q14 84 44 80','M66 70Q86 84 56 80'],wave:['M34 72Q22 84 24 96','M66 72Q86 66 86 40'],head:['M34 72Q8 60 30 30','M66 72Q92 60 70 30'],up:['M34 72Q16 56 16 22','M66 72Q84 56 84 22'],jump:['M34 72Q18 70 8 58','M66 72Q82 70 92 58']};
const dancer=(pose,s,t)=>{const u=pose==='jump'?-12:0,c=CC(s),q=CC(t),body=p('M33 64h34l4 36H29z',c),a=A2[pose].map(d=>arm(d,SK)).join('');
 const hands={clap:el(45,77,6,9,SK)+el(55,77,6,9,SK)+ln('M22 54l-8-5M78 54l8-5M16 64H7M84 64h9',3.4,'#f0b04c'),wave:ln('M94 34q5 6 2 12M78 32q-4-6-1-10',2.6,'#f0b04c'),jump:''}[pose]||'';
 return svg('-4 8 108 124',`<ellipse cx="50" cy="126" rx="${u?20:28}" ry="4" fill="${K}" opacity=".14"/>`+put((u?ln('M28 126q-6 8-2 12M72 126q6 8 2 12',2.6,'#f0b04c'):'')+leg(31,q)+leg(54,q)+body+face(50,42,0)+a+hands,0,u,1),'dancer-art');};
/* the child we dress, 100×150: place = head, feet, body, hands, neck */
const FIT={hat:[21,-13,.72],beanie:[22,-7,.7],sandals:[28,112,.55],boots:[24,96,.62],shoes:[26,110,.6],shirt:[14,52,.9],coat:[10,57,1],gloves:[0,0,1],scarf:[24,55,.65]};
const doll=(id,c)=>{const f=FIT[id],d=CC(c||'blue');
 return svg('-6 -10 112 162',`<ellipse cx="50" cy="144" rx="30" ry="4" fill="${K}" opacity=".14"/>`+p('M31 98h16l2 40H31zM53 98h16v40H51z',SK)+p('M30 90h40l2 18H52l-2-6-2 6H28z','#c7d0d8')+arm('M34 70L14 92',SK)+arm('M66 70L86 92',SK)+p('M33 62h34l3 34H30z','#fffdf7')+face(50,40,0)+(!id?'':id==='gloves'?[12,88].map((x,i)=>`<g transform="translate(${x} 92)">`+el(0,5,9,10,d)+el(i?-8:8,3,4,5,d)+p('M-8-10H8v9H-8z',W)+'</g>').join(''):id==='boots'?p('M28 100h20v28h2v13H22q0-11 7-12z',d)+p('M52 100h20v28q7 1 7 12H50v-12h2z',d)+p('M26 98h23v9H26zM51 98h23v9H51z',W):id==='sandals'?[25,52].map(x=>p(`M${x} 134h23v8H${x}z`,'#e0b98a')+ln(`M${x+3} 132q8-8 17 0`,7)+ln(`M${x+3} 132q8-8 17 0`,3.6,d)).join(''):put(I[id](d),f[0],f[1],f[2])),'doll-art');};
/* ---------- weather, seasons and things to do (120×90) ---------- */
const tree=(c,extra='')=>p('M56 80V46h10v34z','#a87b5a')+(c?p('M61 8q24 0 26 22 4 24-26 24T35 30Q37 8 61 8z',c):ln('M61 48V16M61 34L44 18M61 34l18-16M61 26l-9-12M61 26l10-12',5,'#a87b5a'))+extra;
const ws=(sky,land,b)=>`<rect width="120" height="90" rx="12" fill="${sky}"/><path d="M0 72q30-8 60 0t60 0v6q0 12-12 12H12Q0 90 0 78z" fill="${land}"/>`+b;
const fl=(x,y,c)=>ln(`M${x} ${y}v12`,2.4,'#3f9a62')+[[0,-4],[4,0],[0,4],[-4,0]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="3.400" fill="${c}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="2.200" fill="#f6c94c"/>`;
const sun=(x,y,r=10)=>el(x,y,r,r,'#f6c94c')+ln(`M${x} ${y-r-6}v3M${x} ${y+r+3}v3M${x-r-6} ${y}h3M${x+r+3} ${y}h3`,2.6,'#f0b04c');
const snow=[[14,14],[30,30],[96,16],[106,40],[20,54],[88,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.400" fill="#fff"/>`).join('');
const S={
 hot:ws('#cdeefa','#f3dfb0',sun(84,30,18)+p('M30 40q-22 4-24 18h48q-2-14-24-18z','#e5646e')+ln('M30 40v40',4,'#a87b5a')+p('M22 41q-6 8-6 17h14V40z',W)),
 cold:ws('#9fb9d6','#fff',snow+el(60,66,20,16,'#fff')+el(60,38,14,13,'#fff')+eye(55,36,2)+eye(65,36,2)+p('M60 40l12 3-12 3z','#f08a3c')+p('M46 48q14 7 28 0l1 7q-15 7-30 0z','#e5646e')),
 spring:ws('#cdeefa','#8fd19e',tree('#8fd19e',[[48,24],[62,18],[74,30],[56,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.500" fill="#f2a7b8" ${thin}/>`).join(''))+fl(18,68,'#e5646e')+fl(34,72,'#9b7fd1')+fl(96,68,'#f2a7b8')+fl(108,74,'#e5646e')),
 summer:ws('#bfe8fa','#f3dfb0',sun(90,24,16)+`<path d="M0 62q15-6 30 0t30 0 30 0 30 0v12H0z" fill="#4f9bd9"/>`+p('M34 38q-20 4-22 16h44q-2-12-22-16z','#e5646e')+ln('M34 38v44',4,'#a87b5a')),
 autumn:ws('#f3e6d0','#d9b27a',tree(null)+[[44,14],[78,14],[30,50],[90,44],[20,74],[44,80],[84,78],[104,72],[100,26]].map(([x,y],i)=>p(`M${x} ${y-6}q8 6 0 12-8-6 0-12z`,['#f08a3c','#e5646e','#f6c94c'][i%3])).join('')),
 winter:ws('#9fb9d6','#fff',snow+p('M56 80V64h10v16z','#a87b5a')+p('M61 8l24 34H71l16 24H35l16-24H37z','#5f9c7a')+p('M61 8l12 17q-12 6-24 0zM44 54q17 10 34 0l8 12H36z','#fff'))
};
const scene=id=>svg('0 0 120 90',S[id],'season-art');
const AC={
 bike:`<circle cx="18" cy="54" r="15" fill="#fffdf7" stroke="${K}" stroke-width="4"/><circle cx="62" cy="54" r="15" fill="#fffdf7" stroke="${K}" stroke-width="4"/>`+ln('M18 54l14-24h22l8 24M32 30l10 24h-24M42 54l12-24M28 30h-6M54 30l-3-12h10',8)+ln('M18 54l14-24h22l8 24M32 30l10 24h-24M42 54l12-24M54 30l-3-12h10',4,'#e5646e')+ln('M22 28h14',6),
 ball:el(40,42,30,30,W)+p('M40 28l13 10-5 15H32l-5-15z',D)+ln('M40 28V13M53 38l14-6M48 53l9 13M32 53l-9 13M27 38l-14-6',2.4),
 kite:ln('M36 46Q20 60 30 68T22 78',2.4)+p('M44 4l26 24-32 26L18 22z','#f6c94c')+p('M44 4l26 24-25 1z','#e5646e')+p('M18 22l27 7-7 25z','#4f9bd9'),
 plant:p('M20 46h40l-6 28H26z','#c98f5b')+p('M16 40h48v9H16z','#e0b98a')+ln('M40 40V22',4,'#3f9a62')+p('M40 34q-14-2-16-14 14 0 16 14zM40 34q14-2 16-14-14 0-16 14z','#6cc08b')+[[0,-8],[8,0],[0,8],[-8,0]].map(([a,b])=>el(40+a,14+b,6.5,6.5,'#f2a7b8')).join('')+el(40,14,6,6,'#f6c94c')
};
const act=id=>svg('-2 -4 84 86',AC[id],'act-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fdeedd"/>`+ln('M20 34q130 22 260 0',5,'#a87b5a')+put(I.shirt(COL.red),24,40,1.1)+put(I.dress(COL.pink),112,44,1.1)+put(I.trousers(COL.blue),200,42,1.05)+put(I.beanie(COL.green),22,150,.95)+put(I.boots(COL.yellow),110,150,1)+put(I.gloves(COL.orange),204,154,.9),'clothes-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 who21:'<circle cx="8" cy="8" r="4"/><path d="M2 20q0-7 6-7M14 10h7v10h-7zM17.500 13v4"/>',sun21:'<circle cx="8" cy="9" r="4"/><path d="M8 1v2M1 9h2M8 15v2M18 8v13M12.500 11l11 7M23.500 11l-11 7"/>',guess21:'<path d="M8 9q0-5 4-5t4 4q0 3-4 5v3M12 20v.1"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',shirt:'<path d="M8 4q4 4 8 0l6 4-3 5-3-1v9H8v-9l-3 1-3-5z"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(S,{hot:'weather-hot',cold:'weather-cold',spring:'spring',summer:'summer',autumn:'autumn',winter:'winter'},120,90);
window.REAL_PICS?.(AC,{bike:'bicycle',ball:'ball',kite:'kite',plant:'plant'});
window.CLOTHES_ART={item,many,kid,dancer,doll,scene,act,hero,icon,items:Object.keys(I),colours:Object.keys(COL),scenes:Object.keys(S),acts:Object.keys(AC),poses:Object.keys(A2),fits:Object.keys(FIT)};
})();
