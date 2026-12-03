'use strict';
/* Lesson 16 · الطيور — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 13 Birds) and the well-known Ling six sounds; words, rounds, song, book and art are our own. The Syrian
   spoken lines are in assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// colour: masculine, feminine, English
const C={red:['الأحمر','الحمراء','red'],blue:['الأزرق','الزرقاء','blue'],yellow:['الأصفر','الصفراء','yellow'],green:['الأخضر','الخضراء','green']},CI={red:'حمراء',blue:'زرقاء',yellow:'صفراء',green:'خضراء'};
const P={head:['الرأس','head'],tail:['الذيل','tail'],wing:['الجناح','wing'],beak:['المنقار','beak'],legs:['الرجلين','legs']},Z={tail:{l:['الطويل','long'],s:['القصير','short']},wing:{l:['الكبير','big'],s:['الصغير','small']}};
// insect: the one, two, many, English one, English many
const I={bee:['النحلة','نحلتين','نحلات','bee','bees'],butterfly:['الفراشة','فراشتين','فراشات','butterfly','butterflies'],caterpillar:['اليرقة','يرقتين','يرقات','caterpillar','caterpillars'],fly:['الذبابة','ذبابتين','ذبابات','fly','flies'],grasshopper:['الجرادة','جرادتين','جرادات','grasshopper','grasshoppers'],ladybug:['الدعسوقة','دعسوقتين','دعسوقات','ladybird','ladybirds'],ant:['النملة','نملتين','نملات','ant','ants'],worm:['الدودة','دودتين','دودات','worm','worms']};
const NU={3:['ثلاث','three'],4:['أربع','four'],5:['خمس','five']};
// what the little bird hears: the sound, its name, English sound and name
const T={plane:['آآآ','طائرة','aaah','a plane'],train:['ووو','قطار','ooo','a train'],mouse:['إييي','فأر','eee','a mouse'],baby:['شششش','طفل نائم','shhh','a sleeping baby'],snake:['سسسس','أفعى','sss','a snake'],girl:['مممم','بنت تأكل الكعكة','mmm','a girl eating a cake']};
const TH={plane:['الطائرة','the plane'],snake:['الأفعى','the snake'],mouse:['الفأر','the mouse'],fish:['السمكة','the fish']},S={sky:['في السماء','in the sky'],grass:['في العشب','in the grass'],tree:['على الشجرة','in the tree'],water:['في الماء','in the water'],house:['في البيت','in the house']};
add('welcome','أهلاً! اليوم سنلعب مع الطيور.','Hello! Today we’ll play with the birds.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.song','هيا نغنّي مع العصافير على الغصن.','Let’s sing with the birds on the branch.','Song · intro');add('intro.make','هيا نركّب عصفوراً.','Let’s make a bird.','Make a bird · intro');add('intro.feed','العصفور جائع. هيا نطعمه.','The bird is hungry. Let’s feed it.','Hungry bird · intro');add('intro.ling','اسمع مع العصفور الصغير.','Listen with the little bird.','Listen, little bird · intro');
// station 1 · birds on the branch (our own song words)
const G1=['red','blue','yellow','green','red','blue'],G2=[['go','red'],['back','blue'],['go','yellow'],['back','green'],['go','blue'],['back','red']],G3=[['red','blue','red'],['yellow','green','green'],['blue','red','blue'],['green','yellow','yellow'],['red','green','green']];
add('sing','عصافير على الغصن، تغنّي وتغنّي!','Birds on the branch, singing and singing!','Song · the first line (sing it)');
Object.keys(C).forEach(c=>add('fly.'+c,`طار العصفور… ${C[c][0]}!`,`Away flew… the ${C[c][2]} bird!`,'Song · L1 (sing it)'));
G2.forEach(([v,c])=>add(`${v}.${c}`,v==='go'?`العصفور ${C[c][0]} يطير بعيداً.`:`العصفور ${C[c][0]} يعود إلى الغصن.`,v==='go'?`The ${C[c][2]} bird flies away.`:`The ${C[c][2]} bird comes back to the branch.`,'Song · L2'));
G3.forEach(([a,b,c])=>add(`trip.${a}.${b}.${c}`,`طار ${C[a][0]}، ثم طار ${C[b][0]}، ثم عاد ${C[c][0]}.`,`${C[a][2][0].toUpperCase()+C[a][2].slice(1)} flew, then ${C[b][2]} flew, then ${C[c][2]} came back.`,'Song · L3'));
add('home','عادت العصافير إلى الغصن!','The birds are back on the branch!','Song · after each');
// station 2 · make a bird
const M1=['head','tail','wing','beak','legs'],M2=[['tail','red'],['wing','yellow'],['tail','green'],['wing','red'],['tail','yellow'],['wing','green']],M3=[['tail','l','red'],['wing','s','yellow'],['tail','s','green'],['wing','l','red'],['tail','l','yellow'],['wing','s','green']];
M1.forEach(x=>add('part.'+x,`ركّب… ${P[x][0]}.`,`Put on… the ${P[x][1]}.`,'Make a bird · L1'));
M2.forEach(([x,c])=>add(`part2.${x}.${c}`,`ركّب ${P[x][0]} ${C[c][0]}.`,`Put on the ${C[c][2]} ${P[x][1]}.`,'Make a bird · L2'));
M3.forEach(([x,z,c])=>add(`part3.${x}.${z}.${c}`,`ركّب ${P[x][0]} ${C[c][0]} ${Z[x][z][0]}.`,`Put on the ${Z[x][z][1]} ${C[c][2]} ${P[x][1]}.`,'Make a bird · L3'));
add('hello','زق زق! أنا العصفور.','Tweet tweet! I’m the bird.','Make a bird · when it is finished');
// station 3 · hungry bird
const F1=['worm','bee','butterfly','ant','ladybug','caterpillar','fly','grasshopper'],F2=[[2,'ant'],[3,'worm'],[4,'fly'],[2,'caterpillar'],[5,'ladybug'],[3,'bee']],F3=[[3,'butterfly','blue'],[2,'worm','green'],[4,'ladybug','yellow'],[2,'butterfly','red'],[5,'caterpillar','blue'],[3,'worm','yellow']];
const many=(n,b)=>n===2?I[b][1]:`${NU[n][0]} ${I[b][2]}`,manyEn=(n,b)=>`${n===2?'two':NU[n][1]} ${I[b][4]}`,pair={red:'حمراوين',green:'خضراوين',blue:'زرقاوين',yellow:'صفراوين'};
F1.forEach(b=>add('eat.'+b,`العصفور يريد… ${I[b][0]}.`,`The bird wants… the ${I[b][3]}.`,'Hungry bird · L1'));
F2.forEach(([n,b])=>add(`eat2.${n}.${b}`,`العصفور يريد ${many(n,b)}.`,`The bird wants ${manyEn(n,b)}.`,'Hungry bird · L2'));
F3.forEach(([n,b,c])=>add(`eat3.${n}.${b}.${c}`,`العصفور يريد ${many(n,b)} ${n===2?pair[c]:CI[c]}.`,`The bird wants ${n===2?'two':NU[n][1]} ${C[c][2]} ${I[b][4]}.`,'Hungry bird · L3'));
add('full','شبع العصفور، زق زق!','The bird is full, tweet tweet!','Hungry bird · after each');
// station 4 · listen, little bird (the Ling six sounds)
const L1=Object.keys(T),L2=[['plane','sky'],['snake','grass'],['mouse','tree'],['mouse','house'],['fish','water'],['snake','tree']],L3=[['snake','plane','girl'],['baby','mouse','train'],['girl','snake','baby'],['train','baby','plane'],['mouse','girl','snake']];
L1.forEach(x=>add('hear.'+x,`اسمع… ${T[x][0]}! إنه صوت… ${T[x][1]}.`,`Listen… ${T[x][2]}! It’s… ${T[x][3]}.`,'Listen · L1 (say the sound long and clear)'));
L1.forEach(x=>add('ling.'+x,`${T[x][0]}!`,`${T[x][2][0].toUpperCase()+T[x][2].slice(1)}!`,'Listen · the sound alone'));
L2.forEach(([t,s])=>add(`at.${t}.${s}`,`سمع العصفور ${TH[t][0]} ${S[s][0]}.`,`The little bird heard ${TH[t][1]} ${S[s][1]}.`,'Listen · L2'));
L3.forEach(([a,b,c])=>add(`three.${a}.${b}.${c}`,`${T[a][0]}… ${T[b][0]}… ${T[c][0]}.`,`${T[a][2]}… ${T[b][2]}… ${T[c][2]}.`,'Listen · L3 (three sounds, a short pause between them)'));
add('say','قل ماذا سمعت.','Tell me what you heard.','Listen · after each');add('nest','ماما تنادي، هيا إلى العشّ!','Mum is calling, back to the nest!','Listen · the end');
window.MY_BIRDS={sounds,colours:C,parts:P,sizes:Z,insects:I,numbers:NU,hears:T,things:TH,places:S,g1:G1,g2:G2,g3:G3,m1:M1,m2:M2,m3:M3,f1:F1,f2:F2,f3:F3,l1:L1,l2:L2,l3:L3,
 stations:[{id:'song',title:'عصافير على الغصن',titleEn:'Birds on the branch',icon:'tree16'},{id:'make',title:'نركّب عصفوراً',titleEn:'Make a bird',icon:'wing'},{id:'feed',title:'العصفور الجائع',titleEn:'Hungry bird',icon:'bug'},{id:'ling',title:'اسمع مع العصفور',titleEn:'Listen, little bird',icon:'ear16'}]};
})();
