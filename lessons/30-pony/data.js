'use strict';
/* Lesson 30 · سامي يركب المهر — a story lesson. The idea (a child's first pony ride, a toy rabbit, a cat) comes from a MED-EL
   reader; the Arabic story is our own adaptation (Sami, Arnoob, a riding club, a Syrian family), not a translation.
   The Syrian spoken lines are in assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add("welcome","أهلاً! اليوم سنقرأ قصة سامي والمهر.","Hello! Today we read the story of Sami and the pony.","Start");
add("listen","اسمع جيداً.","Listen carefully.","Before each station");
add("bravo","رائع!","Well done!","Station done");
add("again","اسمع مرة أخرى.","Listen again.","After a wrong choice");
add("done","انتهينا! عمل رائع.","All done! Great job.","Lesson done");
add("intro.story","هيا نقرأ القصة.","Let’s read the story.","The story · intro");
add("intro.words","ماذا يحتاج سامي؟","What does Sami need?","What Sami needs · intro");
add("intro.events","ماذا حدث في القصة؟","What happened in the story?","What happened · intro");
add("intro.order","هيا نرتّب القصة.","Let’s put the story in order.","Story order · intro");
add("end","وانتهت القصة!","And that is the end of the story!","The story · the end");
add("p.hello","هذا سامي. وهذا أرنوب، أرنبه الصغير.","This is Sami. And this is Arnoob, his little rabbit.","The story · page 1");
add("q.hello","هيا نذهب لنرى المهر!","Let’s go and see the pony!","The story · page 1 (who said it, L2–3)");
add("ask.hello","من صديق سامي الصغير؟","Who is Sami’s little friend?","The story · page 1 question (L3)");
add("p.car","ركب سامي السيارة مع بابا. برررم!","Sami got in the car with Dad. Brrrm!","The story · page 2");
add("q.car","اربط الحزام يا سامي.","Buckle up, Sami.","The story · page 2 (who said it, L2–3)");
add("ask.car","بماذا ذهبوا إلى المهر؟","How did they go to the pony?","The story · page 2 question (L3)");
add("p.arrive","وصلوا إلى نادي الخيل. لبس سامي الخوذة.","They reached the riding club. Sami put on the helmet.","The story · page 3");
add("q.arrive","آي! لا تشدّ أذني!","Ouch! Don’t pull my ear!","The story · page 3 (who said it, L2–3)");
add("ask.arrive","ماذا لبس سامي على رأسه؟","What did Sami put on his head?","The story · page 3 question (L3)");
add("p.brush","سامي يمشّط المهر بالفرشاة.","Sami brushes the pony with the brush.","The story · page 4");
add("q.brush","مياو! أنا أتفرّج.","Miaow! I’m watching.","The story · page 4 (who said it, L2–3)");
add("ask.brush","بماذا يمشّط سامي المهر؟","What does Sami brush the pony with?","The story · page 4 question (L3)");
add("p.pony","المهر جاهز. له ذيل طويل وأربع أرجل.","The pony is ready. It has a long tail and four legs.","The story · page 5");
add("q.pony","هِيييه!","Neigh!","The story · page 5 (who said it, L2–3)");
add("ask.pony","من له ذيل طويل؟","Who has a long tail?","The story · page 5 question (L3)");
add("p.ride","جلس سامي على السرج وركب المهر.","Sami sat on the saddle and rode the pony.","The story · page 6");
add("q.ride","امسك جيداً!","Hold on tight!","The story · page 6 (who said it, L2–3)");
add("ask.ride","أين جلس سامي؟","Where did Sami sit?","The story · page 6 question (L3)");
add("p.carrot","أعطى سامي المهر جزرة. قرط قرط!","Sami gave the pony a carrot. Crunch crunch!","The story · page 7");
add("q.carrot","جاء دوري لأركب!","My turn to ride!","The story · page 7 (who said it, L2–3)");
add("ask.carrot","ماذا أكل المهر؟","What did the pony eat?","The story · page 7 question (L3)");
add("p.hay","اختبأ أرنوب في القشّ.","Arnoob hid in the hay.","The story · page 8");
add("q.hay","أين أنت يا أرنوب؟","Where are you, Arnoob?","The story · page 8 (who said it, L2–3)");
add("ask.hay","أين اختبأ أرنوب؟","Where did Arnoob hide?","The story · page 8 question (L3)");
add("p.big","ركب سامي الحصان الكبير مع بابا. طق طق!","Sami rode the big horse with Dad. Clip clop!","The story · page 9");
add("q.big","الحصان أكبر من المهر!","The horse is bigger than the pony!","The story · page 9 (who said it, L2–3)");
add("ask.big","على ماذا ركب سامي مع بابا؟","What did Sami ride with Dad?","The story · page 9 question (L3)");
add("p.home","رجعوا بالسيارة إلى البيت. مع السلامة يا مهر!","They drove home. Bye-bye, pony!","The story · page 10");
add("q.home","كان يوماً جميلاً.","It was a lovely day.","The story · page 10 (who said it, L2–3)");
add("ask.home","لمن قالوا: مع السلامة؟","Who did they say bye-bye to?","The story · page 10 question (L3)");
add("ev.hello","سامي يلوّح بيده.","Sami waves.","What happened / story order");
add("ev.car","سامي في السيارة.","Sami is in the car.","What happened / story order");
add("ev.arrive","بابا يقول: مرحباً.","Dad says hello.","What happened / story order");
add("ev.brush","سامي يمشّط المهر.","Sami brushes the pony.","What happened / story order");
add("ev.pony","المهر جاهز.","The pony is ready.","What happened / story order");
add("ev.ride","سامي يركب المهر.","Sami rides the pony.","What happened / story order");
add("ev.carrot","المهر يأكل جزرة.","The pony eats a carrot.","What happened / story order");
add("ev.hay","أرنوب في القشّ.","Arnoob is in the hay.","What happened / story order");
add("ev.big","سامي وبابا على الحصان.","Sami and Dad are on the horse.","What happened / story order");
add("ev.home","رجعوا إلى البيت.","They went home.","What happened / story order");
add("next.hello","بعدما لوّح سامي… ماذا حدث؟","After Sami waved… what happened?","What happened · L3 (what next)");
add("next.car","بعدما ركبوا السيارة… ماذا حدث؟","After they got in the car… what happened?","What happened · L3 (what next)");
add("next.arrive","بعدما وصلوا إلى النادي… ماذا حدث؟","After they reached the club… what happened?","What happened · L3 (what next)");
add("next.brush","بعدما مشّط سامي المهر… ماذا حدث؟","After Sami brushed the pony… what happened?","What happened · L3 (what next)");
add("next.pony","بعدما جهز المهر… ماذا حدث؟","After the pony was ready… what happened?","What happened · L3 (what next)");
add("next.ride","بعدما ركب سامي المهر… ماذا حدث؟","After Sami rode the pony… what happened?","What happened · L3 (what next)");
add("next.carrot","بعدما أكل المهر الجزرة… ماذا حدث؟","After the pony ate the carrot… what happened?","What happened · L3 (what next)");
add("next.hay","بعدما اختبأ أرنوب… ماذا حدث؟","After Arnoob hid… what happened?","What happened · L3 (what next)");
add("next.big","بعدما ركبوا الحصان الكبير… ماذا حدث؟","After they rode the big horse… what happened?","What happened · L3 (what next)");
add("need.carrot","سامي يحتاج… الجزرة.","Sami needs… the carrot.","What Sami needs · L1");
add("need.brush","سامي يحتاج… الفرشاة.","Sami needs… the brush.","What Sami needs · L1");
add("need.hay","سامي يحتاج… القشّ.","Sami needs… the hay.","What Sami needs · L1");
add("need.helmet","سامي يحتاج… الخوذة.","Sami needs… the helmet.","What Sami needs · L1");
add("need.saddle","سامي يحتاج… السرج.","Sami needs… the saddle.","What Sami needs · L1");
add("need.car","سامي يحتاج… السيارة.","Sami needs… the car.","What Sami needs · L1");
add("need2.helmet.brush","سامي يحتاج الخوذة والفرشاة.","Sami needs the helmet and the brush.","What Sami needs · L2 (two)");
add("need2.carrot.hay","سامي يحتاج الجزرة والقشّ.","Sami needs the carrot and the hay.","What Sami needs · L2 (two)");
add("need2.saddle.helmet","سامي يحتاج السرج والخوذة.","Sami needs the saddle and the helmet.","What Sami needs · L2 (two)");
add("need2.brush.carrot","سامي يحتاج الفرشاة والجزرة.","Sami needs the brush and the carrot.","What Sami needs · L2 (two)");
add("need2.hay.saddle","سامي يحتاج القشّ والسرج.","Sami needs the hay and the saddle.","What Sami needs · L2 (two)");
add("need2.car.helmet","سامي يحتاج السيارة والخوذة.","Sami needs the car and the helmet.","What Sami needs · L2 (two)");
add("need3.helmet.saddle.carrot","هات الخوذة، ثم السرج، ثم الجزرة.","Bring the helmet, then the saddle, then the carrot.","What Sami needs · L3 (three in order)");
add("need3.brush.hay.car","هات الفرشاة، ثم القشّ، ثم السيارة.","Bring the brush, then the hay, then the car.","What Sami needs · L3 (three in order)");
add("need3.carrot.helmet.brush","هات الجزرة، ثم الخوذة، ثم الفرشاة.","Bring the carrot, then the helmet, then the brush.","What Sami needs · L3 (three in order)");
add("need3.saddle.car.hay","هات السرج، ثم السيارة، ثم القشّ.","Bring the saddle, then the car, then the hay.","What Sami needs · L3 (three in order)");
add("need3.hay.brush.helmet","هات القشّ، ثم الفرشاة، ثم الخوذة.","Bring the hay, then the brush, then the helmet.","What Sami needs · L3 (three in order)");
window.MY_PONY={sounds,pages:[{"id": "hello", "word": "rabbit", "who": "sami", "ans": "rabbit"}, {"id": "car", "word": "car", "who": "dad", "ans": "car"}, {"id": "arrive", "word": "helmet", "who": "rabbit", "ans": "helmet"}, {"id": "brush", "word": "brush", "who": "cat", "ans": "brush"}, {"id": "pony", "word": "pony", "who": "pony", "ans": "pony"}, {"id": "ride", "word": "saddle", "who": "dad", "ans": "saddle"}, {"id": "carrot", "word": "carrot", "who": "cat", "ans": "carrot"}, {"id": "hay", "word": "hay", "who": "sami", "ans": "hay"}, {"id": "big", "word": "horse", "who": "sami", "ans": "horse"}, {"id": "home", "word": "car", "who": "dad", "ans": "pony"}],
 things:{"carrot": ["الجزرة", "the carrot"], "brush": ["الفرشاة", "the brush"], "hay": ["القشّ", "the hay"], "helmet": ["الخوذة", "the helmet"], "saddle": ["السرج", "the saddle"], "car": ["السيارة", "the car"]},
 who:{sami:['سامي','Sami'],dad:['بابا','Dad'],rabbit:['أرنوب','Arnoob'],cat:['القطّ بسبوس','Bisbous the cat'],pony:['المهر','the pony']},
 more:{rabbit:['أرنوب','Arnoob'],pony:['المهر','the pony'],horse:['الحصان','the horse'],cat:['القطّ','the cat']},
 w2:[["helmet", "brush"], ["carrot", "hay"], ["saddle", "helmet"], ["brush", "carrot"], ["hay", "saddle"], ["car", "helmet"]],w3:[["helmet", "saddle", "carrot"], ["brush", "hay", "car"], ["carrot", "helmet", "brush"], ["saddle", "car", "hay"], ["hay", "brush", "helmet"]],
 stations:[{id:'story',title:'القصة',titleEn:'The story',icon:'story30'},{id:'words',title:'ماذا يحتاج سامي؟',titleEn:'What does Sami need?',icon:'words30'},{id:'events',title:'ماذا حدث؟',titleEn:'What happened?',icon:'events30'},{id:'order',title:'نرتّب القصة',titleEn:'Story order',icon:'order30'}]};
})();
