'use strict';
/* Lesson 15 · القرود — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 12 Monkeys); words, rounds, counting song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// part: name, English, [long/big, short/small], English sizes
const P={head:['الرأس','head'],ears:['الأذنين','ears',['الكبيرتين','الصغيرتين'],['big','small']],arms:['الذراعين','arms',['الطويلتين','القصيرتين'],['long','short']],legs:['الرجلين','legs',['الطويلتين','القصيرتين'],['long','short']],tail:['الذيل','tail',['الطويل','القصير'],['long','short']]};
const A={eat:['يأكل','eating'],drink:['يشرب','drinking'],sleep:['ينام','sleeping'],read:['يقرأ','reading'],cook:['يطبخ','cooking'],ride:['يركب الدراجة','riding a bike'],bath:['يستحمّ','having a bath'],phone:['يتكلّم بالهاتف','talking on the phone']};
const V={eat:['يأكل','تأكل','eating'],cut:['يقطّع','تقطّع','cutting'],carry:['يحمل','تحمل','carrying'],wash:['يغسل','تغسل','washing']},O={banana:['الموز','bananas','a banana'],apple:['التفاح','apples','an apple'],carrot:['الجزر','carrots','a carrot']};
const C={red:['الأحمر','red'],blue:['الأزرق','blue'],yellow:['الأصفر','yellow'],green:['الأخضر','green'],purple:['البنفسجي','purple']},DN={banana:['يأكل موزة','eat a banana'],drink:['يشرب الماء','drink water'],ball:['يلعب بالكرة','play ball'],jump:['يقفز','jump'],hat:['يلبس قبعة','put on a hat']};
const U={bed:['السرير','the bed'],table:['الطاولة','the table'],chair:['الكرسي','the chair'],wardrobe:['الخزانة','the wardrobe'],sofa:['الأريكة','the sofa'],lamp:['المصباح','the lamp']},Q={on:['على','on'],under:['تحت','under'],behind:['خلف','behind']};
const N={cat:['قطة','قطتان','ثلاث قطط','cat','cats'],mouse:['فأر','فأران','ثلاثة فئران','mouse','mice'],duck:['بطة','بطتان','ثلاث بطات','duck','ducks'],rabbit:['أرنب','أرنبان','ثلاثة أرانب','rabbit','rabbits']};
add('welcome','أهلاً! اليوم سنلعب مع القرود.','Hello! Today we’ll play with the monkeys.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.make','هيا نركّب قرداً.','Let’s make a monkey.','Make a monkey · intro');add('intro.cards','هيا نعرف ماذا تفعل القرود.','Let’s see what the monkeys are doing.','Monkey cards · intro');add('intro.song','هيا نغنّي: القرود على الشجرة.','Let’s sing: monkeys in the tree.','Song · intro');add('intro.where','هيا نبحث عن القرد.','Let’s look for the monkey.','Where is it · intro');
// station 1 · make a monkey
const M1=['head','tail','arms','legs','ears'],M2=[['tail',0],['ears',1],['arms',0],['legs',1],['tail',1],['ears',0]],M3=[['before','tail','head','legs'],['after','head','tail','arms'],['before','arms','ears','tail'],['after','legs','ears','head'],['before','head','arms','legs']];
M1.forEach(x=>add('part.'+x,`ركّب… ${P[x][0]}.`,`Put on… the ${P[x][1]}.`,'Make · L1'));
M2.forEach(([x,z])=>add(`size.${x}.${z}`,`ركّب ${P[x][0]} ${P[x][2][z]}.`,`Put on the ${P[x][3][z]} ${P[x][1]}.`,'Make · L2'));
M3.forEach(([w,a,b,c])=>add(`${w}.${a}.${b}.${c}`,w==='before'?`قبل أن تركّب ${P[a][0]}، ركّب ${P[b][0]} و${P[c][0]}.`:`بعد أن تركّب ${P[a][0]}، ركّب ${P[b][0]} و${P[c][0]}.`,w==='before'?`Before the ${P[a][1]}, put on the ${P[b][1]} and the ${P[c][1]}.`:`After the ${P[a][1]}, put on the ${P[b][1]} and the ${P[c][1]}.`,'Make · L3'));
add('hello','أهلاً، أنا القرد!','Hello, I’m the monkey!','Make · when it is finished');
// station 2 · monkey cards
const K2=[['eat','banana'],['cut','carrot'],['carry','apple'],['wash','banana'],['cut','apple'],['carry','carrot']],K3=[[1,'wash','apple'],[2,'eat','banana'],[2,'carry','carrot'],[1,'cut','banana'],[2,'wash','carrot'],[1,'eat','apple']];
Object.keys(A).forEach(v=>add('do.'+v,`القرد… ${A[v][0]}.`,`The monkey is… ${A[v][1]}.`,'Cards · L1'));
K2.forEach(([v,o])=>add(`do2.${v}.${o}`,`القرد ${V[v][0]} ${O[o][0]}.`,`The monkey is ${V[v][2]} ${O[o][2]}.`,'Cards · L2'));
K3.forEach(([n,v,o])=>add(`do3.${n}.${v}.${o}`,n===1?`القرد ${V[v][0]} ${O[o][0]}.`:`القرود ${V[v][1]} ${O[o][0]}.`,n===1?`The monkey is ${V[v][2]} ${O[o][2]}.`:`The monkeys are ${V[v][2]} ${O[o][1]}.`,'Cards · L3'));
add('banana','خذ موزة!','Take a banana!','Cards · after each');
// station 3 · the song (a book; our own words)
const NUM=[['واحد','one'],['اثنان','two'],['ثلاثة','three'],['أربعة','four'],['خمسة','five']],S2=[['red','banana'],['blue','drink'],['yellow','ball'],['green','jump'],['purple','hat']],S3=[['red','blue','yellow'],['green','red','purple'],['yellow','purple','blue'],['purple','green','red'],['blue','yellow','green']];
[5,4,3,2,1].forEach(n=>add('tree.'+n,`كم قرداً على الشجرة؟… ${NUM[n-1][0]}!`,`How many monkeys in the tree?… ${NUM[n-1][1]}!`,'Song · L1 (sing it)'));
add('climb','ونزل قرد ليأكل ثمرة!','And one climbed down for a snack!','Song · after each page (sing it)');
S2.forEach(([c,d])=>add(`down.${c}.${d}`,`نزل القرد ${C[c][0]} ل${DN[d][0]}.`,`The ${C[c][1]} monkey came down to ${DN[d][1]}.`,'Song · L2'));
S3.forEach(([a,b,c])=>add(`row.${a}.${b}.${c}`,`نزل ${C[a][0]}، ثم ${C[b][0]}، ثم ${C[c][0]}.`,`Down came ${C[a][1]}, then ${C[b][1]}, then ${C[c][1]}.`,'Song · L3'));
// station 4 · where is it hiding?
const W1=['bed','table','chair','wardrobe','sofa','lamp'],W2=[['under','table','bed','on'],['on','chair','table','under'],['behind','sofa','bed','on'],['under','bed','chair','on'],['on','sofa','bed','behind'],['behind','bed','sofa','on']],W3=[['cat',2,'under','table'],['duck',3,'on','bed'],['rabbit',2,'behind','sofa'],['mouse',3,'under','bed'],['cat',3,'on','sofa'],['duck',2,'behind','bed']];
W1.forEach(f=>add('near.'+f,`القرد بجانب… ${U[f][0]}.`,`The monkey is next to… ${U[f][1]}.`,'Where · L1'));
W2.forEach(([q,f])=>add(`at.${q}.${f}`,`القرد ${Q[q][0]} ${U[f][0]}.`,`The monkey is ${Q[q][1]} ${U[f][1]}.`,'Where · L2'));
W3.forEach(([a,n,q,f])=>add(`at3.${n}.${a}.${q}.${f}`,`${N[a][n-1]} ${Q[q][0]} ${U[f][0]}.`,`${n===2?'Two':'Three'} ${N[a][4]} ${Q[q][1]} ${U[f][1]}.`,'Where · L3'));
add('found','وجدناه!','Found it!','Where · L1–L2 after each');add('funny','ماذا تفعل هنا؟ هذا مضحك!','What are they doing here? How funny!','Where · L3 after each');
window.MY_MONKEYS={sounds,parts:P,acts:A,verbs:V,objects:O,colours:C,downs:DN,furniture:U,preps:Q,animals:N,m1:M1,m2:M2,m3:M3,k1:Object.keys(A),k2:K2,k3:K3,s1:[5,4,3,2,1],s2:S2,s3:S3,w1:W1,w2:W2,w3:W3,
 stations:[{id:'make',title:'نركّب قرداً',titleEn:'Make a monkey',icon:'build'},{id:'cards',title:'ماذا تفعل القرود؟',titleEn:'Monkey cards',icon:'cards'},{id:'song',title:'القرود على الشجرة',titleEn:'Monkeys in the tree',icon:'book'},{id:'where',title:'أين اختبأ؟',titleEn:'Where is it hiding?',icon:'sofa'}]};
})();
