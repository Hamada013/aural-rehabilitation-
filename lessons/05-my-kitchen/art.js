'use strict';
/* Lesson 5 · مطبخي — original SVG pictures in the app's style (see CLAUDE.md "Drawing style"): navy outline, flat soft
   colours, one white highlight, a soft ground shadow, chunky shapes that fill their box. Things and food are drawn on an
   80×80 box so they can be placed inside bigger scenes with put(). */
(()=>{
const K='#22445a',SK='#f6d1b4';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const hi=(d,w=3.4)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity=".6"/>`;
const gs=(cx=40,cy=73,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.6" fill="${K}" opacity=".1"/>`;
// a thick outlined stroke (handles, spouts, faucets)
const bar=(d,c,w=6)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg=(vb,body,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const put=(body,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r} 40 40)`:''} scale(${s})">${body}</g>`;
// A curved arrow from (x1,y1) to (x2,y2) bending through (cx,cy).
function arrow(x1,y1,cx,cy,x2,y2){const a=Math.atan2(y2-cy,x2-cx),h=8,p=d=>`${(x2-h*Math.cos(a+d)).toFixed(1)} ${(y2-h*Math.sin(a+d)).toFixed(1)}`;
 return`<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 0"/>`;}

/* ---------- kitchen things (80×80) ---------- */
const IT={
 bowl:gs(40,72,22)+`<rect x="29" y="62" width="22" height="8" rx="3" fill="#3f8cc4" ${st}/><path d="M7 30h66q0 36-33 36T7 30z" fill="#5fb0e0" ${st}/><ellipse cx="40" cy="30" rx="33" ry="8" fill="#a9daf3" ${st}/><ellipse cx="40" cy="31" rx="26" ry="4.6" fill="#3f8cc4"/>`+hi('M15 40q4 14 15 20'),
 cup:gs(36,72,22)+bar('M55 30h4q11 0 11 11t-11 11h-4','#ef8f8f',5)+`<rect x="13" y="18" width="44" height="50" rx="9" fill="#ef8f8f" ${st}/><ellipse cx="35" cy="19" rx="21" ry="5" fill="#c95f62" ${st}/><rect x="13" y="44" width="44" height="7" fill="#fff" opacity=".55"/>`+hi('M22 28v26',4),
 fork:gs(40,72,20)+`<g transform="rotate(-42 40 40)"><rect x="35" y="36" width="10" height="42" rx="5" fill="#9aa7b2" ${st}/><path d="M27 2H31.5V20H35V2H45V20H48.5V2H53V22Q53 35 40 35Q27 35 27 22Z" fill="#e3e9ee" ${st}/>${hi('M31 25q2 6 6 7',2.4)}</g>`,
 knife:gs(40,72,20)+`<g transform="rotate(-42 40 40)"><rect x="34" y="48" width="12" height="30" rx="5" fill="#8d5f3e" ${st}/><circle cx="40" cy="57" r="2" fill="#f3d9b8"/><circle cx="40" cy="68" r="2" fill="#f3d9b8"/><path d="M34 48V16Q34 2 43 4Q50 6 47 22L46 48Z" fill="#e9eef2" ${st}/><path d="M38 44V16q0-7 3-9" fill="none" stroke="#b9c6d1" stroke-width="2.4" stroke-linecap="round"/></g>`,
 oven:gs(40,75,28)+`<rect x="11" y="6" width="58" height="68" rx="7" fill="#fff" ${st}/><path d="M11 22h58" ${st}/><g fill="#3d4650"><circle cx="21" cy="14" r="3.6"/><circle cx="31" cy="14" r="3.6"/><circle cx="41" cy="14" r="3.6"/></g><circle cx="59" cy="14" r="2.6" fill="#e5646e"/><path d="M23 28h34" ${st}/><rect x="17" y="33" width="46" height="31" rx="5" fill="#3d4650" ${st}/><rect x="22" y="38" width="36" height="21" rx="3" fill="#f4a259" opacity=".8"/>`+hi('M26 42l8-3M26 50l14-6',2.6),
 pan:gs(40,72,26)+bar('M54 46l20 14','#3d4650',6)+`<circle cx="34" cy="38" r="26" fill="#3d4650" ${st}/><circle cx="34" cy="38" r="19" fill="#5d6a77"/>`+hi('M20 30q4-8 12-9',3),
 plate:gs(40,66,30)+`<ellipse cx="40" cy="42" rx="35" ry="21" fill="#fff" ${st}/><ellipse cx="40" cy="42" rx="22" ry="12" fill="#e3f3e8" ${thin}/>`+hi('M20 34q6-6 14-7',3),
 pot:gs(40,74,28)+`<rect x="4" y="36" width="12" height="7" rx="3.5" fill="#3d4650" ${st}/><rect x="64" y="36" width="12" height="7" rx="3.5" fill="#3d4650" ${st}/><path d="M13 32h54v26q0 13-13 13H26q-13 0-13-13z" fill="#4f9bd9" ${st}/><path d="M9 32q31-18 62 0z" fill="#7cbaea" ${st}/><rect x="35" y="16" width="10" height="7" rx="3.5" fill="#3d4650" ${st}/>`+hi('M20 42v16',4),
 fridge:gs(40,76,22)+`<rect x="18" y="3" width="44" height="72" rx="8" fill="#e3eaf0" ${st}/><path d="M18 29h44" ${st}/><rect x="24" y="10" width="5" height="13" rx="2.5" fill="#9aa7b2" ${thin}/><rect x="24" y="35" width="5" height="20" rx="2.5" fill="#9aa7b2" ${thin}/><path d="M48 13c-3-3-7 1-3 4l3 3 3-3c4-3 0-7-3-4z" fill="#e5646e"/>`+hi('M53 38v26',4),
 sink:gs(40,74,28)+bar('M40 36V18q0-9 10-9t10 9v5','#b8c3cc',5)+`<rect x="24" y="27" width="10" height="8" rx="3" fill="#b8c3cc" ${thin}/><rect x="46" y="27" width="10" height="8" rx="3" fill="#b8c3cc" ${thin}/><path d="M4 36h72" ${st}/><path d="M8 37h64l-7 27q-2 7-9 7H24q-7 0-9-7z" fill="#c7d0d8" ${st}/><path d="M60 26q-3 5 0 7 3-2 0-7z" fill="#4f9bd9"/>`+hi('M18 46q2 10 8 15',3),
 spoon:gs(40,72,20)+`<g transform="rotate(-42 40 40)"><rect x="35.5" y="36" width="9" height="42" rx="4.5" fill="#c98a4b" ${st}/><ellipse cx="40" cy="21" rx="14" ry="18" fill="#e3e9ee" ${st}/><ellipse cx="40" cy="22" rx="8" ry="11" fill="#c7d0d8"/>${hi('M33 14q2-5 6-6',2.6)}</g>`,
 salt:gs(40,75,16)+`<path d="M24 30h32v36q0 8-8 8H32q-8 0-8-8z" fill="#fff" ${st}/><path d="M26 30q0-17 14-17t14 17z" fill="#9aa7b2" ${st}/><g fill="${K}"><circle cx="35" cy="22" r="1.7"/><circle cx="45" cy="22" r="1.7"/><circle cx="40" cy="18" r="1.7"/></g><rect x="24" y="44" width="32" height="12" fill="#e3f0f8"/><path d="M24 44h32M24 56h32" ${thin}/>`+hi('M30 36v28',3),
 whisk:gs(40,72,18)+`<g transform="rotate(-38 40 40)"><rect x="35.5" y="48" width="9" height="30" rx="4.5" fill="#e5646e" ${st}/><ellipse cx="40" cy="26" rx="14" ry="23" fill="#eef3f6"/><path d="M40 49C22 42 24 3 40 2c16 1 18 40 0 47zM40 49C31 38 33 5 40 2c7 3 9 36 0 47M40 2v47" fill="none" ${thin}/></g>`,
 kettle:gs(40,74,26)+bar('M20 48L7 36','#ef8f8f',5)+bar('M57 44q15-3 15-16t-13-13','#c95f62',4)+`<path d="M15 70l5-31q3-12 20-12t20 12l5 31z" fill="#ef8f8f" ${st}/><path d="M27 27q13-14 26 0z" fill="#c95f62" ${st}/><circle cx="40" cy="18" r="4.4" fill="#3d4650" ${st}/>`+hi('M24 44q-2 10-2 18',4),
 mitt:gs(40,76,20)+`<path d="M20 64V34q0-20 18-20 17 0 17 18v7l9-8q7-5 10 2 2 5-3 9L55 56v8z" fill="#f6c94c" ${st}/><path d="M28 28l18 18M28 40l18 18M38 22l14 14M26 52l8 8" stroke="#e0a92e" stroke-width="2.2"/><rect x="17" y="62" width="41" height="12" rx="4" fill="#fff" ${st}/>`,
 strainer:gs(34,72,22)+bar('M54 36l20-10','#3d4650',5)+`<path d="M6 32h52q0 30-26 30T6 32z" fill="#c7d0d8" ${st}/><ellipse cx="32" cy="32" rx="26" ry="5" fill="#e3e9ee" ${st}/><g fill="${K}"><circle cx="18" cy="42" r="1.8"/><circle cx="28" cy="46" r="1.8"/><circle cx="38" cy="46" r="1.8"/><circle cx="47" cy="42" r="1.8"/><circle cx="24" cy="54" r="1.8"/><circle cx="33" cy="56" r="1.8"/><circle cx="42" cy="53" r="1.8"/></g>`
};
const item=id=>svg('0 0 80 80',IT[id]||'','item-art');

/* ---------- food (80×80) ---------- */
const FD={
 chicken:gs(40,72,26)+`<path d="M46 44l16-12" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M46 44l16-12" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="64" cy="26" r="6" fill="#fff" ${st}/><circle cx="70" cy="33" r="6" fill="#fff" ${st}/><path d="M64 30l2 1" stroke="#fff" stroke-width="7"/><path d="M10 50Q5 26 26 18q22-7 30 14 4 12-6 22Q30 72 10 50z" fill="#c98a4b" ${st}/>`+hi('M18 34q6-9 16-10',3.4),
 banana:gs(40,70,26)+`<path d="M12 20q2 44 50 42 10-2 10-10-36 5-46-34z" fill="#f7d54a" ${st}/><path d="M22 28q6 24 38 30" fill="none" stroke="#e0b52e" stroke-width="2.4" stroke-linecap="round"/><path d="M9 14l5 7" stroke="#7d5a35" stroke-width="5" stroke-linecap="round"/><circle cx="71" cy="53" r="2.4" fill="#7d5a35"/>`,
 potato:gs(40,68,28)+`<path d="M10 44q-2-24 28-26 32-2 32 22 0 24-32 24Q12 64 10 44z" fill="#c09060" ${st}/><g fill="#7d5a35"><circle cx="28" cy="36" r="2.2"/><circle cx="46" cy="48" r="2.2"/><circle cx="56" cy="34" r="1.8"/><circle cx="34" cy="52" r="1.6"/></g>`+hi('M20 34q4-8 12-10',3),
 apple:gs(40,74,24)+`<path d="M40 26q-8-6-18-2-12 6-8 26 4 18 16 22 6 2 10-2 4 4 10 2 12-4 16-22 4-20-8-26-10-4-18 2z" fill="#e5646e" ${st}/><path d="M40 26q0-10 6-15" fill="none" stroke="#7d5a35" stroke-width="3.4" stroke-linecap="round"/><path d="M45 16q10-8 18 0-9 8-18 0z" fill="#6cc08b" ${thin}/>`+hi('M23 36q-2 9 2 15',4),
 carrot:gs(36,72,22)+`<path d="M56 24q8-16 20-12-4 10-16 14M58 26q15-5 19 6-10 5-19-4M56 22q-2-14 8-18 4 10-4 18" fill="#6cc08b" ${thin}/><path d="M61 25L17 69q-6 3-5-3l37-46q8-6 12 5z" fill="#f08a3c" ${st}/><path d="M30 48l7 5M40 37l7 5M22 59l5 4" fill="none" stroke="#c96a22" stroke-width="2" stroke-linecap="round"/>`,
 cucumber:gs(40,70,28)+`<g transform="rotate(-18 40 40)"><rect x="4" y="27" width="72" height="26" rx="13" fill="#5fae6e" ${st}/><path d="M14 36h50M18 45h44" stroke="#4a9258" stroke-width="2.2" stroke-linecap="round"/><g fill="#d8f0cf"><circle cx="22" cy="40" r="1.6"/><circle cx="38" cy="35" r="1.6"/><circle cx="54" cy="42" r="1.6"/><circle cx="66" cy="37" r="1.6"/></g><circle cx="74" cy="40" r="3" fill="#3f7d4c"/></g>`
};
const food=id=>svg('0 0 80 80',FD[id]||'','food-art');

/* ---------- the cookie people (80×92) ---------- */
const COOKIE=`M40 6a13 13 0 0 1 10 21h7q15 0 15 10t-15 10h-3l10 25q3 10-5 12-7 1-10-7l-9-16-9 16q-3 8-10 7-8-2-5-12l10-25h-3Q8 47 8 37t15-10h7A13 13 0 0 1 40 6z`;
function cookie(kind='boy',face=true){
 let b=`<ellipse cx="40" cy="88" rx="26" ry="3.4" fill="${K}" opacity=".1"/><path d="${COOKIE}" fill="#d9a066" ${st}/>`;
 if(face)b+=`<ellipse cx="35" cy="17" rx="2.4" ry="2.9" fill="${K}"/><ellipse cx="45" cy="17" rx="2.4" ry="2.9" fill="${K}"/><circle cx="35.8" cy="16" r=".9" fill="#fff"/><circle cx="45.8" cy="16" r=".9" fill="#fff"/><path d="M34 23q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="22" r="2.4" fill="#e9876f" opacity=".6"/><circle cx="49" cy="22" r="2.4" fill="#e9876f" opacity=".6"/><g fill="#fff" ${thin}><circle cx="40" cy="38" r="2.6"/><circle cx="40" cy="46" r="2.6"/><circle cx="40" cy="54" r="2.6"/></g><path d="M14 35q2 3 0 6M66 35q-2 3 0 6M27 80q3-2 6 0M47 80q3-2 6 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`;
 if(kind==='boy')b+=`<path d="M31 28l9 4.5 9-4.5v9l-9-4.5-9 4.5z" fill="#4f9bd9" ${thin}/>`;
 if(kind==='girl')b+=`<path d="M40 7l-10-5v11zM40 7l10-5v11z" fill="#f2a7b8" ${thin}/><circle cx="40" cy="7" r="2.8" fill="#e57f9a" ${thin}/><path d="M28 60q12 6 24 0" fill="none" stroke="#f2a7b8" stroke-width="3.4" stroke-linecap="round"/>`;
 return b;
}
const cookieArt=kind=>svg('0 0 80 92',cookie(kind),'cookie');

/* ---------- story pictures (160×110): a kitchen counter, things on it, arrows for what happens ---------- */
const BIT={
 butter:`<path d="M8 54l14-12h44l-8 14H10z" fill="#ffc2a6" ${thin}/><path d="M20 40h38v14H20z" fill="#f7e98e" ${st}/><path d="M20 40l7-7h38l-7 7z" fill="#fcf3bd" ${st}/><path d="M58 40l7-7v14l-7 7z" fill="#e8d870" ${st}/>`,
 sugar:`<path d="M14 72l5-44q2-9 21-9t21 9l5 44z" fill="#c7d6ff" ${st}/><path d="M17 30q23-9 46 0" fill="none" ${thin}/><rect x="22" y="44" width="36" height="14" rx="3" fill="#fff" ${thin}/><g fill="#9fb4ea"><circle cx="31" cy="51" r="2.2"/><circle cx="40" cy="51" r="2.2"/><circle cx="49" cy="51" r="2.2"/></g>`,
 flour:`<path d="M10 72q-4-30 9-41l-4-11q25-9 50 0l-4 11q13 11 9 41z" fill="#ead8b6" ${st}/><path d="M18 21q22 9 44 0" fill="#fff" ${thin}/><rect x="22" y="44" width="36" height="14" rx="3" fill="#fff" ${thin}/><path d="M31 51h18" stroke="#c9b48c" stroke-width="3" stroke-linecap="round"/>`,
 eggs:`<path d="M6 42h68l-7 22H13z" fill="#c7d0d8" ${st}/><g fill="#fff" ${st}><ellipse cx="22" cy="37" rx="8" ry="10"/><ellipse cx="40" cy="37" rx="8" ry="10"/><ellipse cx="58" cy="37" rx="8" ry="10"/></g><path d="M27 42v22M45 42v22" ${thin}/>`,
 syrup:`<rect x="29" y="6" width="22" height="11" rx="3" fill="#a87b5a" ${st}/><path d="M27 17h26l7 13v40q0 5-5 5H25q-5 0-5-5V30z" fill="#e3e9ee" ${st}/><path d="M22 48h36v22q0 3-3 3H25q-3 0-3-3z" fill="#d7a24a"/><rect x="27" y="32" width="26" height="11" rx="3" fill="#fff" ${thin}/>`,
 microwave:`<rect x="3" y="14" width="74" height="52" rx="7" fill="#fff" ${st}/><rect x="9" y="20" width="46" height="40" rx="4" fill="#8f9ba6" ${st}/><path d="M17 30l14-5M17 41l24-9" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".7"/><circle cx="66" cy="30" r="5.4" fill="#e3e9ee" ${thin}/><circle cx="66" cy="45" r="5.4" fill="#e3e9ee" ${thin}/><rect x="60" y="54" width="12" height="5" rx="2" fill="#6cc08b" ${thin}/>`,
 dough:`<path d="M6 50q-4-24 20-30 18-6 36 2 19 10 10 30-6 14-32 12Q8 64 6 50z" fill="#dcaa72" ${st}/><path d="M34 32l-6 6 4 4-6 9h9l4-6 4 6h9l-6-9 4-4-6-6q-4 4-8 0z" fill="#fff8ec" ${thin}/>`,
 pin:`<g transform="rotate(-28 40 40)"><rect x="2" y="34" width="16" height="11" rx="5.5" fill="#c9a98a" ${st}/><rect x="62" y="34" width="16" height="11" rx="5.5" fill="#c9a98a" ${st}/><rect x="15" y="28" width="50" height="23" rx="11" fill="#ecd8bd" ${st}/></g>`,
 tray:`<path d="M5 24h70l-5 40H10z" fill="#8f979e" ${st}/><path d="M12 30h56l-4 28H16z" fill="#aab2b9"/>`,
 timer:`<path d="M12 64q-4-32 28-38 32 6 28 38z" fill="#eef2f5" ${st}/><circle cx="40" cy="50" r="11" fill="#fff" ${thin}/><path d="M40 50l7-5" ${st}/><path d="M35 26l5-7 5 7z" fill="#e5646e" ${thin}/>`,
 icing:`<g transform="rotate(-35 40 40)"><path d="M25 8h30v46l-9 11H34l-9-11z" fill="#cfe0f7" ${st}/><path d="M34 65l6 13 6-13z" fill="#fff" ${st}/><path d="M25 15h30" ${thin}/></g>`
};
const P=BIT,counter=`<rect x="0" y="94" width="160" height="16" fill="#f1e2cb"/><path d="M0 94h160" stroke="#d9c3a2" stroke-width="2"/>`;
const TRAY=BIT.tray; // the drawn empty tray: the card already has biscuits on it
const SCENE={
 cover:()=>put(cookie('boy'),18,10,1.02)+put(cookie('girl'),80,10,1.02),
 ingredients:()=>counter+put(P.sugar,2,4,.62)+put(P.flour,50,14,.8)+put(P.eggs,114,50,.46)+put(P.butter,4,54,.56)+put(P.syrup,112,4,.52),
 bowl:()=>counter+put(P.butter,2,8,.58)+put(P.syrup,112,4,.5)+arrow(46,28,62,28,66,48)+arrow(118,24,100,24,94,48)+put(IT.bowl,42,30,1.0),
 microwave:()=>counter+put(P.microwave,58,8,1.0)+arrow(44,70,40,44,60,40)+put(IT.bowl,4,56,.62),
 mix:()=>counter+put(P.sugar,2,4,.52)+put(P.eggs,112,10,.42)+arrow(44,24,60,26,64,46)+arrow(114,34,100,32,96,48)+put(IT.bowl,40,30,1.0)+put(IT.spoon,64,4,.72,-20),
 flour:()=>counter+put(P.flour,0,6,.64)+put(IT.salt,118,12,.5)+arrow(50,30,64,30,66,50)+arrow(124,36,104,36,98,52)+put(IT.bowl,40,30,1.0),
 dough:()=>counter+put(P.dough,34,22,1.12)+put(P.pin,96,0,.8)+arrow(40,40,16,40,18,60)+put(cookie('',false),4,58,.42),
 tray:()=>counter+put(TRAY,14,0,1.65)+[0,1,2,3,4,5].map(i=>put(cookie('',false),38+(i%3)*28+(i>2?8:0),48+(i>2?24:0),.28)).join(''),
 oven:()=>counter+put(IT.oven,28,0,1.2)+put(P.timer,116,40,.52),
 decorate:()=>counter+put(cookie('',false),6,24,.75)+put(P.icing,34,-4,.8)+arrow(76,76,92,92,104,74)+put(cookie('girl'),100,20,.75),
 run:()=>`<g class="runner-a">${put(cookie('girl'),12,18,.8)}</g><g class="runner-b">${put(cookie('boy'),88,8,.8)}</g><path d="M4 50h16M2 62h14M80 40h12M78 54h14" stroke="${K}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`
};
const scene=id=>svg('0 0 160 110',(SCENE[id]||(()=>''))(),'scene');

/* ---------- station 3: the chef to dress (200×330, drawn from y=-30 so the hat fits) ---------- */
const HAT=`<path d="M14 70Q-6 66 4 44 0 22 24 22q6-18 26-14 20-10 34 6 22-2 22 22 12 18-10 34z" fill="$c" ${st}/><path d="M30 42q2 15 0 28M52 36q2 18 0 34M74 38q-2 16 0 32" fill="none" stroke="#0002" stroke-width="2.4" stroke-linecap="round"/><rect x="12" y="68" width="88" height="24" rx="5" fill="$c" ${st}/><path d="M20 78v8M34 78v8M48 78v8M62 78v8M76 78v8M90 78v8" stroke="#0002" stroke-width="2.4" stroke-linecap="round"/>`;
const hatBody=(c='#fff')=>HAT.replace(/\$c/g,c);
const MITT=`<path d="M6 44V20q0-15 13-15t13 13v5l7-6q6-4 8 2 1 4-2 7L32 36v8z" fill="$c" ${st}/><rect x="4" y="42" width="30" height="9" rx="3" fill="#fff" ${st}/>`;
function chef(){
 let b=`<ellipse cx="100" cy="292" rx="62" ry="8" fill="${K}" opacity=".1"/>`;
 b+=`<rect x="76" y="196" width="22" height="84" rx="10" fill="#4f6fa8" ${st}/><rect x="102" y="196" width="22" height="84" rx="10" fill="#4f6fa8" ${st}/>`;
 b+=`<path d="M68 288q0-14 18-14h12v16H70q-2 0-2-2z" fill="#3d4650" ${st}/><path d="M132 288q0-14-18-14h-12v16h28q2 0 2-2z" fill="#3d4650" ${st}/>`;
 b+=bar('M72 136Q50 160 46 204','#fff',20)+bar('M128 136Q150 160 154 204','#fff',20);
 b+=`<circle cx="46" cy="212" r="12" fill="${SK}" ${st}/><circle cx="154" cy="212" r="12" fill="${SK}" ${st}/>`;
 b+=`<path d="M62 142q0-28 38-28t38 28v62q0 12-12 12H74q-12 0-12-12z" fill="#fff" ${st}/><path d="M100 118v96" stroke="#e3e9ee" stroke-width="3"/><g fill="#c7d0d8" ${thin}><circle cx="90" cy="150" r="3.2"/><circle cx="110" cy="150" r="3.2"/><circle cx="90" cy="172" r="3.2"/><circle cx="110" cy="172" r="3.2"/><circle cx="90" cy="194" r="3.2"/><circle cx="110" cy="194" r="3.2"/></g>`;
 b+=`<rect x="91" y="102" width="18" height="16" fill="${SK}" ${thin}/><path d="M80 118l20 14 20-14" fill="#eef2f5" ${st}/>`;
 b+=`<circle cx="60" cy="80" r="9" fill="${SK}" ${st}/><circle cx="140" cy="80" r="9" fill="${SK}" ${st}/><circle cx="100" cy="76" r="41" fill="${SK}" ${st}/>`;
 b+=`<path d="M59 72q-2-40 41-40t41 40q-8-15-22-17-6 9-19 8-13 1-19-8-14 2-22 17z" fill="#6b4a32" ${st}/>`;
 b+=`<ellipse cx="86" cy="80" rx="4.6" ry="5.6" fill="${K}"/><ellipse cx="114" cy="80" rx="4.6" ry="5.6" fill="${K}"/><circle cx="87.6" cy="78" r="1.6" fill="#fff"/><circle cx="115.6" cy="78" r="1.6" fill="#fff"/><path d="M79 70q7-4 13 0M108 70q7-4 13 0" fill="none" ${thin}/>`;
 b+=`<path d="M87 94q13 13 26 0z" fill="#c0505c" ${st}/><circle cx="74" cy="92" r="6.4" fill="#f2a7b8" opacity=".7"/><circle cx="126" cy="92" r="6.4" fill="#f2a7b8" opacity=".7"/>`;
 return svg('0 -30 200 330',b,'chef-art');
}
const hex=c=>(window.MY_KITCHEN.wearColors[c]||{hex:c}).hex;
const WEAR={
 hat:c=>`<g transform="translate(46 -31) scale(.96)">${hatBody(hex(c))}</g>`,
 apron:c=>`<path d="M83 138Q100 106 117 138" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M83 138Q100 106 117 138" fill="none" stroke="${hex(c)}" stroke-width="3" stroke-linecap="round"/><path d="M80 134h40v20l10 2 6 70q1 12-11 12H75q-12 0-11-12l6-70 10-2z" fill="${hex(c)}" ${st}/><path d="M64 158h72" ${st}/><rect x="86" y="188" width="28" height="18" rx="5" fill="#fff" opacity=".45" ${thin}/>`,
 scarf:c=>`<path d="M76 112q24 18 48 0l-24 36z" fill="${hex(c)}" ${st}/><circle cx="100" cy="119" r="7.4" fill="${hex(c)}" ${st}/><g fill="#fff" opacity=".7"><circle cx="92" cy="126" r="2"/><circle cx="108" cy="126" r="2"/><circle cx="100" cy="136" r="2"/></g>`,
 mitts:c=>`<g transform="translate(28 190)">${MITT.replace(/\$c/g,hex(c))}</g><g transform="translate(172 190) scale(-1 1)">${MITT.replace(/\$c/g,hex(c))}</g>`
};
const wear=(w,c)=>svg('0 -30 200 330',WEAR[w]?WEAR[w](c):'','wear-art');
// a piece of clothing on its own, for the wardrobe in the tray (80×80)
const CLOTH={
 hat:c=>gs(40,74,24)+`<g transform="translate(6 8) scale(.61)">${hatBody(hex(c))}</g>`,
 apron:c=>gs(40,76,22)+`<path d="M28 12Q40-4 52 12" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M28 12Q40-4 52 12" fill="none" stroke="${hex(c)}" stroke-width="2.6" stroke-linecap="round"/><path d="M27 10h26v14l9 2 4 40q1 8-7 8H21q-8 0-7-8l4-40 9-2z" fill="${hex(c)}" ${st}/><path d="M14 30h52" ${st}/><rect x="31" y="46" width="18" height="12" rx="4" fill="#fff" opacity=".45" ${thin}/>`,
 scarf:c=>gs(40,72,20)+`<path d="M10 18q30 24 60 0L40 66z" fill="${hex(c)}" ${st}/><circle cx="40" cy="26" r="8" fill="${hex(c)}" ${st}/><g fill="#fff" opacity=".7"><circle cx="30" cy="34" r="2.4"/><circle cx="50" cy="34" r="2.4"/><circle cx="40" cy="48" r="2.4"/></g>`,
 mitts:c=>gs(40,74,28)+`<g transform="translate(4 18) scale(1.02)">${MITT.replace(/\$c/g,hex(c))}</g><g transform="translate(76 18) scale(-1.02 1.02)">${MITT.replace(/\$c/g,hex(c))}</g>`
};
const cloth=(w,c)=>svg('0 0 80 80',CLOTH[w]?CLOTH[w](c):'','cloth-art');
const pot=()=>svg('0 -30 200 330',`<g class="chef-pot">${put(IT.pot,52,206,1.2)}<path d="M84 196q-8-12 0-24M100 192q-8-12 0-24M116 196q-8-12 0-24" fill="none" stroke="#c9d6e2" stroke-width="4" stroke-linecap="round" class="steam"/></g>`,'pot-art');

/* ---------- jobs: little chef hat, dice box, buttons ---------- */
const miniHat=()=>svg('0 0 112 96',hatBody('#fff'),'mini-hat');
const button=c=>{const h=(window.MY_KITCHEN.buttons[c]||{hex:c}).hex;return svg('0 0 60 60',`<circle cx="30" cy="30" r="26" fill="${h}" ${st}/><circle cx="30" cy="30" r="19" fill="none" stroke="#0003" stroke-width="2"/><g fill="#fff" ${thin}><circle cx="24" cy="24" r="3.4"/><circle cx="36" cy="24" r="3.4"/><circle cx="24" cy="36" r="3.4"/><circle cx="36" cy="36" r="3.4"/></g>`+hi('M14 22q3-7 9-9',3),'button-art');};
const box=()=>svg('0 0 140 90',`<path d="M10 30h120v52q0 4-4 4H14q-4 0-4-4z" fill="#d9a066" ${st}/><path d="M10 30l14-18h92l14 18z" fill="#b97d45" ${st}/><path d="M24 12l8 18M116 12l-8 18" ${thin}/><path d="M30 58h80" stroke="#b97d45" stroke-width="3" stroke-linecap="round"/><path d="M58 44h24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`,'box-art');

/* ---------- map picture (also the road-map cover; no nested <svg>) ---------- */
function hero(){
 let b=`<rect x="0" y="0" width="300" height="250" rx="18" fill="#fff8ec"/><g stroke="#f0e2c8" stroke-width="2">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*26+14} 60v78"/>`).join('')}<path d="M10 86h196M10 112h196"/></g>`;
 b+=`<rect x="24" y="22" width="80" height="44" rx="6" fill="#cdeefa" ${st}/><path d="M64 22v44M24 44h80" ${thin}/><circle cx="44" cy="34" r="6" fill="#f6c94c"/>`;
 b+=`<rect x="120" y="30" width="78" height="10" rx="4" fill="#a87b5a" ${st}/>`+[0,1,2].map(i=>put([IT.spoon,IT.whisk,IT.fork][i],118+i*24,32,.42)).join('');
 b+=put(IT.fridge,150,40,2.25);
 b+=`<rect x="8" y="136" width="196" height="16" rx="5" fill="#c98f5b" ${st}/><rect x="14" y="152" width="184" height="80" rx="5" fill="#fff" ${st}/><path d="M75 152v80M137 152v80" ${st}/><path d="M38 174h14M100 174h14M162 174h14" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 b+=put(IT.pot,20,84,.74)+`<path d="M38 82q-6-10 0-18M50 80q-6-10 0-18" fill="none" stroke="#c9d6e2" stroke-width="3.4" stroke-linecap="round" class="steam"/>`;
 b+=put(IT.kettle,120,82,.7)+put(IT.cup,82,104,.42)+`<ellipse cx="150" cy="240" rx="140" ry="6" fill="${K}" opacity=".06"/>`;
 return svg('0 0 300 250',b,'kitchen-hero');
}

/* ---------- interface icons (outline, 24px) ---------- */
const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',
 again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',
 check:'<path d="M5 12.5 10 17 19 7"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 grid:'<path d="M4 5h16v14H4z"/><path d="M4 12h16M9.5 5v14M14.5 5v14"/>',
 book:'<path d="M12 6q-4-2-9-1v14q5-1 9 1 4-2 9-1V5q-5-1-9 1z"/><path d="M12 6v14"/>',
 hat:'<path d="M7 15q-4-1-3-5 0-4 5-4 1-3 4-3 3 0 4 3 5 0 5 4 1 4-3 5"/><path d="M7 15h10v5H7z"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;

/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(IT,{cup:'glass',fork:'fork',knife:'knife',oven:'oven',plate:'plate',pot:'pot',fridge:'fridge',sink:'sink',spoon:'spoon',salt:'salt',kettle:'kettle'});
window.REAL_PICS?.(FD,{chicken:'chicken',banana:'banana',potato:'potato',apple:'apple',carrot:'carrot',cucumber:'cucumber'});
window.REAL_PICS?.(BIT,{eggs:'egg'});
window.REAL_PICS?.(IT,{bowl:'bowl',pan:'pan',whisk:'whisk',mitt:'mitt',strainer:'strainer'});
window.REAL_PICS?.(BIT,{flour:'flour',dough:'bread-dough',pin:'rolling-pin',tray:'biscuit-tray',timer:'timer',icing:'icing',butter:'butter',sugar:'sugar',syrup:'syrup',microwave:'microwave'});
window.KITCHEN_ART={item,food,cookie:cookieArt,scene,chef,wear,cloth,pot,miniHat,button,box,hero,icon,
 items:Object.keys(IT),foods:Object.keys(FD),scenes:Object.keys(SCENE),wears:Object.keys(WEAR)};
})();
