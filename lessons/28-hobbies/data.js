'use strict';
/* Lesson 28 · هواياتنا — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, Our Hobbies); words, rounds and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const H={football:['كرة القدم','football','ball'],swim:['السباحة','swimming','goggles'],draw:['الرسم','drawing','brush'],read:['القراءة','reading','book'],fish:['الصيد','fishing','rod'],bike:['ركوب الدرّاجة','bike riding','helmet'],dance:['الرقص','dancing','shoes'],music:['العزف على الطبل','playing the drum','drum']};
const K={sara:['سارة','Sara','f'],rami:['رامي','Rami','m'],laila:['ليلى','Laila','f'],omar:['عمر','Omar','m'],zaina:['زينة','Zaina','f'],basel:['باسل','Basel','m']};
const EQ={ball:['الكرة','the ball'],goggles:['النظّارة','the goggles'],brush:['الفرشاة','the paintbrush'],book:['الكتاب','the book'],rod:['الصنّارة','the fishing rod'],helmet:['الخوذة','the helmet'],shoes:['حذاء الرقص','the dance shoes'],drum:['الطبل','the drum']};
const PL={boyred:['الولد صاحب القميص الأحمر','the boy in the red shirt'],boyblue:['الولد صاحب القميص الأزرق','the boy in the blue shirt'],girlred:['البنت صاحبة القميص الأحمر','the girl in the red shirt'],girlblue:['البنت صاحبة القميص الأزرق','the girl in the blue shirt']};
const OB={tree:['الشجرة','the tree'],rock:['الصخرة','the rock'],goal:['المرمى','the goal']},PS={front:['أمام','in front of'],beside:['بجانب','beside'],behind:['خلف','behind']};
const li=w=>w.startsWith('ال')?'لل'+w.slice(2):'ل'+w;
const likes=k=>K[k][2]==='f'?'تحبّ':'يحبّ',likesE='likes';
add('welcome','أهلاً! اليوم سنتكلّم عن الهوايات.','Hello! Today we’ll talk about hobbies.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.book','هذا كتاب هواياتنا.','This is our hobbies book.','Hobbies book · intro');add('intro.field','هيا نضع اللاعبين في الملعب.','Let’s put the players on the field.','The field · intro');add('intro.need','ماذا نحتاج لكل هواية؟','What do we need for each hobby?','What we need · intro');add('intro.who','من يحبّ ماذا؟','Who likes what?','Who likes it? · intro');
// station 1 · our hobbies book
const A1=[['sara','swim'],['rami','football'],['laila','read'],['omar','fish'],['zaina','dance'],['basel','bike']],A2=[['rami','draw','music'],['sara','bike','read'],['omar','swim','football'],['laila','fish','dance'],['basel','music','draw'],['zaina','football','swim']],A3=[['laila','read','dance','music'],['omar','fish','bike','draw'],['sara','swim','football','read'],['basel','draw','fish','dance'],['zaina','music','bike','swim']];
A1.forEach(([k,h])=>add(`likes.${k}.${h}`,`${K[k][0]} ${likes(k)}… ${H[h][0]}.`,`${K[k][1]} likes… ${H[h][1]}.`,'Hobbies book · L1'));
A2.forEach(([k,a,b])=>add(`likes2.${k}.${a}.${b}`,`${K[k][0]} ${likes(k)} ${H[a][0]} و${H[b][0]}.`,`${K[k][1]} likes ${H[a][1]} and ${H[b][1]}.`,'Hobbies book · L2 (two hobbies)'));
A3.forEach(([k,a,b,c])=>add(`likes3.${k}.${a}.${b}.${c}`,`${K[k][0]} ${likes(k)} ${H[a][0]}، ثم ${H[b][0]}، ثم ${H[c][0]}.`,`${K[k][1]} likes ${H[a][1]}, then ${H[b][1]}, then ${H[c][1]}.`,'Hobbies book · L3 (three in order)'));
add('all','وكلّنا نحبّ اللعب معاً!','And we all love playing together!','Hobbies book · the end');
// station 2 · the field
const B1=['tree','rock','goal','rock','goal','tree'],B2=[['front','tree'],['beside','rock'],['behind','goal'],['behind','tree'],['front','goal'],['beside','tree']],B3=[['girlred','behind','rock'],['boyblue','front','goal'],['girlblue','beside','tree'],['boyred','behind','tree'],['girlred','front','rock'],['boyblue','beside','goal']];
['tree','rock','goal'].forEach(o=>add('at.'+o,`ضع اللاعب بجانب… ${OB[o][0]}.`,`Put the player beside… ${OB[o][1]}.`,'The field · L1'));
B2.forEach(([p,o])=>add(`at2.${p}.${o}`,`ضع اللاعب ${PS[p][0]} ${OB[o][0]}.`,`Put the player ${PS[p][1]} ${OB[o][1]}.`,'The field · L2 (where + what)'));
B3.forEach(([w,p,o])=>add(`at3.${w}.${p}.${o}`,`ضع ${PL[w][0]} ${PS[p][0]} ${OB[o][0]}.`,`Put ${PL[w][1]} ${PS[p][1]} ${OB[o][1]}.`,'The field · L3 (who + where + what)'));
add('kick','هدف! هيا نلعب.','Goal! Let’s play.','The field · after each');
// station 3 · what we need
const C1=['ball','goggles','brush','book','rod','drum'],C2=[['ball','helmet'],['brush','book'],['goggles','drum'],['rod','shoes'],['helmet','brush'],['book','ball']],C3=[['swim','draw','fish'],['football','music','read'],['bike','dance','swim'],['fish','football','draw'],['read','bike','music']];
C1.forEach(e=>add('need.'+e,`أحتاج… ${EQ[e][0]}.`,`I need… ${EQ[e][1]}.`,'What we need · L1'));
C2.forEach(([a,b])=>add(`need2.${a}.${b}`,`أحتاج ${EQ[a][0]} و${EQ[b][0]}.`,`I need ${EQ[a][1]} and ${EQ[b][1]}.`,'What we need · L2 (two things)'));
C3.forEach(x=>add('for.'+x.join('.'),`أحتاج شيئاً ${li(H[x[0]][0])}، ثم ${li(H[x[1]][0])}، ثم ${li(H[x[2]][0])}.`,`I need something for ${H[x[0]][1]}, then for ${H[x[1]][1]}, then for ${H[x[2]][1]}.`,'What we need · L3 (three hobbies → three things)'));
add('ready','جاهزون!','Ready!','What we need · after each');
// station 4 · who likes it?
const D1=['fish','draw','swim','music','bike','dance'],D2=[['fish','draw'],['swim','read'],['football','bike'],['dance','music'],['read','fish'],['bike','swim']],D3=[['fish','draw'],['swim','football'],['music','read'],['dance','bike'],['draw','swim']];
D1.forEach(h=>add('who.'+h,`من يحبّ… ${H[h][0]}؟`,`Who likes… ${H[h][1]}?`,'Who likes it? · L1'));
D2.forEach(([a,b])=>add(`who2.${a}.${b}`,`من يحبّ ${H[a][0]} و${H[b][0]}؟`,`Who likes ${H[a][1]} and ${H[b][1]}?`,'Who likes it? · L2 (two)'));
D3.forEach(([a,b])=>add(`who3.${a}.${b}`,`من يحبّ ${H[a][0]}، ولا يحبّ ${H[b][0]}؟`,`Who likes ${H[a][1]}, but does not like ${H[b][1]}?`,'Who likes it? · L3 (likes… does not like…)'));
add('different','كلّ واحد يحبّ شيئاً مختلفاً!','Everyone likes something different!','Who likes it? · after each');
window.MY_HOBBIES={sounds,hobbies:H,kids:K,equip:EQ,players:PL,objects:OB,positions:PS,a1:A1,a2:A2,a3:A3,b1:B1,b2:B2,b3:B3,c1:C1,c2:C2,c3:C3,d1:D1,d2:D2,d3:D3,
 stations:[{id:'book',title:'هواياتنا',titleEn:'Our hobbies',icon:'book'},{id:'field',title:'الملعب',titleEn:'The field',icon:'field28'},{id:'need',title:'ماذا نحتاج؟',titleEn:'What we need',icon:'need28'},{id:'who',title:'من يحبّ؟',titleEn:'Who likes it?',icon:'said28'}]};
})();
