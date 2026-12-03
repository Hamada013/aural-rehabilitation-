/* Lessons 1–3 (play sounds) · pictures. Same house style as lessons 4–7 (dark outline #22445a, flat soft colours).
   Reuses lesson 4–6 art for food, cups, bear, bed, animals and vehicles; draws the rest here. Our own drawings. */
(()=>{
const K='#22445a',S=`stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(b,vb='0 0 120 120')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
// put a whole picture (an <svg>) inside another at x,y with size w×h
const place=(art,x,y,w,h)=>String(art||'').replace('<svg',`<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px"`); // inline size: page CSS must not stretch it
const H=()=>window.HOUSE_ART,KI=()=>window.KITCHEN_ART,T=()=>window.TRANSPORT_ART;
const eyes=(x1,x2,y,r=3.6)=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x1+1.2}" cy="${y-1.2}" r="1.2" fill="#fff"/><circle cx="${x2+1.2}" cy="${y-1.2}" r="1.2" fill="#fff"/>`;
const shut=(x1,x2,y)=>`<path d="M${x1-4} ${y}q4 3 8 0M${x2-4} ${y}q4 3 8 0" fill="none" ${S}/>`;
const SKIN='#f6d1b4',FUR='#b07a4a',FUR2='#e8c39e';
// A monkey (face + body), pose: 'jump' arms up, 'sit' fallen, 'mom' with phone, 'doc' with glasses and coat
function monkey(pose='jump',shirt='#f08c6c'){
 const face=`<circle cx="60" cy="40" r="22" fill="${FUR}" ${S}/><circle cx="38" cy="40" r="7" fill="${FUR2}" ${S}/><circle cx="82" cy="40" r="7" fill="${FUR2}" ${S}/><path d="M46 44q0-14 14-14t14 14q0 14-14 14t-14-14z" fill="${FUR2}" ${S}/>`;
 const happy=`${eyes(54,66,40)}<path d="M54 50q6 5 12 0" fill="none" ${S}/>`;
 const body=`<path d="M44 92q0-30 16-30t16 30z" fill="${shirt}" ${S}/>`;
 const tail=`<path d="M76 88q22 0 18-18" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>`;
 if(pose==='sit')return svg(`${tail}${body}<path d="M46 92h-14M74 92h14" ${S}/>${face}<path d="M50 38l4 4m0-4l-4 4M66 38l4 4m0-4l-4 4" ${S}/><path d="M54 52q6-4 12 0" fill="none" ${S}/><path d="M42 14q18-8 36 0" fill="none" stroke="#9fd3e8" stroke-width="3"/><path d="M48 92q-8-14-16-8M72 92q8-14 16-8" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>`);
 if(pose==='mom')return svg(`${body.replace(shirt,'#5fc2a6')}${face}${happy}<rect x="22" y="28" width="12" height="22" rx="3" fill="#6c7a86" ${S}/><path d="M34 46q8 10 12 18" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/><path d="M50 64q10 6 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5"/>`);
 if(pose==='doc')return svg(`<path d="M40 104q0-40 20-40t20 40z" fill="#fff" ${S}/><path d="M60 66v38" ${S}/>${face}${happy}<circle cx="54" cy="40" r="6" fill="none" stroke="#4aa3d4" stroke-width="2.5"/><circle cx="66" cy="40" r="6" fill="none" stroke="#4aa3d4" stroke-width="2.5"/><path d="M60 40h0" ${S}/>`);
 return svg(`${tail}${body}<path d="M46 70q-14-10-12-26M74 70q14-10 12-26" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/><path d="M50 92l-6 14M70 92l6 14" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>${face}${happy}`);
}
// Five little monkeys: n monkeys jumping on a bed (the rest fallen beside it)
function monkeys(n){
 const bed=`<rect x="20" y="118" width="200" height="30" rx="10" fill="#f4a3a3" ${S}/><rect x="14" y="100" width="12" height="62" rx="5" fill="#c58b5a" ${S}/><rect x="214" y="90" width="12" height="72" rx="5" fill="#c58b5a" ${S}/><rect x="170" y="104" width="40" height="16" rx="8" fill="#fff" ${S}/>`;
 const cols=['#f08c6c','#5fb6c4','#f2b544','#8bc34a','#b388d9'];
 const jump=Array.from({length:n},(_,i)=>place(monkey('jump',cols[i]),14+i*42,i%2?42:30,60,60)).join('');
 return svg(bed+jump,'0 0 240 170');
}
// Bath tub with water and bubbles
const tub=()=>svg(`<path d="M10 52h100v10q0 30-30 30H40q-30 0-30-30z" fill="#fff" ${S}/><path d="M14 62h92" stroke="#9fd3e8" stroke-width="6"/><circle cx="30" cy="48" r="7" fill="#e8f6fb" ${S}/><circle cx="44" cy="42" r="9" fill="#e8f6fb" ${S}/><circle cx="90" cy="46" r="7" fill="#e8f6fb" ${S}/><path d="M30 92l-4 10M90 92l4 10" ${S}/><path d="M100 52V20q0-8 8-8" fill="none" ${S}/>`);
const duck=()=>svg(`<path d="M22 70q0 26 34 26h22q24 0 24-24 0-10-12-8-14 4-26-4" fill="#f7c948" ${S}/><circle cx="46" cy="46" r="20" fill="#f7c948" ${S}/><path d="M24 46l-14 4 14 6z" fill="#f08c2e" ${S}/>${eyes(42,42,42,3.6)}`);
// A baby doll in bed, asleep or awake
const doll=(awake)=>svg(`<rect x="12" y="64" width="96" height="30" rx="8" fill="#f4a3a3" ${S}/><rect x="8" y="50" width="8" height="54" rx="3" fill="#c58b5a" ${S}/><rect x="104" y="44" width="8" height="60" rx="3" fill="#c58b5a" ${S}/>`+
 (awake?`<circle cx="60" cy="38" r="20" fill="${SKIN}" ${S}/>${eyes(53,67,36)}<path d="M52 46q8 7 16 0" fill="none" ${S}/><path d="M36 30l-10-8M84 30l10-8M60 12V4" stroke="#f2b544" stroke-width="4" stroke-linecap="round"/><path d="M40 56l-10-12M80 56l10-12" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/>`
 :`<circle cx="36" cy="60" r="14" fill="${SKIN}" ${S}/>${shut(31,41,60)}<path d="M50 56h56v10H50z" fill="#9fd3e8" ${S}/><text x="80" y="38" font-size="18" font-weight="700" fill="#6c8aa0" font-family="sans-serif">z z</text>`));
// Food the bear eats
const biscuit=()=>svg(`<circle cx="60" cy="60" r="40" fill="#e3ad6a" ${S}/>${[[44,46],[68,42],[56,66],[76,70],[40,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#7a4a2a"/>`).join('')}`);
const bread=()=>svg(`<path d="M18 60q0-30 42-30t42 30v30H18z" fill="#e6b06c" ${S}/><path d="M38 44l6 10M58 40l4 12M78 44l-4 10" stroke="#fff3df" stroke-width="4" stroke-linecap="round"/>`);
const milk=()=>svg(`<path d="M36 20h48l-6 84H42z" fill="#fff" ${S}/><path d="M38 40h44" stroke="#dbeaf3" stroke-width="16"/><path d="M36 20h48" ${S}/>`);
// Playdough actions
const DOUGH={
 roll:()=>svg(`<ellipse cx="60" cy="82" rx="42" ry="10" fill="#8bd08f" ${S}/><rect x="14" y="52" width="92" height="18" rx="9" fill="#e6b06c" ${S}/><path d="M6 61h10M104 61h10" stroke="#c58b5a" stroke-width="8" stroke-linecap="round"/><path d="M34 40q26-10 52 0" fill="none" stroke="#9fd3e8" stroke-width="3" stroke-dasharray="4 6"/>`),
 cut:()=>svg(`<rect x="16" y="72" width="88" height="20" rx="8" fill="#8bd08f" ${S}/><path d="M60 70V92" stroke="#fff" stroke-width="3"/><path d="M60 64L86 18l8 4-22 46z" fill="#dfe6ec" ${S}/><path d="M86 18l10-14" stroke="#c58b5a" stroke-width="8" stroke-linecap="round"/>`),
 squeeze:()=>svg(`<path d="M30 80q0-26 30-26t30 26q0 16-30 16T30 80z" fill="#8bd08f" ${S}/><path d="M36 56q0-30 24-30t24 30" fill="${SKIN}" ${S}/><path d="M44 40v18M54 34v22M64 34v22M74 40v18" stroke="${K}" stroke-width="2.5"/><path d="M22 74l-10 4M98 74l10 4" stroke="#8bd08f" stroke-width="6" stroke-linecap="round"/>`),
 pat:()=>svg(`<ellipse cx="60" cy="88" rx="44" ry="10" fill="#8bd08f" ${S}/><path d="M40 70V40q0-10 10-10h20q10 0 10 10v30z" fill="${SKIN}" ${S}/><path d="M30 26l-8-8M90 26l8-8M60 18V8" stroke="#f2b544" stroke-width="4" stroke-linecap="round"/>`)
};
// Face parts to paint (shown on the animal face) and their cards
const PART={eyes:(x=60,y=48)=>eyes(x-12,x+12,y,6),nose:(x=60,y=64)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="${K}"/>`,mouth:(x=60,y=76)=>`<path d="M${x-12} ${y}q12 10 24 0" fill="none" ${S}/>`,
 ears:()=>`<ellipse cx="26" cy="24" rx="14" ry="18" fill="#f4b6c6" ${S}/><ellipse cx="94" cy="24" rx="14" ry="18" fill="#f4b6c6" ${S}/>`,hair:()=>`<path d="M40 20q6-12 10 0 6-14 10 0 6-14 10 0 6-12 10 0" fill="#f2b544" ${S}/>`};
const face=(have=[],col='#cfd8dc')=>svg(`${have.includes('ears')?PART.ears():''}<circle cx="60" cy="60" r="40" fill="${col}" ${S}/>${have.includes('hair')?PART.hair():''}${have.includes('eyes')?PART.eyes():''}${have.includes('nose')?PART.nose():''}${have.includes('mouth')?PART.mouth():''}`);
const partCard=p=>svg(p==='eyes'?eyes(44,76,60,9):p==='nose'?`<ellipse cx="60" cy="60" rx="16" ry="11" fill="${K}"/>`:p==='mouth'?`<path d="M32 54q28 26 56 0" fill="#f08c6c" ${S}/>`:p==='ears'?`<ellipse cx="38" cy="60" rx="18" ry="26" fill="#f4b6c6" ${S}/><ellipse cx="82" cy="60" rx="18" ry="26" fill="#f4b6c6" ${S}/>`:`<path d="M24 70q8-30 14 0 8-34 14 0 8-34 14 0 8-34 14 0 8-30 14 0" fill="#f2b544" ${S}/>`);
// Mess story pictures
const MESS={
 egg:()=>svg(`<path d="M24 80q36-20 72 0-4 14-36 14T24 80z" fill="#fff" ${S}/><circle cx="60" cy="80" r="12" fill="#f2b544" ${S}/><path d="M20 58l12-10 6 8 8-10 6 12" fill="#f3e2c6" ${S}/><path d="M74 54l10-6 6 10 10-4" fill="#f3e2c6" ${S}/>`),
 milk:()=>svg(`<path d="M30 30h32l12 16H42z" fill="#fff" ${S}/><path d="M74 46q20 10 22 40" fill="none" stroke="#dbeaf3" stroke-width="10" stroke-linecap="round"/><ellipse cx="88" cy="94" rx="26" ry="8" fill="#eef6fb" ${S}/>`),
 flour:()=>svg(`<path d="M28 40h44l6 50H22z" fill="#f5efe3" ${S}/><path d="M28 40l-4-12h52l-4 12" fill="#e9dcc3" ${S}/><path d="M78 84q14-6 30 6" fill="#fff" ${S}/><circle cx="96" cy="74" r="3" fill="#fff" ${S}/>`),
 cake:()=>svg(`<rect x="22" y="56" width="76" height="40" rx="8" fill="#f9d2df" ${S}/><path d="M22 66q10 8 19 0t19 0 19 0 19 0" fill="#fff" ${S}/><path d="M60 56V36" ${S}/><path d="M60 26q6 6 0 10-6-4 0-10z" fill="#f2b544" ${S}/>`),
 mouse:()=>T().animal('mouse'),
 wipe:()=>svg(`<rect x="10" y="78" width="100" height="10" rx="4" fill="#c58b5a" ${S}/><path d="M34 52h40l6 26H28z" fill="#f2b544" ${S}/><path d="M86 70q10-4 14 6" fill="none" stroke="#9fd3e8" stroke-width="3"/><path d="M14 70q6-4 10 4" fill="none" stroke="#9fd3e8" stroke-width="3"/>`),
 messy:()=>svg(`<rect x="10" y="74" width="100" height="10" rx="4" fill="#c58b5a" ${S}/><ellipse cx="38" cy="70" rx="16" ry="5" fill="#9fd3e8" ${S}/><ellipse cx="78" cy="70" rx="14" ry="5" fill="#f08c6c" ${S}/><circle cx="60" cy="64" r="4" fill="#8bd08f" ${S}/>`),
 clean:()=>svg(`<rect x="10" y="74" width="100" height="10" rx="4" fill="#c58b5a" ${S}/><path d="M40 52l6-10 6 10-10-4h8z" fill="#f2b544"/><path d="M70 44l4-8 4 8-8-3h8z" fill="#f2b544"/><path d="M60 64l3-6 3 6-6-2h6z" fill="#f2b544"/>`),
 bye:()=>svg(`<path d="M36 96V62q-10-6-6-16l14 10V22q0-8 8-8t8 8v26V16q0-8 8-8t8 8v32V22q0-8 8-8t8 8v40q0 34-30 34z" fill="${SKIN}" ${S}/>`),
 basket:()=>svg(`<path d="M18 52h84l-10 46H28z" fill="#e3ad6a" ${S}/><path d="M30 52q30-40 60 0" fill="none" stroke="#c58b5a" stroke-width="6"/><path d="M26 66h68M30 80h60" stroke="#c58b5a" stroke-width="3"/>`)
};
// Tower of cups: built up, fallen down; an animal under a cup or on top of the tower
const cup=(x,y,c)=>`<path d="M${x} ${y}h28l-4 22h-20z" fill="${c}" ${S}/>`;
const TOWER={
 up:()=>svg(`${cup(46,82,'#f08c6c')}${cup(46,60,'#f2b544')}${cup(46,38,'#5fb6c4')}${cup(46,16,'#8bc34a')}<path d="M92 90V30m-8 8 8-8 8 8" stroke="#2e9e5b" stroke-width="4" fill="none" stroke-linecap="round"/>`),
 down:()=>svg(`<g transform="rotate(-30 30 90)">${cup(16,84,'#f08c6c')}</g><g transform="rotate(40 70 96)">${cup(56,80,'#f2b544')}</g><g transform="rotate(100 94 80)">${cup(80,78,'#5fb6c4')}</g>${cup(40,92,'#8bc34a')}<path d="M24 40l8 8M96 34l-8 10M60 24v12" stroke="#f2b544" stroke-width="4" stroke-linecap="round"/>`),
 under:a=>svg(`${place(T().animal(a),16,30,88,88)}<path d="M30 104h60l-8-50H38z" fill="#5fb6c4" fill-opacity=".55" ${S}/>`),
 on:a=>svg(`${cup(46,82,'#f08c6c')}${cup(46,60,'#f2b544')}${place(T().animal(a),18,-10,84,84)}`)
};
// Body parts (walking song) and the little animals that visit them
const BODY={
 knee:()=>svg(`<path d="M40 14v44q0 10 10 14l30 14v20" fill="none" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/><path d="M40 14v44q0 10 10 14l30 14v20" fill="none" ${S} stroke-width="2.5"/><circle cx="48" cy="64" r="6" fill="#f2b544" ${S}/>`),
 nose:()=>svg(`<circle cx="60" cy="60" r="40" fill="${SKIN}" ${S}/>${eyes(46,74,50)}<path d="M60 52q-8 18 0 20q8 0 6-4" fill="#f4a98c" ${S}/><path d="M48 80q12 8 24 0" fill="none" ${S}/>`),
 ear:()=>svg(`<path d="M44 26q32-12 38 20 4 22-16 30-8 4-8 14 0 12-12 12" fill="${SKIN}" ${S}/><path d="M56 40q14-4 16 10-2 10-12 12" fill="none" ${S}/>`),
 toes:()=>svg(`<path d="M24 74q0-30 40-30h20q16 0 16 16v14z" fill="${SKIN}" ${S}/>${[30,44,58,72,86].map((x,i)=>`<circle cx="${x}" cy="${78+(i%2)}" r="${7-i*.4}" fill="${SKIN}" ${S}/>`).join('')}`),
 hand:()=>MESS.bye(),
 bee:()=>svg(`<ellipse cx="60" cy="64" rx="26" ry="20" fill="#f7c948" ${S}/><path d="M50 46v36M64 44v40" stroke="${K}" stroke-width="5"/><ellipse cx="48" cy="38" rx="12" ry="9" fill="#e8f6fb" ${S}/><ellipse cx="70" cy="36" rx="12" ry="9" fill="#e8f6fb" ${S}/>${eyes(80,88,60,2.6)}`),
 bird:()=>svg(`<path d="M24 66q0-26 34-26 24 0 30 20l14-4-10 12q-6 22-38 22-30 0-30-24z" fill="#4a5b6a" ${S}/><path d="M46 60q14 14 30 0" fill="#6f8796" ${S}/>${eyes(82,82,56,3)}<path d="M100 56l12 2-12 4" fill="#f2b544" ${S}/>`)
};
// A child doing an action
const kid=(body,extra='')=>svg(`<circle cx="60" cy="28" r="16" fill="${SKIN}" ${S}/><path d="M44 22q16-16 32 0" fill="#7a4a2a" ${S}/>${eyes(54,66,30,2.6)}${body}${extra}`);
const ACT={
 jump:()=>kid(`<path d="M50 46h20l4 30H46z" fill="#5fb6c4" ${S}/><path d="M48 50l-16-16M72 50l16-16" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M52 76l-6 18M68 76l6 18" stroke="#3d6680" stroke-width="7" stroke-linecap="round"/>`,`<path d="M30 108h60" stroke="#9fd3e8" stroke-width="4" stroke-dasharray="6 6"/><path d="M60 104v-6" ${S}/>`),
 run:()=>kid(`<path d="M50 46h20l2 30H48z" fill="#f08c6c" ${S}/><path d="M50 52l-18 10M70 52l14-14" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M54 76l-16 14M66 76l14 20" stroke="#3d6680" stroke-width="7" stroke-linecap="round"/>`,`<path d="M10 60h16M14 72h12" stroke="#9fd3e8" stroke-width="4" stroke-linecap="round"/>`),
 sleep:()=>doll(false),
 eat:()=>kid(`<path d="M48 46h24l2 34H46z" fill="#8bc34a" ${S}/><path d="M70 54q8-14 0-20" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M50 40q10 4 20 0" fill="none" ${S}/>`,`<circle cx="72" cy="34" r="6" fill="#f08c6c" ${S}/>`),
 clap:()=>kid(`<path d="M48 46h24l2 34H46z" fill="#b388d9" ${S}/><path d="M50 54l8-8M70 54l-8-8" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/>`,`<path d="M60 40v-4M50 42l-4-4M70 42l4-4" stroke="#f2b544" stroke-width="3" stroke-linecap="round"/>`),
 drink:()=>kid(`<path d="M48 46h24l2 34H46z" fill="#f2b544" ${S}/><path d="M70 56q10-10 4-20" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/>`,`<path d="M66 30h12l-2 14h-8z" fill="#9fd3e8" ${S}/>`)
};
// Station icons (24px line icons) and the lesson heroes
const ICON={snack:'<path d="M4 12h16M6 12a6 6 0 0 0 12 0"/><path d="M12 6v3"/>',bath:'<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/>',sleep:'<path d="M20 15A8 8 0 1 1 9 4a6 6 0 0 0 11 11z"/>',song:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 dough:'<ellipse cx="12" cy="15" rx="8" ry="4"/><path d="M6 9h12"/>',paint:'<path d="M14 4l6 6-9 9H5v-6z"/>',story:'<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7"/><path d="M20 5v12h-7"/>',clean:'<path d="M5 19h14M7 15h10l-2-7H9z"/>',
 tower:'<rect x="8" y="15" width="8" height="5"/><rect x="8" y="9" width="8" height="5"/><rect x="8" y="3" width="8" height="5"/>',car:'<path d="M3 15l2-5h14l2 5v3H3z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',walk:'<circle cx="12" cy="4" r="2"/><path d="M12 7v6l-3 7M12 13l3 7M8 10h8"/>',act:'<circle cx="12" cy="5" r="2"/><path d="M5 9l7 2 7-2M12 11v5l-4 5M12 16l4 5"/>',
 coach:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20a5 5 0 0 1 10 0M14 20a3 3 0 0 1 6 0"/>'};
const icon=(n,c='icon')=>!ICON[n]?'':`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]||''}</svg>`;
// one picture by id, from here or from lessons 1–3
function pic(id){
 const [k,v]=id.split(':');
 switch(k){
  case 'food':return v==='biscuit'?biscuit():v==='bread'?bread():v==='milk'?milk():KI().food(v);
  case 'animal':return v==='duck'?duck():v==='monkey'?monkey():T().animal(v);
  case 'veh':return T().vehicle(v);
  case 'doll':return doll(v==='awake');
  case 'sleeper':return v==='bear'?H().object('bear'):v==='cat'?T().animal('cat'):doll(false);
  case 'dough':return DOUGH[v]();
  case 'part':return partCard(v);
  case 'mess':return MESS[v]();
  case 'tower':return TOWER[v.split('-')[0]](v.split('-')[1]);
  case 'body':return BODY[v]();
  case 'act':return ACT[v]();
  case 'monkey':return monkey(v);
  case 'monkeys':return monkeys(+v);
  default:return '';
 }
}
const HERO={routines:()=>H().object('bear'),mess:()=>MESS.messy(),move:()=>ACT.jump()};
window.PLAY_ART={pic,monkey,monkeys,tub,duck,doll,face,PART,icon,HERO,TOWER,MESS};
})();
