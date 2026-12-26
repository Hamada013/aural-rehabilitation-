'use strict';
/* Lesson 6 · مواصلات — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): navy outline, flat soft
   colours, one white highlight, a soft ground shadow. Vehicles, animals and places are 80×80; trip scenes 160×110;
   the "where does it go" landscape 320×220. People come from lesson 4 (HOUSE_ART.person). */
(()=>{
const K='#22445a';
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const hi=(d,w=3)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity=".6"/>`;
const gs=(cx=40,cy=72,rx=30)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.4" fill="${K}" opacity=".1"/>`;
const wheel=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3d4650" ${st}/><circle cx="${x}" cy="${y}" r="${r*.4}" fill="#c7d0d8"/>`;
const svg=(vb,body,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const put=(body,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r} 40 40)`:''} scale(${s})">${body}</g>`;
const flip=body=>`<g transform="translate(80 0) scale(-1 1)">${body}</g>`;

/* ---------- vehicles (80×80, facing left = forward in Arabic) ---------- */
const VE={
 car:gs()+`<path d="M6 56V46q0-6 6-7l8-2 8-11q3-4 9-4h14q6 0 9 5l6 10 7 2q5 1 5 7v10z" fill="#e5646e" ${st}/><path d="M24 37l7-10h9v10zM45 27h8q3 0 4 3l4 7H45z" fill="#cdeefa" ${thin}/><path d="M6 48h68" ${thin}/>${wheel(22,58)}${wheel(58,58)}<rect x="4" y="44" width="5" height="4" rx="1" fill="#f6c94c"/>${hi('M30 30l4-4',2.4)}`,
 bus:gs()+`<rect x="4" y="18" width="72" height="40" rx="8" fill="#4fb3a8" ${st}/><path d="M4 30q0-12 10-12h5v26H4z" fill="#cdeefa" ${thin}/><rect x="23" y="27" width="10" height="27" rx="2" fill="#cdeefa" ${thin}/><path d="M28 27v27" ${thin}/><g fill="#cdeefa" ${thin}><rect x="37" y="24" width="11" height="12" rx="2"/><rect x="51" y="24" width="11" height="12" rx="2"/><rect x="65" y="24" width="8" height="12" rx="2"/></g><path d="M36 45h40" stroke="#fff" stroke-width="3"/><circle cx="8" cy="50" r="2.2" fill="#f6c94c"/>${wheel(15,58)}${wheel(62,58)}${hi('M38 21h32',2.2)}`,
 train:gs(40,72,34)+`<path d="M2 69h76" stroke="#a87b5a" stroke-width="3"/><path d="M8 66v6M20 66v6M32 66v6M44 66v6M56 66v6M68 66v6" stroke="#a87b5a" stroke-width="2.4"/><g fill="#e3e9ee" ${thin}><circle cx="17" cy="9" r="4"/><circle cx="25" cy="5" r="5"/><circle cx="34" cy="7" r="4"/></g><rect x="13" y="13" width="9" height="13" rx="2" fill="#3d4650" ${st}/><rect x="8" y="26" width="44" height="22" rx="7" fill="#4f9bd9" ${st}/><path d="M30 26q0-7 6-7t6 7" fill="#f6c94c" ${st}/><path d="M8 38h44" stroke="#f6c94c" stroke-width="3"/><rect x="50" y="14" width="26" height="34" rx="3" fill="#e5646e" ${st}/><rect x="47" y="9" width="32" height="6" rx="2" fill="#3d4650" ${st}/><rect x="55" y="20" width="16" height="12" rx="2" fill="#cdeefa" ${thin}/><rect x="6" y="48" width="70" height="7" rx="2" fill="#3d4650" ${st}/><path d="M8 50l-6 10h12z" fill="#c7d0d8" ${st}/>${wheel(25,59,8)}${wheel(45,59,8)}${wheel(67,61,6)}${hi('M14 30h14',2.4)}`,
 plane:`<g transform="translate(3 3) scale(.92)"><path d="M4 44q0-10 12-10h48l10-14h6l-4 18q6 2 4 8l-4 2H14Q4 48 4 44z" fill="#e3e9ee" ${st}/><path d="M30 44l-6 20h10l16-20z" fill="#9aa7b2" ${st}/><path d="M34 34l-4-12h8l12 12z" fill="#9aa7b2" ${thin}/><g fill="#4f9bd9"><circle cx="20" cy="40" r="2.2"/><circle cx="28" cy="40" r="2.2"/><circle cx="36" cy="40" r="2.2"/><circle cx="44" cy="40" r="2.2"/><circle cx="52" cy="40" r="2.2"/></g><path d="M6 42q2-4 6-5" fill="#cdeefa" ${thin}/>${hi('M14 37h34',2)}</g>`,
 helicopter:gs(34,72,22)+`<path d="M10 14h52" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/><path d="M36 14v8" ${st}/><path d="M50 40h18l6-10" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M50 40h18l6-10" fill="none" stroke="#6cc08b" stroke-width="3.4" stroke-linecap="round"/><path d="M74 24v12" ${st}/><path d="M12 42q0-20 24-20 18 0 18 18 0 12-14 12H22Q12 52 12 42z" fill="#6cc08b" ${st}/><path d="M16 38q2-10 12-11v12z" fill="#cdeefa" ${thin}/><path d="M18 52v10M42 52v10M10 64h40" ${st}/>`,
 ship:`<path d="M2 66q8-5 16 0t16 0 16 0 16 0 12 0" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round"/><path d="M4 46h72l-8 16H12z" fill="#4f9bd9" ${st}/><path d="M4 46h72" stroke="#e5646e" stroke-width="3"/><rect x="18" y="32" width="38" height="14" rx="2" fill="#fff" ${st}/><g fill="#cdeefa" ${thin}><circle cx="26" cy="39" r="3"/><circle cx="37" cy="39" r="3"/><circle cx="48" cy="39" r="3"/></g><rect x="30" y="18" width="10" height="14" rx="2" fill="#e5646e" ${st}/><path d="M30 22h10" stroke="#fff" stroke-width="2.4"/><path d="M42 12q4-4 8 0" fill="none" stroke="#c7d0d8" stroke-width="3" stroke-linecap="round"/>`,
 motorbike:gs()+`<path d="M8 60q8-12 18 0" fill="#e5646e" ${st}/>${wheel(17,61,8)}${wheel(63,61,8)}<path d="M22 54l4-30h8l-4 30z" fill="#e5646e" ${st}/><rect x="26" y="47" width="22" height="7" rx="2" fill="#d65561" ${st}/><path d="M42 54q0-20 18-20h6q10 0 10 12v8z" fill="#e5646e" ${st}/><path d="M46 34q0-6 8-6h14q6 0 6 6z" fill="#8d5f3e" ${st}/><path d="M20 22h16" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/><circle cx="30" cy="31" r="3.6" fill="#f6c94c" ${thin}/>${hi('M50 44q2-6 8-7',2.4)}`,
 firetruck:gs(40,72,32)+`<rect x="24" y="17" width="52" height="7" rx="2" fill="#e3e9ee" ${st}/><path d="M31 17v7M38 17v7M45 17v7M52 17v7M59 17v7M66 17v7" stroke="${K}" stroke-width="1.6"/><rect x="26" y="26" width="50" height="32" rx="3" fill="#e5646e" ${st}/><g fill="#d65561" ${thin}><rect x="31" y="31" width="18" height="17" rx="2"/><rect x="53" y="31" width="18" height="17" rx="2"/></g><path d="M31 37h18M31 42h18M53 37h18M53 42h18" stroke="#b9434f" stroke-width="1.4"/><path d="M4 58V40q0-3 2-5l8-11q2-2 5-2h9v36z" fill="#e5646e" ${st}/><path d="M9 37l7-10h8v10z" fill="#cdeefa" ${thin}/><rect x="12" y="15" width="11" height="6" rx="2" fill="#4f9bd9" ${thin}/><path d="M4 51h72" stroke="#fff" stroke-width="3"/><circle cx="7" cy="45" r="2.2" fill="#f6c94c"/><rect x="2" y="54" width="9" height="5" rx="2" fill="#c7d0d8" ${thin}/>${wheel(18,60)}${wheel(62,60)}${hi('M30 30h16',2)}`,
 truck:gs()+`<rect x="30" y="16" width="46" height="36" rx="3" fill="#e3e9ee" ${st}/><path d="M4 56V36q0-4 3-6l10-8h12v34z" fill="#4f9bd9" ${st}/><path d="M9 34l9-8h7v10H9z" fill="#cdeefa" ${thin}/><path d="M4 56h72" ${st}/>${wheel(18,58)}${wheel(48,58)}${wheel(64,58)}${hi('M36 22h34',2.2)}`,
 rowboat:`<path d="M2 62q8-5 16 0t16 0 16 0 16 0 12 0" fill="none" stroke="#4f9bd9" stroke-width="3" stroke-linecap="round"/><path d="M8 42h64l-8 16H18z" fill="#c98f5b" ${st}/><path d="M12 48h58" stroke="#a87b5a" stroke-width="2.4"/><path d="M4 30l26 20M76 30L50 50" stroke="#a87b5a" stroke-width="4" stroke-linecap="round"/><path d="M2 28l6-4 2 8zM78 28l-6-4-2 8z" fill="#a87b5a" ${thin}/>`,
 taxi:gs()+`<path d="M6 56V46q0-6 6-7l8-2 8-11q3-4 9-4h14q6 0 9 5l6 10 7 2q5 1 5 7v10z" fill="#f6c94c" ${st}/><rect x="32" y="12" width="16" height="8" rx="2" fill="#fff" ${st}/><path d="M24 37l7-10h9v10zM45 27h8q3 0 4 3l4 7H45z" fill="#cdeefa" ${thin}/><path d="M6 48h68" stroke="${K}" stroke-width="3" stroke-dasharray="4 4"/>${wheel(22,58)}${wheel(58,58)}`,
 bicycle:gs()+`<circle cx="18" cy="52" r="13" fill="none" ${st}/><circle cx="62" cy="52" r="13" fill="none" ${st}/><path d="M18 52l14-22h22l8 22M32 30l10 22h20M42 52L54 30" fill="none" stroke="#e5646e" stroke-width="3.4" stroke-linejoin="round"/><path d="M28 24h10M54 30l-4-10h-6" ${st}/><circle cx="42" cy="52" r="3" fill="${K}"/>`,
 balloon:`<path d="M40 4C20 4 12 20 14 32c2 12 16 22 20 30h12c4-8 18-18 20-30C68 20 60 4 40 4z" fill="#e5646e" ${st}/><path d="M40 4c-8 6-10 20-6 58M40 4c8 6 10 20 6 58" fill="#f6c94c" ${thin}/><path d="M34 62l2 6M46 62l-2 6" ${thin}/><rect x="33" y="68" width="14" height="10" rx="2" fill="#c98f5b" ${st}/>${hi('M22 22q2-8 8-12',2.6)}`,
 tractor:gs()+`<path d="M22 50V30h22l6-14h14v34z" fill="#6cc08b" ${st}/><path d="M50 16h10v16H44z" fill="#cdeefa" ${thin}/><path d="M22 30h-8v20h8" fill="#6cc08b" ${st}/><path d="M18 22v8" stroke="${K}" stroke-width="4" stroke-linecap="round"/>${wheel(22,58,8)}<circle cx="58" cy="52" r="16" fill="#3d4650" ${st}/><circle cx="58" cy="52" r="7" fill="#f6c94c"/>`
};
const vehicle=id=>svg('0 0 80 80',VE[id]||'','veh-art');

/* ---------- animals (80×80) ---------- */
const eyes=(x1,x2,y)=>`<circle cx="${x1}" cy="${y}" r="2.4" fill="${K}"/><circle cx="${x2}" cy="${y}" r="2.4" fill="${K}"/><circle cx="${x1+.8}" cy="${y-.8}" r=".8" fill="#fff"/><circle cx="${x2+.8}" cy="${y-.8}" r=".8" fill="#fff"/>`;
const AN={
 cat:gs()+`<path d="M22 70q-6-24 18-26 24 2 18 26z" fill="#9aa7b2" ${st}/><path d="M58 64q14 0 10-14" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M58 64q14 0 10-14" fill="none" stroke="#9aa7b2" stroke-width="3" stroke-linecap="round"/><path d="M22 30L20 8l12 10M58 30l2-22-12 10" fill="#9aa7b2" ${st}/><circle cx="40" cy="32" r="18" fill="#9aa7b2" ${st}/>${eyes(33,47,30)}<path d="M38 36h4l-2 2z" fill="#f2a7b8"/><path d="M14 34h12M14 39l12-2M66 34H54M66 39l-12-2" ${thin}/>`,
 dog:gs()+`<path d="M24 70q-4-24 16-26 20 2 16 26z" fill="#c98f5b" ${st}/><path d="M18 18q-10 6-6 22 4 6 10-2" fill="#8d5f3e" ${st}/><path d="M62 18q10 6 6 22-4 6-10-2" fill="#8d5f3e" ${st}/><circle cx="40" cy="32" r="18" fill="#c98f5b" ${st}/><ellipse cx="40" cy="40" rx="9" ry="7" fill="#f1dcc6" ${thin}/>${eyes(33,47,28)}<ellipse cx="40" cy="36" rx="3.4" ry="2.6" fill="${K}"/><path d="M38 44q2 3 4 0" fill="#e5646e" ${thin}/>`,
 cow:gs()+`<path d="M20 12q-8-2-8 6M60 12q8-2 8 6" fill="none" stroke="#c7d0d8" stroke-width="5" stroke-linecap="round"/><path d="M12 22q-6 0-6 6 2 4 10 2M68 22q6 0 6 6-2 4-10 2" fill="#fff" ${st}/><path d="M18 32q0-18 22-18t22 18v12H18z" fill="#fff" ${st}/><path d="M22 18q8 4 6 14-8 0-10-6zM52 20q8-2 10 8-6 4-10 0z" fill="#3d4650"/><rect x="22" y="40" width="36" height="24" rx="12" fill="#f2a7b8" ${st}/><ellipse cx="33" cy="52" rx="3" ry="4" fill="${K}"/><ellipse cx="47" cy="52" rx="3" ry="4" fill="${K}"/>${eyes(32,48,30)}`,
 horse:gs()+`<path d="M22 72V46q0-14 6-24l6-12 4 6 4-6 4 10q14 6 18 22l4 10q2 6-4 8l-8 2q-6 0-8-6l-2-6-6 4v18z" fill="#c98f5b" ${st}/><path d="M34 12q-8 10-10 24-2 12 2 22" fill="none" stroke="#6b4a32" stroke-width="7" stroke-linecap="round"/><circle cx="46" cy="30" r="2.6" fill="${K}"/><circle cx="46.8" cy="29.2" r=".9" fill="#fff"/><ellipse cx="62" cy="54" rx="2" ry="1.6" fill="${K}"/><path d="M56 60q4 2 8 0" fill="none" ${thin}/>`,
 goat:gs()+`<path d="M28 18q-6-14-16-10M52 18q6-14 16-10" fill="none" stroke="#a87b5a" stroke-width="4" stroke-linecap="round"/><path d="M16 28q-8-2-10 4 4 4 12 2M64 28q8-2 10 4-4 4-12 2" fill="#fff" ${st}/><path d="M24 30q0-16 16-16t16 16q0 22-16 28-16-6-16-28z" fill="#fff" ${st}/><path d="M36 58q4 14 8 0" fill="#e3e9ee" ${st}/>${eyes(33,47,32)}<ellipse cx="36" cy="46" rx="1.6" ry="2" fill="${K}"/><ellipse cx="44" cy="46" rx="1.6" ry="2" fill="${K}"/>`,
 fox:gs()+`<path d="M56 66q20-4 16-24-8 6-16 10" fill="#f08a3c" ${st}/><path d="M66 50q4-4 6-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M26 70q-4-22 14-24 18 2 14 24z" fill="#f08a3c" ${st}/><path d="M14 8l10 18 16-6 16 6 10-18-2 24-24 22-24-22z" fill="#f08a3c" ${st}/><path d="M22 34l18 20 18-20-18 4z" fill="#fff" ${st}/>${eyes(31,49,30)}<circle cx="40" cy="50" r="2.6" fill="${K}"/>`,
 mouse:gs()+`<path d="M60 62q16 4 14-12" fill="none" stroke="#f2a7b8" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="22" r="13" fill="#c7d0d8" ${st}/><circle cx="22" cy="22" r="7" fill="#f2a7b8"/><circle cx="58" cy="22" r="13" fill="#c7d0d8" ${st}/><circle cx="58" cy="22" r="7" fill="#f2a7b8"/><path d="M18 42q0-18 22-18t22 18q0 22-22 26-22-4-22-26z" fill="#c7d0d8" ${st}/>${eyes(32,48,40)}<circle cx="40" cy="52" r="3" fill="#f2a7b8" ${thin}/><path d="M22 52h10M22 57l10-3M58 52H48M58 57l-10-3" ${thin}/>`,
 sheep:gs()+`<path d="M14 46q-8-10 2-18-2-12 12-12 6-8 16-2 12-4 16 8 12 4 6 16 8 10-4 16-4 10-16 6-8 6-16 0-12 4-14-8-10-2-6-10z" fill="#fff" ${st}/><path d="M26 36q0-12 14-12t14 12q0 16-14 18-14-2-14-18z" fill="#3d4650" ${st}/>${eyes(34,46,36).replace(/fill="#22445a"/g,'fill="#fff"')}<path d="M37 46q3 2 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M30 64v8M50 64v8" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`
};
const animal=id=>svg('0 0 80 80',AN[id]||'','animal-art');

/* ---------- places (80×80 thumbnails) ---------- */
const sky=(h=80)=>`<rect width="80" height="${h}" fill="#cdeefa"/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 10q0-8 8-7 2-6 9-5 6-3 10 3 8 0 7 9z" fill="#fff" ${thin}/></g>`;
const PLACE={
 road:sky()+cloud(10,10)+`<rect y="40" width="80" height="40" fill="#8fd0a5"/><path d="M30 40h20l26 40H4z" fill="#8f979e" ${thin}/><path d="M40 44v6M40 56v8M40 70v10" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
 sky:sky()+cloud(6,14,1.1)+cloud(40,38,.9)+cloud(18,56,.8)+`<path d="M56 18q3-3 6 0 3-3 6 0" fill="none" ${thin}/>`,
 sea:sky(36)+cloud(44,8,.8)+`<rect y="36" width="80" height="44" fill="#4f9bd9"/><path d="M0 48q8-4 16 0t16 0 16 0 16 0 16 0M0 62q8-4 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="#a9daf3" stroke-width="2.4" stroke-linecap="round"/>`,
 lake:sky(40)+`<rect y="40" width="80" height="40" fill="#8fd0a5"/><ellipse cx="40" cy="58" rx="30" ry="12" fill="#7cc4e6" ${thin}/><path d="M28 56q6-3 12 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M8 30v14M68 26v18" stroke="#a87b5a" stroke-width="3"/><circle cx="8" cy="26" r="7" fill="#6cc08b" ${thin}/><circle cx="68" cy="22" r="8" fill="#6cc08b" ${thin}/>`,
 track:sky(40)+cloud(48,8,.8)+`<rect y="40" width="80" height="40" fill="#8fd0a5"/><path d="M34 40h12l20 40H14z" fill="#d8c3a5"/><path d="M36 40L18 80M44 40l18 40" stroke="#6b5544" stroke-width="2.6"/><path d="M33 46h14M30 54h20M26 64h28M21 75h38" stroke="#8d5f3e" stroke-width="3"/>`,
 bridge:sky(48)+`<rect y="48" width="80" height="32" fill="#4f9bd9"/><path d="M0 40h80v6H0z" fill="#e5646e" ${st}/><path d="M8 46q32 30 64 0" fill="none" stroke="#e5646e" stroke-width="4"/><path d="M16 46v10M28 46v18M40 46v20M52 46v18M64 46v10" stroke="#e5646e" stroke-width="2.4"/><path d="M0 72q8-3 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="#a9daf3" stroke-width="2" stroke-linecap="round"/>`
};
const place=id=>svg('0 0 80 80',`<clipPath id="pc-${id}"><rect width="80" height="80" rx="10"/></clipPath><g clip-path="url(#pc-${id})">${PLACE[id]||''}</g>`,'place-art');

/* ---------- the "where does it go" landscape (320×220); zones match ZONES below ---------- */
// zones in % of the picture: x, y, w, h — where each place can be tapped, and where a vehicle lands in it
const ZONES={sky:[2,2,96,26],track:[2,30,96,12],road:[2,52,52,16],bridge:[56,44,42,16],sea:[56,66,42,32],lake:[4,74,44,24]};
// parking spots (centre x%, y% of the picture) so vehicles sharing a place stand side by side, never on top of each other
const SPOTS={sky:[[24,15],[52,11],[80,17]],track:[[22,35],[52,35],[80,35]],road:[[13,59],[29,59],[45,59]],
 bridge:[[64,42],[78,42],[92,42]],sea:[[66,78],[86,76],[76,91]],lake:[[16,86],[34,85],[25,94]]};
function land(){
 let b=`<rect width="320" height="220" fill="#cdeefa"/>`+put(cloud(0,0),30,14,1.4)+put(cloud(0,0),200,26,1.2)+put(cloud(0,0),120,8,.9);
 b+=`<path d="M0 66l40-28 30 18 40-32 50 40 50-30 50 26 60-20v30H0z" fill="#b8d9c3"/>`;
 b+=`<rect y="62" width="320" height="158" fill="#8fd0a5"/>`;
 b+=`<rect y="66" width="320" height="26" fill="#d8c3a5"/><path d="M0 72h320M0 86h320" stroke="#6b5544" stroke-width="2.6"/>`+Array.from({length:22},(_,i)=>`<path d="M${i*15+4} 70v18" stroke="#8d5f3e" stroke-width="3"/>`).join('');
 b+=`<path d="M0 116h176v34H0z" fill="#8f979e"/><path d="M8 133h20M44 133h20M80 133h20M116 133h20M152 133h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
 b+=`<path d="M176 146h144v74H176z" fill="#4f9bd9"/><path d="M180 170q10-5 20 0t20 0 20 0 20 0 20 0 20 0M184 196q10-5 20 0t20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#a9daf3" stroke-width="2.6" stroke-linecap="round"/>`;
 b+=`<path d="M170 98h150v10H170z" fill="#e5646e" ${st}/><path d="M178 108q70 70 142 0" fill="none" stroke="#e5646e" stroke-width="5"/><path d="M196 108v18M222 108v32M248 108v38M274 108v32M300 108v18" stroke="#e5646e" stroke-width="3"/>`;
 b+=`<ellipse cx="80" cy="190" rx="66" ry="24" fill="#7cc4e6" ${thin}/><path d="M50 188q12-5 24 0M88 196q10-4 20 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
 b+=`<path d="M156 168v20" stroke="#a87b5a" stroke-width="4"/><circle cx="156" cy="162" r="11" fill="#6cc08b" ${thin}/><path d="M10 160v18" stroke="#a87b5a" stroke-width="4"/><circle cx="10" cy="154" r="10" fill="#6cc08b" ${thin}/>`;
 return svg('0 0 320 220',b,'land-art');
}

/* ---------- trip scenes (160×110) ---------- */
const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="#f6c94c" ${thin}/>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q4-24-2-40" fill="none" stroke="#a87b5a" stroke-width="5" stroke-linecap="round"/><path d="M-2-40q-18-8-26 6 12-8 26-6zM-2-40q16-12 28 0-14-6-28 0zM-2-40q-6-14 6-20-2 12-6 20zM-2-40q10 2 14 18-8-12-14-18z" fill="#6cc08b" ${thin}/></g>`;
const tree=(x,y,s=1,c='#6cc08b')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-16" stroke="#a87b5a" stroke-width="5"/><path d="M-14-14q-4-16 8-20 4-10 14-4 12-2 10 12 6 10-6 14z" fill="${c}" ${thin}/></g>`;
const SCENE={
 island:`<rect width="160" height="110" fill="#cdeefa"/>${sun(30,26)}<rect y="58" width="160" height="52" fill="#4f9bd9"/><path d="M0 72q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#a9daf3" stroke-width="2.4"/><ellipse cx="96" cy="84" rx="48" ry="12" fill="#f1d9a6" ${st}/>${palm(112,80)}`,
 beach:`<rect width="160" height="110" fill="#cdeefa"/>${sun(130,22)}<rect y="46" width="160" height="26" fill="#4f9bd9"/><path d="M0 72q40-8 80 0t80 0v38H0z" fill="#f1d9a6" ${thin}/>${palm(34,92,.8)}<path d="M100 92l6-6 6 6-6 4z" fill="#e5646e" ${thin}/><circle cx="130" cy="96" r="4" fill="#fff" ${thin}/>`,
 forest:`<rect width="160" height="110" fill="#cdeefa"/>${cloud(20,12,1.2)}<rect y="74" width="160" height="36" fill="#8fd0a5"/>${tree(28,86,1.2)}${tree(60,80,1.4,'#4fae6e')}${tree(96,84,1.3)}${tree(130,82,1.2,'#4fae6e')}`,
 mountains:`<rect width="160" height="110" fill="#cdeefa"/>${cloud(110,10,1.1)}<path d="M0 74l36-50 24 30 30-44 34 50 18-20 18 34z" fill="#c7d0d8" ${st}/><path d="M28 36l8-12 8 12-8-3zM82 24l8-14 8 14-8-3z" fill="#fff"/><rect y="72" width="160" height="38" fill="#8fd0a5"/><path d="M60 110q10-20 60-38" fill="none" stroke="#d8c3a5" stroke-width="12" stroke-linecap="round"/>`,
 station:`<rect width="160" height="110" fill="#eef2f5"/><path d="M10 10h140v14H10z" fill="#e5646e" ${st}/><path d="M20 24v50M140 24v50" stroke="${K}" stroke-width="3"/><rect x="62" y="30" width="36" height="12" rx="3" fill="#fff" ${thin}/><circle cx="80" cy="36" r="3" fill="#4f9bd9"/><rect y="74" width="160" height="14" fill="#c7d0d8" ${thin}/><path d="M0 98h160M0 106h160" stroke="#6b5544" stroke-width="2.6"/>${put(VE.train,40,40,.9)}`,
 city:`<rect width="160" height="110" fill="#cdeefa"/><g ${thin}><rect x="6" y="28" width="30" height="62" fill="#c7d0d8"/><rect x="40" y="12" width="28" height="78" fill="#9aa7b2"/><rect x="92" y="20" width="30" height="70" fill="#c7d0d8"/><rect x="126" y="34" width="28" height="56" fill="#9aa7b2"/></g>${[12,24].map(x=>[36,50,64].map(y=>`<rect x="${x}" y="${y}" width="7" height="8" fill="#fff"/>`).join('')).join('')}${[46,58].map(x=>[20,34,48,62].map(y=>`<rect x="${x}" y="${y}" width="6" height="8" fill="#cdeefa"/>`).join('')).join('')}<rect y="88" width="160" height="22" fill="#8f979e"/><path d="M60 92h8M72 92h8M84 92h8M96 92h8" stroke="#fff" stroke-width="10"/>`,
 shop:`<rect width="160" height="110" fill="#cdeefa"/><rect x="34" y="34" width="92" height="62" fill="#fff8ec" ${st}/><path d="M28 34h104l-6-16H34z" fill="#e5646e" ${st}/><path d="M34 34q6 8 13 0 6 8 13 0 6 8 13 0 6 8 13 0 6 8 13 0 6 8 13 0 6 8 13 0" fill="#f6c94c" ${thin}/><rect x="44" y="52" width="40" height="26" fill="#cdeefa" ${thin}/><circle cx="54" cy="66" r="5" fill="#e5646e"/><path d="M64 70q6-8 12 0z" fill="#f6c94c"/><rect x="96" y="52" width="20" height="44" fill="#4f9bd9" ${thin}/><rect y="96" width="160" height="14" fill="#c7d0d8"/>`
};
const trip=id=>svg('0 0 160 110',SCENE[id]||'','trip-art').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ');

/* ---------- map picture (also the road-map cover; no nested <svg>) ---------- */
function hero(){
 let b=`<rect width="300" height="250" rx="18" fill="#cdeefa"/>`+put(cloud(0,0),30,20,1.6)+put(cloud(0,0),190,36,1.3);
 b+=put(VE.plane,170,8,1.2)+put(VE.balloon,40,40,.9);
 b+=`<rect y="150" width="300" height="100" fill="#8fd0a5"/><path d="M0 188h300v34H0z" fill="#8f979e"/><path d="M14 205h24M64 205h24M114 205h24M164 205h24M214 205h24M264 205h24" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
 b+=`<path d="M0 150q80-20 150 0t150 0v14H0z" fill="#4f9bd9"/>`+put(VE.ship,200,96,.9);
 b+=put(VE.bus,20,150,1.15)+put(VE.car,150,160,.95);
 return svg('0 0 300 250',b,'transport-hero');
}

/* ---------- interface icons (outline, 24px) ---------- */
const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',
 again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 post:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 11h8"/><path d="M12 7V3h4v3"/>',
 sort:'<rect x="3" y="12" width="8" height="8" rx="2"/><rect x="13" y="12" width="8" height="8" rx="2"/><path d="M7 9V4M17 9V4M5 6l2-2 2 2M15 6l2-2 2 2"/>',
 where:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
 trip:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
 bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M7 20v-3M17 20v-3"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;

/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(VE,{car:'car',bus:'bus',train:'train',plane:'plane',helicopter:'helicopter',ship:'ship',firetruck:'firetruck',truck:'truck',rowboat:'rowboat',taxi:'taxi',bicycle:'bicycle',balloon:'hot-air',tractor:'tractor'});
window.REAL_PICS?.(AN,{cat:'cat',dog:'dog',cow:'cow',horse:'horse',goat:'goat',fox:'fox',mouse:'mouse',sheep:'sheep'});
window.REAL_PICS?.(VE,{motorbike:'motorcycle'});
window.TRANSPORT_ART={vehicle,animal,place,land,trip,hero,icon,flip,ZONES,SPOTS,
 vehicles:Object.keys(VE),animals:Object.keys(AN),places:Object.keys(PLACE),scenes:Object.keys(SCENE)};
})();
