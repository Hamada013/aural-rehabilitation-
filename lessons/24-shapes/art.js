'use strict';
/* Lesson 24 · الأشكال والأعداد — original SVG pictures in the app's style (CLAUDE.md "Drawing style"): the counting rhyme's things and
   rocket, things to count, a clock's hands, what we do in the day, shapes and things shaped like them. No digits in pictures. */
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
const rhyme=(id,c)=>svg('-3 -3 86 86',R[id](V(c||RC[id])),'rhyme-art');
const rocket=go=>svg('0 0 120 170',`<rect width="120" height="170" rx="18" fill="#2c3b66"/>`+[[16,20],[100,34],[22,90],[104,110],[60,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.400" fill="#fff"/>`).join('')+`<g transform="translate(0 ${go?-2:8})">`+(go?p('M60 132l12 14-12 22-12-22z','#f6c94c')+p('M40 130l8 10-8 14-8-14zM80 130l8 10-8 14-8-14z','#f08a3c'):'')+p('M38 88L18 126h20zM82 88l20 38H82z','#e5646e')+p('M38 52h44v76H38z','#fffdf7')+p('M60 12l22 40H38z','#4f9bd9')+el(60,72,12,12,'#7cc4e6')+p('M46 96h28v24H46z','#6cc08b')+'</g>','rocket-art');
/* ---------- things to count ---------- */
const CT={fish:['fish','blue'],car:['car','red'],flower:['flower','pink'],star:['star','yellow'],balloon:['balloon','violet'],ball:null};
COL.pink='#f2a7b8';
const BALL=el(40,42,30,30,W)+p('M40 28l13 10-5 15H32l-5-15z',D)+ln('M40 28V13M53 38l14-6M48 53l9 13M32 53l-9 13M27 38l-14-6',2.4);
const one=id=>id==='ball'?BALL:TH[CT[id][0]](V(CT[id][1]));
const count=(id,n)=>{const cols=n<2?1:n<5?2:n<10?3:4,rows=Math.ceil(n/cols),s=100/Math.max(cols,rows),k=s/86;let o='';
 for(let i=0;i<n;i++){const r=Math.floor(i/cols),inRow=r===rows-1?n-r*cols:cols;o+=put(one(id),(100-inRow*s)/2+(i%cols)*s+3*k,(100-rows*s)/2+r*s+3*k,k);}
 return svg('-3 -3 106 106',o,'count-art');};
/* ---------- the clock (100×100, digits are HTML) and the day ---------- */
const clock=(h,half)=>{const a=(h%12+(half?.5:0))*30,b=half?180:0,hand=(d,l,w,c)=>{const t=(d-90)*Math.PI/180,x=50+l*Math.cos(t),y=50+l*Math.sin(t);return ln(`M50 50L${x.toFixed(1)} ${y.toFixed(1)}`,w+3)+ln(`M50 50L${x.toFixed(1)} ${y.toFixed(1)}`,w,c);};
 return svg('0 0 100 100',`<circle cx="50" cy="50" r="47" fill="#fffdf7" stroke="#4f9bd9" stroke-width="5"/><circle cx="50" cy="50" r="49" fill="none" stroke="${K}" stroke-width="1.600"/>`+hand(b,25,3.400,'#4f9bd9')+hand(a,18,5,'#e5646e')+`<circle cx="50" cy="50" r="4" fill="${K}"/>`,'clock-art');};
const HAIR=['#6b4a32','#3d4650','#d9a441','#a8552f'];
const face=(x,y,k=0)=>(k%2?p(`M${x-21} ${y+16}q-6-40 21-40t21 40z`,HAIR[k]):'')+el(x,y,19,18,SK)+p(`M${x-19} ${y-2}q0-20 19-20t19 20q-8-8-16-8-12 2-22 8z`,HAIR[k])+eye(x-7,y+2,2.6)+eye(x+7,y+2,2.6)+ln(`M${x-5} ${y+9}q5 5 10 0`,2)+`<circle cx="${x-12}" cy="${y+8}" r="3" fill="#f2a7b8"/><circle cx="${x+12}" cy="${y+8}" r="3" fill="#f2a7b8"/>`;

const bed=(awake)=>p('M4 26h9v56H4zM108 50h9v32h-9z','#a87b5a')+p('M12 64h98v14H12z','#c98f5b')+p('M14 46h34v18H14z','#fffdf7');
const DAY={
 wake:`<rect width="120" height="90" rx="12" fill="#fdeedd"/>`+el(96,22,11,11,'#f6c94c')+ln('M96 4v3M96 37v3M78 22h3M111 22h3',2.6,'#f0b04c')+bed()+p('M34 64q0-24 18-24t18 24z','#e5646e')+`<g transform="translate(16 -9) scale(.860)">${face(42,36,0)}</g>`+ln('M36 52L22 30M68 52l14-22',9)+ln('M36 52L22 30M68 52l14-22',4.5,SK)+p('M26 60q40-8 84 0v18H26z','#4f9bd9'),
 eat:`<rect width="120" height="90" rx="12" fill="#e4f4ee"/>`+p('M30 72q2-22 30-22t30 22z','#6cc08b')+`<g transform="translate(14 -4)">${face(46,34,1)}</g>`+p('M6 70h108v12H6z','#c98f5b')+`<ellipse cx="60" cy="70" rx="26" ry="6" fill="#fffdf7" ${st}/>`+p('M44 68q4-12 16-10 14-4 16 10z','#f0b04c')+ln('M98 70V46M94 46v8h8v-8',2.6),
 play:`<rect width="120" height="90" rx="12" fill="#cdeefa"/><path d="M0 66q30-8 60 0t60 0v12q0 12-12 12H12Q0 90 0 78z" fill="#8fd19e"/>`+put(BALL,72,42,.5)+ln('M40 62l-8 20M52 62l12 14',10)+ln('M40 62l-8 20M52 62l12 14',5,'#4f9bd9')+p('M34 44h24l3 22H31z','#f6c94c')+ln('M34 48L20 38M58 48l14-8',9)+ln('M34 48L20 38M58 48l14-8',4.5,SK)+`<g transform="translate(10 -2) scale(.820)">${face(44,30,2)}</g>`,
 read:`<rect width="120" height="90" rx="12" fill="#f3e9fa"/>`+p('M26 88q0-34 34-34t34 34z','#9b7fd1')+`<g transform="translate(14 -4)">${face(46,34,3)}</g>`+p('M60 60Q44 50 24 56v26q20-6 36 4 16-10 36-4V56q-20-6-36 4z','#fffdf7')+ln('M60 60v26M32 64l18 1M32 72l18 1M70 65l18-1M70 73l18-1',2),
 sleep:`<rect width="120" height="90" rx="12" fill="#2c3b66"/>`+p('M92 8a14 14 0 1 0 12 22 13 13 0 0 1-12-22z','#f6c94c')+bed()+`<g transform="translate(-10 14) scale(.860)">${face(48,38,0)}</g>`+el(26,48,7,5,SK).replace(/stroke="[^"]*"/,'stroke="none"')+el(38,48,7,5,SK).replace(/stroke="[^"]*"/,'stroke="none"')+ln('M21 48q4 4 8 0M35 48q4 4 8 0',2.2)+p('M44 60q30-12 66 0v18H44z','#4f9bd9')+ln('M62 26h9l-9 10h9M78 14h7l-7 8h7',3,'#fff')
};
const day=id=>svg('0 0 120 90',DAY[id],'day-art');
/* ---------- shapes and things shaped like them ---------- */
const SP={circle:c=>el(40,40,33,33,c),square:c=>p('M8 8h64v64H8z',c),triangle:c=>p('M40 6l36 66H4z',c),rectangle:c=>p('M3 20h74v40H3z',c)};
const shape=(id,c)=>svg('-2 -2 84 84',SP[id](V(c||{circle:'red',square:'blue',triangle:'yellow',rectangle:'green'}[id])),'shape-art');
const OB={
 ball:BALL,button:el(40,40,32,32,'#e5646e')+el(40,40,23,23,'#ef8f8f')+[[33,33],[47,33],[33,47],[47,47]].map(([x,y])=>el(x,y,3.600,3.600,'#fffdf7')).join(''),
 gift:p('M10 20h60v54H10z','#f2a7b8')+p('M34 20h12v54H34zM10 41h60v12H10z','#e5646e')+p('M40 20Q16 18 18 8 26 0 40 20zM40 20q24-2 22-12-8-8-22 12z','#e5646e'),
 window:p('M8 8h64v64H8z','#a87b5a')+p('M15 15h21v21H15zM44 15h21v21H44zM15 44h21v21H15zM44 44h21v21H44z','#cdeefa'),
 pizza:p('M8 14q32-12 64 0l-32 62z','#f6c94c')+p('M6 18q34-16 68 0l-3 8q-31-12-62 0z','#d9965b')+[[30,34],[50,36],[40,52]].map(([x,y])=>el(x,y,6,6,'#e5646e')).join(''),
 tent:p('M40 8l36 64H4z','#f08a3c')+p('M40 30l16 42H24z','#3d4650')+p('M40 30l-4 42H24z','#f6d58a')+ln('M40 8l-4-6M40 8l4-6',2.6),
 phone:p('M22 2h36q4 0 4 5v66q0 5-4 5H22q-4 0-4-5V7q0-5 4-5z','#3d4650')+p('M23 12h34v50H23z','#7cc4e6')+`<circle cx="40" cy="70" r="3.600" fill="#fff"/>`,
 door:p('M18 2h44v74H18z','#c98f5b')+ln('M26 12h28v22H26zM26 44h28v22H26z',2.2)+`<circle cx="56" cy="40" r="3" fill="#f6c94c"/>`
};
const thing=id=>svg('-2 -2 84 84',OB[id],'thing-art');
const hero=()=>svg('0 0 300 250',`<rect width="300" height="250" rx="28" fill="#efeaf9"/>`+put(SP.circle(COL.red),22,28,.9)+put(SP.triangle(COL.yellow),22,142,.95)+put(SP.square(COL.blue),202,28,.9)+put(SP.rectangle(COL.green),202,148,.95)+`<g transform="translate(112 34) scale(.700)">${p('M60 132l12 14-12 22-12-22z','#f6c94c')+p('M38 88L18 126h20zM82 88l20 38H82z','#e5646e')+p('M38 52h44v76H38z','#fffdf7')+p('M60 12l22 40H38z','#4f9bd9')+el(60,72,12,12,'#7cc4e6')}</g>`+put(TH.star(COL.orange),122,168,.7),'shapes-hero');

const UI={
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 ear:'<path d="M8 18a3 3 0 0 0 5-2c.4-1.6 1.6-2.4 2.6-3.6A6 6 0 1 0 6 8"/><path d="M9 9.5a3 3 0 0 1 6 0c0 1.4-.9 2.2-1.7 2.8"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
 map:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 next:'<path d="M15 5 8 12l7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5 10 17 19 7"/>',star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 song24:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',num24:'<path d="M4 9l3-3v12M11 8q3-4 6 0 1 3-6 10h7"/>',clock24:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',sort24:'<circle cx="7" cy="7" r="4"/><path d="M14 3h7v8h-7zM7 13l5 8H2zM14 15h8v5h-8z"/>',book:'<path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>'
};
const icon=(id,cls='icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI[id]||''}</svg>`;
/* the therapist's own picture cards where there is one (assets/real-pics.js) */
window.REAL_PICS?.(DAY,{wake:'wake',eat:'eat',play:'play',read:'read',sleep:'sleep'},120,90);
window.REAL_PICS?.(OB,{ball:'ball',gift:'gift',window:'window',phone:'phone',door:'door-closed'});
window.REAL_PICS?.(OB,{button:'button',tent:'tent'});
window.SHAPES_ART={rhyme,rocket,count,clock,day,shape,thing,hero,icon,rhymes:Object.keys(R),counts:Object.keys(CT),days:Object.keys(DAY),shapes:Object.keys(SP),things:Object.keys(OB)};
})();
