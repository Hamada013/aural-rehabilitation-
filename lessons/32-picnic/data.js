'use strict';
/* Lesson 32 · سيران عند النهر — a story lesson. Adapted (not translated) from a MED-EL reader: a Syrian «سيران» by the river — the mat under a tree, the grill, tea from the teapot, watermelon.
   The Syrian spoken lines are in assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add("welcome","أهلاً! اليوم نذهب في سيران إلى النهر.","Hello! Today we go on a picnic by the river.","Start");
add("listen","اسمع جيداً.","Listen carefully.","Before each station");
add("bravo","رائع!","Well done!","Station done");
add("again","اسمع مرة أخرى.","Listen again.","After a wrong choice");
add("done","انتهينا! عمل رائع.","All done! Great job.","Lesson done");
add("intro.story","هيا نقرأ القصة.","Let’s read the story.","The story · intro");
add("intro.words","ماذا نأخذ معنا؟","What do we take with us?","Things · intro");
add("intro.events","ماذا حدث في القصة؟","What happened in the story?","What happened · intro");
add("intro.order","هيا نرتّب القصة.","Let’s put the story in order.","Story order · intro");
add("end","وانتهى السيران!","And the picnic is over!","The story · the end");
add("p.arrive","وصلت العائلة بالسيارة إلى النهر. يا له من يوم مشمس!","The family drove to the river. What a sunny day!","The story · page 1");
add("q.arrive","كلّ واحد يحمل شيئاً.","Everyone carries something.","The story · page 1 (who said it, L2–3)");
add("ask.arrive","بماذا وصلوا إلى النهر؟","How did they get to the river?","The story · page 1 question (L3)");
add("p.stones","بابا يحمل السلّة، وسلمى تمشي على الحجارة فوق الماء.","Dad carries the basket, and Salma walks on the stones over the water.","The story · page 2");
add("q.stones","انتبهي يا سلمى!","Careful, Salma!","The story · page 2 (who said it, L2–3)");
add("ask.stones","ماذا يحمل بابا؟","What is Dad carrying?","The story · page 2 question (L3)");
add("p.rug","فرشت ماما الحصيرة تحت الشجرة.","Mum spread the mat under the tree.","The story · page 3");
add("q.rug","هنا يوجد ظلّ!","There’s shade here!","The story · page 3 (who said it, L2–3)");
add("ask.rug","ماذا فرشت ماما تحت الشجرة؟","What did Mum spread under the tree?","The story · page 3 question (L3)");
add("p.grill","أشعل بابا المنقل وشوى اللحم.","Dad lit the grill and grilled the meat.","The story · page 4");
add("q.grill","الأكل جاهز بعد قليل!","The food is nearly ready!","The story · page 4 (who said it, L2–3)");
add("ask.grill","على ماذا شوى بابا اللحم؟","What did Dad grill the meat on?","The story · page 4 question (L3)");
add("p.tea","ماما تصبّ الشاي من الإبريق.","Mum pours tea from the teapot.","The story · page 5");
add("q.tea","من يريد شاياً؟","Who wants tea?","The story · page 5 (who said it, L2–3)");
add("ask.tea","من أين صبّت ماما الشاي؟","What did Mum pour the tea from?","The story · page 5 question (L3)");
add("p.net","سامي يصطاد بالشبكة في النهر.","Sami fishes with the net in the river.","The story · page 6");
add("q.net","سمكة صغيرة!","A little fish!","The story · page 6 (who said it, L2–3)");
add("ask.net","بماذا يصطاد سامي؟","What is Sami fishing with?","The story · page 6 question (L3)");
add("p.gun","رشّ سامي بابا بمسدّس الماء. طشّ!","Sami squirted Dad with the water pistol. Splash!","The story · page 7");
add("q.gun","آه! الماء بارد!","Ah! The water is cold!","The story · page 7 (who said it, L2–3)");
add("ask.gun","بماذا رشّ سامي بابا؟","What did Sami squirt Dad with?","The story · page 7 question (L3)");
add("p.ball","لعب سامي وسلمى بالكرة.","Sami and Salma played with the ball.","The story · page 8");
add("q.ball","ارمِ الكرة إليّ!","Throw the ball to me!","The story · page 8 (who said it, L2–3)");
add("ask.ball","بماذا لعب سامي وسلمى؟","What did Sami and Salma play with?","The story · page 8 question (L3)");
add("p.melon","قطع بابا البطيخة. ما أحلاها!","Dad cut the watermelon. How sweet!","The story · page 9");
add("q.melon","أريد قطعة أنا أيضاً!","I want a piece too!","The story · page 9 (who said it, L2–3)");
add("ask.melon","ماذا قطع بابا؟","What did Dad cut?","The story · page 9 question (L3)");
add("p.home","طوت ماما الحصيرة، ورجعوا إلى البيت.","Mum folded the mat, and they went home.","The story · page 10");
add("q.home","أريد سيراناً كلّ يوم!","I want a picnic every day!","The story · page 10 (who said it, L2–3)");
add("ask.home","ماذا طوت ماما؟","What did Mum fold?","The story · page 10 question (L3)");
add("ev.arrive","العائلة تصل إلى النهر.","The family gets to the river.","What happened / story order");
add("ev.stones","سلمى تقطع النهر.","Salma crosses the river.","What happened / story order");
add("ev.rug","ماما تفرش الحصيرة.","Mum spreads the mat.","What happened / story order");
add("ev.grill","بابا يشوي على المنقل.","Dad grills on the grill.","What happened / story order");
add("ev.tea","ماما تصبّ الشاي.","Mum pours the tea.","What happened / story order");
add("ev.net","سامي يصطاد سمكة.","Sami catches a fish.","What happened / story order");
add("ev.gun","سامي يرشّ بابا بالماء.","Sami squirts Dad with water.","What happened / story order");
add("ev.ball","سامي وسلمى يلعبان بالكرة.","Sami and Salma play ball.","What happened / story order");
add("ev.melon","الجميع يأكلون البطيخ.","Everyone eats watermelon.","What happened / story order");
add("ev.home","رجعوا إلى البيت.","They went home.","What happened / story order");
add("next.arrive","بعدما وصلوا إلى النهر… ماذا حدث؟","After they reached the river… what happened?","What happened · L3 (what next)");
add("next.stones","بعدما قطعت سلمى النهر… ماذا حدث؟","After Salma crossed the river… what happened?","What happened · L3 (what next)");
add("next.rug","بعدما فرشت ماما الحصيرة… ماذا حدث؟","After Mum spread the mat… what happened?","What happened · L3 (what next)");
add("next.grill","بعدما شوى بابا اللحم… ماذا حدث؟","After Dad grilled the meat… what happened?","What happened · L3 (what next)");
add("next.tea","بعدما صبّت ماما الشاي… ماذا حدث؟","After Mum poured the tea… what happened?","What happened · L3 (what next)");
add("next.net","بعدما اصطاد سامي السمكة… ماذا حدث؟","After Sami caught the fish… what happened?","What happened · L3 (what next)");
add("next.gun","بعدما رشّ سامي بابا… ماذا حدث؟","After Sami squirted Dad… what happened?","What happened · L3 (what next)");
add("next.ball","بعدما لعبا بالكرة… ماذا حدث؟","After they played ball… what happened?","What happened · L3 (what next)");
add("next.melon","بعدما أكلوا البطيخ… ماذا حدث؟","After they ate the watermelon… what happened?","What happened · L3 (what next)");
add("need.watermelon","نأخذ معنا… البطيخة.","We take… the watermelon.","Things · L1");
add("need.rug","نأخذ معنا… الحصيرة.","We take… the mat.","Things · L1");
add("need.grill","نأخذ معنا… المنقل.","We take… the grill.","Things · L1");
add("need.ball","نأخذ معنا… الكرة.","We take… the ball.","Things · L1");
add("need.net","نأخذ معنا… الشبكة.","We take… the net.","Things · L1");
add("need.teapot","نأخذ معنا… الإبريق.","We take… the teapot.","Things · L1");
add("need2.ball.net","نأخذ الكرة والشبكة.","We take the ball and the net.","Things · L2 (two)");
add("need2.rug.teapot","نأخذ الحصيرة والإبريق.","We take the mat and the teapot.","Things · L2 (two)");
add("need2.grill.watermelon","نأخذ المنقل والبطيخة.","We take the grill and the watermelon.","Things · L2 (two)");
add("need2.net.rug","نأخذ الشبكة والحصيرة.","We take the net and the mat.","Things · L2 (two)");
add("need2.teapot.ball","نأخذ الإبريق والكرة.","We take the teapot and the ball.","Things · L2 (two)");
add("need2.watermelon.grill","نأخذ البطيخة والمنقل.","We take the watermelon and the grill.","Things · L2 (two)");
add("need3.rug.teapot.watermelon","ضع الحصيرة، ثم الإبريق، ثم البطيخة في السيارة.","Put the mat, then the teapot, then the watermelon in the car.","Things · L3 (three in order)");
add("need3.ball.grill.net","ضع الكرة، ثم المنقل، ثم الشبكة في السيارة.","Put the ball, then the grill, then the net in the car.","Things · L3 (three in order)");
add("need3.watermelon.net.rug","ضع البطيخة، ثم الشبكة، ثم الحصيرة في السيارة.","Put the watermelon, then the net, then the mat in the car.","Things · L3 (three in order)");
add("need3.teapot.ball.grill","ضع الإبريق، ثم الكرة، ثم المنقل في السيارة.","Put the teapot, then the ball, then the grill in the car.","Things · L3 (three in order)");
add("need3.net.rug.ball","ضع الشبكة، ثم الحصيرة، ثم الكرة في السيارة.","Put the net, then the mat, then the ball in the car.","Things · L3 (three in order)");
window.MY_PICNIC={sounds,pages:[{"id": "arrive", "word": "car", "who": "dad", "ans": "car"}, {"id": "stones", "word": "basket", "who": "mum", "ans": "basket"}, {"id": "rug", "word": "rug", "who": "sami", "ans": "rug"}, {"id": "grill", "word": "grill", "who": "dad", "ans": "grill"}, {"id": "tea", "word": "teapot", "who": "mum", "ans": "teapot"}, {"id": "net", "word": "net", "who": "sami", "ans": "net"}, {"id": "gun", "word": "gun", "who": "dad", "ans": "gun"}, {"id": "ball", "word": "ball", "who": "salma", "ans": "ball"}, {"id": "melon", "word": "watermelon", "who": "rabbit", "ans": "watermelon"}, {"id": "home", "word": "rug", "who": "sami", "ans": "rug"}],
 things:{"watermelon": ["البطيخة", "watermelon"], "rug": ["الحصيرة", "mat"], "grill": ["المنقل", "grill"], "ball": ["الكرة", "ball"], "net": ["الشبكة", "net"], "teapot": ["الإبريق", "teapot"]},
 who:{"sami": ["سامي", "Sami"], "mum": ["ماما", "Mum"], "dad": ["بابا", "Dad"], "salma": ["سلمى", "Salma"], "rabbit": ["أرنوب", "Arnoob"]},
 more:{"car": ["السيارة", "the car"], "basket": ["السلّة", "the basket"], "gun": ["مسدّس الماء", "the water pistol"]},
 w2:[["ball", "net"], ["rug", "teapot"], ["grill", "watermelon"], ["net", "rug"], ["teapot", "ball"], ["watermelon", "grill"]],w3:[["rug", "teapot", "watermelon"], ["ball", "grill", "net"], ["watermelon", "net", "rug"], ["teapot", "ball", "grill"], ["net", "rug", "ball"]],
 stations:[{"id": "story", "title": "القصة", "titleEn": "The story", "icon": "story30"}, {"id": "words", "title": "أغراض السيران", "titleEn": "Picnic things", "icon": "words30"}, {"id": "events", "title": "ماذا حدث؟", "titleEn": "What happened?", "icon": "events30"}, {"id": "order", "title": "نرتّب القصة", "titleEn": "Story order", "icon": "order30"}]};
})();
