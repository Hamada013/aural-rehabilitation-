'use strict';
/* Lesson 14 · حديقة الحيوان — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 11 The Zoo); words, rounds, song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const A={lion:['الأسد','the lion'],elephant:['الفيل','the elephant'],giraffe:['الزرافة','the giraffe'],monkey:['القرد','the monkey'],bear:['الدبّ','the bear'],tiger:['النمر','the tiger'],zebra:['الحمار الوحشي','the zebra'],camel:['الجمل','the camel'],crocodile:['التمساح','the crocodile'],kangaroo:['الكنغر','the kangaroo'],rhino:['وحيد القرن','the rhino'],seal:['الفقمة','the seal'],flamingo:['الفلامنغو','the flamingo'],panda:['الباندا','the panda']};
const T={tree:['شجرة','tree'],ball:['كرة','ball'],shoe:['حذاء','shoe'],car:['سيارة','car']};
const S={circle:['الدائرة','the circle','f'],square:['المربّع','the square','m'],triangle:['المثلّث','the triangle','m'],star:['النجمة','the star','f']};
const C={red:['الأحمر','الحمراء','red'],blue:['الأزرق','الزرقاء','blue'],green:['الأخضر','الخضراء','green'],yellow:['الأصفر','الصفراء','yellow']};
const sc=(s,c)=>`${S[s][0]} ${C[c][S[s][2]==='f'?1:0]}`,scEn=(s,c)=>`the ${C[c][2]} ${s}`;
add('welcome','أهلاً! اليوم سنذهب إلى حديقة الحيوان.','Hello! Today we’re going to the zoo.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.map','هيا نصنع خريطة الحديقة.','Let’s make the zoo map.','Zoo map · intro');add('intro.song','هيا نغنّي أغنية الحديقة.','Let’s sing the zoo song.','Zoo song · intro');add('intro.find','هيا نبحث عن الحيوانات.','Let’s look for the animals.','Find it · intro');add('intro.clue','هيا نلعب بالبطاقات.','Let’s play with the cards.','Cards · intro');
// station 1 · the zoo map
const M1=[['bear','circle'],['camel','square'],['lion','star'],['seal','triangle'],['monkey','square'],['panda','circle']],M2=[['tiger','circle'],['elephant','square'],['zebra','star'],['giraffe','triangle'],['crocodile','circle'],['kangaroo','star']];
const M3=[['lion','circle','red'],['bear','square','blue'],['rhino','star','yellow'],['flamingo','triangle','green'],['camel','circle','blue'],['monkey','square','red']];
[...new Set(M1.map(x=>x[0]))].forEach(a=>add('have.'+a,`عندي… ${A[a][0]}.`,`I have… ${A[a][1]}.`,'Zoo map · L1'));
Object.keys(S).forEach(s=>add('in.'+s,`البيت في… ${S[s][0]}.`,`The home is… ${S[s][1]}.`,'Zoo map · L1'));
M2.forEach(([a,s])=>add(`put.${a}.${s}`,`ضع ${A[a][0]} في ${S[s][0]}.`,`Put ${A[a][1]} in ${S[s][1]}.`,'Zoo map · L2'));
M3.forEach(([a,s,c])=>add(`put3.${a}.${s}.${c}`,`ضع ${A[a][0]} في ${sc(s,c)}.`,`Put ${A[a][1]} in ${scEn(s,c)}.`,'Zoo map · L3'));
// station 2 · the zoo song (a book; our own words)
const SONG=[['monkey','القرد يتدلّى من الغصن ويضحك!','The monkey hangs from the branch and laughs!','من يتدلّى من الغصن؟','Who hangs from the branch?','من كان يتدلّى؟','Who was hanging?'],['elephant','الفيل يرشّ الماء بخرطومه!','The elephant sprays water with its trunk!','من يرشّ الماء بخرطومه؟','Who sprays water with its trunk?','من كان يرشّ الماء؟','Who was spraying water?'],['giraffe','الزرافة تمدّ رقبتها وتأكل الورق!','The giraffe stretches its neck and eats leaves!','من رقبته طويلة ويأكل ورق الشجر؟','Who has a long neck and eats leaves?','من كان يأكل الورق؟','Who was eating leaves?'],['seal','الفقمة تلعب بالكرة في الماء!','The seal plays ball in the water!','من يلعب بالكرة في الماء؟','Who plays ball in the water?','من كان يلعب بالكرة؟','Who was playing ball?'],['rhino','وحيد القرن غاضب وينفخ!','The rhino is angry and huffs!','من هو الغاضب الذي ينفخ؟','Who is angry and huffing?','من كان غاضباً؟','Who was angry?'],['kangaroo','الكنغر يقفز ويحمل صغيره!','The kangaroo jumps and carries its baby!','من يقفز ويحمل صغيره؟','Who jumps and carries its baby?','من كان يقفز؟','Who was jumping?']];
SONG.forEach(([a,t,e])=>add('sing.'+a,t,e,'Zoo song · verse (sing it)'));
add('refrain','هيا هيا إلى الحديقة، نرى الحيوانات يا رفاق!','Off we go to the zoo, friends, to see the animals!','Zoo song · refrain (sing it)');add('q.who','من رأينا؟','Who did we see?','Zoo song · L1');
SONG.forEach(([a,,,t,e])=>add('who.'+a,t,e,'Zoo song · L2'));
SONG.forEach(([a,,,,,t,e])=>add('was.'+a,t,e,'Zoo song · L3'));
// station 3 · find the animal
const F1=['tiger','elephant','camel','seal','kangaroo','lion'],F2=[['top','bear'],['bottom','zebra'],['top','crocodile'],['bottom','panda'],['top','flamingo'],['bottom','giraffe']],F3=[['lion','elephant','giraffe'],['monkey','bear','seal'],['camel','tiger','panda'],['zebra','crocodile','monkey'],['rhino','flamingo','lion']];
F1.forEach(a=>add('find.'+a,`ابحث عن… ${A[a][0]}.`,`Find… ${A[a][1]}.`,'Find it · L1'));
F2.forEach(([w,a])=>add(`at.${w}.${a}`,`أين ${A[a][0]} الذي في ${w==='top'?'الأعلى':'الأسفل'}؟`.replace('الزرافة الذي','الزرافة التي'),`Where is ${A[a][1]} at the ${w}?`,'Find it · L2'));
F3.forEach(([a,b,c])=>add(`go.${a}.${b}.${c}`,`زُر ${A[a][0]}، ثم ${A[b][0]}، ثم قِف عند ${A[c][0]}.`,`Visit ${A[a][1]}, then ${A[b][1]}, then stop at ${A[c][1]}.`,'Find it · L3'));
// station 4 · cards, then bingo clues
const C1=['giraffe','monkey','tiger','camel','bear','seal'],BOARD=['lion','elephant','giraffe','monkey','crocodile','kangaroo','rhino','seal','flamingo'];
const C2=[['kangaroo','حيوان يقفز وله جيب.','It jumps and it has a pouch.'],['giraffe','حيوان رقبته طويلة ويأكل ورق الشجر.','It has a long neck and it eats leaves.'],['monkey','حيوان يتسلّق ويحبّ الموز.','It climbs and it loves bananas.'],['seal','حيوان يسبح ويلعب بالكرة.','It swims and it plays ball.'],['crocodile','حيوان يسبح وأسنانه حادّة.','It swims and it has sharp teeth.'],['rhino','حيوان كبير وعلى أنفه قرن.','It is big and it has a horn on its nose.']];
const C3=[['elephant','كبير، ولونه رمادي، وله خرطوم.','It is big, it is grey, and it has a trunk.'],['rhino','كبير، ولونه رمادي، وليس له خرطوم.','It is big, it is grey, and it doesn’t have a trunk.'],['flamingo','له جناحان، ورجلاه طويلتان، ولونه وردي.','It has wings, it has long legs, and it is pink.'],['lion','يزأر، ويأكل اللحم، وحول رأسه شعر كثير.','It roars, it eats meat, and it has lots of hair round its head.'],['crocodile','يسبح، وفمه كبير، ولونه أخضر.','It swims, it has a big mouth, and it is green.'],['seal','تسبح، ولها شارب، وليس لها أسنان كبيرة.','It swims, it has whiskers, and it doesn’t have big teeth.']];
C1.forEach(a=>add('card.'+a,`أين بطاقة… ${A[a][0]}؟`,`Where is the card with… ${A[a][1]}?`,'Cards · L1'));
C2.forEach(([a,t,e])=>add('clue2.'+a,t,e,'Cards · L2'));C3.forEach(([a,t,e])=>add('clue3.'+a,t,e,'Cards · L3'));
add('ticket','خذ تذكرة!','Take a ticket!','Cards · after each clue');
window.MY_ZOO={sounds,animals:A,things:T,shapes:S,colours:C,m1:M1,m2:M2,m3:M3,song:SONG.map(x=>x[0]),f1:F1,f2:F2,f3:F3,c1:C1,c2:C2.map(x=>x[0]),c3:C3.map(x=>x[0]),board:BOARD,
 stations:[{id:'map',title:'خريطة الحديقة',titleEn:'The zoo map',icon:'map14'},{id:'song',title:'أغنية الحديقة',titleEn:'The zoo song',icon:'book'},{id:'find',title:'أين الحيوان؟',titleEn:'Find the animal',icon:'path'},{id:'clue',title:'البطاقات والألغاز',titleEn:'Cards and clues',icon:'cards'}]};
})();
