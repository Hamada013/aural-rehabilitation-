'use strict';
/* Lesson 33 · عيد ميلاد سامي — a story lesson. Adapted (not translated) from a MED-EL reader: Sami’s fifth birthday at home with Granny, friends, «سنة حلوة يا جميل» and a white kitten called «ثلجة» as the surprise present.
   The Syrian spoken lines are in assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add("welcome","أهلاً! اليوم عيد ميلاد سامي.","Hello! Today is Sami’s birthday.","Start");
add("listen","اسمع جيداً.","Listen carefully.","Before each station");
add("bravo","رائع!","Well done!","Station done");
add("again","اسمع مرة أخرى.","Listen again.","After a wrong choice");
add("done","انتهينا! عمل رائع.","All done! Great job.","Lesson done");
add("intro.story","هيا نقرأ القصة.","Let’s read the story.","The story · intro");
add("intro.words","ماذا نحتاج للحفلة؟","What do we need for the party?","Things · intro");
add("intro.events","ماذا حدث في القصة؟","What happened in the story?","What happened · intro");
add("intro.order","هيا نرتّب القصة.","Let’s put the story in order.","Story order · intro");
add("end","وانتهت الحفلة!","And the party is over!","The story · the end");
add("p.balloons","اليوم عيد ميلاد سامي. علّقت ماما البالونات.","Today is Sami’s birthday. Mum hung up the balloons.","The story · page 1");
add("q.balloons","اليوم عمري خمس سنوات!","Today I’m five!","The story · page 1 (who said it, L2–3)");
add("ask.balloons","ماذا علّقت ماما؟","What did Mum hang up?","The story · page 1 question (L3)");
add("p.cake","صنعت ماما والجدّة الكعكة.","Mum and Granny made the cake.","The story · page 2");
add("q.cake","الكعكة بالشوكولا!","It’s a chocolate cake!","The story · page 2 (who said it, L2–3)");
add("ask.cake","ماذا صنعت ماما والجدّة؟","What did Mum and Granny make?","The story · page 2 question (L3)");
add("p.hats","جاء الأصدقاء، ولبس الجميع القبّعات.","The friends came, and everyone put on party hats.","The story · page 3");
add("q.hats","أهلاً وسهلاً!","Welcome!","The story · page 3 (who said it, L2–3)");
add("ask.hats","ماذا لبس الجميع على رؤوسهم؟","What did everyone wear on their heads?","The story · page 3 question (L3)");
add("p.gift","أحضرت ليلى هديّة كبيرة.","Laila brought a big present.","The story · page 4");
add("q.gift","هذه لك يا سامي!","This is for you, Sami!","The story · page 4 (who said it, L2–3)");
add("ask.gift","ماذا أحضرت ليلى؟","What did Laila bring?","The story · page 4 question (L3)");
add("p.candles","أشعل بابا خمس شمعات على الكعكة.","Dad lit five candles on the cake.","The story · page 5");
add("q.candles","انتبهوا، النار حارّة!","Careful, the fire is hot!","The story · page 5 (who said it, L2–3)");
add("ask.candles","ماذا أشعل بابا؟","What did Dad light?","The story · page 5 question (L3)");
add("p.song","غنّى الجميع حول الكعكة: سنة حلوة يا جميل!","Everyone sang around the cake: Happy birthday!","The story · page 6");
add("q.song","كلّ عام وأنت بخير يا سامي!","Many happy returns, Sami!","The story · page 6 (who said it, L2–3)");
add("ask.song","حول ماذا غنّى الجميع؟","What did everyone sing around?","The story · page 6 question (L3)");
add("p.blow","نفخ سامي الشمعات. فووو!","Sami blew out the candles. Whoosh!","The story · page 7");
add("q.blow","تمنَّ أمنية!","Make a wish!","The story · page 7 (who said it, L2–3)");
add("ask.blow","ماذا نفخ سامي؟","What did Sami blow out?","The story · page 7 question (L3)");
add("p.open","فتح سامي الهديّة… ماذا في الصندوق؟","Sami opened the present… what is in the box?","The story · page 8");
add("q.open","إنّه يتحرّك!","It’s moving!","The story · page 8 (who said it, L2–3)");
add("ask.open","ماذا فتح سامي؟","What did Sami open?","The story · page 8 question (L3)");
add("p.kitten","في الصندوق قطّة بيضاء صغيرة!","In the box is a little white kitten!","The story · page 9");
add("q.kitten","ماذا ستسمّيها يا سامي؟","What will you call her, Sami?","The story · page 9 (who said it, L2–3)");
add("ask.kitten","ماذا كان في الصندوق؟","What was in the box?","The story · page 9 question (L3)");
add("p.name","سمّاها سامي «ثلجة»، لأنّها بيضاء مثل الثلج.","Sami called her “Snowy”, because she is white like snow.","The story · page 10");
add("q.name","أهلاً يا ثلجة!","Hello, Snowy!","The story · page 10 (who said it, L2–3)");
add("ask.name","من هي ثلجة؟","Who is Snowy?","The story · page 10 question (L3)");
add("ev.balloons","ماما تعلّق البالونات.","Mum hangs up the balloons.","What happened / story order");
add("ev.cake","ماما والجدّة تصنعان الكعكة.","Mum and Granny make the cake.","What happened / story order");
add("ev.hats","الأصدقاء يصلون.","The friends arrive.","What happened / story order");
add("ev.gift","ليلى تحمل الهديّة.","Laila carries the present.","What happened / story order");
add("ev.candles","بابا يشعل الشمعات.","Dad lights the candles.","What happened / story order");
add("ev.song","الجميع يغنّون.","Everyone sings.","What happened / story order");
add("ev.blow","سامي ينفخ الشمعات.","Sami blows out the candles.","What happened / story order");
add("ev.open","سامي يفتح الهديّة.","Sami opens the present.","What happened / story order");
add("ev.kitten","سامي يحمل القطّة.","Sami holds the kitten.","What happened / story order");
add("ev.name","سامي يسمّي القطّة ثلجة.","Sami names the kitten Snowy.","What happened / story order");
add("next.balloons","بعدما علّقت ماما البالونات… ماذا حدث؟","After Mum hung up the balloons… what happened?","What happened · L3 (what next)");
add("next.cake","بعدما صنعتا الكعكة… ماذا حدث؟","After they made the cake… what happened?","What happened · L3 (what next)");
add("next.hats","بعدما وصل الأصدقاء… ماذا حدث؟","After the friends arrived… what happened?","What happened · L3 (what next)");
add("next.gift","بعدما أحضرت ليلى الهديّة… ماذا حدث؟","After Laila brought the present… what happened?","What happened · L3 (what next)");
add("next.candles","بعدما أشعل بابا الشمعات… ماذا حدث؟","After Dad lit the candles… what happened?","What happened · L3 (what next)");
add("next.song","بعدما غنّى الجميع… ماذا حدث؟","After everyone sang… what happened?","What happened · L3 (what next)");
add("next.blow","بعدما نفخ سامي الشمعات… ماذا حدث؟","After Sami blew out the candles… what happened?","What happened · L3 (what next)");
add("next.open","بعدما فتح سامي الهديّة… ماذا حدث؟","After Sami opened the present… what happened?","What happened · L3 (what next)");
add("next.kitten","بعدما وجد سامي القطّة… ماذا حدث؟","After Sami found the kitten… what happened?","What happened · L3 (what next)");
add("need.cake","للحفلة نحتاج… الكعكة.","For the party we need… the cake.","Things · L1");
add("need.balloon","للحفلة نحتاج… البالون.","For the party we need… the balloon.","Things · L1");
add("need.candle","للحفلة نحتاج… الشمعة.","For the party we need… the candle.","Things · L1");
add("need.gift","للحفلة نحتاج… الهديّة.","For the party we need… the present.","Things · L1");
add("need.hat","للحفلة نحتاج… القبّعة.","For the party we need… the party hat.","Things · L1");
add("need.card","للحفلة نحتاج… البطاقة.","For the party we need… the card.","Things · L1");
add("need2.balloon.cake","نحتاج البالون والكعكة.","We need the balloon and the cake.","Things · L2 (two)");
add("need2.candle.gift","نحتاج الشمعة والهديّة.","We need the candle and the present.","Things · L2 (two)");
add("need2.hat.card","نحتاج القبّعة والبطاقة.","We need the party hat and the card.","Things · L2 (two)");
add("need2.cake.candle","نحتاج الكعكة والشمعة.","We need the cake and the candle.","Things · L2 (two)");
add("need2.gift.hat","نحتاج الهديّة والقبّعة.","We need the present and the party hat.","Things · L2 (two)");
add("need2.card.balloon","نحتاج البطاقة والبالون.","We need the card and the balloon.","Things · L2 (two)");
add("need3.cake.candle.gift","ضع الكعكة، ثم الشمعة، ثم الهديّة على الطاولة.","Put the cake, then the candle, then the present on the table.","Things · L3 (three in order)");
add("need3.hat.balloon.card","ضع القبّعة، ثم البالون، ثم البطاقة على الطاولة.","Put the party hat, then the balloon, then the card on the table.","Things · L3 (three in order)");
add("need3.gift.cake.hat","ضع الهديّة، ثم الكعكة، ثم القبّعة على الطاولة.","Put the present, then the cake, then the party hat on the table.","Things · L3 (three in order)");
add("need3.candle.card.balloon","ضع الشمعة، ثم البطاقة، ثم البالون على الطاولة.","Put the candle, then the card, then the balloon on the table.","Things · L3 (three in order)");
add("need3.balloon.gift.candle","ضع البالون، ثم الهديّة، ثم الشمعة على الطاولة.","Put the balloon, then the present, then the candle on the table.","Things · L3 (three in order)");
window.MY_BIRTHDAY={sounds,pages:[{"id": "balloons", "word": "balloon", "who": "sami", "ans": "balloon"}, {"id": "cake", "word": "cake", "who": "granny", "ans": "cake"}, {"id": "hats", "word": "hat", "who": "dad", "ans": "hat"}, {"id": "gift", "word": "gift", "who": "laila", "ans": "gift"}, {"id": "candles", "word": "candle", "who": "dad", "ans": "candle"}, {"id": "song", "word": "cake", "who": "granny", "ans": "cake"}, {"id": "blow", "word": "candle", "who": "laila", "ans": "candle"}, {"id": "open", "word": "gift", "who": "sami", "ans": "gift"}, {"id": "kitten", "word": "kitten", "who": "mum", "ans": "kitten"}, {"id": "name", "word": "kitten", "who": "sami", "ans": "kitten"}],
 things:{"cake": ["الكعكة", "cake"], "balloon": ["البالون", "balloon"], "candle": ["الشمعة", "candle"], "gift": ["الهديّة", "present"], "hat": ["القبّعة", "party hat"], "card": ["البطاقة", "card"]},
 who:{"sami": ["سامي", "Sami"], "mum": ["ماما", "Mum"], "dad": ["بابا", "Dad"], "granny": ["الجدّة", "Granny"], "laila": ["ليلى", "Laila"]},
 more:{"kitten": ["القطّة", "the kitten"], "rabbit": ["أرنوب", "Arnoob"]},
 w2:[["balloon", "cake"], ["candle", "gift"], ["hat", "card"], ["cake", "candle"], ["gift", "hat"], ["card", "balloon"]],w3:[["cake", "candle", "gift"], ["hat", "balloon", "card"], ["gift", "cake", "hat"], ["candle", "card", "balloon"], ["balloon", "gift", "candle"]],
 stations:[{"id": "story", "title": "القصة", "titleEn": "The story", "icon": "story30"}, {"id": "words", "title": "أغراض الحفلة", "titleEn": "Party things", "icon": "words30"}, {"id": "events", "title": "ماذا حدث؟", "titleEn": "What happened?", "icon": "events30"}, {"id": "order", "title": "نرتّب القصة", "titleEn": "Story order", "icon": "order30"}]};
})();
