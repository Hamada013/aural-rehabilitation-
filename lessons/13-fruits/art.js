'use strict';
/* Lesson 13 · فواكه وخضار — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). Every fruit or vegetable takes
   its main colour, so station 4 can show it uncoloured. Bags, boxes and baskets, the soup pot, crayons, the cover. */
(()=>{
const K='#22445a',SK='#f6d1b4',HAIR={black:'#3d3a3a',yellow:'#f2c14e',brown:'#8a5a3b',white:'#eef2f5'};
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const gs=(cx=40,cy=73,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.400" fill="${K}" opacity=".1"/>`;
const hi=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;



const COL={red:'#e5646e',yellow:'#f6c94c',green:'#6cc08b',orange:'#f08a3c',purple:'#9b7fd1',white:'#fffdf7'};
/* ---------- fruit and vegetables: [own colour, drawing] ---------- */
const GROW={
 apple:['red',c=>gs()+`<path d="M40 22q-26-10-30 16 2 34 22 34 4-2 8-2t8 2q20 0 22-34-4-26-30-16z" fill="${c}" ${st}/><path d="M40 22q0-12 6-16" fill="none" ${st}/><path d="M46 14q10-8 18 0-8 8-18 0z" fill="#6cc08b" ${st}/>`+hi('M20 34q2-6 7-7')],
 banana:['yellow',c=>gs()+`<path d="M16 14q4-6 8 0 2 34 46 36 6 4 0 10Q14 66 14 24z" fill="${c}" ${st}/><path d="M22 22q4 28 40 32" fill="none" ${thin}/>`],
 orange:['orange',c=>gs()+`<circle cx="40" cy="42" r="30" fill="${c}" ${st}/><path d="M40 12q10-10 20-4-6 10-20 4z" fill="#6cc08b" ${st}/><path d="M30 50h.1M44 56h.1M54 44h.1M36 62h.1" stroke="#c9641f" stroke-width="3.200" stroke-linecap="round"/>`+hi('M20 36q4-10 12-12')],
 grapes:['purple',c=>gs(40,75,14)+`<path d="M40 22V8" fill="none" ${st}/><path d="M42 14q12-12 24-4-6 14-24 4z" fill="#6cc08b" ${st}/>`+[[24,26],[40,26],[56,26],[18,39],[32,40],[48,40],[62,39],[25,53],[40,54],[55,53],[33,65],[47,65]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" ${st}/>`).join('')],
 strawberry:['red',c=>gs(40,75,16)+`<path d="M14 30q0-12 26-12t26 12q0 28-26 44-26-16-26-44z" fill="${c}" ${st}/><path d="M28 34v.1M40 32v.1M52 34v.1M24 46v.1M34 46v.1M46 46v.1M56 46v.1M32 58v.1M46 58v.1" stroke="#22445a" stroke-width="4" stroke-linecap="round"/><path d="M40 20q-18 10-22-4 10-4 16 0-2-8 6-10 8 2 6 10 6-4 16 0-4 14-22 4z" fill="#6cc08b" ${st}/>`],
 pear:['green',c=>gs(40,75,20)+`<path d="M40 16q13 0 13 16 14 8 14 24 0 18-27 18t-27-18q0-16 14-24 0-16 13-16z" fill="${c}" ${st}/><path d="M40 16q0-8 5-11" fill="none" ${st}/><path d="M45 10q10-6 16 2-8 8-16-2z" fill="#6cc08b" ${st}/>`+hi('M24 50q2-6 6-8')],
 lemon:['yellow',c=>gs()+`<path d="M6 44q6-2 8-8 10-20 30-18 18 2 22 18 6 4 8 8-4 2-8 6-6 18-24 18-20 2-28-16-4-4-8-8z" fill="${c}" ${st}/><path d="M42 18q8-12 18-8-2 12-18 8z" fill="#6cc08b" ${st}/>`+hi('M22 36q6-8 14-9')],
 watermelon:['red',c=>gs()+`<path d="M6 26q4 46 46 46 14 0 24-8L12 18z" fill="#6cc08b" ${st}/><path d="M12 25q6 38 40 39 10 0 18-5z" fill="#fffdf7"/><path d="M15 26q6 32 38 33 8 0 14-3z" fill="#e5646e" ${thin}/><path d="M28 38v5M38 46v5M48 51v4M32 50l1 3" stroke="#3d4650" stroke-width="3.400" stroke-linecap="round"/>`],
 carrot:['orange',c=>gs()+`<path d="M30 28q14-8 22 6-4 24-38 38-6 0-4-6 4-28 20-38z" fill="${c}" ${st}/><path d="M26 38l8 6M22 50l7 5M40 34l6 5" ${thin}/><path d="M44 26q-6-14 2-20 6 6 4 14 4-12 14-12 2 8-8 14 12-2 16 6-8 8-22 2z" fill="#6cc08b" ${st}/>`],
 corn:['yellow',c=>gs()+`<path d="M40 6q16 10 14 40-2 18-14 24-12-6-14-24Q24 16 40 6z" fill="${c}" ${st}/><path d="M34 14v48M46 14v48M28 24h24M26 34h28M27 44h26M29 54h22" stroke="#d9a52c" stroke-width="2"/><path d="M40 74Q12 66 14 30q20 14 26 44zM40 74q28-8 26-44-20 14-26 44z" fill="#6cc08b" ${st}/>`],
 potato:['yellow',c=>gs()+`<path d="M10 46q-4-26 22-28 12 0 20 6 22 4 20 24-4 20-32 20-26 0-30-22z" fill="#c9a36b" ${st}/><path d="M26 34l4 2M44 32l4 2M34 50l4 2M54 46l4 2M24 52l3 2" ${thin}/>`+hi('M20 34q4-7 10-8')],
 onion:['orange',c=>gs()+`<path d="M40 20q4-10-2-16M42 20q8-4 10-14M38 20q-8-4-10-12" fill="none" ${st}/><path d="M40 18q4 10 16 14 14 6 12 20-4 20-28 20T12 52q-2-14 12-20 12-4 16-14z" fill="#d9925a" ${st}/><path d="M40 24q-14 20-4 46M40 24q14 20 4 46M34 30Q16 44 24 64M46 30q18 14 10 34" fill="none" ${thin}/>`],
 tomato:['red',c=>gs()+`<path d="M40 22q30-8 30 20 0 30-30 30T10 42q0-28 30-20z" fill="#e5646e" ${st}/><path d="M40 22q-12 6-18-2 8-6 14-4-2-6 4-10 6 4 4 10 6-2 14 4-6 8-18 2z" fill="#6cc08b" ${st}/>`+hi('M20 42q0-8 5-12')],
 cucumber:['green',c=>gs()+`<path d="M8 62q-6-8 4-16l34-34q10-8 20 0 8 10 0 20L32 66q-12 10-24-4z" fill="#58ad76" ${st}/><path d="M20 54l6-6M32 42l6-6M44 30l6-6M26 60l5-5M40 46l5-5M54 32l5-5" stroke="#cdeedb" stroke-width="3" stroke-linecap="round"/>`],
 peas:['green',c=>gs()+`<path d="M4 34q36 40 72-4 2 34-34 38Q10 68 4 34z" fill="#6cc08b" ${st}/><circle cx="24" cy="49" r="8" fill="#a9e0bb" ${st}/><circle cx="41" cy="53" r="9" fill="#a9e0bb" ${st}/><circle cx="58" cy="47" r="8" fill="#a9e0bb" ${st}/><path d="M76 30q2-10-6-14" fill="none" ${st}/>`]
};
const draw=(id,c)=>!c&&window.REAL_IMG?window.REAL_IMG(id):GROW[id][1](COL[c||GROW[id][0]]);
const item=(id,c)=>svg('0 0 80 80',draw(id,c),'item-art');
const heap=(id,list)=>list.map(([x,y])=>put(draw(id),x,y,.4)).join('');
const ROW=[[4,16],[42,16],[23,8]];
const PACK={
 bag:id=>gs(40,77,30)+heap(id,[[6,8],[40,8],[23,1]])+`<path d="M10 34q6-5 12 0t12 0 12 0 12 0 12 0l4 38q-4 4-34 4T6 72z" fill="#e0c9a0" ${st}/><path d="M14 46q10 6 18 2M50 60q8 2 14-2" fill="none" ${thin}/>`,
 box:id=>gs(40,77,34)+heap(id,[[4,10],[42,10],[23,3]])+`<path d="M4 38h72v36H4z" fill="#c98f5b" ${st}/><path d="M4 50h72M4 62h72" ${thin}/><path d="M12 38v36M68 38v36" ${st}/>`,
 basket:id=>gs(40,77,30)+`<path d="M12 44Q12 4 40 4t28 40" fill="none" stroke="${K}" stroke-width="7"/><path d="M12 44Q12 4 40 4t28 40" fill="none" stroke="#e0a878" stroke-width="3"/>`+heap(id,[[8,16],[40,16],[24,12]])+`<path d="M6 42h68l-9 33H15z" fill="#e0a878" ${st}/><path d="M9 52h62M12 63h56M24 42l4 33M40 42v33M56 42l-4 33" ${thin}/>`
};
const pack=(c,id)=>svg('0 0 80 80',PACK[c](id),'pack-art');
// the two groups: a crate of fruit, a crate of vegetables
const group=k=>svg('0 0 80 80',gs(40,77,34)+(k==='fruit'?['apple','banana','grapes']:['carrot','corn','cucumber']).map((id,i)=>put(draw(id),[0,38,20][i],[10,10,0][i],.5)).join('')+`<path d="M2 44h76l-4 32H6z" fill="${k==='fruit'?'#f2a7b8':'#a9e0bb'}" ${st}/><path d="M4 55h72M5 66h70" ${thin}/>`,'group-art');
const crayon=c=>svg('0 0 80 80',`<path d="M14 52L50 16l14 14-36 36-18 4z" fill="${COL[c]}" ${st}/><path d="M50 16l6-6q4-3 8 0l6 6q3 4 0 8l-6 6z" fill="#fffdf7" ${st}/><path d="M14 52l14 14-18 4z" fill="#f6d1b4" ${st}/><path d="M12 63l5 5-7 2z" fill="${COL[c]}" ${thin}/>`,'crayon-art');
const potBack=()=>svg('0 0 200 130',`<path d="M8 46Q0 46 0 56t12 10M192 46q8 0 8 10t-12 10" fill="none" ${st}/><path d="M14 34h172v66q0 24-26 24H40q-26 0-26-24z" fill="#7cc4e6" ${st}/><ellipse cx="100" cy="36" rx="86" ry="22" fill="#f6b36a" ${st}/><path d="M30 60q0 30 8 46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`,'pot-art');
const spoon=()=>svg('0 0 40 120',`<path d="M20 4v76" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M20 4v76" stroke="#c98f5b" stroke-width="7" stroke-linecap="round"/><ellipse cx="20" cy="98" rx="14" ry="18" fill="#c98f5b" ${st}/>`,'spoon-art');
const basket=()=>svg('0 0 200 130',`<path d="M30 50Q30 4 100 4t70 46" fill="none" stroke="${K}" stroke-width="11"/><path d="M30 50Q30 4 100 4t70 46" fill="none" stroke="#e0a878" stroke-width="6"/><path d="M8 46h184l-22 78H30z" fill="#e0a878" ${st}/><path d="M14 68h172M20 92h160M62 46l8 78M100 46v78M138 46l-8 78" ${thin}/>`,'basket-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#eaf7ee"/><ellipse cx="150" cy="226" rx="120" ry="12" fill="${K}" opacity=".1"/>`+put(draw('corn'),40,34,1.2)+put(draw('grapes'),176,30,1.200)+put(draw('apple'),106,20,1.15)+put(draw('carrot'),34,92,1.1)+put(draw('banana'),172,94,1.150)+put(draw('tomato'),106,92,1.100)+`<path d="M30 150h240l-26 76H56z" fill="#e0a878" ${st}/><path d="M38 174h224M46 200h208M100 150l10 76M150 150v76M200 150l-10 76" ${thin}/>`,'fruits-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 crate:'<path d="M3 9h18l-2 11H5zM3 9l3-5h12l3 5M9 13v4M15 13v4"/>',pot:'<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2 11h3M19 11h3M4 8h16M10 5h4"/>',shop:'<path d="M3 9h18l-2 11H5zM8 9a4 4 0 0 1 8 0"/>',crayon:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',fruit:'<path d="M12 8q-7-4-8 4 1 9 6 9 2-1 4 0 5 0 6-9-1-8-8-4zM12 8q0-4 3-5"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
window.FRUITS_ART={item,pack,group,crayon,potBack,spoon,basket,hero,icon,items:Object.keys(GROW),packs:Object.keys(PACK),colours:Object.keys(COL),own:id=>GROW[id][0]};
})();
