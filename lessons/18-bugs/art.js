'use strict';
/* Lesson 18 · الحشرات — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): bugs (80×80) in colours and groups,
   close-ups of their parts, the little spider's story (160×120), boxes and baskets with a bug in, on, under or beside them. */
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
const ground=`<ellipse cx="54" cy="93" rx="38" ry="4" fill="${K}" opacity=".1"/>`;
const legs4=(c,y=70,w=7)=>[40,52,70,82].map((x,i)=>limb(`M${x} ${y}V88`,c,w)).join('');
const smile=(x,y)=>`<path d="M${x} ${y}q4 4 8 1" fill="none" ${thin}/>`;



const gs=()=>`<ellipse cx="40" cy="74" rx="26" ry="3.400" fill="${K}" opacity=".1"/>`;
const W='#fffdf7',D='#3d4650',B='#a87b5a';
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const COL={red:'#e5646e',blue:'#4f9bd9',yellow:'#f6c94c',green:'#6cc08b',orange:'#f08a3c',purple:'#9b7fd1',black:'#3d4650'};

/* ---------- bugs ---------- */
const wings=(x,y)=>`<g fill="#e3f2fb" ${thin}><ellipse cx="${x}" cy="${y}" rx="9" ry="17" transform="rotate(-24 ${x} ${y})"/><ellipse cx="${x+15}" cy="${y}" rx="9" ry="17" transform="rotate(24 ${x+15} ${y})"/></g>`;
const BUG={
 bee:()=>gs()+wings(38,22)+el(46,46,24,17,'#f6c94c')+`<path d="M40 30v32M52 30v32M62 34v24" stroke="${D}" stroke-width="6"/>`+el(20,44,12,12,D)+`<circle cx="16" cy="42" r="3" fill="#fff"/>`+ln('M18 32q-2-8-8-10M24 32q0-8-4-12',2.6),
 butterfly:c=>p('M38 38Q18 2 8 14q-8 16 6 28-10 8-2 20 12 10 26-16zM42 38Q62 2 72 14q8 16-6 28 10 8 2 20-12 10-26-16z',c||'#f08a3c')+`<g fill="#fff" opacity=".7"><circle cx="19" cy="24" r="5"/><circle cx="61" cy="24" r="5"/><circle cx="21" cy="55" r="4"/><circle cx="59" cy="55" r="4"/></g>`+el(40,42,4.500,20,D)+ln('M38 24q-4-12-10-14M42 24q4-12 10-14',2.4),
 caterpillar:c=>gs()+[66,53,40].map((x,i)=>el(x,56-[0,3,0][i],12,14,c||'#6cc08b')).join('')+el(22,48,16,17,c||'#6cc08b')+eye(17,44)+eye(27,44)+ln('M16 54q6 5 11 0',2)+ln('M16 33l-5-9M28 33l5-9',2.6)+ln('M40 69v5M53 70v4M66 69v5',3),
 fly:()=>gs()+wings(36,24)+el(44,50,18,16,D)+el(24,46,12,12,'#6b7580')+`<circle cx="18" cy="42" r="6" fill="#e5646e" ${thin}/><circle cx="29" cy="40" r="6" fill="#e5646e" ${thin}/>`+ln('M36 64l-4 9M46 66v8M56 62l5 9',2.6),
 grasshopper:()=>gs()+ln('M50 46L64 18L74 68',8)+ln('M50 46L64 18L74 68',4,'#4fa872')+p('M16 44q8-12 24-8l32 18q-4 10-30 10-24 0-26-20z','#6cc08b')+el(18,40,13,13,'#6cc08b')+eye(14,38)+ln('M16 28q-4-10-12-12M22 28q0-12-4-16',2.4)+ln('M30 62l-4 11M42 64l2 9',3),
 ladybug:c=>gs()+el(22,50,13,13,D)+p('M16 60q0-36 32-36 26 0 26 36z',c||'#e5646e')+ln('M46 24v36',2.6)+`<g fill="${D}"><circle cx="34" cy="38" r="5"/><circle cx="32" cy="53" r="4"/><circle cx="58" cy="38" r="5"/><circle cx="60" cy="53" r="4"/></g><circle cx="15" cy="48" r="3" fill="#fff"/>`+ln('M14 38l-6-8M22 36l-2-9',2.4)+ln('M28 60v9M44 60v10M60 60v9',3),
 ant:(c=D)=>gs()+ln('M32 56l-8 16M42 58v15M50 56l10 16M40 44l-4-8',3)+el(60,48,16,13,D)+el(40,50,9,8,D)+el(20,44,13,12,D)+`<circle cx="15" cy="42" r="3.200" fill="#fff"/>`+ln('M16 33q-2-10-10-12M22 32q2-10-4-16',2.4),
 worm:c=>gs()+ln('M12 60Q22 34 34 54T56 52T70 30',16)+ln('M12 60Q22 34 34 54T56 52T70 30',11,c||'#f2a7b8')+eye(68,30,2.600)+ln('M26 46l4 4M42 56l2-5M58 48l-4-3',1.8),
 beetle:c=>gs()+ln('M26 40L12 32M24 52H8M28 62L16 72M54 40L68 32M56 52H72M52 62L64 72',3.400)+el(40,24,13,11,D)+ln('M34 15L28 4M46 15L52 4',3)+p('M18 50q0-22 22-22t22 22q0 24-22 24T18 50z',c||'#6cc08b')+ln('M40 28v46',2.600)+hi('M26 44q2-6 7-8'),
 snail:()=>gs()+p('M4 70q2-14 14-12L16 40q2-10 12-8 8 2 8 14l2 12h34q4 2 2 14H8q-4 0-4-2z','#e0c3a3')+ln('M20 34L12 18M28 34l0-18',2.600)+`<circle cx="12" cy="16" r="3.400" fill="${K}"/><circle cx="28" cy="14" r="3.400" fill="${K}"/>`+el(52,44,24,22,'#f08a3c')+ln('M52 62q-16-2-14-18t16-14 14 14-10 12-10-8 6-8',2.600)+ln('M12 60q4 3 8 1',2),
 scorpion:c=>gs()+ln('M34 62l-4 12M44 64l0 10M54 62l4 12',3)+ln('M60 54Q78 48 72 30Q66 14 52 18',14)+ln('M60 54Q78 48 72 30Q66 14 52 18',9,c||'#e5646e')+p('M54 10L38 20l16 8z',D)+el(44,56,22,13,c||'#e5646e')+ln('M28 50Q12 50 12 36',9)+ln('M28 50Q12 50 12 36',5,c||'#e5646e')+p('M2 34q0-16 10-16l0 10 8-8q6 14-6 18-8 2-12-4z',c||'#e5646e')+`<circle cx="28" cy="54" r="3" fill="#fff"/><circle cx="28" cy="54" r="1.400" fill="${K}"/>`,
 spider:c=>ln('M30 44Q16 30 8 38M30 50Q14 46 6 56M32 56Q20 60 16 72M50 44Q64 30 72 38M50 50Q66 46 74 56M48 56Q60 60 64 72',3.400)+el(40,50,17,17,c||D)+el(40,32,12,11,c||D)+`<circle cx="35" cy="31" r="4" fill="#fff"/><circle cx="45" cy="31" r="4" fill="#fff"/><circle cx="35" cy="32" r="1.800" fill="${K}"/><circle cx="45" cy="32" r="1.800" fill="${K}"/>`
};
const PLACES={1:[[0,0,1]],2:[[0,20,.5],[40,20,.5]],3:[[0,0,.5],[40,0,.5],[20,40,.5]]};
const bugs=(b,n=1,c='')=>svg('-2 -2 84 84',PLACES[n].map(([x,y,s])=>put(BUG[b](COL[c]),x,y,s)).join(''),'bug-art');
/* ---------- close-ups: the box each part sits in ---------- */
const BOX={
 wing:{bee:'24 2 44 40',butterfly:'0 2 42 40',fly:'22 4 44 40'},
 head:{bee:'4 22 32 36',fly:'8 30 32 32',ant:'4 16 34 42',grasshopper:'0 12 36 46',caterpillar:'2 20 40 48',ladybug:'4 26 30 40',beetle:'24 0 32 38',snail:'0 8 38 62'},
 leg:{grasshopper:'46 12 32 60',ant:'20 52 46 26'},
 back:{ladybug:'24 19 40 40',beetle:'21 30 38 40'},
 tail:{scorpion:'32 6 50 56'},shell:{snail:'26 20 52 48'},claw:{scorpion:'-2 14 30 34'}
};
const part=(k,b)=>svg(BOX[k][b],BUG0[b](),'part-art');
/* ---------- the little spider (160×120) ---------- */
const mood=m=>m==='sad'?ln('M34 25l6-3M46 25l-6-3',2,'#fff')+ln('M36 41q4-5 8 0',2,'#fff')+`<path d="M29 36q-4 7 0 9 4-2 0-9z" fill="#7cc4e6" ${thin}/>`:ln('M35 37q5 6 10 0',2.200,'#fff');
const spi=m=>BUG.spider()+mood(m);
const wall=`<rect width="160" height="120" rx="12" fill="#cdeefa"/><path d="M92 0h68v120H92z" fill="#e0b98a"/><path d="M92 24h68M92 52h68M92 80h68M116 0v24M140 24v28M112 52v28M138 80v40" ${thin}/><path d="M0 104h160v4q0 12-12 12H12q-12 0-12-12z" fill="#8fd0a5"/>`;
const cloud=p('M14 44q-10-2-6-12 4-8 14-5 6-13 20-9 12 2 12 12 14-1 14 9 0 7-10 7H18z','#fffdf7');
const drops=(y=52)=>[20,36,52,68].map((x,i)=>`<path d="M${x} ${y+i%2*10}q-5 8 0 11 5-3 0-11z" fill="#4f9bd9" ${thin}/>`).join('')+[28,44,60].map(x=>`<path d="M${x} ${y+26}q-5 8 0 11 5-3 0-11z" fill="#4f9bd9" ${thin}/>`).join('');
const sun=(x=38,y=38)=>el(x,y,17,17,'#f6c94c')+ln(`M${x} ${y-32}v8M${x} ${y+24}v8M${x-32} ${y}h8M${x+24} ${y}h8M${x-22} ${y-22}l5 5M${x+17} ${y+17}l5 5M${x+22} ${y-22}l-5 5M${x-17} ${y+17}l-5 5`,3.400);
const web=`<g fill="none" stroke="#fff" stroke-width="2.400"><path d="M80 4v108M16 58h128M32 16l96 84M128 16L32 100M80 22l30 12 12 24-12 24-30 12-30-12-12-24 12-24zM80 40l16 6 8 12-8 12-16 6-16-6-8-12 8-12z"/></g>`;
// the spider's face, large
const face=m=>svg('-2 -2 84 84',ln('M14 36Q4 26 2 40M14 50Q2 50 4 62M66 36Q76 26 78 40M66 50Q78 50 76 62',3.400)+el(40,44,28,28,D)+(m==='scared'?`<circle cx="29" cy="38" r="11" fill="#fff"/><circle cx="51" cy="38" r="11" fill="#fff"/><circle cx="29" cy="38" r="3" fill="${K}"/><circle cx="51" cy="38" r="3" fill="${K}"/><ellipse cx="40" cy="59" rx="6" ry="7" fill="#e5646e"/>`:`<circle cx="30" cy="38" r="8" fill="#fff"/><circle cx="50" cy="38" r="8" fill="#fff"/><circle cx="30" cy="39" r="3.600" fill="${K}"/><circle cx="50" cy="39" r="3.600" fill="${K}"/>`+(m==='sad'?ln('M22 27l12-4M58 27l-12-4',3,'#fff')+ln('M30 62q10-10 20 0',3.400,'#fff')+`<path d="M22 47q-7 12 0 15 7-3 0-15z" fill="#7cc4e6" ${thin}/>`:ln('M28 54q12 14 24 0',3.400,'#fff'))),'mood-art');
const SC={
 climb:m=>wall+put(spi(m),86,22,.85)+ln('M62 84V54M62 54l-7 9M62 54l7 9',4,'#e5646e'),
 rain:m=>wall+cloud+drops()+put(spi(m),90,22,.8),
 fall:m=>wall+put(spi('sad'),20,48,.76)+ln('M18 46l-8-6M78 46l8-6M48 38V28',3,'#e5646e')+ln('M88 30q-16 6-24 26M64 56l-1-9M64 56l8-4',4,'#e5646e'),
 sun:m=>wall+sun(44,36)+put(spi(m),22,52,.72),
 web:m=>`<rect width="160" height="120" rx="12" fill="#6a8fb5"/>`+web+put(spi(m),44,20,.9),
 sleep:()=>`<rect width="160" height="120" rx="12" fill="#8f9fd0"/>`+p('M20 92q60-16 120 0v14H20z','#c98f5b')+el(80,82,44,13,'#fffdf7')+p('M132 14a14 14 0 1 0 10 20 11 11 0 0 1-10-20z','#f6c94c')+put(BUG.spider().replace(/<circle[^>]*>/g,'')+ln('M31 31q4 4 7 0M42 31q4 4 7 0',2.200,'#fff'),44,20,.9)+ln('M112 60h12l-12 14h12M96 40h8l-8 9h8',3,'#fff')
};
const story=(id,m='happy')=>svg('0 0 160 120',SC[id](m),'story-art');
/* ---------- boxes and baskets (120×120) ---------- */
const CON={
 box:{back:p('M18 40L34 22h70L90 40z','#8a6a48'),f:p('M18 40h72v46H18z','#c98f5b')+p('M90 40l14-18v46L90 86z','#a8754c')+ln('M54 40v46',2),lid:p('M18 40L34 22h70L90 40z','#e0b98a')},
 basket:{back:ln('M22 42Q22 2 60 2t38 40',8)+ln('M22 42Q22 2 60 2t38 40',4,'#e0a878')+p('M16 42q44-18 88 0-44 12-88 0z','#8a6a48'),f:p('M14 42q46 14 92 0l-12 44q-34 8-68 0z','#e0a878')+ln('M18 58q42 12 84 0M22 72q38 10 76 0M42 48l4 40M60 50v40M78 48l-4 40',2),lid:p('M14 42q46-22 92 0-46 14-92 0z','#f6c94c')}
};
const floor=`<rect x="-10" y="-14" width="156" height="148" rx="12" fill="#fff8ec"/><path d="M-10 104h156v18q0 12-12 12H2q-12 0-12-12z" fill="#e9d3b4"/>`;
const b=(k,x,y,s)=>put(k==='spider'?spi('happy'):BUG[k](),x,y,s);
function holds(k,q,c){const C=CON[c],lift=q==='under'?-12:q==='on'?14:10,G=x=>put(x,0,lift,1);
 const body=q==='in'?G(C.back)+b(k,32,12,.7)+G(C.f):q==='on'?G(c==='basket'?C.f+C.lid:C.f+C.lid)+b(k,34,c==='basket'?-1:-9,.7):q==='under'?b(k,36,74,.6)+G(C.back+C.f)+ln('M16 68V110M104 62V110',7)+ln('M16 68V110M104 62V110',3,'#a87b5a'):put(C.back+C.f,-8,16,.86)+b(k,86,54,.7);
 return svg('-10 -14 156 148',floor+body,'holds-art');}
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#eef7dc"/><path d="M0 190q150-24 300 0v32q0 28-28 28H28q-28 0-28-28z" fill="#8fd0a5"/>`+put(BUG.butterfly(COL.orange),16,18,1.25)+put(BUG.bee(),172,20,1.200)+put(BUG.ladybug(),24,136,1.15)+put(BUG.snail(),168,138,1.25)+put(BUG.caterpillar(),104,94,1.1),'bugs-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 grid18:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',part18:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',web18:'<path d="M9 12Q5 8 3 10M9 14Q4 13 2 16M10 16q-3 1-4 5M15 12q4-4 6-2M15 14q5-1 7 2M14 16q3 1 4 5M12 2v6M12 8a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0v-2a4 4 0 0 1 4-4zM11 12v.1M13.500 12v.1"/>',box18:'<path d="M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9"/>',bug:'<circle cx="12" cy="13" r="6"/><path d="M12 7v12M9 5l2 2M15 5l-2 2M6 11H3M6 16l-3 2M18 11h3M18 16l3 2"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
const BUG0={...BUG};window.REAL_PICS?.(BUG,{bee:'bee',butterfly:'butterfly',fly:'fly',grasshopper:'grasshopper',ladybug:'ladybug',ant:'ant',snail:'snail'});
window.REAL_PICS?.(BUG,{caterpillar:'caterpillar',spider:'spider'});
window.BUGS_ART={bugs,part,face,story,holds,hero,icon,kinds:Object.keys(BUG),colours:Object.keys(COL),boxes:BOX,scenes:Object.keys(SC),containers:Object.keys(CON)};
})();
