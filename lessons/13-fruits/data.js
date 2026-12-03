'use strict';
/* Lesson 13 · فواكه وخضار — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 10 Fruits and Vegetables); words, rounds, song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// [one, English, 'f' fruit / 'v' vegetable, many, English many]
const X={apple:['التفاحة','the apple','f','تفاح','apples'],banana:['الموزة','the banana','f'],orange:['البرتقالة','the orange','f','برتقال','oranges'],grapes:['العنب','the grapes','f'],strawberry:['الفراولة','the strawberry','f'],pear:['الإجاصة','the pear','f'],lemon:['الليمونة','the lemon','f','ليمون','lemons'],watermelon:['البطيخة','the watermelon','f'],carrot:['الجزرة','the carrot','v'],corn:['الذرة','the corn','v'],potato:['البطاطا','the potato','v','بطاطا','potatoes'],onion:['البصلة','the onion','v','بصل','onions'],cucumber:['الخيارة','the cucumber','v'],peas:['البازلاء','the peas','v'],tomato:['البندورة','the tomato','v']};
const C={red:['الأحمر','red'],yellow:['الأصفر','yellow'],green:['الأخضر','green'],orange:['البرتقالي','orange'],purple:['البنفسجي','purple']};
const K={bag:['كيس','a bag'],box:['صندوق','a box'],basket:['سلّة','a basket']};
add('welcome','أهلاً! اليوم سنلعب مع الفواكه والخضار.','Hello! Today we’ll play with fruit and vegetables.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.pick','هيا نساعد المزارع في القطاف.','Let’s help the farmer with the harvest.','Harvest · intro');add('intro.soup','هيا نطبخ حساء الخضار.','Let’s cook vegetable soup.','Soup · intro');add('intro.shop','هيا نذهب إلى السوق.','Let’s go to the market.','Shopping · intro');add('intro.bowl','هيا نلوّن الفواكه.','Let’s colour the fruit.','Colouring · intro');
// station 1 · the harvest
const H1=['apple','carrot','grapes','cucumber','strawberry','potato'],H2=[['apple','corn'],['carrot','banana'],['onion','peas'],['grapes','pear'],['cucumber','lemon'],['potato','orange']],H3=[['apple','corn','potato'],['banana','carrot','peas'],['strawberry','pear','onion'],['cucumber','lemon','grapes'],['orange','watermelon','carrot']];
H1.forEach(x=>add('pick.'+x,`اقطف… ${X[x][0]}.`,`Pick… ${X[x][1]}.`,'Harvest · L1'));
add('is.f','هذه من… الفواكه.','This is one of the… fruits.','Harvest · L1');add('is.v','هذه من… الخضار.','This is one of the… vegetables.','Harvest · L1');
H2.forEach(([a,b])=>add(`pick2.${a}.${b}`,`اقطف ${X[a][0]} و${X[b][0]}.`,`Pick ${X[a][1]} and ${X[b][1]}.`,'Harvest · L2'));
H3.forEach(([a,b,c])=>add(`pick3.${a}.${b}.${c}`,`اقطف ${X[a][0]} و${X[b][0]} و${X[c][0]}.`,`Pick ${X[a][1]}, ${X[b][1]} and ${X[c][1]}.`,'Harvest · L3'));
// station 2 · vegetable soup
const S1=['carrot','onion','peas','tomato','potato'],S2=[['in','carrot'],['out','onion'],['in','potato'],['out','carrot'],['out','peas'],['in','tomato']],S3=[['carrot','onion','peas'],['tomato','potato','carrot'],['onion','tomato','potato'],['peas','carrot','tomato'],['potato','peas','onion']];
S1.forEach(x=>add('in.'+x,`ضع في القدر… ${X[x][0]}.`,`Put in the pot… ${X[x][1]}.`,'Soup · L1'));
S2.forEach(([m,x])=>add(`${m}2.${x}`,m==='in'?`أدخِل ${X[x][0]} إلى القدر.`:`أخرِج ${X[x][0]} من القدر.`,m==='in'?`Put ${X[x][1]} in the pot.`:`Take ${X[x][1]} out of the pot.`,'Soup · L2'));
S3.forEach(([a,b,c])=>add(`seq.${a}.${b}.${c}`,`أولاً ${X[a][0]}، ثم ${X[b][0]}، وفي النهاية ${X[c][0]}.`,`First ${X[a][1]}, then ${X[b][1]}, and last ${X[c][1]}.`,'Soup · L3'));
add('stir','نحرّك ونحرّك، ما أطيب الحساء!','Stir it, stir it, what a tasty soup!','Soup · after each (sing it)');
// station 3 · I went shopping
const G1=[['grapes','عنقود','a bunch of','عنب','grapes'],['watermelon','شريحة','a slice of','بطيخ','watermelon'],['corn','كوز','a cob of','ذرة','corn'],['peas','قرن','a pod of','بازلاء','peas'],['onion','رأس','a whole','بصل','onion'],['carrot','حبّة','one','جزر','carrot']];
const G2=[['bag','potato'],['box','apple'],['basket','lemon'],['bag','orange'],['box','onion'],['basket','apple']],G3=[['apple','carrot','grapes'],['corn','banana','onion'],['cucumber','pear','watermelon'],['peas','orange','strawberry'],['potato','lemon','apple']];
G1.forEach(([x,a,e,n,ne])=>add('buy.'+x,`اشتريت ${a}… ${n}.`,`I bought ${e}… ${ne}.`,'Shopping · L1'));
G2.forEach(([k,x])=>add(`buy2.${k}.${x}`,`اشتريت ${K[k][0]} ${X[x][3]}.`,`I bought ${K[k][1]} of ${X[x][4]}.`,'Shopping · L2'));
G3.forEach(([a,b,c])=>add(`buy3.${a}.${b}.${c}`,`ذهبت إلى السوق واشتريت ${X[a][0]} و${X[b][0]} و${X[c][0]}.`,`I went shopping and I bought ${X[a][1]}, ${X[b][1]} and ${X[c][1]}.`,'Shopping · L3 (the shop opens after the line)'));
add('home','ملأنا السلّة!','The basket is full!','Shopping · after each');
// station 4 · colour the fruit
const FR=['apple','banana','orange','grapes','strawberry','lemon'],O={apple:'red',banana:'yellow',orange:'orange',grapes:'purple',strawberry:'red',lemon:'yellow'};
const B2=[['apple','green'],['banana','purple'],['grapes','red'],['strawberry','orange'],['lemon','green'],['orange','yellow']];
const B3=[['grapes','تنمو في عناقيد، وهي حبّات صغيرة، ولونها بنفسجي.','They grow in bunches, they are little balls, and they are purple.'],['banana','طويلة، ونقشّرها بأيدينا، ولونها أصفر.','It is long, we peel it with our hands, and it is yellow.'],['strawberry','صغيرة، وعليها بذور كثيرة، ولونها أحمر.','It is small, it has many seeds on it, and it is red.'],['lemon','طعمها حامض، ونعصرها على السلطة، ولونها أصفر.','It tastes sour, we squeeze it on salad, and it is yellow.'],['apple','مدوّرة، وتنمو على الشجرة، ولونها أحمر.','It is round, it grows on a tree, and it is red.']];
FR.forEach(x=>add('fruit.'+x,`سنلوّن… ${X[x][0]}.`,`Let’s colour… ${X[x][1]}.`,'Colouring · L1'));
Object.keys(C).forEach(c=>add('with.'+c,`باللون… ${C[c][0]}.`,`Colour it… ${C[c][1]}.`,'Colouring · L1'));
B2.forEach(([x,c])=>add(`col.${x}.${c}`,`لوّن ${X[x][0]} باللون ${C[c][0]}.`,`Colour ${X[x][1]} ${C[c][1]}.`,'Colouring · L2'));
B3.forEach(([x,a,e])=>add('clue.'+x,a,e,'Colouring · L3'));
add('q.colour','ما لونها؟','What colour is it?','Colouring · L3');add('lovely','ما أجمل الألوان!','What lovely colours!','Colouring · the end');
window.MY_FRUITS={sounds,items:X,colours:C,packs:K,own:O,h1:H1,h2:H2,h3:H3,s1:S1,s2:S2,s3:S3,g1:G1.map(x=>x[0]),g2:G2,g3:G3,fruit:FR,b2:B2,b3:B3.map(x=>x[0]),
 stations:[{id:'pick',title:'القطاف',titleEn:'The harvest',icon:'crate'},{id:'soup',title:'حساء الخضار',titleEn:'Vegetable soup',icon:'pot'},{id:'shop',title:'ذهبت إلى السوق',titleEn:'I went shopping',icon:'shop'},{id:'bowl',title:'نلوّن الفواكه',titleEn:'Colour the fruit',icon:'crayon'}]};
})();
