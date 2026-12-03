'use strict';
/* Lesson 18 · الحشرات — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 15 Bugs); words, rounds, the spider's song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// the one, one, two, three, English one, many
const G={bee:['النحلة','the bee'],butterfly:['الفراشة','the butterfly','فراشة','فراشتان','ثلاث فراشات','butterfly','butterflies'],caterpillar:['اليرقة','the caterpillar','يرقة','يرقتان','ثلاث يرقات','caterpillar','caterpillars'],fly:['الذبابة','the fly'],grasshopper:['الجرادة','the grasshopper'],ladybug:['الدعسوقة','the ladybird','دعسوقة','دعسوقتان','ثلاث دعسوقات','ladybird','ladybirds'],ant:['النملة','the ant'],worm:['الدودة','the worm'],beetle:['الخنفساء','the beetle','خنفساء','خنفساوان','ثلاث خنافس','beetle','beetles'],snail:['الحلزون','the snail'],scorpion:['العقرب','the scorpion'],spider:['العنكبوت','the spider']};
const C={red:['حمراء','حمراوان','red'],yellow:['صفراء','صفراوان','yellow'],blue:['زرقاء','زرقاوان','blue'],green:['خضراء','خضراوان','green']};
const P={wing:['الجناح','جناح','wing'],head:['الرأس','رأس','head'],leg:['الرجل','رجل','leg'],back:['الظهر','ظهر','back'],tail:['الذيل','ذيل','tail'],shell:['القوقعة','قوقعة','shell'],claw:['المخلب','مخلب','claw']};
const E={climb:['تسلّق العنكبوت الحائط','The spider climbed the wall'],rain:['نزل المطر','Down came the rain'],fall:['وقع العنكبوت','The spider fell'],sun:['طلعت الشمس','Out came the sun'],web:['نسج بيته','It spun its web'],sleep:['نام العنكبوت','The spider slept']},M={happy:['ففرح','and it was happy'],sad:['فحزن','and it was sad'],scared:['فخاف','and it was scared']},MN={happy:['سعيد','happy'],sad:['حزين','sad'],scared:['خائف','scared']};
const Q={in:['في','in'],on:['على','on'],under:['تحت','under'],beside:['بجانب','beside']},K={box:['الصندوق','the box'],basket:['السلّة','the basket']};
add('welcome','أهلاً! اليوم سنلعب مع الحشرات.','Hello! Today we’ll play with bugs.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.bingo','هيا نلعب لوح الحشرات.','Let’s play bug bingo.','Bug board · intro');add('intro.parts','لمن هذا الجزء؟ هيا نعرف.','Whose part is this? Let’s find out.','Parts · intro');add('intro.song','هيا نغنّي أغنية العنكبوت الصغير.','Let’s sing the little spider’s song.','Spider · intro');add('intro.box','أين الحشرة؟ هيا نبحث.','Where is the bug? Let’s look.','Box and basket · intro');
// station 1 · bug board
const B1=['bee','snail','grasshopper','ant','scorpion','worm'],BOARD1=['bee','butterfly','caterpillar','fly','grasshopper','ant','worm','snail','scorpion'];
const B2=[['butterfly','yellow'],['ladybug','red'],['caterpillar','green'],['butterfly','red'],['beetle','blue'],['ladybug','yellow']],BOARD2=['butterfly:yellow','butterfly:red','butterfly:blue','ladybug:red','ladybug:yellow','caterpillar:green','caterpillar:yellow','beetle:blue','beetle:green'];
const B3=[[2,'butterfly','yellow'],[3,'ladybug','red'],[3,'butterfly','red'],[2,'beetle','blue'],[3,'butterfly','yellow'],[2,'ladybug','red']],BOARD3=['2:butterfly:yellow','3:butterfly:yellow','3:butterfly:red','2:ladybug:red','3:ladybug:red','3:ladybug:yellow','2:beetle:blue','3:beetle:blue','2:beetle:green'];
B1.forEach(b=>add('bug.'+b,`أين… ${G[b][0]}؟`,`Where is… ${G[b][1]}?`,'Bug board · L1'));
B2.forEach(([b,c])=>add(`bug2.${b}.${c}`,`أين ${G[b][0]} ال${C[c][0]}؟`,`Where is the ${C[c][2]} ${G[b][5]}?`,'Bug board · L2'));
B3.forEach(([n,b,c])=>add(`bug3.${n}.${b}.${c}`,`أين ${G[b][n===2?3:4]} ${C[c][n===2?1:0]}؟`,`Where are ${n===2?'two':'three'} ${C[c][2]} ${G[b][6]}?`,'Bug board · L3'));
add('danger','انتبه! لا تلمسها!','Look out! Don’t touch!','Bug board · after the bee or the scorpion');add('full','اكتمل اللوح!','The board is full!','Bug board · the end');
// station 2 · whose part?
const A1=[['shell','snail'],['tail','scorpion'],['wing','butterfly'],['leg','grasshopper'],['head','caterpillar'],['back','ladybug']],A2=[['wing','bee'],['head','fly'],['leg','ant'],['head','grasshopper'],['back','ladybug'],['head','snail']],A3=[['shell','snail','مدوّرة، ولونها برتقالي، وفيها خطّ ملتفّ.','It is round, it is orange, and it has a curly line.'],['back','ladybug','لونه أحمر، ومدوّر، وعليه نقاط سوداء.','It is red, it is round, and it has black spots.'],['wing','bee','رقيق، ولونه أبيض، وتحته خطوط صفراء.','It is thin, it is white, and there are yellow stripes under it.'],['tail','scorpion','طويل، ولونه أحمر، وفي آخره شوكة.','It is long, it is red, and it has a sting at the end.'],['head','caterpillar','لونه أخضر، وفيه عينان، وله فم يضحك.','It is green, it has two eyes, and a smiling mouth.'],['leg','grasshopper','طويلة، ورفيعة، ولونها أخضر.','It is long, it is thin, and it is green.']];
A1.forEach(([p])=>add('part.'+p,`ابحث عن… ${P[p][0]}.`,`Find… the ${P[p][2]}.`,'Parts · L1'));
A2.forEach(([p,b])=>add(`part2.${p}.${b}`,`ابحث عن ${P[p][1]} ${G[b][0]}.`,`Find ${G[b][1]}’s ${P[p][2]}.`,'Parts · L2'));
A3.forEach(([p,b,a,e])=>add(`part3.${p}.${b}`,a,e,'Parts · L3'));
[...new Set([...A1,...A2,...A3].map(x=>x[1]))].forEach(b=>add('of.'+b,`هذا من… ${G[b][0]}!`,`It’s from… ${G[b][1]}!`,'Parts · after each'));
// station 3 · the little spider (our own song)
const S1=['climb','rain','fall','sun','web','sleep'],S2=[['rain','scared'],['fall','sad'],['sun','happy'],['rain','sad'],['web','happy'],['fall','scared']],S3=[['climb','rain','fall'],['rain','sun','web'],['fall','sun','climb'],['sun','web','sleep'],['rain','fall','sun']];
S1.forEach(s=>add('sing.'+s,`${E[s][0]}!`,`${E[s][1]}!`,'Spider · L1 (sing it)'));
S2.forEach(([s,m])=>add(`mood.${s}.${m}`,`${E[s][0]}، ${M[m][0]}${s==='web'||s==='fall'?'':' العنكبوت'}.`,`${E[s][1]}, ${M[m][1]}.`,'Spider · L2'));
S3.forEach(x=>add('story.'+x.join('.'),`أولاً ${E[x[0]][0]}، ثم ${E[x[1]][0]}، وفي النهاية ${E[x[2]][0]}.`,`First ${E[x[0]][1].replace(/^The|^Down|^Out|^It/,w=>w.toLowerCase())}, then ${E[x[1]][1].replace(/^The|^Down|^Out|^It/,w=>w.toLowerCase())}, and last ${E[x[2]][1].replace(/^The|^Down|^Out|^It/,w=>w.toLowerCase())}.`,'Spider · L3'));
add('hurray','يا عنكبوت يا صغير، لا تيأس وحاول من جديد!','Little spider, don’t give up, try again!','Spider · the end (sing it)');add('q.feel','كيف شعر العنكبوت؟','How did the spider feel?','Spider · L2');
// station 4 · boxes and baskets
const X1=[['butterfly','in','box'],['butterfly','under','box'],['butterfly','on','basket'],['butterfly','beside','box'],['spider','in','basket'],['spider','under','basket']],X2=[['in','basket'],['on','box'],['under','basket'],['beside','box'],['in','box'],['beside','basket']],X3=[['spider','in','box'],['butterfly','on','basket'],['ladybug','under','box'],['snail','beside','basket'],['spider','on','box'],['butterfly','in','basket']];
X1.forEach(([b,q,k])=>add(`at.${b}.${q}.${k}`,`${G[b][0]}… ${Q[q][0]} ${K[k][0]}.`,`${G[b][1][0].toUpperCase()+G[b][1].slice(1)} is… ${Q[q][1]} ${K[k][1]}.`,'Box and basket · L1 (stress the place word)'));
X2.forEach(([q,k])=>add(`at2.${q}.${k}`,`الفراشة ${Q[q][0]} ${K[k][0]}.`,`The butterfly is ${Q[q][1]} ${K[k][1]}.`,'Box and basket · L2'));
X3.forEach(([b,q,k])=>add(`at3.${b}.${q}.${k}`,`هل عندك ${G[b][0]} ${Q[q][0]} ${K[k][0]}؟`,`Do you have ${G[b][1]} ${Q[q][1]} ${K[k][1]}?`,'Box and basket · L3'));
add('pair','وجدنا البطاقة!','We found the card!','Box and basket · after each');
window.MY_BUGS={sounds,bugs:G,colours:C,parts:P,events:E,moods:MN,preps:Q,containers:K,b1:B1,b2:B2,b3:B3,boards:[BOARD1,BOARD2,BOARD3],a1:A1,a2:A2,a3:A3.map(x=>x.slice(0,2)),s1:S1,s2:S2,s3:S3,x1:X1,x2:X2,x3:X3,
 stations:[{id:'bingo',title:'لوح الحشرات',titleEn:'Bug board',icon:'grid18'},{id:'parts',title:'لمن هذا؟',titleEn:'Whose part?',icon:'part18'},{id:'song',title:'العنكبوت الصغير',titleEn:'The little spider',icon:'web18'},{id:'box',title:'الصندوق والسلّة',titleEn:'Box and basket',icon:'box18'}]};
})();
