'use strict';
/* Lesson 28 · هواياتنا — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): children doing eight hobbies (120×90),
   what each hobby needs (80×80), a football field with players, and children who like or do not like things. */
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
/* ---------- the counting rhyme ---------- */
const R={
 eye:c=>p('M2 42Q40 4 78 42 40 76 2 42z','#fff')+el(40,41,19,19,c)+`<circle cx="40" cy="41" r="9" fill="${K}"/><circle cx="35" cy="35" r="4" fill="#fff"/>`+ln('M14 28L6 18M28 18l-4-11M52 18l4-11M66 28l8-10',3),
 hat:c=>p('M18 46Q18 12 40 12t22 34z',c)+p('M4 48q36-14 72 0 2 12-10 14-26 8-52 0-12-2-10-14z',c)+p('M18 40q22-8 44 0v8q-22-8-44 0z',W),
 cat:c=>p('M14 34L10 4l22 14zM66 34l4-30-22 14z',c)+el(40,44,31,28,c)+eye(28,40,4.4)+eye(52,40,4.4)+p('M35 50h10l-5 6z','#e5646e')+ln('M40 56q-5 8-11 3M40 56q5 8 11 3M16 50L2 46M16 56L2 60M64 50l14-4M64 56l14 4',2.2),
 pomegranate:c=>p('M30 18l-4-14 10 6 4-8 4 8 10-6-4 14z',c)+el(40,46,31,29,c)+p('M48 34q18 2 16 20-10 14-24 8-6-18 8-28z','#fdeef0')+[[48,44],[56,46],[50,54],[58,54]].map(([x,y])=>el(x,y,3.6,4.200,'#e5646e')).join('')+hi('M18 40q2-10 10-14'),
 tree:c=>gs+p('M34 74V46h12v28z','#a87b5a')+p('M40 4q28 0 30 24 2 24-30 24T10 28Q12 4 40 4z',c)
};
const RC={eye:'blue',hat:'red',cat:'orange',pomegranate:'red',tree:'green'};
const BALL=el(40,42,30,30,W)+p('M40 28l13 10-5 15H32l-5-15z',D)+ln('M40 28V13M53 38l14-6M48 53l9 13M32 53l-9 13M27 38l-14-6',2.4);
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;



const GREY='#c7d0d8';
const kidTop=(g,shirt,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+p('M14 98q2-28 36-28t36 28z',shirt)+(g==='girl'?p('M28 30q-8 30 6 34h32q14-4 6-34z',HAIR[3]):'')+face(50,42,g==='girl'?3:0)+'</g>';
/* ---------- equipment (80×80) ---------- */
const EQ={
 ball:BALL,
 goggles:el(26,40,16,13,'#7cc4e6')+el(54,40,16,13,'#7cc4e6')+ln('M42 40h-4M10 40H4M70 40h6',4,'#4f9bd9')+hi('M18 36q4-6 10-6'),
 brush:`<g transform="rotate(35 40 40)">${p('M35 30h10v46h-10z','#c98f5b')+p('M34 22h12v10H34z',GREY)+p('M34 22q-4-14 6-20 10 6 6 20z','#e5646e')}</g>`+el(18,62,10,8,'#6cc08b')+el(26,70,6,5,'#4f9bd9'),
 book:p('M10 14h52q6 0 6 6v50H16q-6 0-6-6z','#4f9bd9')+p('M16 62h52v8H16q-6 0-6-4t6-4z','#fffdf7')+ln('M24 26h30M24 36h22',3,'#fff'),
 rod:ln('M10 74L62 8',5)+ln('M10 74L62 8',2.4,'#a87b5a')+ln('M62 8q12 24 6 50',1.600)+p('M64 58q4 8 0 14-4-6 0-14z',GREY)+el(18,62,7,7,D),
 helmet:p('M10 52Q10 16 40 16t30 36q-30-10-60 0z','#e5646e')+ln('M24 24l-6 22M40 18v26M56 24l6 22',4,'#fff')+ln('M14 52q6 18 26 18t26-18',3),
 shoes:mir(p('M8 52q0-26 14-30 14 4 14 30-2 14-14 14T8 52z','#f2a7b8')+ln('M10 42q12 6 26 0',3,'#e5646e')),
 drum:p('M10 30h60v34q-30 12-60 0z','#e5646e')+el(40,30,30,10,'#fffdf7')+ln('M10 30l15 34M70 30L55 64M40 40v28',2.400,'#f6c94c')+ln('M30 8l12 18M58 6L46 24',4,'#a87b5a')
};
function mir(b){return b+`<g transform="translate(80 0) scale(-1 1)">${b}</g>`;}
const equip=id=>svg('-2 -2 84 84',EQ[id],'equip-art');
/* ---------- hobbies (120×90): a child doing it ---------- */
const HB={
 football:['#8fd19e',(g,c)=>kidTop(g,c,16,2,.8)+put(BALL,70,46,.5)+ln('M64 66q-6-6-14-4',2.400,'#fff')],
 swim:['#7cc4e6',(g,c)=>`<path d="M0 56q15-6 30 0t30 0 30 0 30 0v34H0z" fill="#4f9bd9"/>`+kidTop(g,c,30,-6,.66)+put(EQ.goggles,40,20,.42)+ln('M10 62q8-4 16 0M90 66q8-4 16 0',2.400,'#fff')],
 draw:['#fdeedd',(g,c)=>kidTop(g,c,8,4,.78)+p('M66 16h46v50H66z','#fffdf7')+ln('M74 54q8-22 16-8t14-16',3,'#e5646e')+el(98,26,6,6,'#f6c94c')+put(EQ.brush,52,40,.42)],
 read:['#e9e4f7',(g,c)=>kidTop(g,c,20,2,.8)+put(EQ.book,38,48,.5)],
 fish:['#cdeefa',(g,c)=>`<path d="M0 64q15-5 30 0t30 0 30 0 30 0v26H0z" fill="#7cc4e6"/>`+kidTop(g,c,4,0,.66)+ln('M50 52L104 14',3,'#a87b5a')+ln('M104 14v52',1.400)+p('M98 68q8-8 16 0-8 8-16 0z','#f08a3c')],
 bike:['#e4f4ee',(g,c)=>[30,90].map(x=>`<circle cx="${x}" cy="70" r="15" fill="none" stroke="${K}" stroke-width="4"/>`).join('')+ln('M30 70l18-26h26l16 26M48 44l12 26',4,'#e5646e')+kidTop(g,c,30,-8,.6)+put(EQ.helmet,44,-6,.36)],
 dance:['#fdeef3',(g,c)=>ln('M44 80l8-24M66 80l-6-24',9)+ln('M44 80l8-24M66 80l-6-24',4.5,'#f2a7b8')+kidTop(g,c,26,-6,.64)+ln('M36 46L14 26M84 46l20-20',8)+ln('M36 46L14 26M84 46l20-20',4,SK)+ln('M8 66l6-4M108 62l-6-4',2.400,'#f0b04c')],
 music:['#fdf3d6',(g,c)=>kidTop(g,c,8,2,.78)+put(EQ.drum,60,30,.62)+ln('M98 14q6 4 4 10M106 8q8 6 6 16',2.400,'#9b7fd1')]
};
const hobby=(id,g='boy',c='#6cc08b')=>svg('0 0 120 90',`<rect width="120" height="90" rx="12" fill="${HB[id][0]}"/>`+HB[id][1](g,c),'hobby-art');
/* ---------- children in the book ---------- */
const KIDS={sara:['girl','#f6c94c'],rami:['boy','#4f9bd9'],laila:['girl','#9b7fd1'],omar:['boy','#e5646e'],zaina:['girl','#6cc08b'],basel:['boy','#f08a3c']};
const child=id=>svg('0 -6 100 104',`<rect x="2" y="-4" width="96" height="100" rx="16" fill="#eaf5fb"/>`+kidTop(KIDS[id][0],KIDS[id][1],0,0,1),'child-art');
const doing=(id,h)=>hobby(h,KIDS[id][0],KIDS[id][1]);
/* ---------- the field: a player near a thing ---------- */
const PLY={boyred:['boy','#e5646e'],boyblue:['boy','#4f9bd9'],girlred:['girl','#e5646e'],girlblue:['girl','#4f9bd9']};
const player=id=>svg('0 -6 100 104',`<rect x="2" y="-4" width="96" height="100" rx="16" fill="#e4f4ee"/>`+kidTop(...PLY[id],0,0,1),'player-art');
const OBJ={tree:p('M34 80V48h12v32z','#a87b5a')+p('M40 6q28 0 30 22 2 22-30 22T10 28Q12 6 40 6z','#6cc08b'),rock:p('M8 78q-4-30 18-40 22-8 38 10 12 12 10 30z','#b7c0c8'),goal:ln('M8 78V20h64v58',6)+ln('M8 78V20h64v58',3,'#fff')+ln('M16 28v50M28 28v50M40 28v50M52 28v50M64 28v50M10 36h60M10 48h60M10 60h60',1.200,'#9aa7b2')};
const POS={front:[28,36,.58],beside:[72,30,.5],behind:[30,6,.42]};
const spot=(who,pos,obj)=>{const[x,y,s]=pos==='behind'?{tree:[36,42,.42],rock:[33,-6,.44],goal:[24,24,.5]}[obj]:POS[pos];const o=put(OBJ[obj],4,6,1),pl=`<g transform="translate(${x} ${y}) scale(${s})">${kidTop(...PLY[who],0,0,1)}</g>`;
 return svg('0 0 120 90',`<rect width="120" height="90" rx="12" fill="#8fd19e"/><path d="M0 70h120" stroke="#fff" stroke-width="2" opacity=".6"/>`+(pos==='behind'?pl+o:o+pl),'spot-art');};
/* ---------- likes and does not like ---------- */
const badge=(ok,x,y)=>`<g transform="translate(${x} ${y})"><circle r="9" fill="${ok?'#42a96f':'#e5646e'}" ${thin}/>${ok?ln('M-4 0l3 3 5-6',2.6,'#fff'):ln('M-4-4l8 8M4-4l-8 8',2.6,'#fff')}</g>`;
const likes=(id,yes,no)=>{const a=[...yes.map(h=>[h,1]),...no.map(h=>[h,0])];return svg('0 0 100 170',`<rect x="2" y="2" width="96" height="166" rx="16" fill="#eaf5fb"/>`+a.map(([h,ok],i)=>{const y=8+i*(a.length>2?40:52),w=a.length>2?50:64,hh=w*.75;return`<g transform="translate(${(100-w)/2-6} ${y})"><rect width="${w}" height="${hh}" rx="8" fill="${HB[h][0]}" ${thin}/><svg width="${w}" height="${hh}" viewBox="0 0 120 90">${HB[h][1](KIDS[id][0],KIDS[id][1])}</svg>`+badge(ok,w+6,hh/2)+'</g>';}).join('')+kidTop(KIDS[id][0],KIDS[id][1],26,118,.48),'likes-art');};
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e4f4ee"/>`+put(`<rect width="120" height="90" rx="12" fill="${HB.football[0]}"/>`+HB.football[1]('boy','#e5646e'),20,24,1.1)+put(`<rect width="120" height="90" rx="12" fill="${HB.draw[0]}"/>`+HB.draw[1]('girl','#f6c94c'),152,24,1.1)+put(`<rect width="120" height="90" rx="12" fill="${HB.swim[0]}"/>`+HB.swim[1]('girl','#9b7fd1'),20,134,1.1)+put(`<rect width="120" height="90" rx="12" fill="${HB.music[0]}"/>`+HB.music[1]('boy','#6cc08b'),152,134,1.1),'hobbies-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 hobby28:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-2 5h-4l-2-5z"/>',field28:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="2.500"/>',need28:'<path d="M4 20L16 8M14 6l4 4M17 3l4 4"/>',said28:'<path d="M4 5h16v10H10l-5 4v-4H4zM9 10l2 2 4-4"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(EQ,{ball:'ball',book:'book',shoes:'shoes',drum:'drum'});
window.REAL_PICS?.(EQ,{goggles:'goggles',brush:'paintbrush',rod:'fishing-rod',helmet:'hat-bike'});
window.REAL_PICS?.(OBJ,{tree:'tree',rock:'stone',goal:'goal'});
window.HOBBIES_ART={equip,hobby,child,doing,player,spot,likes,hero,icon,equipment:Object.keys(EQ),hobbies:Object.keys(HB),kids:Object.keys(KIDS),players:Object.keys(PLY),objects:Object.keys(OBJ),positions:Object.keys(POS)};
})();
