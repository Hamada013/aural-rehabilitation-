'use strict';
/* Lesson 21 · الملابس — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 18 Clothing); words, rounds, the song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const I={shirt:['القميص','the T-shirt'],sweater:['الكنزة','the sweater'],trousers:['البنطال','the trousers'],shorts:['البنطال القصير','the shorts'],hat:['القبّعة','the hat'],beanie:['قبّعة الصوف','the woolly hat'],socks:['الجوارب','the socks'],shoes:['الحذاء','the shoes'],sandals:['الصندل','the sandals'],boots:['الجزمة','the boots'],dress:['الفستان','the dress'],skirt:['التنّورة','the skirt'],coat:['المعطف','the coat'],gloves:['القفّازات','the gloves'],scarf:['الوشاح','the scarf']};
// colour: masculine, feminine, two masc., two fem., English
const C={red:['الأحمر','الحمراء','أحمران','حمراوان','حمراء','red'],blue:['الأزرق','الزرقاء','أزرقان','زرقاوان','زرقاء','blue'],yellow:['الأصفر','الصفراء','أصفران','صفراوان','صفراء','yellow'],green:['الأخضر','الخضراء','أخضران','خضراوان','خضراء','green']};
// things we count: the two, the three, gender, English plural
const N={shirt:['قميصان','ثلاثة قمصان','m','T-shirts'],dress:['فستانان','ثلاثة فساتين','m','dresses'],hat:['قبّعتان','ثلاث قبّعات','f','hats'],sweater:['كنزتان','ثلاث كنزات','f','sweaters']};
const WX={hot:['الحرّ','الجوّ… حارّ!','hot weather','The weather is… hot!'],cold:['البرد','الجوّ… بارد!','cold weather','The weather is… cold!']},WEAR={hot:['shirt','shorts','hat','sandals'],cold:['coat','scarf','gloves','beanie','boots','sweater']};
const SE={spring:['الربيع','spring'],summer:['الصيف','summer'],autumn:['الخريف','autumn'],winter:['الشتاء','winter']},AC={bike:['نركب الدرّاجة','ride a bike'],ball:['نلعب بالكرة','play ball'],kite:['نطيّر الطائرة الورقية','fly a kite'],plant:['نزرع الورد','plant flowers']};
// body place: words, English, what we wear there when hot / cold
const BP={head:['على رأسي','on my head','hat','beanie'],feet:['في قدميّ','on my feet','sandals','boots'],body:['على صدري','on my chest','shirt','coat'],hands:['في يديّ','on my hands',null,'gloves'],neck:['حول رقبتي','around my neck',null,'scarf']},TINT={red:'أحمر',blue:'أزرق',yellow:'أصفر',green:'أخضر'};
const MV={clap:['أصفّق','I clap','clap'],wave:['ألوّح بيدي','I wave','wave'],head:['أضع يديّ على رأسي','I put my hands on my head','put your hands on your head'],up:['أرفع يديّ','I put my hands up','put your hands up'],jump:['أقفز','I jump','jump']};
add('welcome','أهلاً! اليوم سنلعب بالملابس.','Hello! Today we’ll play with clothes.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.who','كل طفل معه بطاقة. من معه؟','Every child has a card. Who has it?','Who has it? · intro');add('intro.sort','ماذا نلبس في الحرّ والبرد؟','What do we wear when it’s hot or cold?','Hot and cold · intro');add('intro.guess','احزر ماذا ألبس.','Guess what I’m wearing.','Guess what I wear · intro');add('intro.song','هيا نغنّي أغنية الملابس.','Let’s sing the clothes song.','Clothes song · intro');
// station 1 · who has it?
const W1=['dress','shoes','trousers','socks','skirt','sweater'],W2=[['red','shirt'],['blue','hat'],['green','dress'],['yellow','sweater'],['blue','shirt'],['red','hat']],W3=[[2,'red','shirt'],[3,'blue','hat'],[2,'green','sweater'],[3,'yellow','dress'],[2,'blue','hat']];
W1.forEach(x=>add('who.'+x,`من معه… ${I[x][0]}؟`,`Who has… ${I[x][1]}?`,'Who has it? · L1'));
W2.forEach(([c,x])=>add(`who2.${c}.${x}`,`من معه ${I[x][0]} ${C[c][N[x][2]==='f'?1:0]}؟`,`Who has the ${C[c][5]} ${I[x][1].slice(4)}?`,'Who has it? · L2'));
W3.forEach(([n,c,x])=>add(`who3.${n}.${c}.${x}`,`من معه ${N[x][n-2]} ${n===2?C[c][N[x][2]==='f'?3:2]:C[c][4]}؟`,`Who has ${n===2?'two':'three'} ${C[c][5]} ${N[x][3]}?`,'Who has it? · L3 (number + colour + clothes)'));
add('have','أنا! أنا معي.','Me! I have it.','Who has it? · after each');
// station 2 · hot and cold
const S1=[['cold','coat'],['hot','sandals'],['cold','gloves'],['hot','shorts'],['cold','scarf'],['hot','hat']],S2=[['coat','cold'],['sandals','hot'],['boots','cold'],['shirt','hot'],['beanie','cold'],['shorts','hot']],S3=[['shoes','bike','spring'],['hat','ball','summer'],['sweater','kite','autumn'],['gloves','plant','winter'],['shirt','kite','summer']];
for(const w of ['cold','hot'])add('wx.'+w,WX[w][1],WX[w][3],'Hot and cold · L1 (choose something to wear)');
S2.forEach(([x,w])=>add(`for.${x}.${w}`,`نلبس ${I[x][0]} في ${WX[w][0]}.`,`We wear ${I[x][1]} in ${WX[w][2]}.`,'Hot and cold · L2'));
S3.forEach(([x,a,s])=>add(`for3.${x}.${a}.${s}`,`نلبس ${I[x][0]} لكي ${AC[a][0]} في ${SE[s][0]}.`,`We wear ${I[x][1]} to ${AC[a][1]} in ${SE[s][1]}.`,'Hot and cold · L3 (clothes + what we do + season)'));
add('brr','بررر! الآن نحن دافئون.','Brrr! Now we’re warm.','Hot and cold · after cold');add('phew','أووف! الآن أحسن.','Phew! That’s better.','Hot and cold · after hot');add('ready','نحن جاهزون!','We’re ready!','Hot and cold · L3 after each');
// station 3 · guess what I wear
const G1=['head','feet','body','hands','neck'],G2=[['head','hot'],['feet','cold'],['body','hot'],['head','cold'],['feet','hot'],['body','cold']],G3=[['red','head','hot'],['blue','feet','cold'],['yellow','body','cold'],['green','head','cold'],['red','body','hot']];
G1.forEach(b=>add('on.'+b,`ألبس شيئاً… ${BP[b][0]}.`,`I’m wearing something… ${BP[b][1]}.`,'Guess what I wear · L1'));
G2.forEach(([b,w])=>add(`on2.${b}.${w}`,`ألبس شيئاً ${BP[b][0]}، في ${WX[w][0]}.`,`I wear something ${BP[b][1]}, in ${WX[w][2]}.`,'Guess what I wear · L2'));
G3.forEach(([c,b,w])=>add(`on3.${c}.${b}.${w}`,`ألبس شيئاً ${TINT[c]} ${BP[b][0]}، في ${WX[w][0]}.`,`I wear something ${C[c][5]} ${BP[b][1]}, in ${WX[w][2]}.`,'Guess what I wear · L3'));
add('know','عرفتَ! هذا هو.','You guessed it! That’s it.','Guess what I wear · after each');
// station 4 · the clothes song (our own)
const M1=['clap','jump','wave','head','up'],M2=[['red','clap'],['blue','jump'],['green','wave'],['yellow','up'],['red','head'],['blue','clap']],M3=[['red','blue','clap'],['green','red','jump'],['blue','yellow','wave'],['yellow','green','up'],['red','green','head']];
M1.forEach(m=>add('mv.'+m,`ملابسي جميلة، وأنا… ${MV[m][0]}!`,`My clothes are lovely, and… ${MV[m][1]}!`,'Clothes song · L1 (sing it)'));
M2.forEach(([c,m])=>add(`mv2.${c}.${m}`,`إذا كان قميصي ${TINT[c]}، ${MV[m][0]}.`,`If my T-shirt is ${C[c][5]}, ${MV[m][1]}.`,'Clothes song · L2 (if + colour + action)'));
M3.forEach(([c,t,m])=>add(`mv3.${c}.${t}.${m}`,`إذا كان قميصي ${TINT[c]} وبنطالي ${TINT[t]}، ${MV[m][0]}.`,`If my T-shirt is ${C[c][5]} and my trousers are ${C[t][5]}, ${MV[m][1]}.`,'Clothes song · L3'));
add('lala','لا لا لا! ما أجمل ملابسي!','La la la! How lovely my clothes are!','Clothes song · the end (sing it)');
window.MY_CLOTHES={sounds,items:I,colours:C,counted:N,weather:WX,wear:WEAR,seasons:SE,acts:AC,body:BP,tint:TINT,moves:MV,w1:W1,w2:W2,w3:W3,s1:S1,s2:S2,s3:S3,g1:G1,g2:G2,g3:G3,m1:M1,m2:M2,m3:M3,
 stations:[{id:'who',title:'من معه؟',titleEn:'Who has it?',icon:'who21'},{id:'sort',title:'حرّ وبرد',titleEn:'Hot and cold',icon:'sun21'},{id:'guess',title:'احزر ماذا ألبس',titleEn:'Guess what I wear',icon:'guess21'},{id:'song',title:'أغنية الملابس',titleEn:'The clothes song',icon:'book'}]};
})();
