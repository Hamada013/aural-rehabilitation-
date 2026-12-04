'use strict';
/* Lesson 25 · المهن — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 22 Jobs); words, rounds, the hammer song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// worker: name, English, place, what they do, English, three tools
const J={doctor:['الطبيب','the doctor','hospital','يساعد المرضى','helps sick people',['stetho','thermo','bandage']],teacher:['المعلّمة','the teacher','school','تعلّم الأطفال','teaches children',['book','pencil','board']],chef:['الطبّاخ','the cook','restaurant','يطبخ الطعام','cooks food',['pan','spoon','pot']],fire:['الإطفائي','the firefighter','station','يطفئ النار','puts out fires',['hose','ladder','helmet']],farmer:['المزارع','the farmer','farm','يزرع الأرض','grows food',['can','shovel','basket']],barber:['الحلّاق','the barber','barber','يقصّ الشعر','cuts hair',['scissors','comb','mirror']]};
const PL={hospital:['المستشفى','the hospital'],school:['المدرسة','the school'],restaurant:['المطعم','the restaurant'],station:['مركز الإطفاء','the fire station'],farm:['المزرعة','the farm'],barber:['محلّ الحلاقة','the barber’s shop']};
const TL={stetho:['السمّاعة','the stethoscope'],thermo:['ميزان الحرارة','the thermometer'],bandage:['اللاصقة','the plaster'],book:['الكتاب','the book'],pencil:['القلم','the pencil'],board:['اللوح','the board'],pan:['المقلاة','the frying pan'],spoon:['الملعقة','the spoon'],pot:['القِدر','the pot'],hose:['الخرطوم','the hose'],ladder:['السلّم','the ladder'],helmet:['الخوذة','the helmet'],can:['المرشّة','the watering can'],shovel:['المجرفة','the shovel'],basket:['السلّة','the basket'],scissors:['المقصّ','the scissors'],comb:['المشط','the comb'],mirror:['المرآة','the mirror']};
const NEED={doctor:['الولد مريض','the boy is sick'],chef:['البنت جائعة','the girl is hungry'],barber:['الشعر طويل','the hair is long'],fire:['هناك نار','there is a fire'],teacher:['أريد أن أتعلّم','I want to learn'],farmer:['أريد خضاراً','I want vegetables']};
const fem=w=>w==='teacher';
add('welcome','أهلاً! اليوم سنتعرّف على المهن.','Hello! Today we’ll meet people and their jobs.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.work','من يعمل هنا؟','Who works here?','Where do I work? · intro');add('intro.use','ماذا يستعمل كل واحد في عمله؟','What does each one use at work?','What do I use? · intro');add('intro.song','هيا نغنّي أغنية المطرقة.','Let’s sing the hammer song.','Hammer song · intro');add('intro.town','هيا نتجوّل في مدينتنا.','Let’s go round our town.','My town · intro');
// station 1 · where do I work?
const A1=['doctor','teacher','chef','fire','farmer','barber'],A2=[['doctor','school'],['chef','farm'],['teacher','hospital'],['barber','restaurant'],['fire','school'],['farmer','barber']];
A1.forEach(w=>add('who.'+w,`أنا… ${J[w][0]}!`,`I am… ${J[w][1]}!`,'Where do I work? · L1'));
A2.forEach(([w,q])=>add(`visit.${w}.${q}`,`${J[w][0]} ${fem(w)?'تزور':'يزور'} ${PL[q][0]}.`,`${J[w][1][0].toUpperCase()+J[w][1].slice(1)} visits ${PL[q][1]}.`,'Where do I work? · L2 (who + where)'));
A1.forEach(w=>add('clue.'+w,`${fem(w)?'أعمل':'أعمل'} في ${PL[J[w][2]][0]}، وأستعمل ${TL[J[w][5][0]][0]}، و${J[w][3].replace(/^ي/,'أ').replace(/^ت/,'أ')}. من أنا؟`,`I work at ${PL[J[w][2]][1]}, I use ${TL[J[w][5][0]][1]}, and I ${J[w][4].replace(/^(\w+?)(es|s) /,'$1 ').replace('helps','help').replace('cooks','cook').replace('puts','put').replace('grows','grow').replace('cuts','cut')}. Who am I?`,'Where do I work? · L3 (place + tool + what I do)'));
add('here','نعم، هنا مكان عمله!','Yes, this is where they work!','Where do I work? · after each');
// station 2 · what do I use?
const B1=['scissors','stetho','pan','hose','book','shovel'],B2=[['barber','comb'],['doctor','thermo'],['chef','spoon'],['fire','ladder'],['teacher','pencil'],['farmer','can']];
B1.forEach(t=>add('need.'+t,`أحتاج… ${TL[t][0]}.`,`I need… ${TL[t][1]}.`,'What do I use? · L1'));
B2.forEach(([w,t])=>add(`needs.${w}.${t}`,`${J[w][0]} ${fem(w)?'تحتاج':'يحتاج'} ${TL[t][0]}.`,`${J[w][1][0].toUpperCase()+J[w][1].slice(1)} needs ${TL[t][1]}.`,'What do I use? · L2 (who + tool)'));
A1.forEach(w=>{const t=J[w][5];add('uses.'+w,`من يستعمل ${TL[t[0]][0]} و${TL[t[1]][0]} و${TL[t[2]][0]}؟`,`Who uses ${TL[t[0]][1]}, ${TL[t[1]][1]} and ${TL[t[2]][1]}?`,'What do I use? · L3 (three tools)');});
add('tool','نعم، هذه أداته!','Yes, that’s the tool!','What do I use? · after each');
// station 3 · the hammer song (our own): hands, feet, head
const H=[['1.0.0','بيد واحدة','with one hand'],['2.0.0','بيدين','with two hands'],['2.1.0','بيدين ورجل','with two hands and one foot'],['2.2.0','بيدين ورجلين','with two hands and two feet'],['2.2.1','بيدين ورجلين ورأسه','with two hands, two feet and his head']];
H.forEach(([k,a,e])=>add('ham.'+k,`سامي يدقّ ويدقّ… ${a}!`,`Sami hammers and hammers… ${e}!`,'Hammer song · L1 (sing it)'));
const C2=[['1.1.0','بيد ورجل','with one hand and one foot'],['2.1.0','بيدين ورجل','with two hands and one foot'],['1.2.0','بيد ورجلين','with one hand and two feet'],['2.2.0','بيدين ورجلين','with two hands and two feet'],['1.0.0','بيد واحدة فقط','with one hand only']];
C2.forEach(([k,a,e])=>add('ham2.'+k,`الآن يدقّ ${a}.`,`Now he hammers ${a?e:e}.`,'Hammer song · L2 (hands + feet)'));
const C3=[['1.2.1','بيد ورجلين ورأسه','with one hand, two feet and his head'],['2.1.1','بيدين ورجل ورأسه','with two hands, one foot and his head'],['1.1.1','بيد ورجل ورأسه','with one hand, one foot and his head'],['2.0.1','بيدين ورأسه، بلا رجلين','with two hands and his head, no feet'],['1.1.0','بيد ورجل، بلا رأس','with one hand and one foot, not his head']];
C3.forEach(([k,a,e])=>add('ham3.'+k,`الآن يدقّ ${a}.`,`Now he hammers ${e}.`,'Hammer song · L3 (hands + feet + head)'));
add('tired','سامي تعبان… سينام الآن. تصبح على خير!','Sami is tired… now he will sleep. Good night!','Hammer song · the end');
// station 4 · my town
const T1=['hospital','school','restaurant','station','farm','barber'],T2=[['school','farm'],['hospital','barber'],['restaurant','station'],['farm','hospital'],['barber','school'],['station','restaurant']],T3=[['doctor','chef','barber'],['fire','teacher','farmer'],['chef','doctor','fire'],['barber','farmer','teacher'],['teacher','fire','doctor']];
T1.forEach(q=>add('go.'+q,`هيا نذهب إلى… ${PL[q][0]}!`,`Let’s go to… ${PL[q][1]}!`,'My town · L1'));
T2.forEach(([a,b])=>add(`go2.${a}.${b}`,`نذهب إلى ${PL[a][0]}، ثم إلى ${PL[b][0]}.`,`We go to ${PL[a][1]}, then to ${PL[b][1]}.`,'My town · L2 (two places in order)'));
T3.forEach(x=>add('need3.'+x.join('.'),`${NEED[x[0]][0]}، و${NEED[x[1]][0]}، و${NEED[x[2]][0]}. إلى أين نذهب؟`,`${NEED[x[0]][1][0].toUpperCase()+NEED[x[0]][1].slice(1)}, ${NEED[x[1]][1]}, and ${NEED[x[2]][1]}. Where do we go?`,'My town · L3 (three needs, in order)'));
add('arrived','وصلنا!','Here we are!','My town · after each');
window.MY_JOBS={sounds,jobs:J,places:PL,tools:TL,needs:NEED,a1:A1,a2:A2,b1:B1,b2:B2,h1:H,h2:C2,h3:C3,t1:T1,t2:T2,t3:T3,
 stations:[{id:'work',title:'أين أعمل؟',titleEn:'Where do I work?',icon:'work25'},{id:'use',title:'ماذا أستعمل؟',titleEn:'What do I use?',icon:'tool25'},{id:'song',title:'أغنية المطرقة',titleEn:'The hammer song',icon:'song24'},{id:'town',title:'مدينتي',titleEn:'My town',icon:'town25'}]};
})();
