'use strict';
/* Lesson 22 · القبّعات والأحذية — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 19 Hats & Shoes); words, rounds, rhymes and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// hat: its owner, English, what the owner does, English
const H={chef:['الطبّاخ','the cook','يطبخ الطعام','cooks food'],fire:['الإطفائي','the firefighter','يطفئ النار','puts out fires'],pirate:['القرصان','the pirate','يبحث عن الكنز','looks for treasure'],bike:['راكب الدرّاجة','the cyclist','يركب الدرّاجة','rides a bike'],wizard:['الساحر','the magician','يعمل السحر','does magic'],farmer:['المزارع','the farmer','يزرع الأرض','grows plants']};
const PL={tree:['فوق الشجرة','on the tree'],bench:['تحت المقعد','under the bench'],box:['في الصندوق','in the box'],rock:['خلف الصخرة','behind the rock']};
const WO={door:['باب','door'],book:['كتاب','book'],crow:['غراب','crow'],fire:['نار','fire'],donkey:['حمار','donkey'],train:['قطار','train'],lemon:['ليمون','lemon'],olive:['زيتون','olive'],soap:['صابون','soap'],tree:['شجرة','tree'],cow:['بقرة','cow'],pen:['قلم','pencil'],flag:['علم','flag'],dog:['كلب','dog'],whale:['حوت','whale'],box:['صندوق','box'],cloud:['غيمة','cloud'],flower:['زهرة','flower']};
const RH=[['door','book','crow'],['fire','donkey','train'],['lemon','olive','soap'],['tree','cow','flower'],['pen','flag']];
// English needs its own rhymes for the same pictures
const EN={book:'cook',crow:'snow',donkey:'monkey',train:'rain',soap:'rope',cow:'now',flag:'bag'};
const SH={rain:['المطر','نقفز في المطر','the rain','jump in the rain'],run:['الحديقة','نركض في الحديقة','the park','run in the park'],home:['البيت','نمشي في البيت','the house','walk in the house'],swim:['البحر','نسبح في البحر','the sea','swim in the sea'],snow:['الثلج','نلعب في الثلج','the snow','play in the snow'],party:['الحفلة','نرقص في الحفلة','the party','dance at the party']};
const C={red:['أحمر','الحمراء','الأحمر','red'],blue:['أزرق','الزرقاء','الأزرق','blue'],yellow:['أصفر','الصفراء','الأصفر','yellow'],green:['أخضر','الخضراء','الأخضر','green']};
const SP={circle:['الدائرة','the circle','f'],square:['المربّع','the square','m'],triangle:['المثلّث','the triangle','m'],star:['النجمة','the star','f']},NU={1:['واحد','one'],2:['اثنين','two'],3:['ثلاثة','three']};
add('welcome','أهلاً! اليوم سنلعب بالقبّعات والأحذية.','Hello! Today we’ll play with hats and shoes.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.hats','أين القبّعات؟ هيا نبحث عنها.','Where are the hats? Let’s look for them.','Find the hat · intro');add('intro.words','أنا أعرف كلمات متشابهة.','I know words that sound alike.','I know a word · intro');add('intro.shoes','كل حذاء له أخ. هيا نجده.','Every shoe has a partner. Let’s find it.','Pairs of shoes · intro');add('intro.hide','خبّأنا الحذاء. أين هو؟','We hid the shoe. Where is it?','The hidden shoe · intro');
// station 1 · find the hat
const A1=['chef','fire','pirate','bike','wizard','farmer'],A2=[['chef','tree'],['pirate','box'],['fire','bench'],['wizard','rock'],['farmer','box'],['bike','tree']],A3=[['fire','tree'],['chef','box'],['pirate','bench'],['wizard','tree'],['farmer','rock']];
A1.forEach(h=>add('hat.'+h,`هذه قبّعة… ${H[h][0]}.`,`This hat is for… ${H[h][1]}.`,'Find the hat · L1'));
A2.forEach(([h,q])=>add(`hat2.${h}.${q}`,`قبّعة ${H[h][0]} ${PL[q][0]}.`,`The hat of ${H[h][1]} is ${PL[q][1]}.`,'Find the hat · L2 (whose + where)'));
A3.forEach(([h,q])=>add(`hat3.${h}.${q}`,`قبّعة الشخص الذي ${H[h][2]}، ${PL[q][0]}.`,`The hat of the person who ${H[h][3]} is ${PL[q][1]}.`,'Find the hat · L3 (who does what + where)'));
add('found','وجدنا القبّعة!','We found the hat!','Find the hat · after each');
// station 2 · words that sound alike
const B1=[['door','book','crow'],['fire','donkey','train'],['lemon','olive','soap'],['tree','cow'],['pen','flag']],E1={crow:'Snow, go… crow!',train:'Rain, cane… train!',soap:'Rope, hope… soap!',cow:'Now, how… cow!',flag:'Bag, tag… flag!'};
const B2=[['door','book'],['fire','donkey'],['tree','cow'],['lemon','soap'],['pen','flag'],['book','crow']],B3=[['door','book','كـ','dog'],['door','crow','غـ','cloud'],['fire','donkey','حـ','whale'],['lemon','soap','صـ','box'],['tree','cow','بـ','door']];
B1.forEach(x=>{const z=x[x.length-1];add('same.'+z,`${x.slice(0,-1).map(w=>WO[w][0]).join('، ')}… ${WO[z][0]}!`,E1[z],'I know a word · L1 (the last word)');});
B2.forEach(([m,x])=>add(`like.${m}.${x}`,`أريد كلمة تشبه «${WO[m][0]}».`,`I want a word that rhymes with “${EN[x]}”.`,'I know a word · L2 (a word with the same ending)'));
B3.forEach(([m,x,s])=>add(`start.${m}.${x}`,`كلمة تشبه «${WO[m][0]}»، وأوّلها صوت «${s}».`,`A word that rhymes with “${EN[x]}” and starts like “${{book:'ball',crow:'cat',donkey:'door',soap:'sun',cow:'cap'}[x]}”.`,'I know a word · L3 (same ending + first sound)'));
add('rhyme','نعم! الكلمتان متشابهتان.','Yes! The words sound alike.','I know a word · after each');
// station 3 · pairs of shoes
const D1=['rain','home','swim','snow','party','run'],D3=[['red','run'],['blue','rain'],['yellow','home'],['green','swim'],['red','snow']];
D1.forEach(x=>add('wear.'+x,`هذا الحذاء لـ… ${SH[x][0]}.`,`This shoe is for… ${SH[x][2]}.`,'Pairs of shoes · L1'));
D1.forEach(x=>add('wear2.'+x,`نلبس هذا الحذاء لكي ${SH[x][1]}.`,`We wear this shoe to ${SH[x][3]}.`,'Pairs of shoes · L2 (what we do + where)'));
D3.forEach(([c,x])=>add(`wear3.${c}.${x}`,`هذا الحذاء لونه ${C[c][0]}، ونلبسه لكي ${SH[x][1]}.`,`This shoe is ${C[c][3]}, and we wear it to ${SH[x][3]}.`,'Pairs of shoes · L3 (colour + what we do + where)'));
add('pair','هذا زوج! الحذاءان متشابهان.','It’s a pair! The shoes match.','Pairs of shoes · after each');
// station 4 · the hidden shoe
const F1=['circle','star','square','triangle'],F2=[['circle',2],['star',1],['square',3],['triangle',2],['star',3],['circle',1]],F3=[['star','red',3],['circle','blue',1],['square','green',2],['triangle','yellow',3],['star','blue',2]];
F1.forEach(x=>add('under.'+x,`الحذاء تحت… ${SP[x][0]}.`,`The shoe is under… ${SP[x][1]}.`,'The hidden shoe · L1'));
F2.forEach(([x,n])=>add(`under2.${x}.${n}`,`الحذاء تحت ${SP[x][0]} رقم ${NU[n][0]}.`,`The shoe is under ${SP[x][1].slice(4)} number ${NU[n][1]}.`,'The hidden shoe · L2 (shape + number)'));
F3.forEach(([x,c,n])=>add(`under3.${x}.${c}.${n}`,`الحذاء تحت ${SP[x][0]} ${C[c][SP[x][2]==='f'?1:2]} رقم ${NU[n][0]}.`,`The shoe is under the ${C[c][3]} ${SP[x][1].slice(4)} number ${NU[n][1]}.`,'The hidden shoe · L3 (shape + colour + number)'));
add('peek','ها هو الحذاء!','Here is the shoe!','The hidden shoe · after each');
window.MY_HATS={sounds,hats:H,places:PL,words:WO,rhymes:RH,shoes:SH,colours:C,shapes:SP,numbers:NU,a1:A1,a2:A2,a3:A3,b1:B1,b2:B2,b3:B3,d1:D1,d3:D3,f1:F1,f2:F2,f3:F3,
 stations:[{id:'hats',title:'أين القبّعة؟',titleEn:'Find the hat',icon:'hat22'},{id:'words',title:'أعرف كلمة',titleEn:'I know a word',icon:'word22'},{id:'shoes',title:'زوج الأحذية',titleEn:'Pairs of shoes',icon:'shoe22'},{id:'hide',title:'الحذاء المخبّأ',titleEn:'The hidden shoe',icon:'box22'}]};
})();
