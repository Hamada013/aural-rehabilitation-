'use strict';
/* Lesson 16 · الطيور — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). One bird built from parts (120×110,
   facing left), insects (80×80), things the little bird hears, and where they are (160×120). */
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



const gs=(cx=40,cy=73,rx=26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.400" fill="${K}" opacity=".1"/>`,SK='#f6d1b4',HAIR={black:'#3d3a3a',yellow:'#f2c14e',brown:'#8a5a3b'};
const W='#fffdf7',D='#3d4650',B='#a87b5a';
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const COL={red:'#e5646e',blue:'#4f9bd9',yellow:'#f6c94c',green:'#6cc08b',orange:'#f08a3c',purple:'#9b7fd1',black:'#3d4650'};
/* ---------- the bird, part by part: size l (long/big), s (short/small), n ---------- */
const PART={
 tail:(z,c)=>z==='s'?p('M83 58l22-10 3 14-21 10z',c):z==='l'?p('M82 58l44-26 6 16-12 4 8 10-42 12z',c):p('M84 58l28-14 4 14-8 4 4 8-26 4z',c),
 legs:(z,c)=>ln('M50 84V102H42M66 84V102H58',8)+ln('M50 84V102H42M66 84V102H58',4,c),
 head:(z,c)=>el(32,36,20,19,c),
 beak:(z,c)=>p('M14 30L-4 38l18 8z',c),
 wing:(z,c)=>z==='s'?p('M50 40q24-10 32 5-10 16-27 10-8-7-5-15z',c)+ln('M58 47q10 1 16-2',2):z==='l'?p('M46 56q8-34 48-44-2 10-8 14 6 0 6 6-2 6-10 8 4 2 0 8-10 14-28 14-10-2-8-6z',c)+ln('M60 52q12-2 22-12M64 58q10-2 14-6',2):p('M48 56q24-12 38 4-2 8-10 8 0 6-10 6-16-2-18-18z',c)+ln('M58 62q10 4 18 2M62 70q6 2 10 0',2)
};
const body=c=>el(58,62,32,25,c)+hi('M44 46q8-5 18-5');
const OWN={head:'#7cc4e6',tail:'#7cc4e6',wing:'#4f9bd9',beak:'#f08a3c',legs:'#f08a3c'},ORDER=['tail','legs','body','head','beak','wing'];
const built=(have,pop='')=>svg('-12 -2 150 112',`<ellipse cx="56" cy="105" rx="36" ry="4" fill="${K}" opacity=".1"/>`+ORDER.map(k=>{if(k==='body')return body('#7cc4e6');const h=have[k];if(!h)return`<g opacity=".14">${PART[k]('n',OWN[k])}</g>`;const[z,c]=h.split('.');return`<g class="${pop===k?'new':''}">${PART[k](z,COL[c]||OWN[k])}</g>`;}).join('')+(have.head?eye(26,33,3.6):''),'bird-art');
const BOX={tail:'78 38 42 34',legs:'34 78 40 32',head:'8 12 48 48',beak:'-10 24 30 28',wing:'45 50 44 34'},WIDE={tail:'78 26 56 46',wing:'42 6 58 80'};
const piece=(k,z='n',c='')=>svg(z==='n'?BOX[k]:WIDE[k],PART[k](z,COL[c]||OWN[k])+(k==='head'?eye(26,33,3.6):''),'piece-art');
const DK={'#e5646e':'#c94c58','#4f9bd9':'#3b7fb8','#f6c94c':'#e0a92e','#6cc08b':'#4fa872'};
const whole=(c,open)=>PART.tail('n',c)+PART.legs('n','#f08a3c')+body(c)+el(32,36,20,19,c)+(open?p('M14 28L-6 24l18 12z','#f08a3c')+p('M14 42L-4 52l20-4z','#f08a3c'):PART.beak('n','#f08a3c'))+PART.wing('n',DK[c]||'#4f9bd9')+eye(26,33,3.6);
const flying=c=>p('M62 46q4-36 34-46 2 12-4 18 8 0 6 8-4 18-20 26z',DK[c]||'#4f9bd9')+PART.tail('n',c)+body(c)+el(32,36,20,19,c)+PART.beak('n','#f08a3c')+p('M46 54q-6-34 14-54 8 10 4 18 8 0 8 8 0 18-10 30z',DK[c]||'#4f9bd9')+eye(26,33,3.6);
const bird=(c,fly)=>svg(fly?'-12 -6 136 104':'-12 8 136 100',(fly?flying:whole)(COL[c]),'bird-art');
const hungry=full=>svg('-14 6 140 104',`<ellipse cx="56" cy="105" rx="36" ry="4" fill="${K}" opacity=".1"/>`+whole('#7cc4e6',!full),'bird-art');
/* ---------- insects (80×80), in any colour ---------- */
const wings=(x,y)=>`<g fill="#e3f2fb" ${thin}><ellipse cx="${x}" cy="${y}" rx="9" ry="17" transform="rotate(-24 ${x} ${y})"/><ellipse cx="${x+15}" cy="${y}" rx="9" ry="17" transform="rotate(24 ${x+15} ${y})"/></g>`;
const BUG={
 bee:()=>gs()+wings(38,22)+el(46,46,24,17,'#f6c94c')+`<path d="M40 30v32M52 30v32M62 34v24" stroke="${D}" stroke-width="6"/>`+el(20,44,12,12,D)+`<circle cx="16" cy="42" r="3" fill="#fff"/>`+ln('M18 32q-2-8-8-10M24 32q0-8-4-12',2.6),
 butterfly:c=>p('M38 38Q18 2 8 14q-8 16 6 28-10 8-2 20 12 10 26-16zM42 38Q62 2 72 14q8 16-6 28 10 8 2 20-12 10-26-16z',c||'#f08a3c')+`<g fill="#fff" opacity=".7"><circle cx="19" cy="24" r="5"/><circle cx="61" cy="24" r="5"/><circle cx="21" cy="55" r="4"/><circle cx="59" cy="55" r="4"/></g>`+el(40,42,4.500,20,D)+ln('M38 24q-4-12-10-14M42 24q4-12 10-14',2.4),
 caterpillar:c=>gs()+[66,53,40].map((x,i)=>el(x,56-[0,3,0][i],12,14,c||'#6cc08b')).join('')+el(22,48,16,17,c||'#6cc08b')+eye(17,44)+eye(27,44)+ln('M16 54q6 5 11 0',2)+ln('M16 33l-5-9M28 33l5-9',2.6)+ln('M40 69v5M53 70v4M66 69v5',3),
 fly:()=>gs()+wings(36,24)+el(44,50,18,16,D)+el(24,46,12,12,'#6b7580')+`<circle cx="18" cy="42" r="6" fill="#e5646e" ${thin}/><circle cx="29" cy="40" r="6" fill="#e5646e" ${thin}/>`+ln('M36 64l-4 9M46 66v8M56 62l5 9',2.6),
 grasshopper:()=>gs()+ln('M50 46L64 18L74 68',8)+ln('M50 46L64 18L74 68',4,'#4fa872')+p('M16 44q8-12 24-8l32 18q-4 10-30 10-24 0-26-20z','#6cc08b')+el(18,40,13,13,'#6cc08b')+eye(14,38)+ln('M16 28q-4-10-12-12M22 28q0-12-4-16',2.4)+ln('M30 62l-4 11M42 64l2 9',3),
 ladybug:c=>gs()+el(22,50,13,13,D)+p('M16 60q0-36 32-36 26 0 26 36z',c||'#e5646e')+ln('M46 24v36',2.6)+`<g fill="${D}"><circle cx="34" cy="38" r="5"/><circle cx="32" cy="53" r="4"/><circle cx="58" cy="38" r="5"/><circle cx="60" cy="53" r="4"/></g><circle cx="15" cy="48" r="3" fill="#fff"/>`+ln('M14 38l-6-8M22 36l-2-9',2.4)+ln('M28 60v9M44 60v10M60 60v9',3),
 ant:()=>gs()+ln('M32 56l-8 16M42 58v15M50 56l10 16M40 44l-4-8',3)+el(60,48,16,13,D)+el(40,50,9,8,D)+el(20,44,13,12,D)+`<circle cx="15" cy="42" r="3.200" fill="#fff"/>`+ln('M16 33q-2-10-10-12M22 32q2-10-4-16',2.4),
 worm:c=>gs()+ln('M12 60Q22 34 34 54T56 52T70 30',16)+ln('M12 60Q22 34 34 54T56 52T70 30',11,c||'#f2a7b8')+eye(68,30,2.600)+ln('M26 46l4 4M42 56l2-5M58 48l-4-3',1.8),
 spider:()=>ln('M30 44Q16 30 8 38M30 50Q14 46 6 56M32 56Q20 60 16 72M50 44Q64 30 72 38M50 50Q66 46 74 56M48 56Q60 60 64 72',3.4)+ln('M40 4v22',1.800)+el(40,48,16,16,D)+el(40,32,10,9,D)+`<circle cx="36" cy="31" r="3" fill="#fff"/><circle cx="44" cy="31" r="3" fill="#fff"/><path d="M34 46h12M36 52h8" stroke="#e5646e" stroke-width="3" stroke-linecap="round"/>`
};
const PLACES={1:[[0,0,1]],2:[[0,0,.52],[38,38,.52]],3:[[0,0,.5],[40,0,.5],[20,40,.5]],4:[[0,0,.5],[40,0,.5],[0,40,.5],[40,40,.5]],5:[[0,0,.42],[46,0,.42],[23,23,.42],[0,46,.42],[46,46,.42]]};
const bugs=(b,n=1,c='')=>svg('0 0 80 80',PLACES[n].map(([x,y,s])=>put(BUG[b](COL[c]),x,y,s)).join(''),'bug-art');
/* ---------- what the little bird hears (100×100) ---------- */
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

const MO={tail:limb('M82 76Q96 80 92 64Q90 54 82 52','#f2a7b8',3),legs:limb('M46 80V88','#f2a7b8',4)+limb('M72 82V88','#f2a7b8',4),body:`<path d="M6 66q14-22 38-22 40 0 42 28 0 12-14 12H30Q10 82 6 66z" fill="#c7d0d8" ${st}/>`+hi('M50 52q14 0 22 8'),head:'',ears:el(44,38,15,15,'#c7d0d8')+`<circle cx="44" cy="38" r="9" fill="#f2a7b8"/>`,eye:eye(26,60),face:nose(6,66,'#e5646e')+`<path d="M18 68l12-2M18 72l12 2" ${thin}/>`};
const mouse=['tail','legs','body','ears','eye','face'].map(k=>MO[k]).join('');
const T={
 plane:p('M8 56q0-12 20-12h44l16-22h10l-8 34q0 12-14 12H28Q8 68 8 56z','#c7d0d8')+p('M40 58h26L50 90H38z','#7cc4e6')+`<g fill="#cdeefa" ${thin}><circle cx="30" cy="54" r="4"/><circle cx="44" cy="54" r="4"/><circle cx="58" cy="54" r="4"/><circle cx="72" cy="54" r="4"/></g>`,
 train:p('M6 44h50V24h34v48H6z','#e5646e')+p('M62 30h20v18H62z','#cdeefa')+p('M14 26h14v18H14z',D)+p('M2 64h92v12H2z','#f6c94c')+el(22,80,10,10,D)+el(50,80,10,10,D)+el(78,80,10,10,D)+`<circle cx="20" cy="14" r="7" fill="#fff" ${thin}/><circle cx="36" cy="8" r="5" fill="#fff" ${thin}/>`,
 mouse,
 snake:ln('M92 84Q60 96 24 84Q8 72 34 66Q80 62 70 50Q56 42 44 46Q26 46 28 26',17)+ln('M92 84Q60 96 24 84Q8 72 34 66Q80 62 70 50Q56 42 44 46Q26 46 28 26',12,'#f6c94c')+el(28,22,16,13,'#f6c94c')+eye(23,19)+ln('M12 26L2 30M2 30l-4-3M2 30l-2 5',2.6,'#e5646e'),
 baby:p('M4 58h92v14q0 18-18 18H22Q4 90 4 72z','#f2a7b8')+el(30,46,20,18,SK)+ln('M20 46q4 4 8 0M33 46q4 4 8 0',2.6)+ln('M28 56q3 2 6 0',2)+p('M12 42q2-16 18-16 16 0 18 14-18-6-36 2z','#fffdf7')+p('M36 58q30-14 56 2v12H30z','#7cc4e6')+`<path d="M62 14h12l-12 14h12M80 2h8l-8 10h8" fill="none" stroke="#4f9bd9" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>`,
 girl:put(face({kind:'girl',hair:'brown',feel:'happy'}),0,0,.9)+put(`\`<path d="M18 44h44l-7 28H25z" fill="#7cc4e6" ${st}/><path d="M30 46l3 24M50 46l-3 24M40 46v24" ${thin}/><path d="M12 44q-4-12 10-14 0-14 18-14t18 14q14 2 10 14z" fill="#f2a7b8" ${st}/><circle cx="40" cy="11" r="6" fill="#e5646e" ${st}/>\`+hi('M26 32q4-8 10-9')`,54,50,.6),
 fish:put(gs()+`<path d="M6 42q18-28 46-8l20-14q-4 20 0 42L52 50Q24 70 6 42z" fill="#7cc4e6" ${st}/><circle cx="20" cy="38" r="3.200" fill="${K}"/><path d="M32 32q6 10 0 20M42 36q4 6 0 14" fill="none" ${thin}/>`,8,8,1.05),
 bird:put(whole('#e5646e'),-2,-6,.86)
};
const thing=id=>svg('-6 -4 112 108',T[id],'thing-art');
const cloud=(x,y)=>`<path d="M${x} ${y}q0-9 9-9 4-9 13-5 9-2 10 6 8 0 8 8z" fill="#fff" ${thin}/>`;
const SC={
 sky:['<rect width="160" height="120" rx="12" fill="#cdeefa"/>'+cloud(10,32)+cloud(112,106)+cloud(108,24),'',[40,24,.8]],
 grass:['<rect width="160" height="120" rx="12" fill="#e3f2fb"/><path d="M0 70h160v38q0 12-12 12H12q-12 0-12-12z" fill="#8fd0a5"/>',[8,26,44,104,124,142].map(x=>p(`M${x-6} 118q0-24-8-34 14 8 14 34 0-30 8-40 0 22-4 40z`,'#58ad76')).join(''),[40,24,.8]],
 tree:['<rect width="160" height="120" rx="12" fill="#e3f2fb"/>'+p('M68 120q8-20 6-44h16q-2 24 8 44z',B)+p('M30 84Q0 76 12 48 6 18 44 14q20-22 52-10 40-8 48 24 22 16 4 40-14 24-44 14-40 16-74 2z','#6cc08b'),'',[46,10,.68]],
 water:['<rect width="160" height="120" rx="12" fill="#e3f2fb"/><path d="M0 48q14-8 27 0t27 0 27 0 27 0 27 0 25 0v60q0 12-12 12H12q-12 0-12-12z" fill="#7cc4e6"/>',ln('M8 98q8-6 16 0t16 0M92 104q8-6 16 0t16 0M112 72q8-6 16 0t16 0',3,'#fff'),[40,28,.8]],
 house:['<rect width="160" height="120" rx="12" fill="#e3f2fb"/><path d="M0 104h160v4q0 12-12 12H12q-12 0-12-12z" fill="#8fd0a5"/>'+p('M22 50h116v62H22z','#fff4e0')+p('M8 52L80 4l72 48z','#e5646e'),'',[46,48,.62]]
};
const scene=(t,s)=>svg('0 0 160 120',SC[s][0]+put(T[t],...SC[s][2])+SC[s][1],'scene-art');
const treeBig=()=>svg('0 0 300 200',`<path d="M0 150q150-20 300 0v50H0z" fill="#8fd0a5"/>`+p('M136 190q10-40 4-90h22q-4 50 6 90z',B)+p('M-6 108q150-22 312-4v12q-150-16-312 6z',B)+`<g fill="#6cc08b" ${st}><path d="M30 106q-20-12-18-30 22 4 18 30zM270 104q20-12 18-30-22 4-18 30zM200 104q4-18 22-22-2 18-22 22z"/></g>`,'tree-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e3f2fb"/>`+cloud(20,44)+cloud(230,60)+p('M0 196q150-26 300-6v16q-150-18-300 8z',B)+put(whole(COL.red),22,90,1)+put(whole(COL.yellow),156,88,1)+put(flying(COL.blue),92,10,.95)+`<g fill="#6cc08b" ${st}><path d="M30 198q-18-12-16-28 20 4 16 28zM286 190q8-18-2-32-16 12 2 32z"/></g>`,'birds-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 tree16:'<path d="M12 21v-7M7 14a4 4 0 0 1-1-7 6 6 0 0 1 12 0 4 4 0 0 1-1 7z"/>',wing:'<path d="M3 12q6-8 14-6l4 2-4 2q-1 8-9 8-4 0-5-6zM8 18v3M12 18v3M16.500 8v.1"/>',bug:'<circle cx="12" cy="13" r="6"/><path d="M12 7v12M9 5l2 2M15 5l-2 2M6 11H3M6 16l-3 2M18 11h3M18 16l3 2"/>',ear16:'<path d="M7 9a5 5 0 0 1 10 0q0 3-3 5t-2 4a3 3 0 0 1-5-1M10 9a2 2 0 0 1 4 0q0 2-2 3"/>',bird:'<path d="M3 12q6-8 14-6l4 2-4 2q-1 8-9 8-4 0-5-6zM8 18v3M12 18v3M16.500 8v.1"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(BUG,{bee:'bee',butterfly:'butterfly',fly:'fly',grasshopper:'grasshopper',ladybug:'ladybug',ant:'ant',spider:'spider'});
window.REAL_PICS?.(T,{mouse:'mouse',girl:'sister',plane:'plane',train:'train',snake:'snake',baby:'baby',fish:'fish',bird:'bird'},100,96);
window.REAL_PICS?.(BUG,{caterpillar:'caterpillar'});
window.BIRDS_ART={built,piece,bird,hungry,bugs,thing,scene,treeBig,hero,icon,parts:Object.keys(PART),colours:Object.keys(COL),insects:Object.keys(BUG),things:Object.keys(T),places:Object.keys(SC)};
})();
