'use strict';
/* Lesson 12 · طعامنا — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): foods, utensils, meals (80×80),
   people (the small face of lesson 11) and covers. */
(()=>{
const K='#22445a',SK='#f6d1b4',HAIR={black:'#3d3a3a',yellow:'#f2c14e',brown:'#8a5a3b',white:'#eef2f5'};
const st=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin=`stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(vb,b,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${b}</svg>`;
const put=(b,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const gs=(cx=40,cy=73,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.400" fill="${K}" opacity=".1"/>`;
const hi=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;


/* ---------- foods ---------- */
const bowl=(c,top)=>gs()+top+`<path d="M8 42h64q0 28-32 28T8 42z" fill="${c}" ${st}/><path d="M28 70h24v4H28z" fill="${c}" ${thin}/><path d="M16 50q2 8 9 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
const FOOD={
 apple:gs()+`<path d="M40 22q-26-10-30 16 2 34 22 34 4-2 8-2t8 2q20 0 22-34-4-26-30-16z" fill="#e5646e" ${st}/><path d="M40 22q0-12 6-16" fill="none" ${st}/><path d="M46 14q10-8 18 0-8 8-18 0z" fill="#6cc08b" ${st}/>`+hi('M20 34q2-6 7-7'),
 banana:gs()+`<path d="M16 14q4-6 8 0 2 34 46 36 6 4 0 10Q14 66 14 24z" fill="#f6c94c" ${st}/><path d="M22 22q4 28 40 32" fill="none" ${thin}/>`,
 orange:gs()+`<circle cx="40" cy="42" r="30" fill="#f08a3c" ${st}/><path d="M40 12q10-10 20-4-6 10-20 4z" fill="#6cc08b" ${st}/><path d="M30 50h.1M44 56h.1M54 44h.1M36 62h.1" stroke="#c9641f" stroke-width="3.200" stroke-linecap="round"/>`+hi('M20 36q4-10 12-12'),
 watermelon:gs()+`<path d="M6 26q4 46 46 46 14 0 24-8L12 18z" fill="#6cc08b" ${st}/><path d="M12 25q6 38 40 39 10 0 18-5z" fill="#fffdf7"/><path d="M15 26q6 32 38 33 8 0 14-3z" fill="#e5646e" ${thin}/><path d="M28 38v5M38 46v5M48 51v4M32 50l1 3" stroke="#3d4650" stroke-width="3.400" stroke-linecap="round"/>`,
 carrot:gs()+`<path d="M30 28q14-8 22 6-4 24-38 38-6 0-4-6 4-28 20-38z" fill="#f08a3c" ${st}/><path d="M26 38l8 6M22 50l7 5M40 34l6 5" ${thin}/><path d="M44 26q-6-14 2-20 6 6 4 14 4-12 14-12 2 8-8 14 12-2 16 6-8 8-22 2z" fill="#6cc08b" ${st}/>`,
 corn:gs()+`<path d="M40 6q16 10 14 40-2 18-14 24-12-6-14-24Q24 16 40 6z" fill="#f6c94c" ${st}/><path d="M34 14v48M46 14v48M28 24h24M26 34h28M27 44h26M29 54h22" stroke="#d9a52c" stroke-width="2"/><path d="M40 74Q12 66 14 30q20 14 26 44zM40 74q28-8 26-44-20 14-26 44z" fill="#6cc08b" ${st}/>`,
 egg:gs()+`<path d="M8 46q-2-20 18-26 14-10 26 2 20 4 20 24-6 24-32 24T8 46z" fill="#fff" ${st}/><circle cx="40" cy="44" r="15" fill="#f6b33c" ${st}/>`+hi('M32 40q2-5 7-6'),
 fish:gs()+`<path d="M6 42q18-28 46-8l20-14q-4 20 0 42L52 50Q24 70 6 42z" fill="#7cc4e6" ${st}/><circle cx="20" cy="38" r="3.200" fill="${K}"/><path d="M32 32q6 10 0 20M42 36q4 6 0 14" fill="none" ${thin}/>`,
 chicken:gs()+`<path d="M44 44l14 18" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M44 44l14 18" stroke="#fffdf7" stroke-width="8" stroke-linecap="round"/><circle cx="56" cy="68" r="6" fill="#fffdf7" ${st}/><circle cx="64" cy="60" r="6" fill="#fffdf7" ${st}/><path d="M12 14q20-12 36 6 10 16 2 28-12 8-28-4Q2 30 12 14z" fill="#c98f5b" ${st}/>`+hi('M18 22q6-6 14-4'),
 bread:gs()+`<path d="M12 70V36q-10-18 12-22h32q22 4 12 22v34z" fill="#e0a878" ${st}/><path d="M20 63V36q-8-12 8-15h24q16 3 8 15v27z" fill="#fbe8cf" ${thin}/>`,
 cheese:gs()+`<path d="M6 40L60 14q12 8 14 26z" fill="#fbe08a" ${st}/><path d="M6 40h68v28H6z" fill="#f6c94c" ${st}/><circle cx="24" cy="54" r="6" fill="#e0a92e" ${thin}/><circle cx="46" cy="58" r="4" fill="#e0a92e" ${thin}/><circle cx="60" cy="48" r="5" fill="#e0a92e" ${thin}/>`,
 rice:bowl('#4f9bd9',`<path d="M12 44q0-12 12-12 4-14 18-12 14-2 16 12 12 0 12 12z" fill="#fff" ${st}/><path d="M28 32l4 3M42 28l4-3M52 38l4 2M34 40l4-2" ${thin}/>`),
 pizza:gs()+`<path d="M10 22q30-16 60 0L42 72z" fill="#f6c94c" ${st}/><path d="M6 20q34-20 68 0l-3 9Q40 14 9 29z" fill="#c98f5b" ${st}/><circle cx="32" cy="34" r="6" fill="#e5646e" ${thin}/><circle cx="50" cy="36" r="6" fill="#e5646e" ${thin}/><circle cx="41" cy="52" r="6" fill="#e5646e" ${thin}/>`,
 soup:bowl('#f2a7b8',`<ellipse cx="40" cy="42" rx="32" ry="9" fill="#f08a3c" ${st}/><path d="M26 28q-6-8 0-14M40 26q-6-8 0-16M54 28q-6-8 0-14" fill="none" stroke="#a9c3d4" stroke-width="3.400" stroke-linecap="round"/>`),
 salad:bowl('#a87b5a',`<path d="M10 44q-4-14 8-16 0-14 14-12 8-10 18 0 14-2 12 12 12 2 8 16z" fill="#6cc08b" ${st}/><circle cx="28" cy="34" r="7" fill="#e5646e" ${thin}/><circle cx="52" cy="34" r="7" fill="#e5646e" ${thin}/><path d="M38 28q4 6 0 12" fill="none" ${thin}/>`),
 cake:gs()+`<path d="M18 44h44l-7 28H25z" fill="#7cc4e6" ${st}/><path d="M30 46l3 24M50 46l-3 24M40 46v24" ${thin}/><path d="M12 44q-4-12 10-14 0-14 18-14t18 14q14 2 10 14z" fill="#f2a7b8" ${st}/><circle cx="40" cy="11" r="6" fill="#e5646e" ${st}/>`+hi('M26 32q4-8 10-9')
};
const TOOL={
 spoon:`<path d="M40 34v36" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M40 34v36" stroke="#c7d0d8" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="22" rx="13" ry="17" fill="#c7d0d8" ${st}/>`+hi('M34 16q2-4 5-5'),
 fork:`<path d="M40 34v36" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M40 34v36" stroke="#c7d0d8" stroke-width="5" stroke-linecap="round"/><path d="M26 6v18q0 14 14 14t14-14V6h-5v16h-6V6h-6v16h-6V6z" fill="#c7d0d8" ${st}/>`,
 knife:`<path d="M40 42v28" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M40 42v28" stroke="#e5646e" stroke-width="8" stroke-linecap="round"/><path d="M34 44V10q0-5 5-5 12 8 11 39z" fill="#c7d0d8" ${st}/>`
};
// the four meals: morning sun, midday sun over a pot, a biscuit and juice, moon over a plate
const dishy=`<ellipse cx="40" cy="60" rx="28" ry="11" fill="#fff" ${st}/><ellipse cx="40" cy="59" rx="16" ry="5.500" fill="#e3f2fb" ${thin}/>`;
const MEAL={
 breakfast:`<rect x="3" y="3" width="74" height="74" rx="14" fill="#fff2c9" ${st}/><path d="M18 44a22 22 0 0 1 44 0z" fill="#f6b33c" ${st}/><path d="M40 8v7M16 18l5 5M64 18l-5 5M7 38h6M67 38h6" ${st}/><path d="M5 44h70" ${st}/><path d="M24 52h26v14q0 6-6 6H30q-6 0-6-6z" fill="#fff" ${st}/><path d="M50 56q9 0 8 6-1 5-8 5" fill="none" ${st}/>`,
 lunch:`<rect x="3" y="3" width="74" height="74" rx="14" fill="#cdeefa" ${st}/><circle cx="40" cy="22" r="11" fill="#f6c94c" ${st}/><path d="M40 4v4M20 22h4M56 22h4M26 9l3 3M54 9l-3 3" ${st}/><path d="M18 46h44v18q0 8-8 8H26q-8 0-8-8z" fill="#e5646e" ${st}/><path d="M14 46h52M10 54h8M62 54h8" ${st}/><circle cx="40" cy="42" r="4" fill="#e5646e" ${st}/>`,
 snack:`<rect x="3" y="3" width="74" height="74" rx="14" fill="#e4f4ee" ${st}/><path d="M44 30h22v38H44z" fill="#f08a3c" ${st}/><path d="M55 30V16l9-4" fill="none" ${st}/><circle cx="55" cy="49" r="6" fill="#f6c94c" ${thin}/><circle cx="25" cy="50" r="16" fill="#e0a878" ${st}/><path d="M18 46h.1M28 44h.1M24 54h.1M32 54h.1M20 58h.1" stroke="#7a4a2a" stroke-width="4.600" stroke-linecap="round"/>`,
 dinner:`<rect x="3" y="3" width="74" height="74" rx="14" fill="#2c3b66" ${st}/><path d="M46 10a16 16 0 1 0 14 22 13 13 0 0 1-14-22z" fill="#f6c94c" ${thin}/><path d="M18 14l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500zM66 14v.1M22 38v.1" fill="#fff" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`+dishy
};
/* ---------- people ---------- */
const eyesOf={
 open:`<ellipse cx="40" cy="50" rx="5.500" ry="6" fill="#fff" ${thin}/><ellipse cx="60" cy="50" rx="5.500" ry="6" fill="#fff" ${thin}/><circle cx="40" cy="51" r="3" fill="${K}"/><circle cx="60" cy="51" r="3" fill="${K}"/><circle cx="41" cy="50" r="1" fill="#fff"/><circle cx="61" cy="50" r="1" fill="#fff"/>`,
 wide:`<circle cx="40" cy="49" r="8" fill="#fff" ${thin}/><circle cx="60" cy="49" r="8" fill="#fff" ${thin}/><circle cx="40" cy="49" r="2.600" fill="${K}"/><circle cx="60" cy="49" r="2.600" fill="${K}"/>`,
 half:`<path d="M34 51q6-3 12 0-6 6-12 0zM54 51q6-3 12 0-6 6-12 0z" fill="#fff" ${thin}/><circle cx="40" cy="52" r="1.800" fill="${K}"/><circle cx="60" cy="52" r="1.800" fill="${K}"/><path d="M35 57q5 3 10 0M55 57q5 3 10 0" fill="none" stroke="#9b7fd1" stroke-width="1.800" stroke-linecap="round"/>`,
 smile:`<path d="M34 52q6-8 12 0M54 52q6-8 12 0" fill="none" ${st}/>`
};
const FEEL={happy:{e:'smile',m:`<path d="M38 62h24q-2 12-12 12t-12-12z" fill="#e5646e" ${st}/>`},unsure:{e:'open',b:`<path d="M33 41l11-4M67 41l-11-4" ${st}/>`,m:`<path d="M41 70q9-8 18 0" fill="none" ${st}/>`}};
function face({kind='boy',hair='brown',len,g=0,h=0,feel,shirt}){
 len=len||(kind==='girl'?'long':'short');const c=HAIR[hair],F=FEEL[feel]||{},skin=F.s||SK,sh=shirt||(kind==='girl'?'#f2a7b8':'#4f9bd9');
 const back=len==='long'?`<path d="M20 50Q18 14 50 14t30 36l5 40H64V60H36v30H15z" fill="${c}" ${st}/>`:kind==='girl'?`<path d="M20 48Q18 14 50 14t30 34l2 18H18z" fill="${c}" ${st}/>`:'';
 const front=h?`<path d="M23 48q-2-12 2-18h50q4 6 2 18-4-4-5-10H28q-1 6-5 10z" fill="${c}" ${st}/><path d="M22 34Q22 8 50 8t28 26z" fill="#e5646e" ${st}/><path d="M16 35q34-8 68 0 2 5-4 5H20q-6 0-4-5z" fill="#f6c94c" ${st}/>`
  :kind==='girl'?`<path d="M23 50Q20 15 50 15t27 35q-8-6-11-18-16 5-32 5-9 3-11 13z" fill="${c}" ${st}/>`:`<path d="M23 48Q18 14 50 15q32-1 27 33-4-4-6-12-12 4-24-2-10 10-18 2-2 8-6 12z" fill="${c}" ${st}/>`;
 const specs=g?`<circle cx="39" cy="50" r="10" fill="#cdeefa" fill-opacity=".35" ${st}/><circle cx="61" cy="50" r="10" fill="#cdeefa" fill-opacity=".35" ${st}/><path d="M49 50h2M29 49l-5-2M71 49l5-2" ${st}/>`:'';
 return back+`<path d="M22 100q0-18 18-18h20q18 0 18 18z" fill="${sh}" ${st}/><path d="M43 74v10q7 6 14 0V74z" fill="${skin}" ${st}/><circle cx="23" cy="53" r="6" fill="${skin}" ${st}/><circle cx="77" cy="53" r="6" fill="${skin}" ${st}/><ellipse cx="50" cy="53" rx="27" ry="28" fill="${skin}" ${st}/>`+front+(eyesOf[F.e||'open'])+(F.b||'')+`<path d="M50 54q-3 5 1 6" fill="none" ${thin}/>`+`<circle cx="33" cy="63" r="4.500" fill="${F.c||'#f2a7b8'}" opacity=".8"/><circle cx="67" cy="63" r="4.500" fill="${F.c||'#f2a7b8'}" opacity=".8"/>`+(F.m||`<path d="M42 67q8 7 16 0" fill="none" ${st}/>`)+specs+(F.x||'')+(F.bub?`<circle cx="83" cy="20" r="14" fill="#fff" ${thin}/><circle cx="73" cy="35" r="2.600" fill="#fff" ${thin}/>${F.bub}`:'');
}
const WHO={
 boy:{kind:'boy',hair:'brown'},girl:{kind:'girl',hair:'yellow'},grandpa:{kind:'boy',hair:'white',shirt:'#6cc08b'},grandma:{kind:'girl',hair:'white',len:'short',g:1,shirt:'#b49ad6'},
 basem:{kind:'boy',hair:'black',shirt:'#e5646e'},jana:{kind:'girl',hair:'yellow',shirt:'#6cc08b'},rami:{kind:'boy',hair:'brown',g:1},salma:{kind:'girl',hair:'black'},mousa:{kind:'boy',hair:'yellow',h:1,shirt:'#6cc08b'},karim:{kind:'boy',hair:'yellow',shirt:'#f08a3c'}
};
const body=id=>face(WHO[id])+(id==='grandpa'?`<path d="M36 64q7-6 14-1 7-5 14 1-5 5-14 2-9 3-14-2z" fill="#eef2f5" ${thin}/>`:id==='grandma'?`<circle cx="50" cy="10" r="9" fill="#eef2f5" ${st}/>`:'');
const person=id=>svg('0 0 100 100',body(id),'person-art');
const sami=feel=>svg('2 2 96 98',face({...WHO.boy,feel}),'person-art');
const food=id=>svg('0 0 80 80',FOOD[id],'food-art'),tool=id=>svg('0 0 80 80',TOOL[id],'tool-art'),meal=id=>svg('0 0 80 80',MEAL[id],'meal-art');
// a person eating: the page of the book, and the who + food cards
const eats=(w,f)=>svg('0 0 100 100',put(body(w),2,0,.84)+put(FOOD[f],48,50,.62),'eats-art');
const plate=()=>svg('0 0 100 100',`<circle cx="50" cy="50" r="47" fill="#fff" ${st}/><circle cx="50" cy="50" r="33" fill="#f2f9fd" ${thin}/>`,'plate-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#fff4e0"/>`+put(face({kind:'girl',hair:'yellow',feel:'happy'}),14,8,1.300)+put(face({kind:'boy',hair:'brown',feel:'happy'}),156,8,1.300)+`<ellipse cx="150" cy="198" rx="132" ry="44" fill="#fff" ${st}/><ellipse cx="150" cy="196" rx="106" ry="32" fill="#f2f9fd" ${thin}/>`+put(FOOD.apple,44,140,.95)+put(FOOD.pizza,112,136,.95)+put(FOOD.corn,184,138,.95),'food-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 like:'<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>',meal:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.500 1.500M16.900 16.900l1.500 1.500M18.400 5.600l-1.500 1.500M7.100 16.900l-1.500 1.500"/>',dish:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',food:'<path d="M12 8q-7-4-8 4 1 9 6 9 2-1 4 0 5 0 6-9-1-8-8-4zM12 8q0-4 3-5"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(FOOD,{apple:'apple',banana:'banana',orange:'orange',watermelon:'watermelon',carrot:'carrot',corn:'corn',egg:'egg',fish:'fish',chicken:'chicken',bread:'bread',cheese:'cheese',rice:'rice',pizza:'pizza',soup:'soup',salad:'salad',cake:'cake'});
window.REAL_PICS?.(TOOL,{spoon:'spoon',fork:'fork',knife:'knife'});
window.REAL_PICS?.(MEAL,{breakfast:'breakfast',lunch:'lunch',snack:'snack',dinner:'dinner'});
window.FOOD_ART={food,tool,meal,person,sami,eats,plate,hero,icon,foods:Object.keys(FOOD),tools:Object.keys(TOOL),meals:Object.keys(MEAL),people:Object.keys(WHO)};
})();
