'use strict';
/* Lesson 9 · قطط وكلاب — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). One cat and one dog, side view
   facing left, in six poses; every body part takes its own colour so the child can colour it. Furniture 120×100. */
(()=>{
const K='#22445a';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) scale(${s})${r?` rotate(${r} 50 50)`:''}">${b}</g>`;
const limb=(d,c,w=8)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const el=(cx,cy,rx,ry,c)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${st}/>`;
const gs=(y=93,rx=36)=>`<ellipse cx="54" cy="${y}" rx="${rx}" ry="4" fill="${K}" opacity=".1"/>`;
// coats: animal colours, and crayons for colouring
const COAT={grey:'#aeb9c2',orange:'#f0a35c',white:'#fffdf7',brown:'#c98f5b'};
const CRAYON={red:'#e5646e',blue:'#4f9bd9',green:'#6cc08b',yellow:'#f6c94c'};
const WHITE='#ffffff';
// the head around (0,0): colours per part; shut = eyes closed
function head(kind,c,o={}){
 const eye=o.shut?`<path d="M-10 -2q4 4 8 0" fill="none" ${thin}/>`:`<circle cx="-6" cy="-3" r="3.2" fill="${K}"/><circle cx="-5" cy="-4" r="1.1" fill="#fff"/>`;
 const mud=o.mud?`<path d="M-4 -15q9-3 13 4 0 8-7 9-10-2-6-13zM-18 8q9-5 11 2-3 7-10 5z" fill="#7a5a44"/>`:'';
 const bow=o.bow?`<path d="M4 -19L-8 -27v14zM4 -19l12-8v14z" fill="#e5646e" ${st}/><circle cx="4" cy="-19" r="4" fill="#f2a7b8" ${st}/>`:'';
 const stick=o.stick?`<path d="M-30 10L4 13" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M-30 10L4 13" stroke="#a87b5a" stroke-width="4" stroke-linecap="round"/><path d="M-22 10l-4-7" stroke="#a87b5a" stroke-width="3" stroke-linecap="round"/>`:'';
 if(kind==='cat')return`<path d="M-14 -10L-16 -32 0 -17zM5 -18L19 -30 15 -6z" fill="${c.ears}" ${st}/><ellipse rx="19" ry="17" fill="${c.head}" ${st}/>${mud}${eye}<path d="M-19 4h5l-2.500 3z" fill="#e5646e" ${thin}/><path d="M-15 8q4 3 7 0" fill="none" ${thin}/><path d="M-9 4l13-2M-9 7l13 2" ${thin}/>${stick}${bow}`;
 return`<ellipse rx="18" ry="16.500" fill="${c.head}" ${st}/><ellipse cx="-14" cy="6" rx="11" ry="8.500" fill="${c.head}" ${st}/>${mud}${eye}<ellipse cx="-22" cy="2" rx="3.600" ry="3" fill="${K}"/><path d="M-19 10q4 3 8 0" fill="none" ${thin}/><path d="M4 -16q16 0 13 22-3 9-10 7-7-4-7-18z" fill="${c.ears}" ${st}/>${stick}${bow}`;
}
const parts=c=>typeof c==='string'?{head:c,ears:c,body:c,legs:c,tail:c}:c;
const coat=(kind,col)=>{const m=COAT[col]||col,c=parts(m);if(kind==='dog')c.ears={brown:'#8d5f3e',white:'#c7b299',grey:'#7d8993',orange:'#b5713f'}[col]||m;return c;};
const tailOf=(kind,c,d)=>limb(d||(kind==='cat'?'M82 58Q98 52 92 34Q88 24 80 30':'M83 55Q94 50 93 34'),c,6);
const POSE={
 stand:(k,c,o)=>gs()+tailOf(k,c.tail)+[40,52,70,82].map(x=>limb(`M${x} 68V87`,c.legs,7)).join('')+el(61,59,27,16,c.body)+put(head(k,c,o),30,40),
 walk:(k,c,o)=>gs()+tailOf(k,c.tail)+limb('M42 66L34 87',c.legs,7)+limb('M50 68L58 87',c.legs,7)+limb('M74 68L66 87',c.legs,7)+limb('M80 66L90 86',c.legs,7)+el(61,57,27,16,c.body)+put(head(k,c,o),30,38),
 sit:(k,c,o)=>gs()+tailOf(k,c.tail,'M78 86Q98 88 94 70')+el(60,64,20,26,c.body)+el(70,79,15,11,c.legs)+limb('M46 64V87',c.legs,7)+limb('M57 66V87',c.legs,7)+put(head(k,c,o),46,32),
 sleep:(k,c)=>`<ellipse cx="50" cy="82" rx="46" ry="14" fill="#7cc4e6" ${st}/><ellipse cx="50" cy="78" rx="38" ry="9" fill="#cdeefa" ${thin}/>`+el(57,62,32,20,c.body)+limb('M86 70Q70 86 46 80',c.tail,6)+put(head(k,c,{shut:1}),28,64)+`<path d="M44 22h10l-10 11h10M62 8h13l-13 14h13" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
 eat:(k,c,o)=>gs()+tailOf(k,c.tail)+[48,58,74,84].map(x=>limb(`M${x} 66V87`,c.legs,7)).join('')+el(65,58,25,16,c.body)+`<path d="M4 76h34l-4 15H8z" fill="#e5646e" ${st}/><path d="M6 76q15-12 30 0z" fill="#c98f5b" ${st}/>`+put(head(k,c,o),34,56),
 jump:(k,c,o)=>gs(95,24)+`<path d="M34 94q4-6 8 0M66 94q4-6 8 0" fill="none" stroke="#9aa7b2" stroke-width="2.400" stroke-linecap="round"/>`+put(tailOf(k,c.tail)+limb('M42 64L22 74',c.legs,7)+limb('M50 68L34 82',c.legs,7)+limb('M76 66L92 82',c.legs,7)+limb('M82 62L100 74',c.legs,7)+el(61,57,27,15,c.body)+put(head(k,c,o),30,38),4,2,.9,18),
 play:(k,c,o)=>gs()+tailOf(k,c.tail,'M80 84Q98 84 92 64')+el(64,64,19,25,c.body)+el(73,79,14,11,c.legs)+limb('M60 68V87',c.legs,7)+limb('M50 62L28 62',c.legs,7)+put(head(k,c,o),52,30)+`<circle cx="15" cy="78" r="13" fill="${k==='cat'?'#4fb3a8':'#f6c94c'}" ${st}/><path d="${k==='cat'?'M4 74q11 8 22 0M5 84q10-8 20 0M15 65v26':'M6 68q9 10 0 20M24 68q-9 10 0 20'}" fill="none" ${thin}/>`
};
const pet=(kind,col,pose='stand',o={})=>svg('-2 -2 106 102',POSE[pose](kind,coat(kind,col),o),'pet-art');
// two of them (level 3)
const two=(kind,col,pose)=>svg('0 0 112 112',put(POSE[pose](kind,coat(kind,col),{}),42,0,.68)+put(POSE[pose](kind,coat(kind,col),{}),0,42,.68),'pet-art');
const sized=(kind,col,size)=>svg('0 0 100 100',`<path d="M4 95h92" stroke="#8fd0a5" stroke-width="5" stroke-linecap="round"/>`+put(POSE.sit(kind,coat(kind,col),{}),size==='big'?0:25,size==='big'?2:48,size==='big'?.95:.5),'pet-art');
// a dog in the shop: colour + what makes it special + size
const shopDog=(col,f,size='big')=>{const o={[f]:1},s=size==='big'?1:.56,extra=f==='ball'?`<circle cx="14" cy="80" r="11" fill="#f6c94c" ${st}/><path d="M7 72q7 8 0 16M21 72q-7 8 0 16" fill="none" ${thin}/>`:f==='wag'?`<path d="M100 26q6 6 4 14M82 26q-4 5-2 11" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round"/>`:'';
 return svg('-4 8 112 90',`<g transform="translate(${size==='big'?0:24} ${size==='big'?0:43}) scale(${s})">${POSE.stand('dog',coat('dog',col),o)}${extra}</g>`,'pet-art');};
// colouring picture: c = {part: colour}
const colouring=(kind,c)=>svg('-2 -2 106 102',POSE.stand(kind,Object.assign({head:WHITE,ears:WHITE,body:WHITE,legs:WHITE,tail:WHITE},c),{}),'pet-art');
// where each part is, in % of the picture (for tapping)
const SPOT={cat:{ears:[8,6,42,20],head:[8,27,40,28],body:[49,42,30,24],legs:[34,68,52,24],tail:[79,22,20,42]},dog:{ears:[32,21,16,34],head:[2,24,29,32],body:[50,42,29,24],legs:[34,68,52,24],tail:[80,22,19,40]}};
const crayon=id=>svg('0 0 80 80',`<g transform="rotate(35 40 40)"><path d="M28 24L40 4l12 20z" fill="#f6d1b4" ${st}/><path d="M36 11L40 4l4 7z" fill="${CRAYON[id]}" ${st}/><rect x="28" y="24" width="24" height="46" rx="3" fill="${CRAYON[id]}" ${st}/><path d="M36 26v42M44 26v42" ${thin} opacity=".4"/><rect x="28" y="62" width="24" height="10" rx="3" fill="#c7d0d8" ${st}/></g>`,'crayon-art');

/* ---------- furniture (120×100); the cat comes out underneath ---------- */
const FU={
 bed:`<path d="M10 20v66M110 44v42" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M10 20v66M110 44v42" stroke="#a87b5a" stroke-width="5" stroke-linecap="round"/><path d="M12 48h96v24H12z" fill="#e5646e" ${st}/><path d="M12 40q0-8 10-8h18q8 0 8 16H12z" fill="#fff" ${st}/><path d="M48 48q30-10 60 0v12H48z" fill="#ef8f8f" ${st}/>`,
 chair:`<path d="M40 10h40v44H40z" fill="#c98f5b" ${st}/><path d="M50 18v30M60 18v30M70 18v30" ${thin}/><path d="M32 54h56v10H32z" fill="#f6c94c" ${st}/>`+limb('M38 68V90','#c98f5b',5)+limb('M82 68V90','#c98f5b',5),
 table:limb('M22 46V90','#a87b5a',6)+limb('M98 46V90','#a87b5a',6)+`<rect x="6" y="30" width="108" height="14" rx="5" fill="#c98f5b" ${st}/><path d="M14 37h92" ${thin} opacity=".5"/>`,
 sofa:`<path d="M22 24q0-10 10-10h56q10 0 10 10v34H22z" fill="#4fb3a8" ${st}/><path d="M60 14v30" ${thin}/><path d="M22 44h76v22H22z" fill="#6ccabf" ${st}/><path d="M6 44q0-8 8-8t8 8v34H6zM98 44q0-8 8-8t8 8v34H98z" fill="#4fb3a8" ${st}/><path d="M6 66h108v12H6z" fill="#4fb3a8" ${st}/><path d="M16 80v10M104 80v10" stroke="#a87b5a" stroke-width="6" stroke-linecap="round"/>`,
 cupboard:`<rect x="24" y="4" width="72" height="72" rx="4" fill="#c98f5b" ${st}/><path d="M60 4v72" ${st}/><rect x="30" y="12" width="24" height="56" rx="3" fill="#d9a877" ${thin}/><rect x="66" y="12" width="24" height="56" rx="3" fill="#d9a877" ${thin}/><circle cx="55" cy="42" r="2.500" fill="${K}"/><circle cx="65" cy="42" r="2.500" fill="${K}"/><path d="M32 78v12M88 78v12" stroke="#a87b5a" stroke-width="7" stroke-linecap="round"/>`
};
const furniture=id=>svg('0 0 120 100',`<ellipse cx="60" cy="92" rx="52" ry="5" fill="${K}" opacity=".1"/>`+FU[id],'furn-art');
// the cat drawn over the furniture's lower edge, so it looks out from under it
const found=(id,cat)=>svg('0 0 120 100',`<ellipse cx="60" cy="92" rx="52" ry="5" fill="${K}" opacity=".1"/>`+FU[id]+`<g class="peek">${put(head('cat',coat('cat',cat.col),{}),60,82,cat.size==='small'?.55:.9)}</g>`,'furn-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fdf1e2"/><path d="M0 186h300v36q0 28-28 28H28q-28 0-28-28z" fill="#f2d9b8"/><rect x="30" y="22" width="92" height="74" rx="8" fill="#cdeefa" ${st}/><path d="M76 22v74M30 59h92" ${st}/>`+put(POSE.sit('cat',coat('cat','orange'),{}),10,100,1.35)+put(POSE.stand('dog',coat('dog','brown'),{stick:1}),140,84,1.5),'pets-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 doing:'<path d="M13 4a1.600 1.600 0 1 0 .1 0"/><path d="M6 11l5-2 4 3 3 1M11 10l-1 5 4 2 1 4M10 15l-4 4"/>',shop:'<path d="M4 10 6 4h12l2 6M5 10v10h14V10"/><path d="M4 10a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0 2.700 2.700 0 0 0 5.300 0M10 20v-5h4v5"/>',sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3zM6 18v2M18 18v2"/>',brush:'<path d="M14 4l6 6-7 7-6-6z"/><path d="M7 11c-3 1-2 5-4 7 3 1 8 0 10-1"/>',
 paw:'<circle cx="6" cy="11" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="18" cy="11" r="2"/><path d="M12 11c-3 0-5.500 3-5 6 .6 2.600 3 1.500 5 1.500s4.400 1.100 5-1.500c.5-3-2-6-5-6z"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
window.PETS_ART={pet,two,sized,shopDog,colouring,SPOT,crayon,furniture,found,hero,icon,COAT,CRAYON,poses:Object.keys(POSE),furn:Object.keys(FU)};
})();
