'use strict';
/* Lesson 17 · الطبيعة — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 14 Nature); words, rounds, book and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// the one, two, three…five as counted, the many, English one, many
const N={tree:['الشجرة','شجرتان','ثلاث أشجار','الأشجار','tree','trees'],leaf:['الورقة','ورقتان','ثلاث أوراق','الأوراق','leaf','leaves'],flower:['الزهرة','زهرتان','ثلاث أزهار','الأزهار','flower','flowers'],stone:['الحجر','حجران','ثلاثة أحجار','الأحجار','stone','stones'],stick:['العصا','عصوان','ثلاث عصيّ','العصيّ','stick','sticks'],seed:['البذرة','بذرتان','ثلاث بذور','البذور','seed','seeds'],river:['النهر','','','','river',''],sun:['الشمس','','','','sun',''],moon:['القمر','','','','moon','']};
const V={run:['اركض','run'],jump:['اقفز','jump'],walk:['امشِ','walk'],crawl:['ازحف','crawl']},L={tree:['الشجرة','the tree'],rock:['الصخرة','the rock'],mountain:['الجبل','the mountain'],cave:['الكهف','the cave'],river:['النهر','the river'],flowers:['الأزهار','the flowers']},Q={behind:['خلف','behind'],front:['أمام','in front of'],beside:['بجانب','beside']};
const S={see:['نرى','see'],hear:['نسمع','hear'],smell:['نشمّ','smell'],touch:['نلمس','touch'],taste:['نتذوّق','taste']},T={wind:['الريح','the wind','f'],waterfall:['الشلّال','the waterfall','m'],rose:['الوردة','the rose','f'],apple:['التفاحة','the apple','f'],fire:['النار','the fire','f'],moon:['القمر','the moon','m'],sun:['الشمس','the sun','f'],stone:['الحجر','the stone','m'],cloud:['الغيمة','the cloud','f'],honey:['العسل','the honey','m']};
const C={red:['حمراء','red'],blue:['زرقاء','blue'],yellow:['صفراء','yellow'],green:['خضراء','green'],pink:['وردية','pink'],big:['كبيرة','big'],small:['صغيرة','small'],long:['طويلة','long'],short:['قصيرة','short']},M={leaf:['أوراقاً','أوراق',0],flower:['أزهاراً','أزهار',0],stone:['أحجاراً','أحجار',1],stick:['عصيّاً','عصيّ',0]},NU={3:['ثلاث','ثلاثة','three'],4:['أربع','أربعة','four'],5:['خمس','خمسة','five']};
add('welcome','أهلاً! اليوم سنخرج إلى الطبيعة.','Hello! Today we’re going out into nature.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.who','هيا نلعب: عندي… من عنده؟','Let’s play: I have… who has?','Who has · intro');add('intro.walk','هيا نذهب في نزهة.','Let’s go for a walk.','The walk · intro');add('intro.sense','هيا نستعمل حواسّنا في الطبيعة.','Let’s use our senses in nature.','Senses · intro');add('intro.book','هيا نقرأ كتاب مجموعتي.','Let’s read my collection book.','My collection · intro');
// station 1 · who has?
const W1=['tree','leaf','stick','river','flower','seed','moon','stone'],W2=[['tree',2],['leaf',3],['flower',2],['stone',3],['stick',2],['seed',3]],W3=[['stone:1','tree:3'],['leaf:3','flower:1'],['tree:1','stick:3'],['seed:3','leaf:1'],['flower:3','stone:1'],['stick:1','seed:3']];
const one=x=>{const[k,n]=x.split(':');return n==='1'?N[k][0]:N[k][3];},oneEn=x=>{const[k,n]=x.split(':');return'the '+(n==='1'?N[k][4]:N[k][5]);};
W1.forEach(k=>add('who.'+k,`من عنده… ${N[k][0]}؟`,`Who has… the ${N[k][4]}?`,'Who has · L1'));
W2.forEach(([k,n])=>add(`who2.${k}.${n}`,`من عنده ${N[k][n-1]}؟`,`Who has ${n===2?'two':'three'} ${N[k][5]}?`,'Who has · L2'));
W3.forEach(([a,b])=>add(`who3.${a}.${b}`,`عندي ${one(a)}. من عنده ${one(b)}؟`,`I have ${oneEn(a)}. Who has ${oneEn(b)}?`,'Who has · L3 (answer the question, not the first part)'));
add('me','أنا! عندي!','Me! I have it!','Who has · after each');
// station 2 · the walk
const G1=['tree','river','cave','mountain','rock','flowers'],G2=[['run','tree'],['jump','rock'],['walk','river'],['crawl','cave'],['run','mountain'],['jump','flowers']],G3=[['run','behind','tree'],['crawl','front','cave'],['jump','beside','rock'],['walk','behind','mountain'],['run','front','rock'],['jump','beside','tree']];
G1.forEach(l=>add('go.'+l,`اذهب إلى… ${L[l][0]}.`,`Go to… ${L[l][1]}.`,'The walk · L1'));
G2.forEach(([v,l])=>add(`go2.${v}.${l}`,`${V[v][0]} إلى ${L[l][0]}.`,`${V[v][1][0].toUpperCase()+V[v][1].slice(1)} to ${L[l][1]}.`,'The walk · L2'));
G3.forEach(([v,q,l])=>add(`go3.${v}.${q}.${l}`,`${V[v][0]} ${Q[q][0]} ${L[l][0]}.`,`${V[v][1][0].toUpperCase()+V[v][1].slice(1)} ${Q[q][1]} ${L[l][1]}.`,'The walk · L3'));
add('here','وصلنا! ما أجمل النزهة!','Here we are! What a lovely walk!','The walk · after each');
// station 3 · senses in nature
const F1=[['hear','wind'],['smell','rose'],['taste','apple'],['see','cloud'],['touch','stone'],['hear','waterfall']],F2=[['see','waterfall'],['smell','fire'],['touch','rose'],['taste','honey'],['hear','fire'],['see','apple']],F3=[['moon','see','touch'],['wind','hear','see'],['fire','smell','touch'],['cloud','see','taste'],['sun','see','smell'],['rose','smell','hear']];
F1.forEach(([s,t])=>add(`sen.${s}.${t}`,`${S[s][0]}… ${T[t][0]}.`,`We ${S[s][1]}… ${T[t][1]}.`,'Senses · L1'));
F2.forEach(([s,t])=>add(`sen2.${s}.${t}`,`نستطيع أن ${S[s][0]} ${T[t][0]}.`,`We can ${S[s][1]} ${T[t][1]}.`,'Senses · L2'));
F3.forEach(([t,a,b])=>add(`sen3.${t}.${a}.${b}`,`نستطيع أن ${S[a][0]} ${T[t][0]}، لكن لا نستطيع أن ${S[b][0].replace(/ى$/,'ا')}${T[t][2]==='f'?'ها':'ه'}.`,`We can ${S[a][1]} ${T[t][1]}, but we cannot ${S[b][1]} it.`,'Senses · L3'));
add('q.can','ماذا نستطيع؟','What can we do?','Senses · L3');add('q.cannot','ماذا لا نستطيع؟','What can’t we do?','Senses · L3');
// station 4 · my collection (our own counting book)
const B1=['leaf','stone','flower','stick','seed'],B2=[['leaf','yellow'],['stone','big'],['flower','blue'],['stick','short'],['leaf','red'],['flower','pink']],B3=[[3,'leaf','yellow'],[4,'flower','blue'],[5,'stone','small'],[3,'stick','long'],[5,'leaf','red'],[4,'stone','big']];
B1.forEach(k=>add('got.'+k,`في سلّتي… ${N[k][0]}.`,`In my basket is… the ${N[k][4]}.`,'My collection · L1'));
B2.forEach(([k,c])=>add(`got2.${k}.${c}`,`جمعت ${M[k][0]} ${C[c][0]}.`,`I found ${C[c][1]} ${N[k][5]}.`,'My collection · L2'));
B3.forEach(([n,k,c])=>add(`got3.${n}.${k}.${c}`,`جمعت ${NU[n][M[k][2]]} ${M[k][1]} ${C[c][0]}.`,`I found ${NU[n][2]} ${C[c][1]} ${N[k][5]}.`,'My collection · L3'));
add('basket','ما أجمل مجموعتي!','What a lovely collection!','My collection · the end');
window.MY_NATURE={sounds,things:N,verbs:V,places:L,preps:Q,senses:S,noticed:T,looks:C,many:M,w1:W1,w2:W2,w3:W3,g1:G1,g2:G2,g3:G3,f1:F1,f2:F2,f3:F3,b1:B1,b2:B2,b3:B3,
 stations:[{id:'who',title:'من عنده؟',titleEn:'Who has?',icon:'cards17'},{id:'walk',title:'النزهة',titleEn:'The walk',icon:'walk17'},{id:'sense',title:'حواسّنا في الطبيعة',titleEn:'Senses in nature',icon:'sense17'},{id:'book',title:'مجموعتي',titleEn:'My collection',icon:'basket17'}]};
})();
