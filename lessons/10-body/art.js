'use strict';
/* Lesson 10 · جسمي — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). Sami: a big face (160×160) and a
   whole body (160×200) whose parts are tapped, and the same child in action poses (100×100). */
(()=>{
const K='#22445a',SK='#f6d1b4',HA='#6b4a32',SH='#e5646e',PA='#4f9bd9',SO='#f6c94c';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const limb=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const gs=(cx=50,cy=95,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.6" fill="${K}" opacity=".1"/>`;

/* ---------- the two tap pictures ---------- */
const band=(x,y,r=-30,s=1)=>put(`<rect x="-17" y="-7" width="34" height="14" rx="7" fill="#e8bd8e" ${thin}/><rect x="-6" y="-7" width="12" height="14" fill="#f6dcc0" ${thin}/><path d="M-12-2v.1M-12 3v.1M12-2v.1M12 3v.1" stroke="${K}" stroke-width="2.400" stroke-linecap="round"/>`,x,y,s,r);
const faceArt=()=>`<rect x="66" y="128" width="28" height="32" fill="${SK}" ${st}/><ellipse cx="22" cy="84" rx="14" ry="18" fill="${SK}" ${st}/><ellipse cx="138" cy="84" rx="14" ry="18" fill="${SK}" ${st}/><path d="M20 78q7 4 2 13M140 78q-7 4-2 13" fill="none" ${thin}/><ellipse cx="80" cy="82" rx="54" ry="56" fill="${SK}" ${st}/><path d="M26 72Q18 10 80 10t54 62q-10-12-16-26-22 10-50-4-18 22-42 30z" fill="${HA}" ${st}/><path d="M50 28q12-8 26-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/><ellipse cx="57" cy="78" rx="12" ry="13" fill="#fff" ${st}/><ellipse cx="103" cy="78" rx="12" ry="13" fill="#fff" ${st}/><circle cx="58" cy="79" r="6.500" fill="${K}"/><circle cx="102" cy="79" r="6.500" fill="${K}"/><circle cx="60" cy="76" r="2.200" fill="#fff"/><circle cx="104" cy="76" r="2.200" fill="#fff"/><path d="M80 86q-9 14-2 18 5 2 9-2" fill="#f2c09c" ${st}/><path d="M58 114q22 20 44 0-4 4-22 4t-22-4z" fill="#e5646e" ${st}/><circle cx="42" cy="104" r="8" fill="#f2a7b8" opacity=".8"/><circle cx="118" cy="104" r="8" fill="#f2a7b8" opacity=".8"/>`;
const smallHead=(x,y,s=1,o={})=>put(`<ellipse cx="-17" cy="2" rx="5" ry="6" fill="${SK}" ${st}/><ellipse cx="17" cy="2" rx="5" ry="6" fill="${SK}" ${st}/><circle r="18" fill="${SK}" ${st}/><path d="M-18-2q0-18 18-18t18 18q-6-2-8-8-10 5-18 0-2 6-10 8z" fill="${HA}" ${st}/>${o.shut?`<path d="M-9 2q3 3 6 0M3 2q3 3 6 0" fill="none" ${thin}/>`:`<circle cx="-6" cy="1" r="2.600" fill="${K}"/><circle cx="6" cy="1" r="2.600" fill="${K}"/><circle cx="-5.200" cy=".2" r=".9" fill="#fff"/><circle cx="6.800" cy=".2" r=".9" fill="#fff"/>`}<path d="${o.sad?'M-5 11q5-4 10 0':'M-5 8q5 5 10 0'}" fill="none" ${thin}/><circle cx="-11" cy="7" r="2.600" fill="#f2a7b8"/><circle cx="11" cy="7" r="2.600" fill="#f2a7b8"/>`,x,y,s);
const bodyArt=()=>`<ellipse cx="80" cy="194" rx="46" ry="4" fill="${K}" opacity=".1"/>`+limb('M62 126L54 158','#f6d1b4',15)+limb('M98 126L106 158','#f6d1b4',15)+limb('M54 158L52 178','#f6d1b4',14)+limb('M106 158L108 178','#f6d1b4',14)+`<path d="M34 190q0-16 20-16 8 0 8 10v6zM126 190q0-16-20-16-8 0-8 10v6z" fill="${SO}" ${st}/><circle cx="54" cy="156" r="5" fill="none" ${thin} opacity=".5"/><circle cx="106" cy="156" r="5" fill="none" ${thin} opacity=".5"/>`+limb('M56 66L28 86','#e5646e',14)+limb('M104 66L132 86','#e5646e',14)+limb('M28 88L14 112','#f6d1b4',11)+limb('M132 88L146 112','#f6d1b4',11)+`<circle cx="13" cy="116" r="11" fill="${SK}" ${st}/><circle cx="147" cy="116" r="11" fill="${SK}" ${st}/><path d="M52 60q28-10 56 0l4 54H48z" fill="${SH}" ${st}/><path d="M48 108h64l2 26H84l-4-10-4 10H46z" fill="${PA}" ${st}/><circle cx="80" cy="92" r="4" fill="none" ${thin} opacity=".5"/>`+smallHead(80,34,1.25);
const FACE={head:[[20,2,60,27]],eyes:[[23,36,25,24],[52,36,25,24]],ears:[[1,38,21,30],[78,38,21,30]],nose:[[36,52,28,17.5]],mouth:[[30,69.500,40,19]]};
const BODY={head:[[30,0,40,12]],shoulders:[[25,24,20,14],[55,24,20,14]],elbow:[[4,37,21,14],[75,37,21,14]],hands:[[-2,51.500,22,16],[80,51.500,22,16]],tummy:[[32,39,36,18]],knees:[[23,68,23,18],[54,68,23,18]],feet:[[18,86.500,28,13],[54,86.500,28,13]]};
const BAND={head:['face',80,34],eyes:['face',57,60],ears:['face',22,84],nose:['face',80,98],mouth:['face',80,120],shoulders:['body',58,64],elbow:['body',28,87],hands:['body',13,116],tummy:['body',80,92],knees:['body',54,156],feet:['body',50,184]};
const withBands=(panel,ps)=>ps.filter(p=>BAND[p][0]===panel).map(p=>band(BAND[p][1],BAND[p][2],-30,panel==='face'?1.2:.85)).join('');
const face=(bands=[])=>svg('0 0 160 160',faceArt()+withBands('face',bands),'face-art');
const body=(bands=[])=>svg('0 0 160 200',bodyArt()+withBands('body',bands),'body-art');

/* ---------- action poses (100×100) ---------- */
const kid=p=>(p.ground===0?'':gs(p.gx||50,95,p.gr||24))+(p.back||'')+(p.legs||[]).map(d=>limb(d,PA,7)).join('')+(p.feet||[]).map(([x,y,r=0])=>put(`<ellipse rx="7" ry="4" fill="${SO}" ${thin}/>`,x,y,1,r)).join('')+(p.torso?limb(p.torso,SH,17):'')+(p.armsBack||[]).map(d=>limb(d,SK,5)).join('')+(p.headAt?smallHead(p.headAt[0],p.headAt[1],p.headAt[2]||.82,p.face||{}):'')+(p.arms||[]).map(d=>limb(d,SK,5)).join('')+(p.front||'');
const mv=d=>`<path d="${d}" fill="none" stroke="#4f9bd9" stroke-width="2.600" stroke-linecap="round"/>`;
const POSE={
 run:{legs:['M50 64L32 70L24 84','M54 64L70 72L64 88'],feet:[[22,85,20],[64,91]],torso:'M46 42L52 60',arms:['M44 42L28 50L22 40','M50 44L66 52L74 44'],headAt:[40,22],front:mv('M82 50h12M84 62h12M82 74h10')},
 walk:{legs:['M49 62L38 88','M52 62L64 88'],feet:[[35,92],[67,92]],torso:'M50 42V60',arms:['M47 42L36 60','M53 42L64 60'],headAt:[50,22]},
 jump:{gr:16,legs:['M47 54L36 64L44 74','M53 54L64 64L56 74'],feet:[[46,76],[56,76]],torso:'M50 34V52',arms:['M46 34L28 14','M54 34L72 14'],headAt:[50,20,.74],front:mv('M36 88q4-6 8 0M56 88q4-6 8 0')},
 clap:{legs:['M46 64V88','M54 64V88'],feet:[[43,92],[57,92]],torso:'M50 42V62',headAt:[50,22],arms:['M42 44L32 56L48 56','M58 44L68 56L52 56'],front:mv('M50 40v6M40 44l3 5M60 44l-3 5')},
 wave:{legs:['M46 64V88','M54 64V88'],feet:[[43,92],[57,92]],torso:'M50 42V62',headAt:[48,22],arms:['M42 44L32 62','M58 44L74 38L76 18'],front:mv('M84 12q5 5 2 12M66 12q-5 5-3 11')},
 crawl:{gr:36,legs:['M70 66L72 84L88 86'],feet:[[91,86]],torso:'M36 60L70 62',arms:['M36 62L30 88'],armsBack:['M42 62L46 88'],headAt:[22,46]},
 sleep:{ground:0,back:`<rect x="6" y="70" width="88" height="22" rx="10" fill="#7cc4e6" ${st}/><rect x="8" y="54" width="32" height="20" rx="8" fill="#fff" ${st}/>`,headAt:[26,54,.8],face:{shut:1},front:`<path d="M38 60q40-8 56 14v10H38z" fill="${SH}" ${st}/><path d="M48 20h9l-9 10h9M64 8h11l-11 12h11" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},
 dance:{legs:['M48 62L40 88','M54 62L72 70L66 84'],feet:[[37,92],[66,87]],torso:'M48 42L52 60',headAt:[46,22],arms:['M44 42L26 30L30 14','M54 44L70 52L82 42'],front:`<path d="M80 26V10l10-2v14" fill="none" stroke="#e5646e" stroke-width="2.600"/><circle cx="77" cy="26" r="3.600" fill="#e5646e"/><circle cx="87" cy="22" r="3.600" fill="#e5646e"/>`},
 // touching a part (the song)
 head:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,28],arms:['M42 46L22 30L42 13','M58 46L78 30L58 13']},
 shoulders:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,24],arms:['M42 48L20 54L38 43','M58 48L80 54L62 43']},
 knees:{legs:['M44 62L36 74L40 88','M56 62L64 74L60 88'],feet:[[37,92],[63,92]],torso:'M50 40V58',headAt:[50,20],arms:['M42 42L28 58L36 73','M58 42L72 58L64 73']},
 feet:{legs:['M66 46L64 88'],feet:[[58,92]],torso:'M66 40L40 42',headAt:[24,50],arms:['M42 46L50 66L56 88']},
 eyes:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,26,.95],arms:['M42 48L22 46L41 27','M58 48L78 46L59 27']},
 ears:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,26],arms:['M42 48L16 46L32 28','M58 48L84 46L68 28']},
 nose:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,26,.95],arms:['M42 48L34 64','M58 48L76 44L54 31']},
 mouth:{legs:['M46 66V88','M54 66V88'],feet:[[43,92],[57,92]],torso:'M50 46V64',headAt:[50,24,.95],arms:['M42 48L34 64','M58 48L76 52L55 35']}
};
// The moves use the therapist's own boy; touching a part (the song) stays drawn.
const MOVES=['run','walk','jump','clap','wave','crawl','sleep','dance'];
const act=id=>svg('0 0 100 100',window.REAL_IMG&&MOVES.includes(id)?REAL_IMG(id,100):kid(POSE[id]),'act-art');
// what hurt him (stories)
const tree=`<path d="M70 92q4-4 3-34h12q-1 30 3 34z" fill="#a87b5a" ${st}/><circle cx="79" cy="38" r="20" fill="#6cc08b" ${st}/>`;
const bolt=(x,y)=>`<path d="M${x} ${y}l4-9 2 8 8-3-5 7 8 4-9 1 1 9-6-6-7 5 2-9-8-3z" fill="#f6c94c" ${thin}/>`;
const bike=`<circle cx="24" cy="76" r="15" fill="none" ${st}/><circle cx="72" cy="76" r="15" fill="none" ${st}/><path d="M24 76l14-24h24l10 24M38 52l12 24h22M50 76l12-24" fill="none" stroke="#e5646e" stroke-width="4" stroke-linejoin="round"/><path d="M34 46h10M62 52l-4-12h-8" fill="none" ${st}/>`;
const STORY={
 fell:svg('0 0 100 100',gs(50,92,38)+`<path d="M62 92l6-12 14-2 8 14z" fill="#9aa7b2" ${st}/>`+limb('M52 70L70 82',PA,7)+limb('M50 72L64 90',PA,7)+limb('M52 68L34 62',SH,16)+limb('M36 64L20 84',SK,5)+smallHead(22,50,.82,{sad:1})+mv('M30 18q8-8 18-4M36 28q6-6 14-3')),
 bumped:svg('0 0 100 100',gs(40,94,28)+`<rect x="66" y="10" width="26" height="84" rx="2" fill="#4fb3a8" ${st}/><circle cx="72" cy="54" r="3" fill="#f6c94c" ${thin}/>`+kid({ground:0,legs:['M36 66V88','M44 66V88'],feet:[[33,92],[47,92]],torso:'M40 46V64',headAt:[42,28,.85],face:{sad:1},arms:['M34 48L26 66','M46 48L54 60']})+bolt(60,24)),
 cut:svg('0 0 100 100',`<g transform="rotate(-30 50 50)"><path d="M46 8l8 44M54 8l-8 44" stroke="#9aa7b2" stroke-width="8" stroke-linecap="round"/><path d="M46 8l8 44M54 8l-8 44" stroke="#e3e9ee" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="66" r="11" fill="none" stroke="#e5646e" stroke-width="6"/><circle cx="60" cy="66" r="11" fill="none" stroke="#e5646e" stroke-width="6"/></g>`+bolt(30,20)),
 bike:svg('0 0 100 100',gs(48,94,40)+bike),ball:svg('0 0 100 100',gs(50,92,26)+`<circle cx="50" cy="58" r="32" fill="#fff" ${st}/><path d="M50 42l14 10-5 16H41l-5-16zM50 42V26M64 52l16-6M59 68l10 14M41 68L31 82M36 52l-16-6" fill="${K}" ${thin}/>`),
 tree:svg('36 6 70 92',tree),stone:svg('0 0 100 100',gs(50,86,38)+`<path d="M14 84q0-30 20-40 22-14 40 6 16 12 14 34z" fill="#9aa7b2" ${st}/><path d="M34 52q8-8 18-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`),
 door:svg('0 0 100 100',`<rect x="24" y="6" width="52" height="88" rx="3" fill="#a87b5a" ${st}/><rect x="30" y="12" width="40" height="82" fill="#4fb3a8" ${st}/><rect x="37" y="20" width="26" height="26" rx="3" fill="#3f9a90" ${thin}/><rect x="37" y="54" width="26" height="30" rx="3" fill="#3f9a90" ${thin}/><circle cx="66" cy="54" r="3" fill="#f6c94c" ${thin}/>`)
};
if(window.REAL_IMG)for(const[id,f]of Object.entries({fell:'fell',bumped:'bumped',cut:'cut-finger',bike:'bicycle',ball:'ball',tree:'tree',stone:'stone',door:'door-closed'}))STORY[id]=svg('0 0 100 100',REAL_IMG(f,100));
const story=id=>STORY[id]||act(id);
const bandage=()=>svg('-24 -24 48 48',band(0,0,-30,1.2));
const die=()=>svg('0 0 100 100',`<rect x="12" y="12" width="76" height="76" rx="18" fill="#e5646e" ${st}/>${[[32,32],[68,32],[50,50],[32,68],[68,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}<path d="M24 24q4-4 12-4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`,'die-art');
const stay=()=>svg('0 0 100 100',`<circle cx="50" cy="50" r="42" fill="#fff" ${st}/><path d="M34 60V36q0-5 5-5t5 5v-6q0-5 5-5t5 5v5q0-5 5-5t5 5v6q0-4 4-4t4 4v18q0 20-20 20-14 0-18-12z" fill="${SK}" ${st}/>`);
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e9f3fb"/><path d="M0 196h300v26q0 28-28 28H28q-28 0-28-28z" fill="#cfe6d8"/>`+put(kid(POSE.head),4,70,1.5)+put(kid(POSE.dance),150,70,1.5),'body-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 touch:'<path d="M9 11V5a1.500 1.500 0 0 1 3 0v6M12 10a1.500 1.500 0 0 1 3 0v1a1.500 1.500 0 0 1 3 0v4a6 6 0 0 1-6 6c-3 0-4-2-7-6a1.600 1.600 0 0 1 2.500-2L9 14z"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500v.1M15.500 15.500v.1M12 12v.1M15.500 8.500v.1M8.500 15.500v.1"/>',band:'<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M10 10l4 4M12 9v.1M15 12v.1M12 15v.1M9 12v.1"/>',song:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',body:'<circle cx="12" cy="5" r="2.500"/><path d="M12 8v7M6 10l6 1 6-1M12 15l-3 6M12 15l3 6"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
window.BODY_ART={face,body,act,story,bandage,die,stay,hero,icon,FACE,BODY,poses:Object.keys(POSE),stories:Object.keys(STORY),parts:[...new Set([...Object.keys(FACE),...Object.keys(BODY)])]};
})();
