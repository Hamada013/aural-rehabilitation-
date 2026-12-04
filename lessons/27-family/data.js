'use strict';
/* Lesson 27 · عائلتي — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 24 My Family); words, rounds, the finger song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const M={grandpa:['الجدّ','Grandpa'],grandma:['الجدّة','Grandma'],dad:['الأب','Dad'],mum:['الأم','Mum'],brother:['الأخ','the brother'],sister:['الأخت','the sister'],baby:['الرضيع','the baby']};
const SLOT={grandpa:'top0',grandma:'top1',dad:'mid0',mum:'mid1',brother:'bot0',baby:'bot1',sister:'bot2'};
const BI={bottle:['الرضّاعة','the bottle','يشرب منه الحليب','he drinks milk from'],bib:['المريلة','the bib','يلبسه وقت الأكل','he wears when he eats'],nappy:['الحفاض','the nappy','يلبسه تحت ثيابه','he wears under his clothes'],cot:['السرير','the cot','ينام فيه','he sleeps in'],rattle:['الخشخيشة','the rattle','يلعب به فيصدر صوتاً','he shakes to make a sound'],bath:['الحوض','the bath','يستحمّ فيه','he has a bath in'],blanket:['البطانية','the blanket','يدفئه في البرد','keeps him warm'],pram:['العربة','the pram','يتنزّه فيه','he goes out for a walk in']};
const MD={hungry:['جائع','hungry','bottle'],sleepy:['نعسان','sleepy','cot'],dirty:['متّسخ','dirty','bath'],cold:['بردان','cold','blanket'],cry:['ملول','bored','rattle']};
const HD={ball:['الكرة','the ball'],book:['الكتاب','the book'],apple:['التفاحة','the apple'],flower:['الزهرة','the flower'],cup:['الكوب','the cup'],balloon:['البالون','the balloon']};
const cap=s=>s[0].toUpperCase()+s.slice(1);
add('welcome','أهلاً! اليوم سنتكلّم عن العائلة.','Hello! Today we’ll talk about the family.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.tree','هيا نصنع شجرة العائلة.','Let’s make the family tree.','Family tree · intro');add('intro.baby','هيا نعتني بالرضيع.','Let’s look after the baby.','Looking after baby · intro');add('intro.who','من معه؟ هيا نبحث.','Who has it? Let’s look.','Who has it? · intro');add('intro.song','هيا نغنّي أغنية أصابع العائلة.','Let’s sing the finger family song.','Finger family · intro');
// station 1 · family tree
const A1=['grandpa','grandma','dad','mum','brother','sister','baby'],A2=[['dad','mum'],['grandpa','grandma'],['brother','sister'],['mum','baby'],['grandma','brother'],['dad','sister']],A3=[['grandma','brother','mum'],['grandpa','baby','dad'],['mum','sister','grandpa'],['brother','grandma','dad'],['baby','dad','grandma']];
A1.forEach(m=>add('put.'+m,`هذا مكان… ${M[m][0]}.`,`This is the place for… ${M[m][1]}.`,'Family tree · L1'));
A2.forEach(([a,b])=>add(`put2.${a}.${b}`,`نضع ${M[a][0]} و${M[b][0]}.`,`We put ${M[a][1]} and ${M[b][1]}.`,'Family tree · L2 (two people)'));
A3.forEach(([a,b,c])=>add(`put3.${a}.${b}.${c}`,`أولاً ${M[a][0]}، ثم ${M[b][0]}، وفي النهاية ${M[c][0]}.`,`First ${M[a][1]}, then ${M[b][1]}, and last ${M[c][1]}.`,'Family tree · L3 (three in order)'));
add('tree','هذه عائلتي!','This is my family!','Family tree · after each');
// station 2 · looking after the baby
const B1=['bottle','cot','rattle','bath','blanket','pram'],B2=['bottle','bib','nappy','cot','rattle','pram'],B3=[['hungry','sleepy','cold'],['dirty','hungry','cry'],['cold','dirty','sleepy'],['cry','sleepy','hungry'],['sleepy','cold','dirty']];
B1.forEach(x=>add('bring.'+x,`أحضر… ${BI[x][0]}.`,`Bring… ${BI[x][1]}.`,'Looking after baby · L1'));
B2.forEach(x=>add('use.'+x,`أحضر الشيء الذي ${BI[x][2]}.`,`Bring the thing ${BI[x][3].startsWith('keeps')?'that '+BI[x][3]:BI[x][3]}.`,'Looking after baby · L2 (what it is for)'));
B3.forEach(x=>add('feel.'+x.join('.'),`الرضيع ${MD[x[0]][0]}، ثم ${MD[x[1]][0]}، ثم ${MD[x[2]][0]}.`,`The baby is ${MD[x[0]][1]}, then ${MD[x[1]][1]}, then ${MD[x[2]][1]}.`,'Looking after baby · L3 (three feelings → three things)'));
add('smile','انظر! الرضيع يضحك.','Look! The baby is smiling.','Looking after baby · after each');
// station 3 · who has it?
const C1=['ball','book','apple','flower','cup','balloon'],C2=[['ball','book'],['apple','cup'],['flower','balloon'],['book','apple'],['cup','ball'],['balloon','flower']],C3=[['ball','book','apple'],['flower','cup','balloon'],['apple','balloon','ball'],['book','flower','cup'],['cup','apple','balloon']];
const list=(x,e)=>e?x.map((y,i)=>(i?(i===x.length-1?' and ':', '):'')+HD[y][1]).join(''):x.map((y,i)=>(i?' و':'')+HD[y][0]).join('');
C1.forEach(x=>add('has.'+x,`من معه… ${HD[x][0]}؟`,`Who has… ${HD[x][1]}?`,'Who has it? · L1'));
C2.forEach(x=>add('has2.'+x.join('.'),`من معه ${list(x)}؟`,`Who has ${list(x,1)}?`,'Who has it? · L2 (two things)'));
C3.forEach(x=>add('has3.'+x.join('.'),`من معه ${list(x)}؟`,`Who has ${list(x,1)}?`,'Who has it? · L3 (three things)'));
add('me','أنا! أنا معي.','Me! I have them.','Who has it? · after each');
// station 4 · the finger family (our own song)
const F=['dad','mum','brother','sister','baby'],D2=[['dad','mum'],['brother','baby'],['sister','dad'],['mum','brother'],['baby','sister']],D3=[['brother','baby','mum'],['dad','sister','baby'],['mum','dad','brother'],['sister','brother','dad'],['baby','mum','sister']];
F.forEach(m=>add('where.'+m,`أين ${M[m][0]}؟ ها أنا، ها أنا!`,`Where is ${M[m][1]}? Here I am, here I am!`,'Finger family · L1 (sing it)'));
D2.forEach(([a,b])=>add(`where2.${a}.${b}`,`أين ${M[a][0]} و${M[b][0]}؟ ها نحن!`,`Where are ${M[a][1]} and ${M[b][1]}? Here we are!`,'Finger family · L2 (two)'));
D3.forEach(x=>add('where3.'+x.join('.'),`أين ${M[x[0]][0]}؟ وأين ${M[x[1]][0]}؟ وأين ${M[x[2]][0]}؟`,`Where is ${M[x[0]][1]}? And ${M[x[1]][1]}? And ${M[x[2]][1]}?`,'Finger family · L3 (three in order)'));
add('love','أحبّكم كلّكم!','I love you all!','Finger family · the end');
window.MY_FAMILY={sounds,members:M,slots:SLOT,things:BI,moods:MD,held:HD,fingers:F,a1:A1,a2:A2,a3:A3,b1:B1,b2:B2,b3:B3,c1:C1,c2:C2,c3:C3,d2:D2,d3:D3,
 stations:[{id:'tree',title:'شجرة العائلة',titleEn:'Family tree',icon:'tree27'},{id:'baby',title:'نعتني بالرضيع',titleEn:'Looking after baby',icon:'baby27'},{id:'who',title:'من معه؟',titleEn:'Who has it?',icon:'who27'},{id:'song',title:'أصابع العائلة',titleEn:'Finger family',icon:'hand27'}]};
})();
