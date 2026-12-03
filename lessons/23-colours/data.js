'use strict';
/* Lesson 23 · الألوان — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 20 Colours); words, rounds, the rhyme and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// thing: name, English, m/f
const T={balloon:['البالون','the balloon','m'],car:['السيارة','the car','f'],fish:['السمكة','the fish','f'],cup:['الفنجان','the cup','m'],star:['النجمة','the star','f'],flower:['الزهرة','the flower','f']};
// colour: with «the» m, f; without, f and two f; English
const C={red:['الأحمر','الحمراء','حمراء','حمراوان','red'],orange:['البرتقالي','البرتقالية','برتقالية','برتقاليتان','orange'],yellow:['الأصفر','الصفراء','صفراء','صفراوان','yellow'],green:['الأخضر','الخضراء','خضراء','خضراوان','green'],blue:['الأزرق','الزرقاء','زرقاء','زرقاوان','blue'],violet:['البنفسجي','البنفسجية','بنفسجية','بنفسجيتان','purple']};
const Z={big:['الكبير','الكبيرة','big'],small:['الصغير','الصغيرة','small']};
// animal: name, English, then each action in its gender
const A={cat:['القطّة','the cat','f'],dog:['الكلب','the dog','m'],rabbit:['الأرنب','the rabbit','m'],mouse:['الفأر','the mouse','m']};
const V={sleep:['ينام','تنام','is sleeping'],eat:['يأكل','تأكل','is eating'],jump:['يقفز','تقفز','is jumping'],cry:['يبكي','تبكي','is crying']};
const PL={garden:['في الحديقة','in the garden'],kitchen:['في المطبخ','in the kitchen'],room:['في غرفة النوم','in the bedroom']};
// food: one, two, three, four, English plural and one
const F={apple:['تفاحة','تفاحتان','ثلاث تفاحات','أربع تفاحات','apples','an apple'],carrot:['جزرة','جزرتان','ثلاث جزرات','أربع جزرات','carrots','a carrot'],banana:['موزة','موزتان','ثلاث موزات','أربع موزات','bananas','a banana'],cucumber:['خيارة','خيارتان','ثلاث خيارات','أربع خيارات','cucumbers','a cucumber'],grape:['عنقود عنب','عنقودا عنب','ثلاثة عناقيد عنب','أربعة عناقيد عنب','bunches of grapes','a bunch of grapes'],pear:['إجّاصة','إجّاصتان','ثلاث إجّاصات','أربع إجّاصات','pears','a pear']},NE={2:'two',3:'three',4:'four'};
add('welcome','أهلاً! اليوم سنلعب بالألوان.','Hello! Today we’ll play with colours.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.bingo','هيا نضع قوس قزح على الصور.','Let’s put rainbows on the pictures.','Colour cards · intro');add('intro.bow','هيا نصنع قوس قزح.','Let’s make a rainbow.','Make a rainbow · intro');add('intro.say','من؟ وماذا يفعل؟ وأين؟','Who? Doing what? And where?','Colourful sentences · intro');add('intro.eat','هيا نأكل ألوان قوس قزح.','Let’s eat the colours of the rainbow.','Eat a rainbow · intro');
// station 1 · colour cards
const B1=['balloon','car','fish','cup','star','flower'],B2=[['red','car'],['blue','balloon'],['yellow','cup'],['green','star'],['violet','flower'],['orange','fish']],B3=[['big','blue','star'],['small','red','balloon'],['big','green','cup'],['small','yellow','car'],['big','violet','fish']];
const g=x=>T[x][2]==='f'?1:0;
B1.forEach(x=>add('find.'+x,`أين… ${T[x][0]}؟`,`Where is… ${T[x][1]}?`,'Colour cards · L1'));
B2.forEach(([c,x])=>add(`find2.${c}.${x}`,`أين ${T[x][0]} ${C[c][g(x)]}؟`,`Where is the ${C[c][4]} ${T[x][1].slice(4)}?`,'Colour cards · L2'));
B3.forEach(([z,c,x])=>add(`find3.${z}.${c}.${x}`,`أين ${T[x][0]} ${C[c][g(x)]} ${Z[z][g(x)]}؟`,`Where is the ${Z[z][2]} ${C[c][4]} ${T[x][1].slice(4)}?`,'Colour cards · L3 (size + colour + thing)'));
add('bingo','لوتو!','Bingo!','Colour cards · when the card is full, and after each round of L2 and L3');
// station 2 · make a rainbow
const R1=['red','blue','yellow','green','orange','violet'],R2=[['red','blue'],['green','yellow'],['violet','orange'],['yellow','red'],['blue','violet'],['orange','green']],R3=[['red','orange','yellow'],['blue','green','red'],['violet','yellow','blue'],['green','red','orange'],['yellow','blue','violet']];
R1.forEach(c=>add('strip.'+c,`نلصق اللون… ${C[c][0]}.`,`We stick on… ${C[c][4]}.`,'Make a rainbow · L1'));
R2.forEach(([a,b])=>add(`strip2.${a}.${b}`,`أولاً ${C[a][0]}، وثانياً ${C[b][0]}.`,`First ${C[a][4]}, second ${C[b][4]}.`,'Make a rainbow · L2 (first, second)'));
R3.forEach(([a,b,c])=>add(`strip3.${a}.${b}.${c}`,`نلصق ${C[b][0]} بعد ${C[a][0]} وقبل ${C[c][0]}.`,`We stick on ${C[b][4]} after ${C[a][4]} and before ${C[c][4]}.`,'Make a rainbow · L3 (after and before)'));
add('sky','قوس قزح في السماء، ألوانه حلوة وفيها ضياء!','A rainbow up in the sky, its colours shining bright and high!','Make a rainbow · the end (sing it)');
// station 3 · colourful sentences
const S1=[['cat','sleep'],['dog','eat'],['rabbit','jump'],['mouse','cry'],['dog','sleep'],['cat','jump']],S2=[['rabbit','sleep'],['cat','eat'],['dog','jump'],['mouse','sleep'],['cat','cry'],['rabbit','eat']],S3=[['dog','eat','kitchen'],['cat','sleep','garden'],['rabbit','jump','room'],['mouse','cry','kitchen'],['cat','jump','garden']];
const verb=(a,v)=>V[v][A[a][2]==='f'?1:0];
S1.forEach(([a,v])=>add(`doing.${a}.${v}`,`${A[a][0]}… ${verb(a,v)}.`,`${A[a][1][0].toUpperCase()+A[a][1].slice(1)}… ${V[v][2]}.`,'Colourful sentences · L1 (listen for the doing word)'));
S2.forEach(([a,v])=>add(`doing2.${a}.${v}`,`${A[a][0]} ${verb(a,v)}.`,`${A[a][1][0].toUpperCase()+A[a][1].slice(1)} ${V[v][2]}.`,'Colourful sentences · L2 (who + doing what)'));
S3.forEach(([a,v,q])=>add(`doing3.${a}.${v}.${q}`,`${A[a][0]} ${verb(a,v)} ${PL[q][0]}.`,`${A[a][1][0].toUpperCase()+A[a][1].slice(1)} ${V[v][2]} ${PL[q][1]}.`,'Colourful sentences · L3 (who + doing what + where)'));
add('nice','جملة جميلة!','What a nice sentence!','Colourful sentences · after each');add('sad','يا للحزن! هيا نساعد.','How sad! Let’s help.','Colourful sentences · after a crying picture');
// station 4 · eat a rainbow
const E1=['apple','carrot','banana','cucumber','grape','pear'],E2=[[3,'apple'],[2,'carrot'],[4,'banana'],[2,'cucumber'],[3,'pear'],[4,'carrot']],E3=[[3,'red','apple'],[2,'yellow','pear'],[4,'green','apple'],[2,'green','pear'],[3,'yellow','apple']];
E1.forEach(x=>add('bite.'+x,`في صحني… ${F[x][0]}!`,`On my plate there is… ${F[x][5]}!`,'Eat a rainbow · L1'));
E2.forEach(([n,x])=>add(`bite2.${n}.${x}`,`في صحني ${F[x][n-1]}.`,`On my plate there are ${NE[n]} ${F[x][4]}.`,'Eat a rainbow · L2 (number + food)'));
E3.forEach(([n,c,x])=>add(`bite3.${n}.${c}.${x}`,`في صحني ${F[x][n-1]} ${C[c][n===2?3:2]}.`,`On my plate there are ${NE[n]} ${C[c][4]} ${F[x][4]}.`,'Eat a rainbow · L3 (number + food + colour)'));
add('yum','لذيذ! أكلنا ألوان قوس قزح.','Yummy! We ate the colours of the rainbow.','Eat a rainbow · the end');
window.MY_COLOURS={sounds,things:T,colours:C,sizes:Z,animals:A,verbs:V,places:PL,foods:F,b1:B1,b2:B2,b3:B3,r1:R1,r2:R2,r3:R3,s1:S1,s2:S2,s3:S3,e1:E1,e2:E2,e3:E3,
 stations:[{id:'bingo',title:'لوتو الألوان',titleEn:'Colour cards',icon:'bingo23'},{id:'bow',title:'نصنع قوس قزح',titleEn:'Make a rainbow',icon:'bow23'},{id:'say',title:'جمل ملوّنة',titleEn:'Colourful sentences',icon:'say23'},{id:'eat',title:'نأكل قوس قزح',titleEn:'Eat a rainbow',icon:'book'}]};
})();
