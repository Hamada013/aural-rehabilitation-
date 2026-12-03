'use strict';
/* Lesson 12 · طعامنا — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 09 Things We Eat); words, rounds, book and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const F={apple:['التفاحة','the apple'],banana:['الموزة','the banana'],orange:['البرتقالة','the orange'],watermelon:['البطيخة','the watermelon'],carrot:['الجزرة','the carrot'],corn:['الذرة','the corn'],egg:['البيضة','the egg'],fish:['السمكة','the fish'],chicken:['الدجاج','the chicken'],bread:['الخبز','the bread'],cheese:['الجبن','the cheese'],rice:['الأرز','the rice'],pizza:['البيتزا','the pizza'],soup:['الحساء','the soup'],salad:['السلطة','the salad'],cake:['الكعكة','the cake']};
const U={spoon:['الملعقة','the spoon'],fork:['الشوكة','the fork'],knife:['السكين','the knife']};
const M={breakfast:['الفطور','breakfast'],lunch:['الغداء','lunch'],snack:['الوجبة الخفيفة','a snack'],dinner:['العشاء','dinner']};
const W={boy:['الولد','يريد','The boy'],girl:['البنت','تريد','The girl'],grandpa:['الجدّ','يريد','Grandpa'],grandma:['الجدّة','تريد','Grandma']};
add('welcome','أهلاً! اليوم سنلعب مع الطعام.','Hello! Today we’ll play with food.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.like','هيا نعرف ماذا يحبّ سامي.','Let’s find out what Sami likes.','I like it · intro');add('intro.meal','هيا نفتح الورقة ونعرف ماذا سنأكل.','Let’s open the paper and see what we’ll eat.','What will you eat · intro');add('intro.plate','هيا نحضّر الطعام.','Let’s get the food ready.','Make a plate · intro');add('intro.book','هيا نقرأ كتاب الطعام.','Let’s read the food book.','Food book · intro');
// station 1 · I like it, I don't like it (Sami speaks)
const L1=[['banana',1],['fish',0],['cake',1],['carrot',0],['cheese',1],['egg',0]],L2=[['apple','cheese',1],['egg','fish',0],['pizza','corn',1],['carrot','salad',0],['rice','chicken',1],['soup','bread',0]];
// [first two], the third one; 1 = likes the two but not the third, 0 = the other way round
const L3=[['corn','rice','fish',1],['carrot','egg','cake',0],['banana','bread','cheese',1],['salad','soup','pizza',0],['apple','chicken','orange',1]];
L1.forEach(([f])=>add('this.'+f,`هذا طعام سامي… ${F[f][0]}.`,`This is Sami’s food… ${F[f][1]}.`,'I like it · L1'));
add('yes','هذا… أحبّه.','This one… I like it.','I like it · L1 · Sami likes it');add('no','هذا… لا أحبّه.','This one… I don’t like it.','I like it · L1 · Sami doesn’t like it');
L2.forEach(([a,b,y])=>add(`both.${a}.${b}`,`أنا ${y?'أحبّ':'لا أحبّ'} ${F[a][0]} و${F[b][0]}.`,`I ${y?'like':'don’t like'} ${F[a][1]} and ${F[b][1]}.`,'I like it · L2'));
L3.forEach(([a,b,c,y])=>add(`but.${a}.${b}.${c}`,y?`أنا أحبّ ${F[a][0]} و${F[b][0]}، لكن لا أحبّ ${F[c][0]}.`:`أنا لا أحبّ ${F[a][0]} و${F[b][0]}، لكن أحبّ ${F[c][0]}.`,y?`I like ${F[a][1]} and ${F[b][1]}, but I don’t like ${F[c][1]}.`:`I don’t like ${F[a][1]} and ${F[b][1]}, but I like ${F[c][1]}.`,'I like it · L3'));
add('q.like','ماذا أحبّ؟','What do I like?','I like it · L3');add('q.dislike','ماذا لا أحبّ؟','What don’t I like?','I like it · L3');
// station 2 · what will you eat?
const E1=[['breakfast','egg'],['lunch','chicken'],['dinner','soup'],['snack','apple'],['lunch','rice'],['breakfast','cheese']],E2=[['banana','dinner'],['pizza','breakfast'],['fish','lunch'],['cake','snack'],['soup','breakfast'],['salad','dinner']];
const E3=[['banana','lunch',['corn','apple'],'فاكهة طويلة وصفراء','a long yellow fruit'],['apple','breakfast',['banana','orange'],'فاكهة مدوّرة وحمراء','a round red fruit'],['carrot','dinner',['orange','corn'],'خضرة طويلة وبرتقالية','a long orange vegetable'],['soup','dinner',['bread','pizza'],'طعاماً ساخناً نأكله بالملعقة','something hot we eat with a spoon'],['egg','breakfast',['rice','cheese'],'طعاماً أبيض ووسطه أصفر','something white with a yellow middle'],['watermelon','snack',['apple','salad'],'فاكهة خضراء من الخارج وحمراء من الداخل','a fruit that is green outside and red inside']];
Object.keys(M).forEach(m=>add('time.'+m,`حان وقت… ${M[m][0]}.`,`It’s time for… ${M[m][1]}.`,'What will you eat · L1'));
[...new Set(E1.map(x=>x[1]))].forEach(f=>add('eat.'+f,`ستأكل… ${F[f][0]}.`,`You will eat… ${F[f][1]}.`,'What will you eat · L1'));
E2.forEach(([f,m])=>add(`for.${f}.${m}`,`ستأكل ${F[f][0]} في وقت ${M[m][0]}.`,`You will eat ${F[f][1]} for ${m==='snack'?'a snack':M[m][1]}.`,'What will you eat · L2'));
E3.forEach(([f,m,,a,e])=>add(`clue.${f}.${m}`,`ستأكل ${a} في وقت ${M[m][0]}.`,`You will eat ${e} for ${m==='snack'?'a snack':M[m][1]}.`,'What will you eat · L3'));
add('yum','ما ألذّه!','Yummy!','What will you eat, make a plate · after each');
// station 3 · make a plate
const P1=['cheese','spoon','apple','fork','corn','knife','chicken','rice'],P2=[['boy','corn'],['grandma','soup'],['girl','pizza'],['grandpa','fish'],['boy','cake'],['girl','bread']],P3=[['grandpa','rice','chicken'],['girl','apple','cheese'],['boy','pizza','salad'],['grandma','bread','egg'],['girl','corn','fish']];
P1.forEach(x=>add('put.'+x,U[x]?`خذ… ${U[x][0]}.`:`ضع على الطبق… ${F[x][0]}.`,U[x]?`Take… ${U[x][1]}.`:`Put on the plate… ${F[x][1]}.`,'Make a plate · L1'));
P2.forEach(([w,f])=>add(`want.${w}.${f}`,`${W[w][0]} ${W[w][1]} ${F[f][0]}.`,`${W[w][2]} wants ${F[f][1]}.`,'Make a plate · L2'));
P3.forEach(([w,a,b])=>add(`want2.${w}.${a}.${b}`,`${W[w][0]} ${W[w][1]} ${F[a][0]} و${F[b][0]}.`,`${W[w][2]} wants ${F[a][1]} and ${F[b][1]}.`,'Make a plate · L3'));
// station 4 · our own food book: each name starts like its food
const BOOK=[['rami','rice','رامي يأكل الأرز.','Rami eats the rice.','ماذا أكل رامي؟','What did Rami eat?'],['jana','cheese','جنى تقضم الجبن.','Jana nibbles the cheese.','ماذا أكلت جنى؟','What did Jana eat?'],['basem','pizza','باسم يمضغ البيتزا.','Basem chews the pizza.','ماذا أكل باسم؟','What did Basem eat?'],['salma','salad','سلمى تتذوّق السلطة.','Salma tastes the salad.','ماذا أكلت سلمى؟','What did Salma eat?'],['mousa','banana','موسى يقشّر الموزة.','Mousa peels the banana.','ماذا أكل موسى؟','What did Mousa eat?'],['karim','cake','كريم يقسم الكعكة.','Karim shares the cake.','ماذا أكل كريم؟','What did Karim eat?']];
BOOK.forEach(([w,,a,e])=>add('page.'+w,a,e,'Food book · page'));
BOOK.forEach(([w,,,,a,e])=>add('ate.'+w,a,e,'Food book · L3'));
add('q.picture','أين الصورة؟','Where is the picture?','Food book · L1–L2');
window.MY_FOOD={sounds,foods:F,utensils:U,meals:M,people:W,l1:L1,l2:L2,l3:L3,e1:E1,e2:E2,e3:E3.map(x=>x.slice(0,3)),p1:P1,p2:P2,p3:P3,book:BOOK.map(x=>x.slice(0,2)),names:{rami:['رامي','Rami'],jana:['جنى','Jana'],basem:['باسم','Basem'],salma:['سلمى','Salma'],mousa:['موسى','Mousa'],karim:['كريم','Karim']},
 stations:[{id:'like',title:'أحبّ ولا أحبّ',titleEn:'I like it',icon:'like'},{id:'meal',title:'ماذا ستأكل؟',titleEn:'What will you eat?',icon:'meal'},{id:'plate',title:'نحضّر الطبق',titleEn:'Make a plate',icon:'dish'},{id:'book',title:'كتاب الطعام',titleEn:'The food book',icon:'book'}]};
})();
