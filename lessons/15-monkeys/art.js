'use strict';
/* Lesson 15 · القرود — original SVG pictures in the app's style (CLAUDE.md "Drawing style"). One monkey built from parts (100×124),
   what it does, the tree of the counting song, furniture with animals on, under or behind it. */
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


const gs=()=>'',B='#a8754c',F='#f1dcc6',W='#fffdf7',G='#9aa7b2';
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${st} ${x}/>`,ln=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* ---------- the monkey: size n (normal), l (long or big), s (short or small) ---------- */
const about=(b,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${b}</g>`;
const faceOf=(m='happy')=>p('M50 20q8-6 15 2 5 9-1 15-2 14-14 14t-14-14q-6-6-1-15 7-8 15-2z',F)+(m==='sleep'?ln('M40 30q4 3 7 0M53 30q4 3 7 0',2.4):eye(43,29)+eye(57,29))+ln('M48 37v.1M52 37v.1',3)+(m==='sleep'?ln('M45 43q5 3 10 0',2):m==='open'?`<ellipse cx="50" cy="44" rx="5" ry="4" fill="#7a3b3b" ${thin}/>`:ln('M42 41q8 7 16 0',2.2));
const PART={
 tail:z=>{const d=z==='s'?'M64 92Q78 94 80 84':z==='l'?'M64 92Q100 104 94 66Q90 44 78 54Q76 62 84 62':'M64 92Q92 98 90 74Q86 62 78 70';return ln(d,12)+ln(d,7,B);},
 legs:z=>{const y=z==='s'?104:z==='l'?119:112;return limb(`M42 92L38 ${y}H31`,B,9)+limb(`M58 92L62 ${y}H69`,B,9);},
 arms:z=>{const a=z==='s'?'M36 66L26 76':z==='l'?'M36 66L12 98':'M36 66L20 86',b=z==='s'?'M64 66L74 76':z==='l'?'M64 66L88 98':'M64 66L80 86';return limb(a,B,8)+limb(b,B,8);},
 ears:z=>{const s=z==='s'?.68:z==='l'?1.4:1;return about(el(26,32,9,10,B)+el(26,32,4,5,F),28,32,s)+about(el(74,32,9,10,B)+el(74,32,4,5,F),72,32,s);},
 head:z=>about(el(50,32,23,22,B)+p('M44 11q4-8 6-2 4-6 7 3z',B)+faceOf(),50,54,z==='s'?.72:z==='l'?1.18:1)
};
const torso=c=>el(50,76,19,21,c||B)+(c?'':el(50,80,11,14,F));
const ORDER=['tail','legs','arms','torso','ears','head'];
const built=(have,pop='')=>svg('-4 -8 108 134',`<ellipse cx="50" cy="121" rx="34" ry="4" fill="${K}" opacity=".1"/>`+ORDER.map(k=>k==='torso'?torso():have[k]?`<g class="${pop===k?'new':''}">${PART[k](have[k])}</g>`:`<g opacity=".13">${PART[k]('n')}</g>`).join(''),'monkey-art');
const BOX={tail:'54 36 52 72',legs:'22 82 56 46',arms:'2 46 96 64',ears:'8 2 84 60',head:'12 -10 76 72'};
const ghost={ears:`<g opacity=".16">${PART.head('n')}</g>`,arms:`<g opacity=".2">${torso()}</g>`};
const piece=(k,z='n')=>svg(BOX[k],(ghost[k]||'')+PART[k](z),'piece-art');
// the whole monkey with a shirt, arms and a face
const body=({shirt,arms=['M36 66L20 86','M64 66L80 86'],face:m}={})=>PART.tail('n')+PART.legs('n')+torso(shirt)+PART.ears('n')+about(el(50,32,23,22,B)+p('M44 11q4-8 6-2 4-6 7 3z',B)+faceOf(m),50,54,1)+arms.map(d=>limb(d,B,8)).join('');
/* ---------- objects (80×80) ---------- */
const OBJ={
 banana:gs()+`<path d="M16 14q4-6 8 0 2 34 46 36 6 4 0 10Q14 66 14 24z" fill="#f6c94c" ${st}/><path d="M22 22q4 28 40 32" fill="none" ${thin}/>`,
 apple:gs()+`<path d="M40 22q-26-10-30 16 2 34 22 34 4-2 8-2t8 2q20 0 22-34-4-26-30-16z" fill="#e5646e" ${st}/><path d="M40 22q0-12 6-16" fill="none" ${st}/><path d="M46 14q10-8 18 0-8 8-18 0z" fill="#6cc08b" ${st}/>`+hi('M20 34q2-6 7-7'),
 carrot:gs()+`<path d="M30 28q14-8 22 6-4 24-38 38-6 0-4-6 4-28 20-38z" fill="#f08a3c" ${st}/><path d="M26 38l8 6M22 50l7 5M40 34l6 5" ${thin}/><path d="M44 26q-6-14 2-20 6 6 4 14 4-12 14-12 2 8-8 14 12-2 16 6-8 8-22 2z" fill="#6cc08b" ${st}/>`
};
const bubbles=`<g fill="#cdeefa" ${thin}><circle cx="16" cy="84" r="5"/><circle cx="88" cy="82" r="6"/><circle cx="78" cy="72" r="4"/><circle cx="24" cy="72" r="4"/></g>`;
const bench=p('M-8 100h116v10H-8z','#c98f5b')+p('M0 110h9v14H0zM91 110h9v14h-9z','#a87b5a');
const DO2={
 eat:o=>body({arms:['M36 66L20 86','M64 68L80 62L70 52']})+put(OBJ[o],46,30,.5),
 cut:o=>body({arms:['M36 66L26 88','M64 66L76 82']})+bench+put(OBJ[o],14,66,.48)+p('M72 66l8 4-12 30-8-2z','#c7d0d8')+ln('M76 68L84 52',8)+ln('M76 68L84 52',4,'#e5646e'),
 carry:o=>body({arms:['M36 66L18 40L30 8','M64 66L82 40L70 8']})+put(OBJ[o],26,-30,.6),
 wash:o=>body({arms:['M36 66L32 84','M64 66L68 84']})+put(OBJ[o],28,56,.55)+p('M2 92h96l-10 30H12z','#7cc4e6')+ln('M14 100q8-6 16 0t16 0 16 0 16 0',3,'#fff')+bubbles
};
const VB1={eat:'-12 -18 124 146',cut:'-12 -18 124 146',carry:'-22 -34 144 164',wash:'-12 -18 124 146'};
// one monkey, or many (three)
const does=(v,o,n=1)=>n===1?svg(VB1[v],DO2[v](o),'does-art'):svg('-30 -32 160 160',put(DO2[v](o),-24,-8,.6)+put(DO2[v](o),64,-8,.6)+put(DO2[v](o),20,52,.6),'does-art');
/* ---------- one monkey, one action ---------- */
const DO1={
 eat:DO2.eat('banana'),
 drink:body({arms:['M36 66L20 86','M64 68L82 62L72 48'],face:'open'})+p('M58 38l22-6 6 18-20 8z','#fff')+p('M60 44l23-5 3 11-20 8z','#7cc4e6'),
 sleep:p('M-26 92h150v24H-26z','#c98f5b')+p('M-24 70q20-8 30 8l-2 16h-28z','#cdeefa')+put(body({face:'sleep',arms:['M36 66L26 84','M64 66L70 84']}),-34,122,.95,-90)+p('M34 62q50-8 88 4v36H34z','#7cc4e6')+ln('M22 8h14l-14 16h14M44-12h10l-10 12h10',4,'#4f9bd9'),
 read:body({arms:['M36 66L28 82','M64 66L72 82']})+p('M50 78q-14-10-32-4v30q18-6 32 4 14-10 32-4V74q-18-6-32 4z',W)+ln('M50 78v30M26 82q10-3 17 2M26 92q10-3 17 2M57 84q8-5 17-2M57 94q8-5 17-2',2),
 cook:body({arms:['M36 66L22 80','M64 66L74 78']})+p('M28 12q-8-18 8-18 4-12 16-8 12-6 16 6 16 2 6 18l-4 10H32z','#fff')+bench+p('M22 78h56v16q0 8-8 8H30q-8 0-8-8z','#e5646e')+ln('M16 82h6M78 82h6',5)+ln('M60 80L74 58',6)+ln('M60 80L74 58',2.6,'#c98f5b')+ln('M36 72q-4-6 0-10M48 72q-4-6 0-10',3,'#a9c3d4'),
 ride:`<circle cx="12" cy="104" r="20" fill="none" stroke="${K}" stroke-width="5"/><circle cx="90" cy="104" r="20" fill="none" stroke="${K}" stroke-width="5"/>`+ln('M12 104L40 88H72L90 104L60 108L40 88M72 88L80 70H90',5,'#e5646e')+put(body({arms:['M36 66L62 78','M64 66L86 80']}),8,-16,.86),
 bath:body({arms:['M36 66L14 80','M64 66L86 80']})+p('M24 18q-4-12 8-14 4-10 16-6 12-4 16 6 12 4 8 14-12-6-24-2-12-4-24 2z','#cdeefa')+p('M-18 82h136q-4 40-30 40H12q-26 0-30-40z','#fff')+`<g fill="#cdeefa" ${thin}><circle cx="4" cy="80" r="9"/><circle cx="22" cy="78" r="7"/><circle cx="92" cy="80" r="10"/><circle cx="76" cy="80" r="6"/></g>`,
 phone:body({arms:['M36 66L20 86','M64 68L92 60L82 40'],face:'open'})+p('M76 14h14v34H76z','#3d4650')+`<path d="M79 19h8v16h-8z" fill="#7cc4e6"/>`+ln('M100 18q8 8 0 18M108 10q14 16 0 34',3,'#4f9bd9')
};
const act=v=>svg({sleep:'-30 -20 158 148',bath:'-20 -22 140 148',phone:'-8 -8 136 136'}[v]||'-12 -20 124 148',DO1[v],'act-art');
/* ---------- the song: coloured shirts, what each does, the tree ---------- */
const COL={red:'#e5646e',blue:'#4f9bd9',yellow:'#f6c94c',green:'#6cc08b',purple:'#9b7fd1'};
const DOWN={
 banana:c=>body({shirt:c,arms:['M36 66L20 86','M64 68L80 62L70 52']})+put(OBJ.banana,46,30,.5),
 drink:c=>body({shirt:c,arms:['M36 66L20 86','M64 68L82 62L72 48'],face:'open'})+p('M58 38l22-6 6 18-20 8z','#fff')+p('M60 44l23-5 3 11-20 8z','#7cc4e6'),
 ball:c=>body({shirt:c,arms:['M36 66L22 84','M64 66L78 84']})+el(50,96,20,20,'#f08a3c')+ln('M32 90q18 10 36 0M32 104q18-10 36 0',3,'#fff'),
 jump:c=>put(body({shirt:c,arms:['M36 66L16 46','M64 66L84 46']}),0,-18)+ln('M22 118q10-8 20 0M58 118q10-8 20 0M6 108q-4-8 2-14M94 108q4-8-2-14',4),
 hat:c=>body({shirt:c,arms:['M36 66L20 86','M64 66L86 48L76 20']})+p('M30 14q2-18 20-18t20 18z','#f08a3c')+p('M22 12h56q4 6-2 9H24q-6-3-2-9z','#f6c94c')
};
const down=(c,a)=>svg('-14 -22 128 150',DOWN[a](COL[c]),'down-art');
const shirt=c=>svg('-8 -8 116 134',body({shirt:COL[c]}),'shirt-art');
const SPOT=[[16,12],[66,2],[116,12],[38,56],[92,56]];
const treeIn=()=>p('M86 190q6-40 2-80h24q-4 40 2 80z','#a87b5a')+p('M20 112Q-8 96 8 70-6 30 36 24 52-6 96 6q52-18 70 18 42 8 26 50 14 28-22 42-36 18-72 2-46 16-78-6z','#6cc08b');
const tree=(n,w=200)=>svg('-6 -10 212 206',`<ellipse cx="100" cy="190" rx="60" ry="6" fill="${K}" opacity=".1"/>`+treeIn()+SPOT.slice(0,n).map(([x,y],i)=>put(body({shirt:Object.values(COL)[i]}),x-8,y,.56)).join(''),'tree-art');
/* ---------- furniture (160×140): floor at 132 ---------- */
const FUR={
 table:{top:58,f:p('M18 70h14v62H18zM128 70h14v62h-14z','#a87b5a')+p('M6 58h148v16H6z','#c98f5b')},
 bed:{top:66,f:p('M8 30h12v102H8zM140 48h12v84h-12z','#a87b5a')+p('M14 66h132v28H14z','#e5646e')+p('M20 54q20-8 36 2v14H20z',W)},
 chair:{top:64,f:p('M44 74h10v58H44zM106 14h12v118h-12z','#a87b5a')+p('M38 64h80v14H38z','#f08a3c')},
 wardrobe:{f:p('M34 10h92v118H34z','#c98f5b')+p('M42 18h34v86H42zM84 18h34v86H84z','#e0b98a')+ln('M72 60v8M88 60v8',4)+p('M30 4h100v10H30zM40 128h12v8H40zM108 128h12v8h-12z','#a87b5a')},
 sofa:{top:82,hide:28,f:p('M20 40q0-12 12-12h96q12 0 12 12v46H20z','#4f9bd9')+p('M6 62q0-10 11-10t11 10v22h104V62q0-10 11-10t11 10v56H6z','#7cc4e6')+ln('M80 30v54',2.6)+p('M16 118h12v14H16zM132 118h12v14h-12z','#a87b5a')},
 lamp:{f:p('M62 4h36l20 52H42z','#f6c94c')+p('M76 56h8v64h-8z','#c7d0d8')+p('M56 120h48v12H56z','#c7d0d8')}
};
const floor=`<rect x="-4" y="-34" width="168" height="174" rx="12" fill="#fff8ec"/><path d="M-4 122h168v6q0 12-12 12H8q-12 0-12-12z" fill="#e9d3b4"/>`;
const fur=id=>svg('-4 -10 168 150',`<path d="M-4 122h168v18H-4z" fill="#e9d3b4"/>`+FUR[id].f,'fur-art');
const AN={cat:{tail:limb('M82 58Q98 52 92 34Q89 24 80 28',G,6),legs:legs4(G),body:el(60,60,28,17,G)+hi('M48 49q10-4 18 0'),head:el(28,40,20,18,G),ears:`<path d="M14 30L12 8l16 14z" fill="${G}" ${st}/><path d="M32 22L48 10l-3 24z" fill="${G}" ${st}/><path d="M16 23l-1-8 7 6zM39 21l6-5-1 9z" fill="#f2a7b8"/>`,eye:eye(22,38),face:nose(11,45,'#e5646e')+smile(12,49)+`<path d="M18 46l14-2M18 49l14 2" ${thin}/>`},
 mouse:{tail:limb('M82 76Q96 80 92 64Q90 54 82 52','#f2a7b8',3),legs:limb('M46 80V88','#f2a7b8',4)+limb('M72 82V88','#f2a7b8',4),body:`<path d="M6 66q14-22 38-22 40 0 42 28 0 12-14 12H30Q10 82 6 66z" fill="#c7d0d8" ${st}/>`+hi('M50 52q14 0 22 8'),head:'',ears:el(44,38,15,15,'#c7d0d8')+`<circle cx="44" cy="38" r="9" fill="#f2a7b8"/>`,eye:eye(26,60),face:nose(6,66,'#e5646e')+`<path d="M18 68l12-2M18 72l12 2" ${thin}/>`},
 duck:{tail:`<path d="M82 60q16-8 14-18-12 2-20 10z" fill="#f6c94c" ${st}/>`,legs:limb('M52 78V88H44','#f08a3c',4)+limb('M66 78V88H58','#f08a3c',4),body:el(60,62,28,20,'#f6c94c')+`<path d="M52 58q18-6 24 6-14 12-24-6z" fill="#e8b530" ${st}/>`,head:el(34,36,17,16,'#f6c94c'),beak:`<path d="M20 34L2 40l2 6 18-1z" fill="#f08a3c" ${st}/><path d="M4 43h16" ${thin}/>`,eye:eye(30,32),face:''},
 rabbit:{tail:el(88,70,9,9,W),legs:limb('M44 76L36 88',W,7)+limb('M74 82H58',W,9),body:el(62,66,26,20,W)+`<path d="M74 60q14 8 4 22" fill="none" ${thin}/>`,head:el(32,52,18,16,W),ears:`<path d="M28 38Q14 8 24 4q10 0 12 32z" fill="${W}" ${st}/><path d="M38 38Q40 6 52 8q8 6-6 34z" fill="${W}" ${st}/><path d="M28 30q-5-14-3-20 5 3 6 20zM43 32q0-14 6-18 1 8-4 20z" fill="#f2a7b8"/>`,eye:eye(26,48),face:nose(15,55,'#e5646e')+smile(16,59)+`<path d="M22 57l14-2M22 60l14 2" ${thin}/>`}};
const AO=['tail','legs','body','head','ears','beak','eye','face'],beast=id=>id==='monkey'?put(body(),4,-8,.86):AO.filter(k=>AN[id][k]).map(k=>AN[id][k]).join('');
// n animals on, under or behind a table, bed or chair
function scene(id,n,prep,f){
 const T=prep==='behind'?FUR[f].hide||FUR[f].top:FUR[f].top,s=prep==='under'?(n>2?.36:n>1?.42:.48):n>2?.42:n>1?.5:.6,w=100*s;
 const room=f==='chair'?[56,104]:[34,126],mid=prep==='under'?(room[0]+room[1])/2:f==='chair'&&prep==='on'?74:80;
 const step=prep==='under'&&f==='chair'?Math.min(w*.8,22):w*.86,x0=mid-w/2-step*(n-1)/2,feet=prep==='on'?T+3:prep==='under'?134:T+38*s;
 const a=Array.from({length:n},(_,i)=>put(beast(id),x0+i*step,feet-92*s,s)).join('');
 return floor+(prep==='behind'?a+FUR[f].f:FUR[f].f+a);
}
const place=(id,n,prep,f)=>svg('-4 -34 168 174',scene(id,n,prep,f),'place-art');
const hidden=f=>svg('-4 -34 168 174',floor+put(FUR[f].f,-2,20,.8)+put(body(),88,38,.8),'place-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#e8f5e2"/><path d="M0 204q150-20 300 0v18q0 28-28 28H28q-28 0-28-28z" fill="#8fd0a5"/>`+put(treeIn(),46,18,1.02)+put(body({shirt:COL.red}),56,22,.78)+put(body({shirt:COL.yellow}),128,14,.78)+put(body({shirt:COL.blue}),196,26,.78)+put(DO2.eat('banana'),14,124,.9)+put(body({shirt:COL.green,arms:['M36 66L16 46','M64 66L84 46']}),196,124,.9),'monkeys-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 build:'<circle cx="12" cy="8" r="4"/><path d="M12 12v5M12 14l-5 3M12 14l5 3M12 17l-3 4M12 17l3 4"/>',cards:'<rect x="4" y="6" width="10" height="14" rx="2"/><path d="M9 4h9a2 2 0 0 1 2 2v11"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>',sofa:'<path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 11h3v4h12v-4h3v7H3zM5 18v2M19 18v2"/>',monkey:'<circle cx="12" cy="12" r="7"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M9.500 10.500v.1M14.500 10.500v.1M9 15q3 2.500 6 0"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(OBJ,{banana:'banana',apple:'apple',carrot:'carrot'});
window.MONKEYS_ART={built,piece,does,act,down,shirt,tree,fur,place,hidden,hero,icon,parts:Object.keys(PART),acts:Object.keys(DO1),verbs:Object.keys(DO2),objects:Object.keys(OBJ),colours:Object.keys(COL),downs:Object.keys(DOWN),furniture:Object.keys(FUR),animals:Object.keys(AN)};
})();
