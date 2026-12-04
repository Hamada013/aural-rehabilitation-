'use strict';
/* Lesson 24 · الأشكال والأعداد — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 21 Shapes & Numbers); words, rounds, the counting rhyme and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const NU=['','واحد','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثني عشر'],NE=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
// the counting rhyme: the two numbers, the thing that rhymes, English
const RH={eye:[1,2,'عين','an eye looks at you'],hat:[3,4,'قبّعة','a hat on the floor'],cat:[5,6,'قطّة','a cat that does tricks'],pomegranate:[7,8,'رمّانة','a pomegranate on my plate'],tree:[9,10,'شجرة','a tree, count again']},ART={eye:'an',hat:'a',cat:'a',pomegranate:'a',tree:'a'};
const C={red:['حمراء','red'],blue:['زرقاء','blue'],yellow:['صفراء','yellow'],green:['خضراء','green'],orange:['برتقالية','orange']};
// counted things: two, the plural after 3–10, English plural
const CT={fish:['سمكتان','سمكات','fish'],car:['سيارتان','سيارات','cars'],flower:['زهرتان','زهرات','flowers'],star:['نجمتان','نجمات','stars'],ball:['كرتان','كرات','balls']},NF=['','','','ثلاث','أربع','خمس','ست'];
const HR=['','الواحدة','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة'];
const DY={wake:['نستيقظ','We wake up'],eat:['نأكل','We eat'],play:['نلعب','We play'],read:['نقرأ','We read'],sleep:['ننام','We sleep']};
const SP={circle:['الدائرة','the circle','دائرة','a circle'],square:['المربّع','the square','مربّعاً','a square'],triangle:['المثلّث','the triangle','مثلّثاً','a triangle'],rectangle:['المستطيل','the rectangle','مستطيلاً','a rectangle']};
const OB={ball:['الكرة','the ball','circle'],button:['الزرّ','the button','circle'],gift:['الهدية','the present','square'],window:['النافذة','the window','square'],pizza:['البيتزا','the pizza','triangle'],tent:['الخيمة','the tent','triangle'],phone:['الهاتف','the phone','rectangle'],door:['الباب','the door','rectangle']};
add('welcome','أهلاً! اليوم سنلعب بالأشكال والأعداد.','Hello! Today we’ll play with shapes and numbers.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.song','هيا نغنّي ونعدّ.','Let’s sing and count.','Counting song · intro');add('intro.cards','كم عندي؟ هيا نعدّ.','How many do I have? Let’s count.','Number cards · intro');add('intro.clock','كم الساعة الآن؟','What time is it?','The clock · intro');add('intro.sort','حولنا أشكال كثيرة.','There are many shapes around us.','Shapes around me · intro');
// station 1 · the counting song (our own rhyme)
const A1=['eye','hat','cat','pomegranate','tree'],A2=[['eye','blue'],['hat','red'],['cat','orange'],['pomegranate','yellow'],['tree','green']],A3=[[10,9,8],[7,6,5],[5,4,3],[8,7,6],[3,2,1]];
const cap=s=>s[0].toUpperCase()+s.slice(1),two=x=>`${NU[RH[x][0]]}، ${NU[RH[x][1]]}`,twoE=x=>`${cap(NE[RH[x][0]])}, ${NE[RH[x][1]]}`;
A1.forEach(x=>add('sing.'+x,`${two(x)}… ${RH[x][2]}!`,`${twoE(x)}… ${RH[x][3]}!`,'Counting song · L1 (sing it)'));
A2.forEach(([x,c])=>add(`sing2.${x}.${c}`,`${two(x)}… ${RH[x][2]} ${C[c][0]}!`,`${twoE(x)}… ${c==='orange'?'an':'a'} ${C[c][1]} ${x}!`,'Counting song · L2 (thing + colour)'));
A3.forEach(x=>add('back.'+x.join('.'),`نعدّ إلى الوراء: ${x.map(n=>NU[n]).join('، ')}.`,`Count back: ${x.map(n=>NE[n]).join(', ')}.`,'Counting song · L3 (three numbers)'));
add('go','انطلق الصاروخ! فووو!','Blast off! Whoosh!','Counting song · the end of L3');add('clap','عدّنا جميل!','What lovely counting!','Counting song · the end of L1 and L2');
// station 2 · number cards
const B1=[1,2,3,4,5,6],B2=[[3,'fish'],[2,'car'],[5,'flower'],[4,'star'],[6,'ball'],[3,'car']],B3=[6,3,8,10,4];
B1.forEach(n=>add('have.'+n,`عندي… ${NU[n]}.`,`I have… ${NE[n]}.`,'Number cards · L1'));
B2.forEach(([n,x])=>add(`have2.${n}.${x}`,`عندي ${n===2?CT[x][0]:`${NF[n]} ${CT[x][1]}`}.`,`I have ${NE[n]} ${CT[x][2]}.`,'Number cards · L2 (number + thing)'));
B3.forEach(n=>add('between.'+n,`عددي أكبر من ${NU[n-1]} وأصغر من ${NU[n+1]}.`,`My number is more than ${NE[n-1]} and less than ${NE[n+1]}.`,'Number cards · L3 (more than… less than…)'));
add('fit','القطعتان مناسبتان!','The two pieces fit!','Number cards · after each');
// station 3 · the clock
const K1=[3,6,9,12,1,7],K2=[['wake',7],['eat',2],['play',5],['read',6],['sleep',9]],K3=[['wake',6],['eat',1],['play',4],['read',7],['sleep',8]];
K1.forEach(h=>add('time.'+h,`الساعة… ${HR[h]}.`,`It’s… ${NE[h]} o’clock.`,'The clock · L1'));
K2.forEach(([d,h])=>add(`time2.${d}.${h}`,`${DY[d][0]} الساعة ${HR[h]}.`,`${DY[d][1]} at ${NE[h]} o’clock.`,'The clock · L2 (what we do + hour)'));
K3.forEach(([d,h])=>add(`time3.${d}.${h}`,`${DY[d][0]} الساعة ${HR[h]} والنصف.`,`${DY[d][1]} at half past ${NE[h]}.`,'The clock · L3 (what we do + hour + half)'));
add('tick','تك تك تك! نعم.','Tick tock! Yes.','The clock · after each');
// station 4 · shapes around me
const S1=['circle','triangle','square','rectangle'],S2=[['circle','square'],['triangle','rectangle'],['square','triangle'],['rectangle','circle'],['circle','triangle'],['square','rectangle']];
S1.forEach(x=>add('like.'+x,`أريد شيئاً مثل… ${SP[x][0]}.`,`I want something like… ${SP[x][1]}.`,'Shapes around me · L1'));
S2.forEach(([a,b])=>add(`like2.${a}.${b}`,`أريد شيئاً مثل ${SP[a][0]} وشيئاً مثل ${SP[b][0]}.`,`I want something like ${SP[a][1]} and something like ${SP[b][1]}.`,'Shapes around me · L2 (two shapes)'));
S1.forEach(x=>{const o=S1.filter(y=>y!==x);add('not.'+x,`شكله ليس ${SP[o[0]][2]}، ولا ${SP[o[1]][2]}، ولا ${SP[o[2]][2]}. ما هو؟`,`It’s not ${SP[o[0]][3]}, nor ${SP[o[1]][3]}, nor ${SP[o[2]][3]}. What is it?`,'Shapes around me · L3 (not… nor… nor…)');});
add('same','نعم، الشكل نفسه!','Yes, the same shape!','Shapes around me · after each');
window.MY_SHAPES={sounds,numbers:NU,numbersEn:NE,rhymes:RH,colours:C,counted:CT,fem:NF,hours:HR,day:DY,shapes:SP,things:OB,a1:A1,a2:A2,a3:A3,b1:B1,b2:B2,b3:B3,k1:K1,k2:K2,k3:K3,s1:S1,s2:S2,
 stations:[{id:'song',title:'أغنية العدّ',titleEn:'Counting song',icon:'song24'},{id:'cards',title:'بطاقات الأعداد',titleEn:'Number cards',icon:'num24'},{id:'clock',title:'الساعة',titleEn:'The clock',icon:'clock24'},{id:'sort',title:'أشكال حولي',titleEn:'Shapes around me',icon:'sort24'}]};
})();
