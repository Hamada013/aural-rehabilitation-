/* Lessons 1–3 (1–3 years, first 1–2 years with hearing aids or implants). Three lessons × four stations × two levels.
   Ideas follow the MED-EL «Lesson Kits for Babies» (01 Routines, 02 Mess, 03 Let's Move): their goals, the parents'
   strategies and the idea of play sounds. All words, rounds, songs and pictures here are our own (Syrian Arabic).
   Level 1: hear a play sound (or the key word with its play sound) and find the picture, two pictures to choose from.
   Level 2: hear one key word in a short sentence, three pictures. Every station opens with a short coaching card for the
   parent. Sounds: every spoken line is listed once in SOUNDS (each lesson’s sounds/<n>.m4a). */
(()=>{
// The parents' strategies (one per station's coaching card), plain Syrian Arabic + English.
const COACH={
 listen:{name:'الاستماع أولاً',nameEn:'Listening first',tip:'قولي الكلمة قبل ما توري الشي. خلّي ودنه تشتغل أول، وبعدين عيونه.',tipEn:'Say the word before you show the thing. Ears first, eyes second.'},
 talk:{name:'احكي احكي احكي',nameEn:'Talk, talk, talk',tip:'احكي عن كل شي عم تعملوه: «عم نحط الموزة… الدب جوعان… نام نام!»',tipEn:'Talk about everything you do: “We put the banana… teddy is hungry… yum yum!”'},
 highlight:{name:'إبراز الصوت',nameEn:'Acoustic highlighting',tip:'صوت غنائي، أبطأ شوي، وشدّي عالكلمة المهمة وحطّيها بآخر الجملة.',tipEn:'Sing-song voice, a little slower, stress the key word and put it last.'},
 hooks:{name:'كلمات الانتباه',nameEn:'Auditory hooks',tip:'«شوف!» «واو!» «أوبّا!» قبل الكلمة بتصحّي الودن لتسمع اللي بعدها.',tipEn:'“Look!” “Wow!” “Uh-oh!” before a word wake the ears up for what comes next.'},
 wait:{name:'استني… استني كمان',nameEn:'Wait, wait and wait some more',tip:'بعد ما تحكي، استني لعشرة بقلبك وتطلّعي فيه مبتسمة. أي صوت أو إشارة منه هي دوره.',tipEn:'After you talk, count to ten silently and look at them, smiling. Any sound or gesture is their turn.'},
 closure:{name:'كمّل الجملة',nameEn:'Auditory closure',tip:'ابدئي جملة أو أغنية يعرفها ووقفي قبل آخر كلمة: «واحد، اتنين، تلاتة…» واستني.',tipEn:'Start a line they know and stop before the last word: “Ready, steady…” and wait.'},
 same:{name:'نفس مكان التفكير',nameEn:'The same thinking place',tip:'احكي عن الشي اللي هو عم يطلّع عليه هلّق، مش عن شي تاني.',tipEn:'Talk about what they are looking at right now, not something else.'},
 songs:{name:'الأغاني',nameEn:'Songs',tip:'غنّوا مع حركة: هزّ، تصفيق، نطّ. الأغنية بتكرّر الكلمات بطريقة حلوة.',tipEn:'Sing with movement: sway, clap, bounce. Songs repeat words in a fun way.'}
};
const it=(pic,l1,l2,l1En,l2En)=>({pic,l1,l2,l1En,l2En});
// The three lessons. scene: what the stage shows; items: the pictures and what is said at each level.
const LESSONS={
 'b-routines':{hero:'routines',stations:[
  {id:'snack',title:'وقت الأكل',titleEn:'Snack time',icon:'snack',coach:'listen',scene:'bear',target:'فم الدب',items:[
   it('food:apple','نام نام… تفاحة!','عطي الدبدوب التفاحة.','Yum yum… an apple!','Give teddy the apple.'),
   it('food:banana','نام نام… موزة!','عطي الدبدوب الموزة.','Yum yum… a banana!','Give teddy the banana.'),
   it('food:biscuit','قرمش قرمش… بسكوتة!','عطي الدبدوب البسكوتة.','Crunch crunch… a biscuit!','Give teddy the biscuit.'),
   it('food:milk','غلّ غلّ… حليب!','عطي الدبدوب الحليب.','Glug glug… milk!','Give teddy the milk.'),
   it('food:bread','نام نام… خبزة!','عطي الدبدوب الخبزة.','Yum yum… bread!','Give teddy the bread.')]},
  {id:'bath',title:'وقت الحمّام',titleEn:'Bath time',icon:'bath',coach:'highlight',scene:'tub',items:[
   it('animal:cow','مووووووو','حطّ البقرة بالحمّام.','Mooooo','Put the cow in the bath.'),
   it('animal:dog','هاو هاو!','حطّ الكلب بالحمّام.','Woof woof!','Put the dog in the bath.'),
   it('animal:cat','مياااو','حطّ البسّة بالحمّام.','Meeow','Put the cat in the bath.'),
   it('animal:duck','واك واك واك','حطّ البطّة بالحمّام.','Quack quack quack','Put the duck in the bath.'),
   it('animal:sheep','ماااع','حطّ الخاروف بالحمّام.','Baaa','Put the sheep in the bath.')]},
  {id:'sleep',title:'وقت النوم',titleEn:'Bedtime',icon:'sleep',coach:'hooks',scene:'bed',items:[
   it('doll:sleep','شششش… نام نام','نيّم البيبي.','Shhh… night night','Put the baby to bed.'),
   it('doll:awake','فيييق!','نيّم البيبي.','Wake up!','Put the baby to bed.'),
   it('sleeper:bear','شششش… نام نام','نيّم الدبدوب.','Shhh… night night','Put teddy to bed.'),
   it('sleeper:cat','فيييق!','نيّم البسّة.','Wake up!','Put the cat to bed.')],
   l1pair:{'sleeper:bear':'doll:sleep','sleeper:cat':'doll:awake'}},
  {id:'monkeys',title:'خمس قرود',titleEn:'Five little monkeys',icon:'song',coach:'closure',scene:'song',song:'monkeys'}
 ]},
 'b-mess':{hero:'mess',stations:[
  {id:'dough',title:'المعجونة',titleEn:'Playdough',icon:'dough',coach:'highlight',scene:'dough',items:[
   it('dough:roll','دوووووّر… دوووووّر','دوّر المعجونة.','Roooll… roooll','Roll the playdough.'),
   it('dough:cut','قص! قص! قص!','قصّ المعجونة.','Cut! Cut! Cut!','Cut the playdough.'),
   it('dough:squeeze','اعصرررر','اعصر المعجونة.','Squeeeeze','Squeeze the playdough.'),
   it('dough:pat','دق دق دق','دقّ عالمعجونة.','Pat pat pat','Pat the playdough.')]},
  {id:'paint',title:'نلوّن الوجه',titleEn:'Painting faces',icon:'paint',coach:'wait',scene:'face',items:[
   it('part:eyes','شوف! العيون.','وين العيون؟','Look! The eyes.','Where are the eyes?'),
   it('part:nose','وين الأنف؟ هون الأنف.','وين الأنف؟','Where’s the nose? Here’s the nose.','Where is the nose?'),
   it('part:mouth','آآآ… التمّ.','وين التمّ؟','Aaah… the mouth.','Where is the mouth?'),
   it('part:ears','اسمع… الدينات.','وين الدينات؟','Listen… the ears.','Where are the ears?'),
   it('part:hair','شعر شعر شعر.','وين الشعر؟','Hair, hair, hair.','Where is the hair?')]},
  {id:'story',title:'الفارة الطبّاخة',titleEn:'The little cook mouse',icon:'story',coach:'same',scene:'book',pages:[
   {pic:'mess:cake',text:'الفارة بدها تعمل كعكة. نام نام!',textEn:'Mouse wants to make a cake. Yum yum!',q:'وين الكعكة؟',qEn:'Where is the cake?',ans:'mess:cake',alt:['mess:egg','mess:flour']},
   {pic:'mess:egg',text:'أوبّا! انكسرت البيضة. طق!',textEn:'Uh-oh! The egg broke. Crack!',q:'وين البيضة؟',qEn:'Where is the egg?',ans:'mess:egg',alt:['mess:milk','mess:cake']},
   {pic:'mess:milk',text:'أوبّا! انكبّ الحليب. شششش!',textEn:'Uh-oh! The milk spilled. Splash!',q:'وين الحليب؟',qEn:'Where is the milk?',ans:'mess:milk',alt:['mess:flour','mess:egg']},
   {pic:'mess:flour',text:'أوبّا! وقع الطحين. بوووف!',textEn:'Uh-oh! The flour fell. Poof!',q:'وين الطحين؟',qEn:'Where is the flour?',ans:'mess:flour',alt:['mess:cake','mess:milk']},
   {pic:'animal:dog',text:'مين بيساعد الفارة؟ الكلب! هاو هاو!',textEn:'Who will help Mouse? Dog! Woof woof!',q:'وين الكلب؟',qEn:'Where is the dog?',ans:'animal:dog',alt:['animal:cat','animal:sheep']},
   {pic:'mess:wipe',text:'امسح امسح امسح… خلص! نام نام كعكة.',textEn:'Wipe, wipe, wipe… all done! Yum yum, cake.',q:'وين الفارة؟',qEn:'Where is the mouse?',ans:'mess:mouse',alt:['animal:dog','animal:cat']}]},
  {id:'clean',title:'نرتّب',titleEn:'Cleaning up',icon:'clean',coach:'wait',scene:'table',items:[
   it('mess:wipe','امسح امسح امسح','امسح الطاولة.','Wipe wipe wipe','Wipe the table.'),
   it('mess:clean','خلص! راح الوسخ.','وين الطاولة النضيفة؟','All gone!','Where is the clean table?'),
   it('mess:messy','أوبّا! كمان وسخ.','وين في كمان وسخ؟','Uh-oh! More mess.','Where is there more mess?'),
   it('mess:bye','باي باي!','قول باي.','Bye bye!','Say bye.'),
   it('mess:basket','بالسلّة!','حطّ الألعاب بالسلّة.','In the basket!','Put the toys in the basket.')]}
 ]},
 'b-move':{hero:'move',stations:[
  {id:'tower',title:'البرج',titleEn:'Building towers',icon:'tower',coach:'wait',scene:'tower',items:[
   it('tower:up','فوق… فوق… فووووق!','وين البرج العالي؟','Up… up… uuup!','Where is the tall tower?'),
   it('tower:down','أوبّا! وقع البرج.','وين البرج اللي وقع؟','Uh-oh! The tower fell.','Where is the tower that fell?'),
   it('tower:under-cat','مياو… البسّة تحت.','حطّ البسّة تحت الكاسة.','Meeow… cat under.','Put the cat under the cup.'),
   it('tower:on-cat','مياو… البسّة فوق.','حطّ البسّة فوق البرج.','Meeow… cat on top.','Put the cat on the tower.')],
   l1pair:{'tower:under-cat':'tower:on-cat','tower:on-cat':'tower:under-cat'}},
  {id:'cars',title:'السيارات',titleEn:'Vehicle play',icon:'car',coach:'closure',scene:'road',items:[
   it('veh:car','بيب بيب!','وين السيارة؟','Beep beep!','Where is the car?'),
   it('veh:plane','آآآآآآآ','وين الطيارة؟','Aaaaah','Where is the plane?'),
   it('veh:truck','بررررم بررررم','وين الكميون؟','Brrmm brrmm','Where is the truck?'),
   it('veh:train','تشو تشو!','وين القطار؟','Choo choo!','Where is the train?'),
   it('veh:firetruck','ني نو ني نو','وين سيارة الإطفاء؟','Nee-naw nee-naw','Where is the fire engine?')]},
  {id:'walk',title:'أغنية المشي',titleEn:'Walking song',icon:'walk',coach:'songs',scene:'song',song:'walk'},
  {id:'acts',title:'شو عم يعمل؟',titleEn:'What is he doing?',icon:'act',coach:'talk',scene:'acts',items:[
   it('act:jump','هوب هوب هوب!','مين عم ينطّ؟','Hop hop hop!','Who is jumping?'),
   it('act:run','يلّا يلّا… ركض!','مين عم يركض؟','Run run run!','Who is running?'),
   it('act:sleep','شششش… نايم.','مين نايم؟','Shhh… sleeping.','Who is sleeping?'),
   it('act:eat','نام نام… عم ياكل.','مين عم ياكل؟','Yum yum… eating.','Who is eating?'),
   it('act:clap','تصفيق! تصفيق!','مين عم يصفّق؟','Clap clap!','Who is clapping?'),
   it('act:drink','غلّ غلّ… عم يشرب.','مين عم يشرب؟','Glug glug… drinking.','Who is drinking?')]}
 ]}
};
// The two songs: each verse is a page; after it the child finds one picture (L1: of two, L2: of three).
const SONGS={
 monkeys:[5,4,3,2,1].map(n=>({pic:'monkeys:'+n,
  text:`${['','قرد واحد','قردين','تلات قرود','أربع قرود','خمس قرود'][n]} عم ينطّوا عالتخت. هوب هوب! وقع واحد… أوبّا! الماما حكت الدكتور، والدكتور قال: لا! ما في نطّ عالتخت!`,
  textEn:`${['','One little monkey','Two little monkeys','Three little monkeys','Four little monkeys','Five little monkeys'][n]} jumping on the bed. Hop hop! One fell off… uh-oh! Mama called the doctor and the doctor said: No! No more jumping on the bed!`,
  q:n%2?'وين الدكتور؟':'وين الماما؟',qEn:n%2?'Where is the doctor?':'Where is Mama?',ans:n%2?'monkey:doc':'monkey:mom',alt:[n%2?'monkey:mom':'monkey:doc','monkey:sit']})),
 walk:[['bee','knee','نحلة','ركبتي','الركبة','a bee','my knee'],['bird','nose','عصفورة','أنفي','الأنف','a bird','my nose'],['cat','ear','بسّة','دينتي','الدينة','a cat','my ear'],['duck','toes','بطّة','أصابيعي','الأصابيع','a duck','my toes']].map(([a,b,an,bn,qn,aEn,bEn])=>({
  pic:a==='bee'||a==='bird'?'body:'+a:'animal:'+a,text:`نمشي نمشي نمشي… شفنا ${an}! ${an} ${an}، تعي لعند ${bn}.`,textEn:`Walk, walk, walking… we see ${aEn}! Come and sit on ${bEn}.`,
  q:`وين ${qn}؟`,qEn:`Where is ${bEn.replace('my ','the ')}?`,ans:'body:'+b,alt:['knee','nose','ear','toes'].filter(x=>x!==b).map(x=>'body:'+x)}))
};
// Every spoken line once per lesson, numbered in this order (lessons/NN-name/sounds/<n>.m4a): keep the order stable.
const SOUNDS={};
for(const[id,L]of Object.entries(LESSONS)){
 const list=SOUNDS[id]=[],seen=new Set();
 const add=(text,textEn,use)=>{if(text&&!seen.has(text)){seen.add(text);list.push({n:list.length+1,text,textEn,use});}};
 add('يلّا نسمع!','Let’s listen!','Start');add('برافو!','Well done!','Station done');add('مرة تانية… اسمع.','Again… listen.','Try again');add('خلصنا! شاطر.','All done! Great job.','Lesson done');
 for(const s of L.stations){
  (s.items||[]).forEach(i=>{add(i.l1,i.l1En,s.titleEn+' · L1');add(i.l2,i.l2En,s.titleEn+' · L2');});
  (s.pages||SONGS[s.song]||[]).forEach(p=>{add(p.text,p.textEn,s.titleEn+' · page');add(p.q,p.qEn,s.titleEn+' · question');});
 }
}
window.PLAY_DATA={COACH,LESSONS,SONGS,SOUNDS};
})();
