'use strict';
/* Lesson 7 · الباصات — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): navy outline, flat soft
   colours, one white highlight, a soft ground shadow. Buses face left (forward in Arabic). Cards/things/places 80×80,
   song pictures 160×110, the bus to build 220×130. People on the trip board come from lesson 4 (HOUSE_ART.person). */
(()=>{
const K='#22445a',SK='#f6d1b4',GL='#cdeefa';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const hi=(d,w=3)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity=".6"/>`;
const gs=(cx=40,cy=73,rx=28)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.4" fill="${K}" opacity=".1"/>`;
const svg=(vb,body,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const put=(body,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const col=c=>(window.MY_BUSES.colors[c]||{hex:c}).hex;
const wheel=(x,y,r=14)=>`<g class="wheel"><circle cx="${x}" cy="${y}" r="${r}" fill="#3d4650" ${st}/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="#c7d0d8" ${thin}/><path d="M${x-r*.45} ${y}h${r*.9}M${x} ${y-r*.45}v${r*.9}" ${thin}/></g>`;
const slot=body=>`<g class="slot-ghost" fill="#ffffff99" stroke="#9fbfd4" stroke-width="2" stroke-dasharray="5 4">${body}</g>`;

/* ---------- people on the bus: a head-and-shoulders passenger (60×60) ---------- */
function passenger({kind='girl',hair='brown',shirt='red'}){
 const hc=(window.MY_BUSES.hair[hair]||{hex:hair}).hex;
 let b=`<path d="M8 60q0-16 22-16t22 16z" fill="${col(shirt)}" ${st}/><rect x="25" y="38" width="10" height="8" fill="${SK}"/>`;
 if(kind==='girl')b+=`<path d="M13 32q-2-22 17-22t17 22v14q-4 4-8 0V30H21v16q-4 4-8 0z" fill="${hc}" ${thin}/>`;
 b+=`<circle cx="30" cy="27" r="13" fill="${SK}" ${st}/>`;
 b+=kind==='girl'?`<path d="M17 26q0-14 13-14t13 14q-7-7-13-7t-13 7z" fill="${hc}" ${thin}/>`:`<path d="M17 25q-1-14 13-14 14 0 13 14-4-6-9-6-3 3-8 2-5 0-9 4z" fill="${hc}" ${thin}/>`;
 b+=`<circle cx="25.5" cy="28" r="1.8" fill="${K}"/><circle cx="34.5" cy="28" r="1.8" fill="${K}"/><path d="M26 33q4 3 8 0" fill="none" ${thin}/><circle cx="22" cy="32" r="2" fill="#f2a7b8" opacity=".7"/><circle cx="38" cy="32" r="2" fill="#f2a7b8" opacity=".7"/>`;
 return b;
}
const passengerArt=p=>svg('0 0 60 60',passenger(p),'pass-art');

/* ---------- the bus to build (220×130), facing left; missing parts show as dashed ghosts ---------- */
const WIN=[[80,30],[112,30],[144,30],[176,30]];
const PARTS={
 windows:()=>WIN.map(([x,y])=>`<rect x="${x}" y="${y}" width="26" height="28" rx="4" fill="${GL}" ${thin}/>`).join('')+hi('M84 36l6-4M116 36l6-4',2),
 door:()=>`<rect x="48" y="32" width="26" height="66" rx="3" fill="#e3e9ee" ${thin}/><rect x="51" y="36" width="9" height="56" rx="2" fill="${GL}" ${thin}/><rect x="62" y="36" width="9" height="56" rx="2" fill="${GL}" ${thin}/>`,
 wheels:()=>wheel(46,104)+wheel(170,104),
 driver:()=>`<g class="drv"><circle cx="30" cy="44" r="8" fill="${SK}" ${thin}/><path d="M21 41q0-9 9-9t9 9z" fill="#3f5f8a" ${thin}/><path d="M20 41h21" ${st}/><circle cx="27" cy="45" r="1.2" fill="${K}"/><path d="M22 60q0-8 8-8t8 8z" fill="#3f5f8a" ${thin}/><ellipse cx="38" cy="58" rx="7" ry="3" fill="none" stroke="${K}" stroke-width="2.4"/></g>`,
 light:()=>`<rect x="13" y="82" width="12" height="9" rx="3" fill="#f6c94c" ${thin}/><path d="M10 84l-6-2M10 89l-6 2" stroke="#f6c94c" stroke-width="2.4" stroke-linecap="round"/>`,
 mirror:()=>`<path d="M14 34l-7-2v10" fill="none" ${st}/><rect x="2" y="40" width="9" height="13" rx="3" fill="#c7d0d8" ${st}/>`
};
const GHOST={
 windows:()=>WIN.map(([x,y])=>`<rect x="${x}" y="${y}" width="26" height="28" rx="4"/>`).join(''),
 door:()=>`<rect x="48" y="32" width="26" height="66" rx="3"/>`,
 wheels:()=>`<circle cx="46" cy="104" r="14"/><circle cx="170" cy="104" r="14"/>`,
 driver:()=>`<circle cx="30" cy="46" r="9"/>`,
 light:()=>`<rect x="13" y="82" width="12" height="9" rx="3"/>`,
 mirror:()=>`<rect x="2" y="40" width="9" height="13" rx="3"/>`
};
function bus(color='yellow',parts={},people=[],pop=''){
 const c=col(color);
 let b=`<ellipse cx="110" cy="120" rx="98" ry="5" fill="${K}" opacity=".1"/>`;
 b+=`<path d="M12 34q0-16 16-16h168q8 0 8 8v66q0 8-8 8H20q-8 0-8-8z" fill="${c}" ${st}/>`;
 b+=`<path d="M14 76h188" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M14 76h188" ${thin}/>`;
 b+=`<path d="M16 28q0-6 6-6h20v42H16z" fill="${GL}" ${thin}/>`;           // windscreen
 b+=`<path d="M30 100a16 16 0 0 1 32 0M154 100a16 16 0 0 1 32 0" fill="#3d4650" ${thin}/>`; // wheel arches
 b+=hi('M24 24h150',2.6);
 for(const k of ['windows','door','driver','light','mirror','wheels']){
  if(parts[k])b+=`<g class="p p-${k}${k===pop?' pop':''}">${PARTS[k]()}</g>`;else b+=slot(GHOST[k]());
 }
 people.forEach((p,i)=>{if(i<WIN.length){const[x,y]=WIN[i];b+=`<g class="rider${p.pop?' pop':''}">${put(passenger(p),x+1,y+2,.4)}</g>`;}});
 return svg('0 0 220 130',b,'bus-art');
}

/* ---------- bus parts as cards (80×80) ---------- */
const PCARD={
 wheels:gs(40,72,30)+wheel(22,50,15)+wheel(58,50,15),
 door:gs(40,74,18)+`<rect x="24" y="8" width="32" height="64" rx="4" fill="#e3e9ee" ${st}/><rect x="28" y="13" width="11" height="54" rx="2" fill="${GL}" ${thin}/><rect x="41" y="13" width="11" height="54" rx="2" fill="${GL}" ${thin}/>`+hi('M31 18v14',2),
 windows:`<rect x="4" y="20" width="72" height="40" rx="6" fill="#f6c94c" ${st}/>`+[0,1,2].map(i=>`<rect x="${9+i*22}" y="26" width="18" height="24" rx="3" fill="${GL}" ${thin}/>`).join('')+hi('M12 30l5-3M34 30l5-3',2),
 driver:gs(40,74,24)+`<path d="M14 72q0-22 26-22t26 22z" fill="#3f5f8a" ${st}/><circle cx="40" cy="34" r="15" fill="${SK}" ${st}/><path d="M24 30q0-16 16-16t16 16z" fill="#3f5f8a" ${st}/><path d="M22 30h36" ${st}/><circle cx="35" cy="36" r="1.8" fill="${K}"/><circle cx="45" cy="36" r="1.8" fill="${K}"/><path d="M35 42q5 3 10 0" fill="none" ${thin}/><ellipse cx="40" cy="66" rx="16" ry="6" fill="none" stroke="${K}" stroke-width="3.4"/>`,
 light:gs(40,72,22)+`<rect x="14" y="26" width="52" height="34" rx="10" fill="#f6c94c" ${st}/><circle cx="40" cy="43" r="11" fill="#fff8d6" ${st}/><path d="M8 30l-6-4M6 43H0M8 56l-6 4M72 30l6-4M74 43h6M72 56l6 4" stroke="#f6c94c" stroke-width="3" stroke-linecap="round"/>`,
 mirror:gs(40,74,18)+`<path d="M60 16 40 22v20" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><rect x="28" y="38" width="24" height="32" rx="7" fill="#c7d0d8" ${st}/><rect x="32" y="42" width="16" height="24" rx="5" fill="#e3f3fb"/>`+hi('M35 46l6-3',2)
};
const part=id=>svg('0 0 80 80',PCARD[id]||'','part-art');

/* ---------- bus from the front (80×80), for the cards ---------- */
function busFront(color){
 const c=col(color);
 return gs(40,74,24)+`<rect x="16" y="62" width="10" height="10" rx="3" fill="#3d4650" ${thin}/><rect x="54" y="62" width="10" height="10" rx="3" fill="#3d4650" ${thin}/><rect x="12" y="8" width="56" height="58" rx="9" fill="${c}" ${st}/><rect x="17" y="14" width="46" height="26" rx="5" fill="${GL}" ${thin}/><path d="M24 38l14-16" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="52" r="5" fill="#fff8d6" ${thin}/><circle cx="58" cy="52" r="5" fill="#fff8d6" ${thin}/><rect x="31" y="48" width="18" height="9" rx="2" fill="#c7d0d8" ${thin}/>`+hi('M20 18l8-3',2.4);
}
const busCard=c=>svg('0 0 80 80',busFront(c),'busf-art');
// a group of n small buses for a card
const BUS_SPOTS={1:[[20,20,.75]],2:[[2,22,.55],[38,22,.55]],3:[[2,4,.48],[40,4,.48],[21,40,.48]],4:[[4,2,.46],[40,2,.46],[4,40,.46],[40,40,.46]],
 5:[[2,2,.42],[46,2,.42],[24,24,.42],[2,46,.42],[46,46,.42]],6:[[0,6,.38],[27,6,.38],[54,6,.38],[0,44,.38],[27,44,.38],[54,44,.38]]};
const buses=(n,c)=>svg('0 0 88 80',BUS_SPOTS[n].map(([x,y,s])=>put(busFront(c),x,y,s)).join(''),'buses-art');
// a piece of a bus (wheels / windows / light) in a colour, n of them (L3 cards)
function chip(p,c){const h=col(c);
 if(p==='wheels')return`<rect x="2" y="2" width="56" height="20" rx="3" fill="${h}" ${st}/><path d="M6 22a9 9 0 0 1 18 0M36 22a9 9 0 0 1 18 0" fill="#3d4650"/>${wheel(15,23,8)}${wheel(45,23,8)}`;
 if(p==='windows')return`<rect x="2" y="2" width="56" height="30" rx="3" fill="${h}" ${st}/><rect x="7" y="7" width="13" height="16" rx="2" fill="${GL}" ${thin}/><rect x="24" y="7" width="13" height="16" rx="2" fill="${GL}" ${thin}/><rect x="41" y="7" width="13" height="16" rx="2" fill="${GL}" ${thin}/>`;
 return`<rect x="2" y="2" width="56" height="30" rx="6" fill="${h}" ${st}/><circle cx="14" cy="17" r="7" fill="#fff8d6" ${thin}/><circle cx="46" cy="17" r="7" fill="#fff8d6" ${thin}/><rect x="23" y="12" width="14" height="10" rx="2" fill="#c7d0d8" ${thin}/>`;}
const CHIP_SPOTS={1:[[14,22,1]],2:[[14,4,.95],[14,42,.95]],3:[[2,6,.72],[44,6,.72],[23,46,.72]]};
const chips=(p,n,c)=>svg('0 0 88 80',CHIP_SPOTS[n].map(([x,y,s])=>put(chip(p,c),x,y,s)).join(''),'chips-art');

/* ---------- the bus song (160×110): each picture has a moving part ---------- */
const ground=`<rect y="96" width="160" height="14" fill="#c7d0d8"/><path d="M0 96h160" stroke="#9aa7b2" stroke-width="2"/>`;
const sky=`<rect width="160" height="110" fill="#e9f6fc"/>`;
function mum(skin,dress,x,y,shh){return`<g transform="translate(${x} ${y})"><rect x="-4" y="36" width="44" height="40" rx="6" fill="#9fbfd4" ${thin}/><path d="M2 76V46q0-12 16-12t16 12v30z" fill="${dress}" ${st}/><circle cx="18" cy="22" r="11" fill="${skin}" ${st}/><path d="M7 22q-1-14 11-14t11 14q-4-6-11-6t-11 6z" fill="#6b4a32" ${thin}/><circle cx="14.5" cy="22" r="1.4" fill="${K}"/><circle cx="21.5" cy="22" r="1.4" fill="${K}"/>${shh?`<g class="shh"><path d="M18 27v-8" stroke="${skin}" stroke-width="4" stroke-linecap="round"/><path d="M18 27v-8" fill="none" ${thin}/></g>`:`<path d="M15 27q3 2 6 0" fill="none" ${thin}/>`}</g>`;}
function baby(x,y,cry){return`<g transform="translate(${x} ${y})" class="${cry?'cry':''}"><ellipse cx="10" cy="20" rx="11" ry="8" fill="#7cc4e6" ${thin}/><circle cx="10" cy="8" r="8" fill="${SK}" ${thin}/>${cry?`<path d="M6 6l2 1M14 6l-2 1" ${thin}/><ellipse cx="10" cy="12" rx="2.4" ry="2" fill="#c0505c"/><path d="M5 9v4M15 9v4" stroke="#7cc4e6" stroke-width="1.6" stroke-linecap="round" class="tear"/>`:`<path d="M6 7q2-2 3 0M11 7q2-2 3 0M8 11q2 1.4 4 0" fill="none" ${thin}/>`}</g>`;}
const SONG={
 wheels:()=>sky+ground+put(bus('yellow',{windows:1,door:1,wheels:1,driver:1,light:1,mirror:1}).replace(/<svg[^>]*>|<\/svg>/g,''),8,8,.66)+`<path d="M4 84h14M2 92h10" stroke="${K}" stroke-width="2" stroke-linecap="round" opacity=".4"/>`,
 doors:()=>sky+ground+`<rect x="40" y="10" width="80" height="86" rx="8" fill="#f6c94c" ${st}/><rect x="50" y="20" width="60" height="76" fill="#3d4650"/><g class="door-l"><rect x="50" y="20" width="30" height="76" fill="#e3e9ee" ${thin}/><rect x="55" y="26" width="20" height="62" rx="3" fill="${GL}" ${thin}/></g><g class="door-r"><rect x="80" y="20" width="30" height="76" fill="#e3e9ee" ${thin}/><rect x="85" y="26" width="20" height="62" rx="3" fill="${GL}" ${thin}/></g><path d="M44 96h72" ${st}/>`,
 people:()=>`<rect width="160" height="110" fill="#e9f6fc"/><rect x="0" y="8" width="160" height="38" fill="${GL}"/><path d="M0 46h160" ${thin}/>`+[0,1,2].map(i=>`<g class="bob b${i}"><rect x="${10+i*50}" y="44" width="40" height="44" rx="6" fill="#4f9bd9" ${thin}/>${put(passenger([{kind:'girl',hair:'brown',shirt:'green'},{kind:'boy',hair:'black',shirt:'blue'},{kind:'boy',hair:'yellow',shirt:'red'}][i]),14+i*50,30,.55)}</g>`).join('')+`<rect y="88" width="160" height="22" fill="#9aa7b2"/>`,
 wipers:()=>sky+ground+`<rect x="24" y="6" width="112" height="90" rx="14" fill="#f6c94c" ${st}/><rect x="34" y="14" width="92" height="48" rx="8" fill="${GL}" ${thin}/><g class="wiper"><path d="M80 60L50 24" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/><path d="M80 60 50 24" stroke="#3d4650" stroke-width="2"/></g><circle cx="80" cy="60" r="3" fill="${K}"/><circle cx="40" cy="78" r="8" fill="#fff8d6" ${thin}/><circle cx="120" cy="78" r="8" fill="#fff8d6" ${thin}/><rect x="64" y="72" width="32" height="14" rx="3" fill="#c7d0d8" ${thin}/>`,
 horn:()=>sky+`<rect x="10" y="62" width="140" height="48" rx="10" fill="#a87b5a" ${st}/><circle cx="80" cy="60" r="34" fill="none" stroke="${K}" stroke-width="9"/><circle cx="80" cy="60" r="34" fill="none" stroke="#3d4650" stroke-width="5"/><path d="M80 60v30M80 60 52 46M80 60l28-14" stroke="#3d4650" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="60" r="11" fill="#e5646e" ${st} class="horn-btn"/><g class="beep" fill="none" stroke="${K}" stroke-width="2.6" stroke-linecap="round"><path d="M112 22q8 8 0 16M122 16q14 14 0 28M48 22q-8 8 0 16M38 16q-14 14 0 28"/></g>`,
 babies:()=>sky+`<rect y="92" width="160" height="18" fill="#9aa7b2"/>`+mum('#e9c9a0','#f6c94c',14,14,false)+baby(30,58,true)+mum(SK,'#6cc08b',90,14,false)+baby(106,58,true),
 mums:()=>sky+`<rect y="92" width="160" height="18" fill="#9aa7b2"/>`+mum('#e9c9a0','#f6c94c',14,14,true)+baby(30,58,false)+mum(SK,'#6cc08b',90,14,true)+baby(106,58,false),
 driver:()=>sky+`<rect x="0" y="8" width="160" height="44" fill="${GL}"/><rect y="88" width="160" height="22" fill="#9aa7b2"/><rect x="66" y="50" width="40" height="40" rx="6" fill="#4f9bd9" ${thin}/>`+put(PCARD.driver,62,18,.85)+`<g class="stop-sign"><path d="M26 92V50" stroke="#9aa7b2" stroke-width="4"/><path d="M18 22h16l10 10v16L34 58H18L8 48V32z" fill="#e5646e" ${st}/><path d="M16 40h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`
};
const song=id=>svg('0 0 160 110',(SONG[id]||(()=>''))(),'song-art song-'+id);
// the part each verse is about (L1/L2 choice), and its action (L2)
const SPART={wheels:PCARD.wheels,doors:PCARD.door,people:put(passenger({kind:'girl',hair:'brown',shirt:'green'}),-2,8,.75)+put(passenger({kind:'boy',hair:'black',shirt:'blue'}),36,8,.75),
 wipers:`<rect x="6" y="14" width="68" height="44" rx="8" fill="${GL}" ${st}/><path d="M40 56 18 26" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/><circle cx="40" cy="56" r="3" fill="${K}"/>`,
 horn:`<circle cx="40" cy="40" r="28" fill="none" stroke="${K}" stroke-width="9"/><circle cx="40" cy="40" r="28" fill="none" stroke="#3d4650" stroke-width="5"/><path d="M40 40v26M40 40 16 28M40 40l24-12" stroke="#3d4650" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="40" r="10" fill="#e5646e" ${st}/>`,
 babies:gs(40,74,24)+`<path d="M12 72q0-22 28-22t28 22z" fill="#7cc4e6" ${st}/><circle cx="40" cy="36" r="22" fill="${SK}" ${st}/><path d="M36 15q4-6 8 0" fill="none" ${st}/><path d="M30 34q3-3 6 0M44 34q3-3 6 0" fill="none" ${thin}/><circle cx="40" cy="46" r="5" fill="#f2a7b8" ${thin}/><circle cx="40" cy="46" r="2" fill="#fff"/><circle cx="26" cy="42" r="3" fill="#f2a7b8" opacity=".7"/><circle cx="54" cy="42" r="3" fill="#f2a7b8" opacity=".7"/>`,
 mums:gs(40,74,24)+`<path d="M12 74q0-22 28-22t28 22z" fill="#6cc08b" ${st}/><path d="M18 40q-2-26 22-26t22 26v14q-6 4-10 0V36H28v18q-4 4-10 0z" fill="#6b4a32" ${thin}/><circle cx="40" cy="36" r="16" fill="${SK}" ${st}/><path d="M24 34q0-16 16-16t16 16q-8-8-16-8t-16 8z" fill="#6b4a32" ${thin}/><circle cx="34" cy="37" r="2" fill="${K}"/><circle cx="46" cy="37" r="2" fill="${K}"/><path d="M35 43q5 4 10 0" fill="none" ${thin}/><circle cx="29" cy="42" r="2.4" fill="#f2a7b8" opacity=".7"/><circle cx="51" cy="42" r="2.4" fill="#f2a7b8" opacity=".7"/>`,
 driver:PCARD.driver};
const ACT={
 wheels:`<circle cx="40" cy="40" r="24" fill="none" ${st} stroke-dasharray="110 40"/><path d="M58 18l4 12-12 1" fill="none" ${st}/><path d="M22 62l-4-12 12-1" fill="none" ${st}/>`,
 doors:`<rect x="16" y="14" width="48" height="52" rx="3" fill="#3d4650" ${thin}/><rect x="10" y="14" width="18" height="52" fill="#e3e9ee" ${thin}/><rect x="52" y="14" width="18" height="52" fill="#e3e9ee" ${thin}/><path d="M34 40h-12m4-5-5 5 5 5M46 40h12m-4-5 5 5-5 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
 people:`<path d="M28 60V18M18 28l10-10 10 10M52 20v42M42 52l10 10 10-10" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
 wipers:`<path d="M14 58a30 30 0 0 1 52 0" fill="none" stroke="${K}" stroke-width="3.4" stroke-dasharray="6 5" stroke-linecap="round"/><path d="M40 62 22 30" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M40 62l18-32" stroke="#9aa7b2" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
 horn:`<path d="M14 32h12l16-12v40L26 48H14z" fill="#f6c94c" ${st}/><path d="M52 30q6 10 0 20M60 24q12 16 0 32" fill="none" ${st}/>`,
 babies:`<circle cx="40" cy="40" r="26" fill="#ffe3cc" ${st}/><path d="M28 34q4-4 8 0M44 34q4-4 8 0" fill="none" ${thin}/><ellipse cx="40" cy="52" rx="8" ry="6" fill="#c0505c" ${thin}/><path d="M28 38v10M52 38v10" stroke="#7cc4e6" stroke-width="2.4" stroke-linecap="round"/>`,
 mums:`<circle cx="40" cy="40" r="26" fill="#ffe3cc" ${st}/><circle cx="32" cy="34" r="2.2" fill="${K}"/><circle cx="48" cy="34" r="2.2" fill="${K}"/><path d="M40 62V40" stroke="#ffe3cc" stroke-width="8" stroke-linecap="round"/><path d="M36 62V42q0-4 4-4t4 4v20" fill="#ffe3cc" ${st}/>`,
 driver:`<path d="M30 10h20l14 14v20L50 58H30L16 44V24z" fill="#e5646e" ${st}/><path d="M26 34h28" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M40 58v16" stroke="#9aa7b2" stroke-width="4"/>`
};
const songPart=id=>svg('0 0 80 80',SPART[id]||'','spart-art');
const songAct=id=>svg('0 0 80 80',ACT[id]||'','act-art');

/* ---------- the trip board: places (80×80), each a little scene ---------- */
const tile=b=>`<rect width="80" height="80" fill="#e3f3fb"/><rect y="64" width="80" height="16" fill="#8fd0a5"/>${b}`;
const house=(x,y,w,h,wall,roof)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}" ${st}/><path d="M${x-4} ${y}L${x+w/2} ${y-14}L${x+w+4} ${y}z" fill="${roof}" ${st}/>`;
const PLACE={
 school:tile(house(12,30,56,36,'#fff8ec','#e5646e')+`<rect x="34" y="8" width="12" height="16" fill="#fff8ec" ${thin}/><path d="M40 8V0M40 0h10l-3 3 3 3H40" fill="#4f9bd9" ${thin}/><circle cx="40" cy="38" r="5" fill="#fff" ${thin}/><path d="M40 35v3h2" ${thin}/><rect x="18" y="46" width="10" height="9" fill="${GL}" ${thin}/><rect x="52" y="46" width="10" height="9" fill="${GL}" ${thin}/><rect x="35" y="50" width="10" height="16" fill="#a87b5a" ${thin}/>`),
 bank:tile(`<path d="M8 28 40 10l32 18z" fill="#c7d0d8" ${st}/><rect x="10" y="28" width="60" height="6" fill="#e3e9ee" ${thin}/><g fill="#fff" ${thin}><rect x="14" y="34" width="8" height="28"/><rect x="29" y="34" width="8" height="28"/><rect x="44" y="34" width="8" height="28"/><rect x="59" y="34" width="8" height="28"/></g><rect x="8" y="62" width="64" height="5" fill="#c7d0d8" ${thin}/><circle cx="40" cy="22" r="5" fill="#f6c94c" ${thin}/>`),
 shop:tile(`<rect x="12" y="26" width="56" height="40" fill="#fff8ec" ${st}/><path d="M8 26h64l-4-12H12z" fill="#e5646e" ${st}/><path d="M8 26q4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0" fill="#fff" ${thin}/><rect x="16" y="46" width="26" height="16" fill="#c98f5b" ${thin}/><circle cx="23" cy="44" r="4" fill="#e5646e" ${thin}/><circle cx="33" cy="44" r="4" fill="#6cc08b" ${thin}/><rect x="50" y="40" width="12" height="26" fill="#4f9bd9" ${thin}/>`),
 bakery:tile(house(12,32,56,34,'#fff8ec','#c98f5b')+`<ellipse cx="40" cy="44" rx="16" ry="8" fill="#e0a95f" ${st}/><path d="M32 41l3 4M40 40l3 4M48 41l3 4" stroke="#a87b5a" stroke-width="2" stroke-linecap="round"/><rect x="34" y="54" width="12" height="12" fill="#a87b5a" ${thin}/>`),
 pharmacy:tile(house(12,30,56,36,'#fff','#6cc08b')+`<path d="M35 34h10v8h8v10h-8v8H35v-8h-8V42h8z" fill="#6cc08b" ${thin}/>`),
 hospital:tile(`<rect x="14" y="10" width="52" height="56" fill="#fff" ${st}/><circle cx="40" cy="24" r="9" fill="#fff" ${thin}/><path d="M37 17h6v4h4v6h-4v4h-6v-4h-4v-6h4z" fill="#e5646e"/><g fill="${GL}" ${thin}><rect x="19" y="38" width="9" height="8"/><rect x="35" y="38" width="9" height="8"/><rect x="51" y="38" width="9" height="8"/></g><rect x="33" y="52" width="14" height="14" fill="#9aa7b2" ${thin}/>`),
 post:tile(house(12,30,56,36,'#fff8ec','#4f9bd9')+`<rect x="26" y="36" width="28" height="18" rx="2" fill="#fff" ${thin}/><path d="M26 36l14 10 14-10" fill="none" ${thin}/><rect x="60" y="48" width="10" height="18" rx="3" fill="#e5646e" ${thin}/>`),
 fire:tile(`<rect x="10" y="20" width="60" height="46" fill="#e5646e" ${st}/><rect x="8" y="14" width="64" height="8" fill="#c94a56" ${thin}/><rect x="18" y="32" width="44" height="34" fill="#3d4650" ${thin}/><path d="M18 40h44M18 48h44M18 56h44" stroke="#9aa7b2" stroke-width="1.6"/><circle cx="40" cy="26" r="3" fill="#f6c94c"/>`),
 police:tile(house(10,30,60,36,'#4f9bd9','#3f6fa8')+`<path d="M40 34l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#f6c94c" ${thin}/><rect x="34" y="54" width="12" height="12" fill="#fff" ${thin}/><rect x="36" y="6" width="8" height="6" rx="2" fill="#e5646e" ${thin}/>`),
 cinema:tile(`<rect x="12" y="22" width="56" height="44" fill="#9b7fd1" ${st}/><rect x="16" y="12" width="48" height="14" rx="3" fill="#fff" ${thin}/><g fill="${K}"><rect x="20" y="15" width="5" height="8" rx="1"/><rect x="30" y="15" width="5" height="8" rx="1"/><rect x="40" y="15" width="5" height="8" rx="1"/><rect x="50" y="15" width="5" height="8" rx="1"/></g><path d="M30 40h20l-3 18H33z" fill="#fff" ${thin}/><path d="M30 40l4 18M40 40v18M50 40l-4 18" stroke="#e5646e" stroke-width="2"/><circle cx="34" cy="38" r="3" fill="#fff8d6" ${thin}/><circle cx="40" cy="36" r="3" fill="#fff8d6" ${thin}/><circle cx="46" cy="38" r="3" fill="#fff8d6" ${thin}/>`),
 park:`<rect width="80" height="80" fill="#e3f3fb"/><rect y="50" width="80" height="30" fill="#8fd0a5"/><path d="M18 52V36M60 52V30" stroke="#a87b5a" stroke-width="4"/><circle cx="18" cy="30" r="12" fill="#6cc08b" ${thin}/><circle cx="60" cy="24" r="14" fill="#4fae6e" ${thin}/><rect x="28" y="56" width="26" height="5" rx="2" fill="#c98f5b" ${thin}/><path d="M31 61v6M51 61v6" ${thin}/><circle cx="10" cy="66" r="3" fill="#e5646e"/><circle cx="70" cy="68" r="3" fill="#f6c94c"/>`,
 pool:`<rect width="80" height="80" fill="#e3f3fb"/><rect y="40" width="80" height="40" fill="#e3e9ee"/><rect x="6" y="46" width="68" height="28" rx="4" fill="#7cc4e6" ${st}/><path d="M12 56q6-3 12 0t12 0 12 0 12 0 12 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M60 46V30M68 46V30M60 34h8M60 40h8" stroke="#9aa7b2" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="64" r="7" fill="none" stroke="#e5646e" stroke-width="4"/>`,
 home:tile(house(16,34,48,32,'#fff8ec','#e5646e')+`<rect x="34" y="48" width="12" height="18" fill="#4f9bd9" ${thin}/><rect x="20" y="42" width="10" height="9" fill="${GL}" ${thin}/><rect x="50" y="42" width="10" height="9" fill="${GL}" ${thin}/>`)
};
const place=id=>svg('0 0 80 80',`<clipPath id="tc-${id}"><rect width="80" height="80" rx="10"/></clipPath><g clip-path="url(#tc-${id})">${PLACE[id]||''}</g>`,'place-art');

/* ---------- things people go to a place for (80×80) ---------- */
const TH={
 money:gs()+`<rect x="8" y="18" width="52" height="30" rx="4" fill="#8fd0a5" ${st}/><circle cx="34" cy="33" r="8" fill="#6cc08b" ${thin}/><rect x="14" y="24" width="6" height="18" rx="2" fill="#b9e2c4"/><circle cx="56" cy="56" r="13" fill="#f6c94c" ${st}/><circle cx="56" cy="56" r="7" fill="none" stroke="#e0a92e" stroke-width="2"/>`,
 medicine:gs()+`<rect x="18" y="20" width="30" height="50" rx="6" fill="#fff" ${st}/><rect x="16" y="10" width="34" height="12" rx="3" fill="#e5646e" ${st}/><path d="M28 40h10M33 35v10" stroke="#6cc08b" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-35 62 52)"><rect x="52" y="44" width="22" height="12" rx="6" fill="#f6c94c" ${st}/><path d="M63 44v12" ${thin}/></g>`,
 bread:gs()+`<path d="M8 50q0-24 32-24t32 24q0 8-8 8H16q-8 0-8-8z" fill="#e0a95f" ${st}/><path d="M24 34l4 8M38 30l4 8M52 34l4 8" stroke="#a87b5a" stroke-width="2.6" stroke-linecap="round"/>`+hi('M18 44q4-10 14-12',3),
 bag:gs()+`<path d="M30 16q0-10 10-10t10 10" fill="none" ${st}/><rect x="16" y="16" width="48" height="56" rx="12" fill="#e5646e" ${st}/><rect x="24" y="42" width="32" height="22" rx="6" fill="#c94a56" ${thin}/><path d="M24 50h32" ${thin}/><rect x="16" y="28" width="48" height="8" fill="#f6c94c" ${thin}/>`,
 letter:gs()+`<rect x="8" y="20" width="64" height="44" rx="4" fill="#fff" ${st}/><path d="M8 22l32 22 32-22" fill="none" ${st}/><rect x="54" y="26" width="12" height="10" fill="#e5646e" ${thin}/>`,
 popcorn:gs()+`<g fill="#fff8d6" ${thin}><circle cx="26" cy="22" r="8"/><circle cx="40" cy="16" r="9"/><circle cx="54" cy="22" r="8"/><circle cx="33" cy="26" r="7"/><circle cx="47" cy="26" r="7"/></g><path d="M18 28h44l-6 44H24z" fill="#fff" ${st}/><path d="M26 28l4 44M40 28v44M54 28l-4 44" stroke="#e5646e" stroke-width="5"/>`
};
const thing=id=>svg('0 0 80 80',TH[id]||'','thing-art');

/* ---------- board pieces: a small bus token, the dice ---------- */
const token=c=>svg('0 0 64 40',`<ellipse cx="32" cy="37" rx="28" ry="3" fill="${K}" opacity=".15"/><path d="M4 12q0-8 8-8h46q4 0 4 4v22H4z" fill="${col(c)}" ${st}/><path d="M7 10h11v12H7z" fill="${GL}" ${thin}/>${[0,1,2].map(i=>`<rect x="${22+i*12}" y="9" width="9" height="9" rx="2" fill="${GL}" ${thin}/>`).join('')}${wheel(16,32,6)}${wheel(50,32,6)}`,'token-art');
const PIP={1:[[40,40]],2:[[26,26],[54,54]],3:[[24,24],[40,40],[56,56]],4:[[26,26],[54,26],[26,54],[54,54]],5:[[24,24],[56,24],[40,40],[24,56],[56,56]],6:[[26,22],[54,22],[26,40],[54,40],[26,58],[54,58]]};
const dice=n=>svg('0 0 80 80',`<rect x="8" y="8" width="64" height="64" rx="14" fill="#fff" ${st}/>`+(PIP[n]||[]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#e5646e"/>`).join(''),'dice-art');

/* ---------- map picture (also the road-map cover; no nested <svg>) ---------- */
function hero(){
 let b=`<rect width="300" height="250" rx="18" fill="#e3f3fb"/>`;
 b+=put(PLACE.school,14,40,1.1)+put(PLACE.shop,108,50,1)+put(PLACE.bakery,196,44,1.05);
 b+=`<rect y="140" width="300" height="110" fill="#8fd0a5"/><path d="M0 160h300v52H0z" fill="#8f979e"/><path d="M14 186h30M74 186h30M134 186h30M194 186h30M254 186h30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
 const b2=bus('yellow',{windows:1,door:1,wheels:1,driver:1,light:1,mirror:1},[{kind:'girl',hair:'brown',shirt:'green'},{kind:'boy',hair:'black',shirt:'blue'},{kind:'girl',hair:'yellow',shirt:'red'}]).replace(/<svg[^>]*>|<\/svg>/g,'');
 b+=put(b2,30,112,1.1);
 b+=`<path d="M276 172V120" stroke="#9aa7b2" stroke-width="5"/><rect x="262" y="104" width="28" height="22" rx="4" fill="#4f9bd9" ${st}/><rect x="268" y="110" width="16" height="10" rx="2" fill="#fff"/>`;
 return svg('0 0 300 250',b,'buses-hero');
}

/* ---------- interface icons (outline, 24px) ---------- */
const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',
 again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M7 20v-3M17 20v-3"/>',
 music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
 cards:'<rect x="3" y="6" width="10" height="14" rx="2"/><path d="M13 9h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6"/>',
 trip:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;

/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(PLACE,{school:'school',shop:'shop',bakery:'bakery',pharmacy:'pharmacy',hospital:'hospital',fire:'fire-station',police:'police',park:'park',pool:'pool',home:'house'});
window.REAL_PICS?.(TH,{money:'money',medicine:'medicine',bread:'bread',bag:'bag',popcorn:'popcorn'});
window.REAL_PICS?.(PCARD,{wheels:'wheel',door:'bus-door',windows:'bus-windows',light:'headlight',mirror:'bus-mirror'});
// the same cards as in the song's bar (song.js)
window.REAL_PICS?.(SPART,{wheels:'wheel',doors:'bus-door',people:'people',wipers:'wipers',horn:'horn',babies:'baby-sit',mums:'mum',driver:'driver'});
window.REAL_PICS?.(ACT,{babies:'baby-cry',mums:'shh',driver:'bus-stop'});
window.REAL_PICS?.(PLACE,{bank:'bank',post:'post-office',cinema:'cinema'});
window.REAL_PICS?.(TH,{letter:'letter'});
window.BUSES_ART={bus,part,passenger:passengerArt,busCard,buses,chips,song,songPart,songAct,place,thing,token,dice,hero,icon,
 parts:Object.keys(PCARD),songs:Object.keys(SONG),places:Object.keys(PLACE),things:Object.keys(TH)};
})();
