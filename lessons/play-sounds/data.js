/* Lessons 1–3 (1–3 years, first 1–2 years with hearing aids or implants). Three lessons × four stations × two levels.
   Ideas follow the MED-EL «Lesson Kits for Babies» (01 Routines, 02 Mess, 03 Let's Move): their goals, the parents'
   strategies and the idea of play sounds. All words, rounds, songs and pictures here are our own (simple Modern Standard Arabic).
   Level 1: hear a play sound (or the key word with its play sound) and find the picture, two pictures to choose from.
   Level 2: hear one key word in a short sentence, three pictures. Every station opens with a short coaching card for the
   parent. Sounds: every spoken line is listed once in SOUNDS (each lesson’s sounds/<n>.m4a). */
(()=>{
// The parents' strategies (one per station's coaching card), plain standard Arabic + English.
const COACH={
 listen:{name:'الاستماع أولاً',nameEn:'Listening first',tip:'قولوا الكلمة قبل أن تُروه الشيء. لتعمل أذنه أولاً، ثم عيناه.',tipEn:'Say the word before you show the thing. Ears first, eyes second.'},
 talk:{name:'تحدّثوا، تحدّثوا، تحدّثوا',nameEn:'Talk, talk, talk',tip:'تحدّثوا عن كل ما تفعلونه: «نضع الموزة… الدب جائع… نم نم!»',tipEn:'Talk about everything you do: “We put the banana… teddy is hungry… yum yum!”'},
 highlight:{name:'إبراز الصوت',nameEn:'Acoustic highlighting',tip:'صوت غنائي، أبطأ قليلاً، مع التشديد على الكلمة المهمة ووضعها في آخر الجملة.',tipEn:'Sing-song voice, a little slower, stress the key word and put it last.'},
 hooks:{name:'كلمات الانتباه',nameEn:'Auditory hooks',tip:'«انظر!» «واو!» «أوبّا!» قبل الكلمة تنبّه الأذن لتسمع ما بعدها.',tipEn:'“Look!” “Wow!” “Uh-oh!” before a word wake the ears up for what comes next.'},
 wait:{name:'انتظروا… وانتظروا أكثر',nameEn:'Wait, wait and wait some more',tip:'بعد أن تتكلّموا، عدّوا إلى عشرة في سرّكم وانظروا إليه مبتسمين. أي صوت أو إشارة منه هو دوره.',tipEn:'After you talk, count to ten silently and look at them, smiling. Any sound or gesture is their turn.'},
 closure:{name:'أكمل الجملة',nameEn:'Auditory closure',tip:'ابدؤوا جملة أو أغنية يعرفها وتوقّفوا قبل آخر كلمة: «واحد، اثنان، ثلاثة…» وانتظروا.',tipEn:'Start a line they know and stop before the last word: “Ready, steady…” and wait.'},
 same:{name:'نفس مكان التفكير',nameEn:'The same thinking place',tip:'تحدّثوا عن الشيء الذي ينظر إليه الآن، لا عن شيء آخر.',tipEn:'Talk about what they are looking at right now, not something else.'},
 songs:{name:'الأغاني',nameEn:'Songs',tip:'غنّوا مع حركة: هزّ، تصفيق، قفز. الأغنية تكرّر الكلمات بطريقة جميلة.',tipEn:'Sing with movement: sway, clap, bounce. Songs repeat words in a fun way.'}
};
const it=(pic,l1,l2,l1En,l2En)=>({pic,l1,l2,l1En,l2En});
// The three lessons. scene: what the stage shows; items: the pictures and what is said at each level.
const LESSONS={
 'b-routines':{hero:'routines',stations:[
  {id:'snack',title:'وقت الأكل',titleEn:'Snack time',icon:'snack',coach:'listen',scene:'bear',target:'فم الدب',items:[
   it('food:apple','نم نم… تفاحة!','أعطِ الدبدوب التفاحة.','Yum yum… an apple!','Give teddy the apple.'),
   it('food:banana','نم نم… موزة!','أعطِ الدبدوب الموزة.','Yum yum… a banana!','Give teddy the banana.'),
   it('food:biscuit','قرمش قرمش… بسكويتة!','أعطِ الدبدوب البسكويتة.','Crunch crunch… a biscuit!','Give teddy the biscuit.'),
   it('food:milk','يم يم… حليب!','أعطِ الدبدوب الحليب.','Yum yum… milk!','Give teddy the milk.'),
   it('food:bread','نم نم… خبز!','أعطِ الدبدوب الخبز.','Yum yum… bread!','Give teddy the bread.')]},
  {id:'bath',title:'وقت الحمّام',titleEn:'Bath time',icon:'bath',coach:'highlight',scene:'tub',items:[
   it('animal:cow','مووووووو','ضع البقرة في الحمّام.','Mooooo','Put the cow in the bath.'),
   it('animal:dog','هاو هاو!','ضع الكلب في الحمّام.','Woof woof!','Put the dog in the bath.'),
   it('animal:cat','مياااو','ضع القطة في الحمّام.','Meeow','Put the cat in the bath.'),
   it('animal:duck','واك واك واك','ضع البطة في الحمّام.','Quack quack quack','Put the duck in the bath.'),
   it('animal:sheep','ماااع','ضع الخروف في الحمّام.','Baaa','Put the sheep in the bath.')]},
  {id:'sleep',title:'وقت النوم',titleEn:'Bedtime',icon:'sleep',coach:'hooks',scene:'bed',items:[
   it('doll:sleep','شششش… نام نام','نوّم الطفل.','Shhh… night night','Put the baby to bed.'),
   it('doll:awake','استيييقظ!','نوّم الطفل.','Wake up!','Put the baby to bed.'),
   it('sleeper:bear','شششش… نام نام','نوّم الدبدوب.','Shhh… night night','Put teddy to bed.'),
   it('sleeper:cat','استيييقظ!','نوّم القطة.','Wake up!','Put the cat to bed.')],
   // Level 1 has only two sounds here (sleep, wake up), so each round is one sleeping and one awake child, never two right answers.
   l1pic:{'sleeper:bear':'doll:sleep2','sleeper:cat':'doll:awake2'},
   l1pair:{'doll:sleep':'doll:awake','doll:awake':'doll:sleep','sleeper:bear':'doll:awake2','sleeper:cat':'doll:sleep2'}},
  {id:'monkeys',title:'خمسة قرود',titleEn:'Five little monkeys',icon:'song',coach:'closure',scene:'song',song:'monkeys'}
 ]},
 'b-mess':{hero:'mess',stations:[
  {id:'dough',title:'المعجونة',titleEn:'Playdough',icon:'dough',coach:'highlight',scene:'dough',items:[
   it('dough:roll','لُفّففف… لُفّففف','لفّ المعجونة.','Roooll… roooll','Roll the playdough.'),
   it('dough:cut','قص! قص! قص!','قصّ المعجونة.','Cut! Cut! Cut!','Cut the playdough.'),
   it('dough:squeeze','اعصرررر','اعصر المعجونة.','Squeeeeze','Squeeze the playdough.'),
   it('dough:pat','دق دق دق','دقّ على المعجونة.','Pat pat pat','Pat the playdough.')]},
  {id:'paint',title:'نلوّن الوجه',titleEn:'Painting faces',icon:'paint',coach:'wait',scene:'face',items:[
   it('part:eyes','انظر! العيون.','أين العيون؟','Look! The eyes.','Where are the eyes?'),
   it('part:nose','أين الأنف؟ هنا الأنف.','أين الأنف؟','Where’s the nose? Here’s the nose.','Where is the nose?'),
   it('part:mouth','آآآ… الفم.','أين الفم؟','Aaah… the mouth.','Where is the mouth?'),
   it('part:ears','اسمع… الأذنان.','أين الأذنان؟','Listen… the ears.','Where are the ears?'),
   it('part:hair','شعر شعر شعر.','أين الشعر؟','Hair, hair, hair.','Where is the hair?')]},
  {id:'story',title:'الفأرة الطبّاخة',titleEn:'The little cook mouse',icon:'story',coach:'same',scene:'book',pages:[
   {pic:'mess:cake',text:'الفأرة تريد أن تصنع كعكة. نم نم!',textEn:'Mouse wants to make a cake. Yum yum!',q:'أين الكعكة؟',qEn:'Where is the cake?',ans:'mess:cake',alt:['mess:egg','mess:flour']},
   {pic:'mess:egg',text:'أوبّا! انكسرت البيضة. طق!',textEn:'Uh-oh! The egg broke. Crack!',q:'أين البيضة؟',qEn:'Where is the egg?',ans:'mess:egg',alt:['mess:milk','mess:cake']},
   {pic:'mess:milk',text:'أوبّا! انسكب الحليب. شششش!',textEn:'Uh-oh! The milk spilled. Splash!',q:'أين الحليب؟',qEn:'Where is the milk?',ans:'mess:milk',alt:['mess:flour','mess:egg']},
   {pic:'mess:flour',text:'أوبّا! وقع الطحين. بوووف!',textEn:'Uh-oh! The flour fell. Poof!',q:'أين الطحين؟',qEn:'Where is the flour?',ans:'mess:flour',alt:['mess:cake','mess:milk']},
   {pic:'animal:dog',text:'من يساعد الفأرة؟ الكلب! هاو هاو!',textEn:'Who will help Mouse? Dog! Woof woof!',q:'أين الكلب؟',qEn:'Where is the dog?',ans:'animal:dog',alt:['animal:cat','animal:sheep']},
   {pic:'mess:wipe',text:'امسح امسح امسح… انتهى! نم نم كعكة.',textEn:'Wipe, wipe, wipe… all done! Yum yum, cake.',q:'أين الفأرة؟',qEn:'Where is the mouse?',ans:'mess:mouse',alt:['animal:dog','animal:cat']}]},
  {id:'clean',title:'نرتّب',titleEn:'Cleaning up',icon:'clean',coach:'wait',scene:'table',items:[
   it('mess:wipe','امسح امسح امسح','امسح الطاولة.','Wipe wipe wipe','Wipe the table.'),
   it('mess:clean','انتهى! ذهب الوسخ.','أين الطاولة النظيفة؟','All gone!','Where is the clean table?'),
   it('mess:messy','أوبّا! مزيد من الوسخ.','أين يوجد مزيد من الوسخ؟','Uh-oh! More mess.','Where is there more mess?'),
   it('mess:bye','باي باي!','قل باي.','Bye bye!','Say bye.'),
   it('mess:basket','في السلّة!','ضع الألعاب في السلّة.','In the basket!','Put the toys in the basket.')]}
 ]},
 'b-move':{hero:'move',stations:[
  {id:'tower',title:'البرج',titleEn:'Building towers',icon:'tower',coach:'wait',scene:'tower',items:[
   it('tower:up','فوق… فوق… فووووق!','أين البرج العالي؟','Up… up… uuup!','Where is the tall tower?'),
   it('tower:down','أوبّا! وقع البرج.','أين البرج الذي وقع؟','Uh-oh! The tower fell.','Where is the tower that fell?'),
   it('tower:under-cat','مياو… القطة تحت.','ضع القطة تحت الكأس.','Meeow… cat under.','Put the cat under the cup.'),
   it('tower:on-cat','مياو… القطة فوق.','ضع القطة فوق البرج.','Meeow… cat on top.','Put the cat on the tower.')],
   l1pair:{'tower:under-cat':'tower:on-cat','tower:on-cat':'tower:under-cat'}},
  {id:'cars',title:'السيارات',titleEn:'Vehicle play',icon:'car',coach:'closure',scene:'road',items:[
   it('veh:car','بيب بيب!','أين السيارة؟','Beep beep!','Where is the car?'),
   it('veh:plane','آآآآآآآ','أين الطائرة؟','Aaaaah','Where is the plane?'),
   it('veh:truck','بررررم بررررم','أين الشاحنة؟','Brrmm brrmm','Where is the truck?'),
   it('veh:train','تشو تشو!','أين القطار؟','Choo choo!','Where is the train?'),
   it('veh:firetruck','ني نو ني نو','أين سيارة الإطفاء؟','Nee-naw nee-naw','Where is the fire engine?')]},
  {id:'walk',title:'أغنية المشي',titleEn:'Walking song',icon:'walk',coach:'songs',scene:'song',song:'walk'},
  {id:'acts',title:'ماذا يفعل؟',titleEn:'What is he doing?',icon:'act',coach:'talk',scene:'acts',items:[
   it('act:jump','هوب هوب هوب!','من يقفز؟','Hop hop hop!','Who is jumping?'),
   it('act:run','هيا هيا… ركض!','من يركض؟','Run run run!','Who is running?'),
   it('act:sleep','شششش… نائم.','من ينام؟','Shhh… sleeping.','Who is sleeping?'),
   it('act:eat','نم نم… يأكل.','من يأكل؟','Yum yum… eating.','Who is eating?'),
   it('act:clap','تصفيق! تصفيق!','من يصفّق؟','Clap clap!','Who is clapping?'),
   it('act:drink','غُلغُل غُلغُل… يشرب.','من يشرب؟','Glug glug… drinking.','Who is drinking?')]}
 ]}
};
// The two songs: each verse is a page; after it the child finds one picture (L1: of two, L2: of three).
const SONGS={
 monkeys:[5,4,3,2,1].map(n=>({pic:'monkeys:'+n,
  text:`${['','قرد واحد يقفز','قردان يقفزان','ثلاثة قرود تقفز','أربعة قرود تقفز','خمسة قرود تقفز'][n]} على السرير. هوب هوب! وقع واحد… أوبّا! اتصلت الماما بالطبيب، فقال الطبيب: لا! لا قفز على السرير!`,
  textEn:`${['','One little monkey','Two little monkeys','Three little monkeys','Four little monkeys','Five little monkeys'][n]} jumping on the bed. Hop hop! One fell off… uh-oh! Mama called the doctor and the doctor said: No! No more jumping on the bed!`,
  q:n%2?'أين الطبيب؟':'أين الماما؟',qEn:n%2?'Where is the doctor?':'Where is Mama?',ans:n%2?'monkey:doc':'monkey:mom',alt:[n%2?'monkey:mom':'monkey:doc','monkey:sit']})),
 walk:[['bee','knee','نحلة','ركبتي','الركبة','a bee','my knee'],['bird','nose','عصفورة','أنفي','الأنف','a bird','my nose'],['cat','ear','قطة','أذني','الأذن','a cat','my ear'],['duck','toes','بطة','أصابيعي','الأصابيع','a duck','my toes']].map(([a,b,an,bn,qn,aEn,bEn])=>({
  pic:a==='bee'||a==='bird'?'body:'+a:'animal:'+a,text:`نمشي نمشي نمشي… هذه ${an}! ${an} ${an}، وقفت على ${bn}.`,textEn:`Walk, walk, walking… we see ${aEn}! It landed on ${bEn}.`,
  q:`أين ${qn}؟`,qEn:`Where is ${bEn.replace('my ','the ')}?`,ans:'body:'+b,alt:['knee','nose','ear','toes'].filter(x=>x!==b).map(x=>'body:'+x)}))
};
// Every spoken line once per lesson, numbered in this order (lessons/NN-name/sounds/<n>.m4a): keep the order stable.
const SOUNDS={};
for(const[id,L]of Object.entries(LESSONS)){
 const list=SOUNDS[id]=[],seen=new Set();
 const add=(text,textEn,use)=>{if(text&&!seen.has(text)){seen.add(text);list.push({n:list.length+1,text,textEn,use});}};
 add('هيا نسمع!','Let’s listen!','Start');add('رائع!','Well done!','Station done');add('مرة أخرى… اسمع.','Again… listen.','Try again');add('انتهينا! رائع.','All done! Great job.','Lesson done');
 for(const s of L.stations){
  (s.items||[]).forEach(i=>{add(i.l1,i.l1En,s.titleEn+' · L1');add(i.l2,i.l2En,s.titleEn+' · L2');});
  (s.pages||SONGS[s.song]||[]).forEach(p=>{add(p.text,p.textEn,s.titleEn+' · page');add(p.q,p.qEn,s.titleEn+' · question');});
 }
}
window.PLAY_DATA={COACH,LESSONS,SONGS,SOUNDS};
})();
