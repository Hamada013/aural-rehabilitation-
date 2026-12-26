'use strict';
/* Lesson 17 · الطبيعة — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): nature things (80×80) alone or in
   groups, colours and sizes; places of the walk (120×110) with the child behind, in front or beside; what the senses notice. */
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




const gs=(cx=40,cy=74,rx=24)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.400" fill="${K}" opacity=".1"/>`;
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const COL={red:'#e5646e',blue:'#4f9bd9',yellow:'#f6c94c',green:'#6cc08b',pink:'#f2a7b8'},B='#a87b5a',GY='#b7c0c8';
const about=(b,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${b}</g>`;
/* ---------- things: kind 'n', a colour, or big/small, long/short ---------- */
const N={
 tree:()=>gs()+p('M34 74q4-14 2-30h9q-2 16 2 30z',B)+p('M22 48Q4 44 12 30 8 12 28 14q12-14 28 0 18 0 16 18 8 14-10 18-12 6-20-2-12 6-20-2z','#6cc08b')+hi('M24 24q5-6 11-6'),
 leaf:c=>p('M16 66Q2 24 68 10q8 58-38 58-8 0-14-2z',COL[c]||'#6cc08b')+ln('M8 74Q26 54 56 24M30 50l-2-16M30 50l18 0M42 38l-1-12M42 38l14 1',2.4),
 flower:c=>gs(40,76,14)+ln('M40 40v34',7)+ln('M40 40v34',3,'#58ad76')+p('M40 66q-16 2-20-14 18 0 20 14zM40 70q16 0 18-14-16 0-18 14z','#6cc08b')+[0,72,144,216,288].map(a=>`<ellipse cx="40" cy="12" rx="9" ry="12" fill="${COL[c]||COL.pink}" ${st} transform="rotate(${a} 40 26)"/>`).join('')+el(40,26,8,8,'#f6c94c'),
 stone:z=>about(gs()+p('M8 66q-4-28 18-40 22-12 40 8 12 20 8 34-30 8-66-2z',GY)+ln('M24 40q8-8 18-6M54 52l8-4',2.4)+hi('M22 34q6-7 14-8'),40,66,z==='small'?.5:1),
 stick:z=>about(ln('M14 66L66 14M40 40L34 22M48 32l16 4',12)+ln('M14 66L66 14M40 40L34 22M48 32l16 4',7,B),40,40,z==='short'?.5:1),
 seed:()=>gs(40,74,14)+p('M40 6q24 32 22 48-4 20-22 20T18 54Q16 38 40 6z','#6b5a4a')+ln('M40 20v44M30 34q-2 14 2 26M50 34q2 14-2 26',2.2,'#c9b497'),
 river:()=>`<rect x="3" y="6" width="74" height="68" rx="10" fill="#8fd0a5" ${st}/>`+p('M30 6q-14 18 8 30t-10 38h34q16-20-8-34T54 6z','#7cc4e6')+ln('M40 22q6 4 10 0M38 56q6 4 10 0',2.6,'#fff'),
 sun:()=>el(40,40,20,20,'#f6c94c')+ln('M40 4v8M40 68v8M4 40h8M68 40h8M14 14l6 6M60 60l6 6M66 14l-6 6M20 60l-6 6',4),
 moon:()=>`<rect x="3" y="3" width="74" height="74" rx="14" fill="#2c3b66" ${st}/>`+p('M48 12a28 28 0 1 0 20 42 23 23 0 0 1-20-42z','#f6c94c')
};
const PLACES={1:[[0,0,1]],2:[[0,18,.52],[38,18,.52]],3:[[0,0,.5],[40,0,.5],[20,40,.5]],4:[[0,0,.5],[40,0,.5],[0,40,.5],[40,40,.5]],5:[[0,0,.42],[46,0,.42],[23,23,.42],[0,46,.42],[46,46,.42]]};
const nature=(k,n=1,z='')=>svg('-2 -2 84 84',PLACES[n].map(([x,y,s])=>put(N[k](z),x,y,s)).join(''),'nature-art');
/* ---------- the children who hold the cards ---------- */
const SK='#f6d1b4';
const kidHead=(hair,c)=>el(40,40,24,24,SK)+(hair==='long'?p('M16 44Q10 12 40 12t24 32l4 22H56V36q-14 2-22-8-6 10-10 10v28H12z',c):p('M16 38Q14 12 40 12t24 26q-10-2-14-12-12 8-34 12z',c))+eye(32,42)+eye(48,42)+ln('M33 52q7 6 14 0',2)+`<circle cx="26" cy="50" r="3.600" fill="#f2a7b8"/><circle cx="54" cy="50" r="3.600" fill="#f2a7b8"/>`;
const KID=[['short','#8a5a3b'],['long','#f2c14e'],['short','#3d3a3a'],['long','#3d3a3a']];
const kid=i=>svg('8 8 64 60',kidHead(...KID[i]),'kid-art');
/* ---------- the walk: places (120×110) and the child (50×80) ---------- */
const PL={
 tree:p('M50 108q6-24 4-44h14q-2 20 4 44z',B)+p('M32 70Q6 64 16 42 12 18 40 20q18-18 42 0 26 0 24 26 10 18-14 24-18 8-28-2-18 8-32 2z','#6cc08b')+hi('M34 32q8-8 16-8'),
 rock:p('M10 108Q2 70 34 48q32-18 60 10 22 24 16 50z',GY)+ln('M32 72q12-14 28-10M84 84l12-6',3)+hi('M34 58q8-8 18-10'),
 mountain:p('M2 108L56 14l26 40 12-14 24 68z','#9aa7b2')+p('M56 14L40 42l10-4 8 8 8-8 10 4z','#fffdf7'),
 cave:p('M4 108Q2 34 60 28t56 80z','#a8988a')+p('M34 108q-2-46 26-48t26 48z','#3d4650')+ln('M20 70q4-18 18-26M94 60q8 8 10 20',2.6),
 river:`<path d="M-30 56h180v52H-30z" fill="#8fd0a5"/>`+p('M44 58q-20 16 8 24t-14 26h52q18-20-8-28T66 58z','#7cc4e6')+ln('M58 70q6 4 12 0M58 96q8 4 14 0',3,'#fff'),
 flowers:[[0,30],[40,18],[78,32]].map(([x,y],i)=>put(N.flower(['red','blue','yellow'][i]),x-10,y,.98)).join('')
};
const child=ln('M18 56V74M32 56V74',10)+ln('M18 56V74M32 56V74',5,'#4f9bd9')+p('M11 36q14-8 28 0l3 22H8z','#e5646e')+ln('M11 40L3 54M39 40l8 14',9)+ln('M11 40L3 54M39 40l8 14',5,SK)+put(kidHead('short','#8a5a3b'),3,-6,.55);
const land=`<rect x="-30" y="-6" width="180" height="126" rx="14" fill="#e3f2fb"/><path d="M-30 96h180v10q0 14-14 14H-16q-14 0-14-14z" fill="#8fd0a5"/>`;
const place=id=>svg('-30 -6 180 126',land+PL[id],'place-art');
const there=(q,id)=>svg('-30 -6 180 126',land+(q==='behind'?put(child,78,10,.78):'')+PL[id]+(q==='front'?put(child,38,54,.72):q==='beside'?put(child,114,48,.74):''),'place-art');
const SPOT={tree:'front',rock:'front',mountain:'front',cave:'front',river:'beside',flowers:'beside'};
const arrive=id=>there(SPOT[id],id);
/* ---------- what the senses notice ---------- */
const S={
 wind:ln('M6 26h36q12 0 12-10t-10-10-10 8M4 44h56q14 0 14 12T62 68t-10-8M8 60h26',7)+ln('M6 26h36q12 0 12-10t-10-10-10 8M4 44h56q14 0 14 12T62 68t-10-8M8 60h26',3,'#7cc4e6'),
 waterfall:p('M4 74V22l22-6v58zM76 74V22l-22-6v58z','#9aa7b2')+p('M26 10h28v58H26z','#7cc4e6')+ln('M33 16v40M40 14v46M47 18v38',2.6,'#fff')+p('M10 68q10-8 20 0 10-8 20 0 10-8 20 0v8H10z','#cdeefa'),
 rose:gs(40,76,14)+ln('M40 40v34',7)+ln('M40 40v34',3,'#58ad76')+p('M40 62q-16 2-18-12 16 0 18 12z','#6cc08b')+el(40,24,20,20,'#e5646e')+ln('M40 24q-8-10 4-13 14 4 8 18-10 10-20 2-6-10 0-18',2),
 apple:gs()+p('M40 22q-26-10-30 16 2 34 22 34 4-2 8-2t8 2q20 0 22-34-4-26-30-16z','#e5646e')+ln('M40 22q0-12 6-16',3)+p('M46 14q10-8 18 0-8 8-18 0z','#6cc08b'),
 fire:gs()+ln('M16 72L64 60M64 72L16 60',11)+ln('M16 72L64 60M64 72L16 60',6,B)+p('M40 6q26 24 20 42-4 12-20 12T20 48Q16 34 28 26q2 8 8 8Q30 18 40 6z','#f08a3c')+p('M40 34q12 12 8 18-4 6-8 6t-8-6q-2-8 8-18z','#f6c94c'),
 moon:N.moon(),sun:N.sun(),stone:N.stone(),
 cloud:p('M14 60Q2 58 6 44q4-10 16-8Q24 18 42 20q14 2 16 14 16-2 18 12 0 14-14 14z','#fffdf7'),
 honey:gs()+p('M18 26h44l4 10v30q0 8-8 8H22q-8 0-8-8V36z','#f6c94c')+p('M16 14h48v12H16z','#e5646e')+p('M22 42h36v20H22z','#fffdf7')+ln('M40 46q-6 4-6 8t6 4 6-4-6-8z',2.4)
};
const sense=id=>svg('-2 -2 84 84',S[id],'sense-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e8f5e2"/>`+put(N.sun(),20,14,.8)+put(PL.mountain,120,24,1.35)+`<path d="M0 160q150-24 300 0v62q0 28-28 28H28q-28 0-28-28z" fill="#8fd0a5"/>`+put(PL.tree,-4,62,1.35)+put(child,132,108,1.45)+put(N.flower('pink'),212,152,.95)+put(N.flower('yellow'),252,166,.7)+put(N.leaf('yellow'),40,206,.45),'nature-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 cards17:'<rect x="4" y="6" width="10" height="14" rx="2"/><path d="M9 4h9a2 2 0 0 1 2 2v11M9 11v.1M9 15v-1"/>',walk17:'<circle cx="13" cy="4" r="2"/><path d="M13 7l-2 6 4 3v5M11 13l-3 8M13 8l4 3M12 8l-4 3"/>',sense17:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>',basket17:'<path d="M3 10h18l-3 10H6zM7 10q0-6 5-6t5 6"/>',leaf:'<path d="M5 19q-2-14 14-15 1 16-14 15zM5 19l8-8"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(N,{tree:'tree',river:'river',sun:'sun',moon:'moon'});
window.REAL_PICS?.(S,{wind:'wind',waterfall:'waterfall',rose:'tulip',apple:'apple',fire:'hot',moon:'moon',sun:'sun',stone:'stone',cloud:'cloud',honey:'honey'});
window.REAL_PICS?.(N,{flower:'flower',stone:'stone',stick:'stick'});
window.NATURE_ART={nature,kid,place,there,arrive,sense,hero,icon,things:Object.keys(N),places:Object.keys(PL),senses:Object.keys(S),colours:Object.keys(COL)};
})();
