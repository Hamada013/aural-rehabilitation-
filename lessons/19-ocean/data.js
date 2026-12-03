'use strict';
/* Lesson 19 · البحر — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 16 The Ocean); words, rounds, the fishing song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const A={fish:['السمكة','the fish','f'],crab:['السلطعون','the crab','m'],dolphin:['الدلفين','the dolphin','m'],jelly:['قنديل البحر','the jellyfish','m'],octopus:['الأخطبوط','the octopus','m'],seahorse:['حصان البحر','the seahorse','m'],seal:['الفقمة','the seal','f'],turtle:['السلحفاة','the turtle','f'],shark:['القرش','the shark','m'],star:['نجمة البحر','the starfish','f'],whale:['الحوت','the whale','m']};
const SIZE=['star','turtle','seal','dolphin','shark','whale'],Z={big:['الكبير','الكبيرة','big'],small:['الصغير','الصغيرة','small']},Q={above:['فوق','above'],below:['تحت','below']};
const O1={day:['النهار','day'],night:['الليل','night'],hot:['شيئاً حارّاً','something hot'],cold:['شيئاً بارداً','something cold'],heavy:['شيئاً ثقيلاً','something heavy'],light:['شيئاً خفيفاً','something light']},OPP={day:'night',night:'day',hot:'cold',cold:'hot',heavy:'light',light:'heavy'};
// thing: name, English, its two looks [masculine or feminine form, English]
const T={door:['الباب','the door',{open:['المفتوح','open'],closed:['المغلق','closed']}],box:['الصندوق','the box',{open:['المفتوح','open'],closed:['المغلق','closed']}],cup:['الكأس','the glass',{full:['المليئة','full'],empty:['الفارغة','empty']}],basket:['السلّة','the basket',{full:['المليئة','full'],empty:['الفارغة','empty']}],shirt:['القميص','the shirt',{clean:['النظيف','clean'],dirty:['الوسخ','dirty']}],shoe:['الحذاء','the shoe',{clean:['النظيف','clean'],dirty:['الوسخ','dirty']}]},MATE={door:'box',box:'door',cup:'basket',basket:'cup',shirt:'shoe',shoe:'shirt'},NEAR={hot:['day'],day:['hot'],cold:['night'],night:['cold'],heavy:['cold','hot'],light:['cold','hot']},LOOK={open:'closed',closed:'open',full:'empty',empty:'full',clean:'dirty',dirty:'clean'};
const N=['','سمكة واحدة','سمكتان','ثلاث سمكات','أربع سمكات','خمس سمكات'],NE=['','one','two','three','four','five'],C={red:['حمراء','حمراوان','red'],blue:['زرقاء','زرقاوان','blue'],yellow:['صفراء','صفراوان','yellow'],green:['خضراء','خضراوان','green']};
const E={catch:['اصطاد سامي سمكة','Sami caught a fish'],bite:['عضّت السمكة إصبعه','the fish bit his finger'],cry:['بكى سامي','Sami cried'],free:['أعادها إلى البحر','he let it go'],heal:['وضع لاصقة','he put on a plaster'],wait:['انتظر سامي','Sami waited']};
add('welcome','أهلاً! اليوم سنذهب إلى البحر.','Hello! Today we’re going to the sea.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.sea','هيا نصنع صورة تحت الماء.','Let’s make an underwater picture.','Under water · intro');add('intro.size','من الأصغر؟ ومن الأكبر؟','Who is smaller? Who is bigger?','Big and small · intro');add('intro.fish','هيا نصطد بالصنّارة.','Let’s go fishing.','Fishing · intro');add('intro.song','هيا نغنّي أغنية السمكة.','Let’s sing the fish song.','Fish song · intro');
// station 1 · under water
const P1=['crab','dolphin','jelly','octopus','seahorse','shark'],P2=[['fish','crab'],['dolphin','turtle'],['shark','star'],['whale','jelly'],['seal','octopus'],['seahorse','turtle']],P3=[['jelly','above','whale'],['star','below','octopus'],['fish','above','turtle'],['crab','below','shark'],['dolphin','above','seal'],['turtle','below','whale']];
P1.forEach(a=>add('put.'+a,`ضع في البحر… ${A[a][0]}.`,`Put in the sea… ${A[a][1]}.`,'Under water · L1'));
P2.forEach(([a,b])=>add(`put2.${a}.${b}`,`ضع ${A[a][0]} و${A[b][0]}.`,`Put ${A[a][1]} and ${A[b][1]}.`,'Under water · L2'));
P3.forEach(([a,q,b])=>add(`put3.${a}.${q}.${b}`,`ضع ${A[a][0]} ${Q[q][0]} ${A[b][0]}.`,`Put ${A[a][1]} ${Q[q][1]} ${A[b][1]}.`,'Under water · L3'));
add('sea','ما أجمل البحر!','What a lovely sea!','Under water · after each picture');
// station 2 · big and small
const S1=[['turtle','small'],['dolphin','big'],['seal','small'],['shark','big'],['star','small'],['whale','big']],S2=[['bigger','dolphin'],['smaller','seal'],['bigger','seal'],['smaller','shark'],['bigger','turtle'],['smaller','dolphin']],S3=[['star','seal'],['turtle','dolphin'],['seal','shark'],['dolphin','whale'],['star','whale']];
S1.forEach(([a,z])=>add(`size.${a}.${z}`,`أين ${A[a][0]}… ${Z[z][A[a][2]==='f'?1:0]}؟`,`Where is ${A[a][1]}… the ${Z[z][2]} one?`,'Big and small · L1'));
S2.forEach(([c,a])=>add(`cmp.${c}.${a}`,`أريد حيواناً ${c==='bigger'?'أكبر':'أصغر'} من ${A[a][0]}.`,`I want an animal ${c} than ${A[a][1]}.`,'Big and small · L2'));
S3.forEach(([a,b])=>add(`mid.${a}.${b}`,`أريد حيواناً أكبر من ${A[a][0]} وأصغر من ${A[b][0]}.`,`I want an animal bigger than ${A[a][1]} and smaller than ${A[b][1]}.`,'Big and small · L3'));
add('yes','نعم، هذا هو!','Yes, that’s the one!','Big and small · after each');
// station 3 · fishing for opposites
const F1=['day','cold','heavy','night','light','hot'],F2=[['door','open'],['cup','empty'],['shirt','dirty'],['box','closed'],['basket','full'],['shoe','clean']],F3=[['door','open','box','closed'],['cup','full','basket','empty'],['shirt','clean','shoe','dirty'],['box','open','door','closed'],['basket','full','cup','empty']];
const thing=(t,l)=>`${T[t][0]} ${T[t][2][l][0]}`,thingE=(t,l)=>`the ${T[t][2][l][1]} ${T[t][1].replace('the ','')}`;
F1.forEach(x=>add('op.'+x,`اصطد… ${O1[x][0]}.`,`Catch… ${O1[x][1]}.`,'Fishing · L1'));
F2.forEach(([t,l])=>add(`op2.${t}.${l}`,`اصطد ${thing(t,l)}.`,`Catch ${thingE(t,l)}.`,'Fishing · L2'));
F3.forEach(([a,x,b,y])=>add(`op3.${a}.${x}.${b}.${y}`,`اصطد ${thing(a,x)} و${thing(b,y)}.`,`Catch ${thingE(a,x)} and ${thingE(b,y)}.`,'Fishing · L3 (two described pictures)'));
add('caught','اصطدنا!','We caught it!','Fishing · after each');
// station 4 · the fish song (our own)
const G1=[1,2,3,4,5],G2=[[2,'red'],[3,'blue'],[4,'yellow'],[2,'green'],[5,'red'],[3,'yellow']],G3=[['wait','catch','free'],['catch','bite','cry'],['bite','free','heal'],['bite','cry','heal'],['wait','catch','bite']];
G1.forEach(n=>add('sing.'+n,`في البحر الأزرق الجميل… ${N[n]}!`,`In the lovely blue sea… ${NE[n]} fish!`,'Fish song · L1 (sing it)'));
G2.forEach(([n,c])=>add(`sing2.${n}.${c}`,`في البحر ${N[n]} ${C[c][n===2?1:0]}.`,`In the sea there are ${NE[n]} ${C[c][2]} fish.`,'Fish song · L2'));
G3.forEach(x=>add('tell.'+x.join('.'),`أولاً ${E[x[0]][0]}، ثم ${E[x[1]][0]}، وفي النهاية ${E[x[2]][0]}.`,`First ${E[x[0]][1]}, then ${E[x[1]][1]}, and last ${E[x[2]][1]}.`,'Fish song · L3'));
add('swim','اسبح اسبح يا سمك، إلى أمك وأهلك!','Swim, swim, little fish, home to your family!','Fish song · the end (sing it)');add('kind','مسكين سامي! سلامتك.','Poor Sami! Get well soon.','Fish song · L3 after the bite or the tears');
window.MY_OCEAN={sounds,animals:A,order:SIZE,sizes:Z,preps:Q,op1:O1,opp:OPP,near:NEAR,things:T,mate:MATE,other:LOOK,colours:C,counts:N,events:E,p1:P1,p2:P2,p3:P3,s1:S1,s2:S2,s3:S3,f1:F1,f2:F2,f3:F3,g1:G1,g2:G2,g3:G3,
 stations:[{id:'sea',title:'تحت الماء',titleEn:'Under water',icon:'sea19'},{id:'size',title:'كبير وصغير',titleEn:'Big and small',icon:'size19'},{id:'fish',title:'صيد الأضداد',titleEn:'Fishing for opposites',icon:'rod19'},{id:'song',title:'أغنية السمكة',titleEn:'The fish song',icon:'book'}]};
})();
