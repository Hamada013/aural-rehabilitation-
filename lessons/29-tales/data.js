'use strict';
/* Lesson 29 · الحكايات الخيالية — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 26 Fairy Tales); words, rounds, the tale and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const SH={triangle:['مثلّثاً','المثلّث','a triangle','triangle'],square:['مربّعاً','المربّع','a square','square'],rectangle:['مستطيلاً','المستطيل','a rectangle','rectangle'],arch:['قوساً','القوس','an arch','arch']};
const C={red:['الأحمر','red'],blue:['الأزرق','blue'],yellow:['الأصفر','yellow'],green:['الأخضر','green']};
const SIDE={L:['على اليسار','on the left'],R:['على اليمين','on the right']};
const P={king:['الملك','the king','m'],queen:['الملكة','the queen','f'],princess:['الأميرة','the princess','f'],knight:['الفارس','the knight','m'],fairy:['الجنّية','the fairy','f'],wizard:['الساحر','the wizard','m']};
const AN={dragon:['التنين','the dragon'],frog:['الضفدع','the frog'],owl:['البومة','the owl'],horse:['الحصان','the horse'],fox:['الثعلب','the fox'],mouse:['الفأر','the mouse']};
const V={carry:['يحمل','تحمل','is carrying'],catch:['يصطاد','تصطاد','is catching'],chase:['يلحق','تلحق','is chasing'],feed:['يطعم','تطعم','is feeding']};
const PL={castle:['القلعة','the castle'],forest:['الغابة','the forest'],mountain:['الجبل','the mountain'],cave:['الكهف','the cave'],lake:['البحيرة','the lake'],bridge:['الجسر','the bridge']};
const MD={happy:['سعيد','سعيدة','happy'],sad:['حزين','حزينة','sad'],scared:['خائف','خائفة','scared'],angry:['غاضب','غاضبة','angry']};
const IN={castle:['في','in'],forest:['في','in'],mountain:['على','on'],cave:['في','in'],lake:['عند','by'],bridge:['على','on']};
const f=w=>P[w][2]==='f'?1:0,cap=s=>s[0].toUpperCase()+s.slice(1);
add('welcome','أهلاً! اليوم سندخل عالم الحكايات.','Hello! Today we go into the world of tales.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.castle','هيا نبني قلعة.','Let’s build a castle.','Build a castle · intro');add('intro.cube','ماذا على المكعّب السحري؟','What is on the magic cube?','Magic cube · intro');add('intro.act','ماذا يفعلون؟','What are they doing?','What are they doing? · intro');add('intro.tale','هيا نحكي حكاية.','Let’s tell a tale.','Our tale · intro');
// station 1 · build a castle
Object.keys(SH).forEach(s=>add('need.'+s,`نحتاج… ${SH[s][0]}.`,`We need… ${SH[s][2]}.`,'Build a castle · L1'));
const A2=[['square','yellow'],['rectangle','blue'],['rectangle','green'],['triangle','red'],['triangle','blue'],['arch','red']],A3=[['rectangle','blue','L'],['rectangle','green','R'],['triangle','red','L'],['triangle','yellow','R']];
A2.forEach(([s,c])=>add(`need2.${s}.${c}`,`نحتاج ${SH[s][1]} ${C[c][0]}.`,`We need the ${C[c][1]} ${SH[s][3]}.`,'Build a castle · L2 (shape + colour)'));
A3.forEach(([s,c,d])=>add(`put.${s}.${c}.${d}`,`ضع ${SH[s][1]} ${C[c][0]} ${SIDE[d][0]}.`,`Put the ${C[c][1]} ${SH[s][3]} ${SIDE[d][1]}.`,'Build a castle · L3 (shape + colour + side)'));
add('built','قلعتنا جاهزة!','Our castle is ready!','Build a castle · the end');
// station 2 · the magic cube
const B1=['dragon','king','frog','princess','owl','knight'],B2=[['king','fox'],['fairy','dragon'],['knight','horse'],['queen','owl'],['wizard','frog'],['princess','mouse']],B3=[['king','fox','cave'],['fairy','dragon','mountain'],['knight','owl','forest'],['queen','frog','lake'],['princess','horse','bridge']];
const nm=x=>(P[x]||AN[x]);
B1.forEach(x=>add('roll.'+x,`على المكعّب… ${nm(x)[0]}!`,`On the cube… ${nm(x)[1]}!`,'Magic cube · L1'));
B2.forEach(([a,b])=>add(`roll2.${a}.${b}`,`على المكعّبين ${P[a][0]} و${AN[b][0]}.`,`On the cubes: ${P[a][1]} and ${AN[b][1]}.`,'Magic cube · L2 (who + animal)'));
B3.forEach(([a,b,q])=>add(`roll3.${a}.${b}.${q}`,`${P[a][0]} و${AN[b][0]} ${IN[q][0]} ${PL[q][0]}.`,`${cap(P[a][1])} and ${AN[b][1]} ${IN[q][1]} ${PL[q][1]}.`,'Magic cube · L3 (who + animal + place)'));
add('magic','يا سلام! سحر!','Wow! Magic!','Magic cube · after each');
// station 3 · what are they doing?
const C1=[['queen','feed','horse'],['king','carry','fox'],['knight','catch','frog'],['fairy','chase','mouse'],['wizard','feed','owl'],['princess','carry','frog']],C2=[['knight','chase'],['queen','catch'],['wizard','carry'],['princess','feed'],['king','chase'],['fairy','catch']],C3=[['king','catch','frog'],['princess','feed','horse'],['knight','chase','fox'],['fairy','carry','owl'],['wizard','catch','mouse']];
C1.forEach(([w,v,a])=>add(`do.${w}.${v}.${a}`,`${P[w][0]}… ${V[v][f(w)]} ${AN[a][0]}.`,`${cap(P[w][1])}… ${V[v][2]} ${AN[a][1]}.`,'What are they doing? · L1 (the doing word)'));
C2.forEach(([w,v])=>add(`do2.${w}.${v}`,`${P[w][0]} ${V[v][f(w)]}.`,`${cap(P[w][1])} ${V[v][2]} something.`,'What are they doing? · L2 (who + doing)'));
C3.forEach(([w,v,a])=>add(`do3.${w}.${v}.${a}`,`${P[w][0]} ${V[v][f(w)]} ${AN[a][0]}.`,`${cap(P[w][1])} ${V[v][2]} ${AN[a][1]}.`,'What are they doing? · L3 (who + doing + animal)'));
add('oh','يا للعجب!','Oh my!','What are they doing? · after each');
// station 4 · our tale (our own)
const D1=[['knight','cave'],['princess','forest'],['king','castle'],['fairy','lake'],['wizard','mountain'],['queen','bridge']],D2=[['queen','forest'],['knight','bridge'],['fairy','castle'],['wizard','cave'],['princess','lake'],['king','mountain']],D3=[['princess','scared','forest'],['knight','happy','castle'],['queen','sad','lake'],['wizard','angry','cave'],['fairy','happy','bridge']];
D1.forEach(([w,q])=>add(`went.${w}.${q}`,`ذهب${f(w)?'ت':''} ${P[w][0]} إلى… ${PL[q][0]}.`,`${cap(P[w][1])} went to… ${PL[q][1]}.`,'Our tale · L1 (where)'));
D2.forEach(([w,q])=>add(`went2.${w}.${q}`,`ذهب${f(w)?'ت':''} ${P[w][0]} إلى ${PL[q][0]}.`,`${cap(P[w][1])} went to ${PL[q][1]}.`,'Our tale · L2 (who + where)'));
D3.forEach(([w,m,q])=>add(`felt.${w}.${m}.${q}`,`${P[w][0]} ${MD[m][f(w)]} ${IN[q][0]} ${PL[q][0]}.`,`${cap(P[w][1])} is ${MD[m][2]} ${IN[q][1]} ${PL[q][1]}.`,'Our tale · L3 (who + feeling + where)'));
add('end','وعاشوا جميعاً في سعادة!','And they all lived happily!','Our tale · the end');
window.MY_TALES={sounds,shapes:SH,colours:C,sides:SIDE,people:P,animals:AN,verbs:V,places:PL,moods:MD,a2:A2,a3:A3,b1:B1,b2:B2,b3:B3,c1:C1,c2:C2,c3:C3,d1:D1,d2:D2,d3:D3,
 stations:[{id:'castle',title:'نبني قلعة',titleEn:'Build a castle',icon:'castle29'},{id:'cube',title:'المكعّب السحري',titleEn:'The magic cube',icon:'cube29'},{id:'act',title:'ماذا يفعلون؟',titleEn:'What are they doing?',icon:'act29'},{id:'tale',title:'حكايتنا',titleEn:'Our tale',icon:'book'}]};
})();
