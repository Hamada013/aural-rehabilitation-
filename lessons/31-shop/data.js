'use strict';
/* Lesson 31 · سامي يتسوّق — a story lesson. Adapted (not translated) from a MED-EL reader: a Syrian shopping trip — the butcher, the bakery with hot bread, the greengrocer and the supermarket.
   The Syrian spoken lines are in assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add("welcome","أهلاً! اليوم نذهب مع سامي إلى السوق.","Hello! Today we go shopping with Sami.","Start");
add("listen","اسمع جيداً.","Listen carefully.","Before each station");
add("bravo","رائع!","Well done!","Station done");
add("again","اسمع مرة أخرى.","Listen again.","After a wrong choice");
add("done","انتهينا! عمل رائع.","All done! Great job.","Lesson done");
add("intro.story","هيا نقرأ القصة.","Let’s read the story.","The story · intro");
add("intro.words","ماذا في القائمة؟","What is on the list?","Things · intro");
add("intro.events","ماذا حدث في القصة؟","What happened in the story?","What happened · intro");
add("intro.order","هيا نرتّب القصة.","Let’s put the story in order.","Story order · intro");
add("end","وانتهت القصة!","And that is the end of the story!","The story · the end");
add("p.list","ماما تكتب قائمة الأغراض، وسامي يحمل السلّة.","Mum writes the shopping list, and Sami carries the basket.","The story · page 1");
add("q.list","سأساعدك يا ماما!","I’ll help you, Mum!","The story · page 1 (who said it, L2–3)");
add("ask.list","ماذا تكتب ماما؟","What is Mum writing?","The story · page 1 question (L3)");
add("p.butcher","ذهبوا إلى اللحّام. اشترت ماما دجاجاً.","They went to the butcher’s. Mum bought chicken.","The story · page 2");
add("q.butcher","تفضّلي، دجاج طازج!","Here you are, fresh chicken!","The story · page 2 (who said it, L2–3)");
add("ask.butcher","ماذا اشترت ماما من اللحّام؟","What did Mum buy at the butcher’s?","The story · page 2 question (L3)");
add("p.baker","في الفرن، الخبز ساخن. أخذوا رغيفين.","At the bakery the bread is hot. They took two loaves.","The story · page 3");
add("q.baker","انتبه، الخبز ساخن!","Careful, the bread is hot!","The story · page 3 (who said it, L2–3)");
add("ask.baker","ماذا اشتروا من الفرن؟","What did they buy at the bakery?","The story · page 3 question (L3)");
add("p.veg","عند بائعة الخضار، اختار سامي الموز.","At the greengrocer’s, Sami chose bananas.","The story · page 4");
add("q.veg","أنا أحبّ الموز كثيراً!","I love bananas!","The story · page 4 (who said it, L2–3)");
add("ask.veg","ماذا يحبّ سامي؟","What does Sami love?","The story · page 4 question (L3)");
add("p.apples","سامي يعدّ التفاح: واحد، اثنان، ثلاثة، أربعة، خمسة!","Sami counts the apples: one, two, three, four, five!","The story · page 5");
add("q.apples","أحسنت! خمس تفاحات.","Well done! Five apples.","The story · page 5 (who said it, L2–3)");
add("ask.apples","ماذا عدّ سامي؟","What did Sami count?","The story · page 5 question (L3)");
add("p.market","في السوبرماركت، وضع سامي الحليب في العربة.","At the supermarket, Sami put the milk in the trolley.","The story · page 6");
add("q.market","ثلاث علب حليب فقط.","Just three cartons of milk.","The story · page 6 (who said it, L2–3)");
add("ask.market","أين وضع سامي الحليب؟","Where did Sami put the milk?","The story · page 6 question (L3)");
add("p.eggs","أخذ سامي البيض… طاخ! انكسرت بيضة.","Sami took the eggs… splat! An egg broke.","The story · page 7");
add("q.eggs","أوه لا! البيضة انكسرت!","Oh no! The egg broke!","The story · page 7 (who said it, L2–3)");
add("ask.eggs","ماذا انكسر؟","What broke?","The story · page 7 question (L3)");
add("p.pay","دفعت ماما المال للبائعة.","Mum paid the shopkeeper.","The story · page 8");
add("q.pay","تفضّلي، وشكراً.","Here you are, thank you.","The story · page 8 (who said it, L2–3)");
add("ask.pay","ماذا أعطت ماما للبائعة؟","What did Mum give the shopkeeper?","The story · page 8 question (L3)");
add("p.treat","أخذ سامي بوظة لأنّه ساعد ماما.","Sami got an ice cream because he helped Mum.","The story · page 9");
add("q.treat","ممم! البوظة طيّبة!","Mmm! The ice cream is yummy!","The story · page 9 (who said it, L2–3)");
add("ask.treat","ماذا أخذ سامي في النهاية؟","What did Sami get at the end?","The story · page 9 question (L3)");
add("p.home","رجعوا إلى البيت، والسلّة مليئة.","They went home with a full basket.","The story · page 10");
add("q.home","شكراً يا سامي، ساعدتني كثيراً.","Thank you, Sami, you helped me a lot.","The story · page 10 (who said it, L2–3)");
add("ask.home","بماذا حملوا الأغراض؟","What did they carry the shopping in?","The story · page 10 question (L3)");
add("ev.list","ماما تكتب القائمة.","Mum writes the list.","What happened / story order");
add("ev.butcher","ماما عند اللحّام.","Mum is at the butcher’s.","What happened / story order");
add("ev.baker","الخبّاز يعطيهم الخبز.","The baker gives them bread.","What happened / story order");
add("ev.veg","سامي يختار الموز.","Sami picks bananas.","What happened / story order");
add("ev.apples","سامي يعدّ التفاح.","Sami counts the apples.","What happened / story order");
add("ev.market","سامي يدفع العربة.","Sami pushes the trolley.","What happened / story order");
add("ev.eggs","انكسرت بيضة.","An egg broke.","What happened / story order");
add("ev.pay","ماما تدفع المال.","Mum pays.","What happened / story order");
add("ev.treat","سامي يأكل البوظة.","Sami eats an ice cream.","What happened / story order");
add("ev.home","رجعوا إلى البيت.","They went home.","What happened / story order");
add("next.list","بعدما كتبت ماما القائمة… ماذا حدث؟","After Mum wrote the list… what happened?","What happened · L3 (what next)");
add("next.butcher","بعدما اشترت ماما الدجاج… ماذا حدث؟","After Mum bought the chicken… what happened?","What happened · L3 (what next)");
add("next.baker","بعدما أخذوا الخبز… ماذا حدث؟","After they took the bread… what happened?","What happened · L3 (what next)");
add("next.veg","بعدما اختار سامي الموز… ماذا حدث؟","After Sami picked the bananas… what happened?","What happened · L3 (what next)");
add("next.apples","بعدما عدّ سامي التفاح… ماذا حدث؟","After Sami counted the apples… what happened?","What happened · L3 (what next)");
add("next.market","بعدما وضع سامي الحليب… ماذا حدث؟","After Sami put the milk in… what happened?","What happened · L3 (what next)");
add("next.eggs","بعدما انكسرت البيضة… ماذا حدث؟","After the egg broke… what happened?","What happened · L3 (what next)");
add("next.pay","بعدما دفعت ماما… ماذا حدث؟","After Mum paid… what happened?","What happened · L3 (what next)");
add("next.treat","بعدما أكل سامي البوظة… ماذا حدث؟","After Sami ate the ice cream… what happened?","What happened · L3 (what next)");
add("need.chicken","في القائمة… الدجاج.","On the list… chicken.","Things · L1");
add("need.bread","في القائمة… الخبز.","On the list… bread.","Things · L1");
add("need.milk","في القائمة… الحليب.","On the list… milk.","Things · L1");
add("need.banana","في القائمة… الموز.","On the list… bananas.","Things · L1");
add("need.apple","في القائمة… التفاح.","On the list… apples.","Things · L1");
add("need.egg","في القائمة… البيض.","On the list… eggs.","Things · L1");
add("need2.bread.milk","نشتري الخبز والحليب.","We buy bread and milk.","Things · L2 (two)");
add("need2.banana.egg","نشتري الموز والبيض.","We buy bananas and eggs.","Things · L2 (two)");
add("need2.chicken.apple","نشتري الدجاج والتفاح.","We buy chicken and apples.","Things · L2 (two)");
add("need2.milk.banana","نشتري الحليب والموز.","We buy milk and bananas.","Things · L2 (two)");
add("need2.egg.bread","نشتري البيض والخبز.","We buy eggs and bread.","Things · L2 (two)");
add("need2.apple.chicken","نشتري التفاح والدجاج.","We buy apples and chicken.","Things · L2 (two)");
add("need3.banana.bread.egg","ضع الموز، ثم الخبز، ثم البيض في السلّة.","Put the bananas, then the bread, then the eggs in the basket.","Things · L3 (three in order)");
add("need3.milk.apple.chicken","ضع الحليب، ثم التفاح، ثم الدجاج في السلّة.","Put the milk, then the apples, then the chicken in the basket.","Things · L3 (three in order)");
add("need3.egg.banana.milk","ضع البيض، ثم الموز، ثم الحليب في السلّة.","Put the eggs, then the bananas, then the milk in the basket.","Things · L3 (three in order)");
add("need3.bread.chicken.apple","ضع الخبز، ثم الدجاج، ثم التفاح في السلّة.","Put the bread, then the chicken, then the apples in the basket.","Things · L3 (three in order)");
add("need3.apple.egg.bread","ضع التفاح، ثم البيض، ثم الخبز في السلّة.","Put the apples, then the eggs, then the bread in the basket.","Things · L3 (three in order)");
window.MY_SHOP={sounds,pages:[{"id": "list", "word": "basket", "who": "sami", "ans": "list"}, {"id": "butcher", "word": "chicken", "who": "butcher", "ans": "chicken"}, {"id": "baker", "word": "bread", "who": "baker", "ans": "bread"}, {"id": "veg", "word": "banana", "who": "sami", "ans": "banana"}, {"id": "apples", "word": "apple", "who": "mum", "ans": "apple"}, {"id": "market", "word": "milk", "who": "mum", "ans": "trolley"}, {"id": "eggs", "word": "egg", "who": "rabbit", "ans": "egg"}, {"id": "pay", "word": "money", "who": "mum", "ans": "money"}, {"id": "treat", "word": "icecream", "who": "sami", "ans": "icecream"}, {"id": "home", "word": "basket", "who": "mum", "ans": "basket"}],
 things:{"chicken": ["الدجاج", "chicken"], "bread": ["الخبز", "bread"], "milk": ["الحليب", "milk"], "banana": ["الموز", "bananas"], "apple": ["التفاح", "apples"], "egg": ["البيض", "eggs"]},
 who:{"sami": ["سامي", "Sami"], "mum": ["ماما", "Mum"], "butcher": ["اللحّام", "the butcher"], "baker": ["الخبّاز", "the baker"], "rabbit": ["أرنوب", "Arnoob"]},
 more:{"basket": ["السلّة", "the basket"], "list": ["القائمة", "the list"], "trolley": ["العربة", "the trolley"], "money": ["المال", "money"], "icecream": ["البوظة", "ice cream"]},
 w2:[["bread", "milk"], ["banana", "egg"], ["chicken", "apple"], ["milk", "banana"], ["egg", "bread"], ["apple", "chicken"]],w3:[["banana", "bread", "egg"], ["milk", "apple", "chicken"], ["egg", "banana", "milk"], ["bread", "chicken", "apple"], ["apple", "egg", "bread"]],
 stations:[{"id": "story", "title": "القصة", "titleEn": "The story", "icon": "story30"}, {"id": "words", "title": "قائمة الأغراض", "titleEn": "The shopping list", "icon": "words30"}, {"id": "events", "title": "ماذا حدث؟", "titleEn": "What happened?", "icon": "events30"}, {"id": "order", "title": "نرتّب القصة", "titleEn": "Story order", "icon": "order30"}]};
})();
