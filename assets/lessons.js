/* The lessons on the road map, in order. Add one entry per lesson; the dashboard builds itself from this list.
   Each lesson: {id, title, subtitle, href, cover, tint, stations, goals}.
   cover: the lesson's picture on the road map; tint: its soft background colour.
   stations: [{id, title}] — must match the station ids in the lesson's data.js (tests/check.cjs checks this).
   goals: {1|2|3: {unit, items:[{text, stations:[station ids]}]}} — short goals per level. The stations a goal lists
   decide whether it is done, being worked on, or hard for a kid (see assets/store.js). A goal with speak:true is about the
   child talking, which the app can't hear: only the therapist's rating (therapist mode) marks it done or hard. */
window.AURAL_LESSONS=[
 {id:'b-routines',levels:2,title:'روتين اليوم',titleEn:'Daily routines',subtitle:'الأكل · الحمّام · النوم · أغنية القرود',subtitleEn:'Snack · bath · bedtime · monkey song',href:'lessons/01-routines/index.html',cover:'lessons/01-routines/cover.svg',tint:'#fdf1d6',
  source:'MED-EL Lesson Kits for Babies',
  stations:[{id:'snack',title:'وقت الأكل',titleEn:'Snack time'},{id:'bath',title:'وقت الحمّام',titleEn:'Bath time'},{id:'sleep',title:'وقت النوم',titleEn:'Bedtime'},{id:'monkeys',title:'خمس قرود',titleEn:'Five little monkeys'}],
  goals:{
  1:{unit:'صوت اللعب',unitEn:'play sounds',items:[{text:'يفهم كلمات بيسمعها كتير (نام نام، باي) ويطلّع عالشي.',textEn:'Understands words heard often (yum yum, bye) and looks at the thing.',stations:['snack']},{text:'يميّز أصوات لعب مختلفة بالطول والعلو: مووو، هاو هاو، مياو.',textEn:'Tells apart play sounds that differ in length and pitch: moo, woof, meow.',stations:['bath']},{text:'ينتبه للصوت الواطي (شششش) ويفرّقه عن العالي (فيق!).',textEn:'Notices the soft sound (shhh) and tells it from the loud one (wake up!).',stations:['sleep']},{text:'يتابع الأغنية ويتحرّك معها.',textEn:'Follows the song and moves to it.',stations:['monkeys']},{text:'يقلّد صوت لعب: نام نام، مووو، شششش.',textEn:'Imitates a play sound: yum yum, moo, shhh.',stations:['snack','bath','sleep'],speak:true},{text:'يصوّت ليطلب شي.',textEn:'Vocalizes to ask for something.',stations:['snack'],speak:true}]},
  2:{unit:'كلمة مفتاحية واحدة',unitEn:'one key word',items:[{text:'يسمع كلمة مفتاحية واحدة ويختار الشي: «عطي الدبدوب الموزة».',textEn:'Hears one key word and picks the thing: “Give teddy the banana”.',stations:['snack','bath']},{text:'يعمل حركة لكلمة بيعرفها: «نيّم البيبي».',textEn:'Does an action for a familiar word: “Put the baby to bed”.',stations:['sleep']},{text:'يفهم «لا» بالأغنية ويلاقي الماما والدكتور.',textEn:'Understands “no” in the song and finds Mama and the doctor.',stations:['monkeys']},{text:'يكرّر صوت لعب أو كلمة وحده.',textEn:'Repeats a play sound or word on their own.',stations:['snack','bath','sleep'],speak:true},{text:'يكمّل آخر كلمة بالأغنية («لا!»).',textEn:'Fills in the last word of the song (“No!”).',stations:['monkeys'],speak:true},{text:'يطلب «كمان».',textEn:'Asks for “more”.',stations:['bath'],speak:true}]}
 }},
 {id:'b-mess',levels:2,title:'الفوضى',titleEn:'Mess',subtitle:'المعجونة · التلوين · قصة الفارة · الترتيب',subtitleEn:'Playdough · painting · mouse story · cleaning up',href:'lessons/02-mess/index.html',cover:'lessons/02-mess/cover.svg',tint:'#e8f6fb',
  source:'MED-EL Lesson Kits for Babies',
  stations:[{id:'dough',title:'المعجونة',titleEn:'Playdough'},{id:'paint',title:'نلوّن الوجه',titleEn:'Painting faces'},{id:'story',title:'الفارة الطبّاخة',titleEn:'The little cook mouse'},{id:'clean',title:'نرتّب',titleEn:'Cleaning up'}],
  goals:{
  1:{unit:'صوت اللعب',unitEn:'play sounds',items:[{text:'يميّز كلمات بنمط صوت مختلف: «دوووّر» الطويلة و«قص قص» القصيرة.',textEn:'Tells apart words with different sound patterns: long “roooll”, short “cut cut”.',stations:['dough']},{text:'يفهم أسماء أجزاء الوجه ويشير لها: عيون، أنف، تمّ.',textEn:'Understands face-part words and points: eyes, nose, mouth.',stations:['paint']},{text:'يلاقي صورة صوت اللعب بالقصة: أوبّا، طق، هاو هاو.',textEn:'Finds the picture of a play sound in the story: uh-oh, crack, woof.',stations:['story']},{text:'يفهم «خلص»، «كمان»، «باي».',textEn:'Understands “all done”, “more”, “bye”.',stations:['clean']},{text:'يقلّد النمط أو الحرف الصوتي: «دوووّر»، «امسح امسح».',textEn:'Imitates the pattern or vowel: “roooll”, “wipe wipe”.',stations:['dough','clean'],speak:true},{text:'يصوّت ويطبطب عالصور وهو عم يسمع القصة.',textEn:'Vocalizes and pats pictures while listening to the story.',stations:['story'],speak:true}]},
  2:{unit:'كلمة مفتاحية واحدة',unitEn:'one key word',items:[{text:'ينفّذ تعليمة بكلمة مفتاحية: «قصّ المعجونة».',textEn:'Follows a one-key-word direction: “Cut the playdough”.',stations:['dough','clean']},{text:'يعرف أجزاء الوجه من اسمها بين تلات صور.',textEn:'Knows face parts by name among three pictures.',stations:['paint']},{text:'يعرف الحيوانات بالقصة من اسمها.',textEn:'Knows the story animals by name.',stations:['story']},{text:'يطلب «كمان» ويقرّب كلمات: افتح، لا، امسح.',textEn:'Asks for “more” and approximates words: open, no, wipe.',stations:['paint','clean'],speak:true},{text:'يقلّد أصوات الحيوانات أو يقولها وحده.',textEn:'Imitates animal sounds or says them alone.',stations:['story'],speak:true}]}
 }},
 {id:'b-move',levels:2,title:'يلّا نتحرّك',titleEn:'Let’s move',subtitle:'البرج · السيارات · أغنية المشي · شو عم يعمل؟',subtitleEn:'Towers · vehicles · walking song · actions',href:'lessons/03-move/index.html',cover:'lessons/03-move/cover.svg',tint:'#e9f8ef',
  source:'MED-EL Lesson Kits for Babies',
  stations:[{id:'tower',title:'البرج',titleEn:'Building towers'},{id:'cars',title:'السيارات',titleEn:'Vehicle play'},{id:'walk',title:'أغنية المشي',titleEn:'Walking song'},{id:'acts',title:'شو عم يعمل؟',titleEn:'What is he doing?'}],
  goals:{
  1:{unit:'صوت اللعب',unitEn:'play sounds',items:[{text:'يفهم «فوق فوق فوق» بالصوت الطالع و«أوبّا» لما يوقع البرج.',textEn:'Understands rising “up up up” and “uh-oh” when the tower falls.',stations:['tower']},{text:'يربط صوت كل وسيلة بصورتها: بيب بيب، آآآ، بررم.',textEn:'Links each vehicle sound to its picture: beep beep, aaah, brrm.',stations:['cars']},{text:'يتابع الأغنية ويعرف تلات أجزاء من الجسم.',textEn:'Follows the song and knows three body parts.',stations:['walk']},{text:'يفهم كلمات الأفعال مع صوتها: هوب هوب، نام نام.',textEn:'Understands action words with their sound: hop hop, yum yum.',stations:['acts']},{text:'يقلّد «فوق فوق»، «أوبّا»، «يلّا!».',textEn:'Imitates “up up”, “uh-oh”, “go!”.',stations:['tower','cars'],speak:true},{text:'يغنّي مع الأغنية بصوته.',textEn:'Vocalizes along with the song.',stations:['walk'],speak:true}]},
  2:{unit:'كلمة مفتاحية واحدة',unitEn:'one key word',items:[{text:'يفهم «فوق» و«تحت»: «حطّ البسّة تحت الكاسة».',textEn:'Understands “on” and “under”: “Put the cat under the cup”.',stations:['tower']},{text:'يلاقي الوسيلة من اسمها: «وين القطار؟».',textEn:'Finds the vehicle by name: “Where is the train?”.',stations:['cars']},{text:'يعرف أربع أجزاء من الجسم.',textEn:'Knows four body parts.',stations:['walk']},{text:'يجاوب «مين عم…؟» ويختار الصورة.',textEn:'Answers “Who is …ing?” and picks the picture.',stations:['acts']},{text:'يقلّد كلمة فعل: «نطّ»، «صفّق».',textEn:'Imitates an action word: “jump”, “clap”.',stations:['acts'],speak:true},{text:'يكمّل «واحد، اتنين، تلاتة… يلّا!».',textEn:'Fills in “Ready, steady… go!”.',stations:['cars'],speak:true}]}
 }},
 {id:'my-house',title:'بيتي',titleEn:"My house",subtitle:'أجزاء البيت · العيلة · الأغراض · قصة',subtitleEn:"Parts of the house · family · things · a story",href:'lessons/04-my-house/index.html',cover:'lessons/04-my-house/cover.svg',tint:'#fde9e4',
  stations:[{id:'build',title:'نبني البيت',titleEn:"Build the house"},{id:'who',title:'مين بالبيت؟',titleEn:"Who’s in the house?"},{id:'where',title:'وين بيروح؟',titleEn:"Where does it go?"},{id:'book',title:'قصة بيتي',titleEn:"My house story"}],
  goals:{
  1:{unit:'معلومة واحدة',unitEn:"one piece of information",items:[
   {text:'يسمع كلمة واحدة ويختار صورتها: جزء من البيت، شخص من العيلة، غرفة، أو غرض.',textEn:"Hears one word and picks its picture: a part of the house, a family member, a room or a thing.",stations:['build','who']},
   {text:'يقول أو يكرّر كلمة واحدة: باب، شبّاك، بابا، المطبخ…',textEn:"Says or repeats one word: door, window, Dad, kitchen…",stations:['book'],speak:true},
   {text:'يعرف وين بيروح كل غرض بالبيت.',textEn:"Knows where each thing goes in the house.",stations:['where']},
   {text:'يتابع القصة ويكرّر كلمة من كل صفحة.',textEn:"Follows the story and repeats a word from each page.",stations:['book'],speak:true}
  ]},
  2:{unit:'معلومتان',unitEn:"two pieces of information",items:[
   {text:'يسمع معلومتين بنفس الجملة: اللون والجزء («الباب الأصفر»)، الشخص والغرفة («بابا بالمطبخ»).',textEn:"Hears two pieces of information in one sentence: colour and part (“the yellow door”), person and room (“Dad is in the kitchen”).",stations:['build','who']},
   {text:'يفهم «حطّ الغرض بالمكان» ويختار الاثنين.',textEn:"Understands “put the thing in the place” and picks both.",stations:['where']},
   {text:'يقول 2–3 كلمات مع بعض: «تيتا بغرفة البيبي».',textEn:"Says 2–3 words together: “Grandma in the baby’s room”.",stations:['book'],speak:true},
   {text:'يكرّر 2–3 كلمات من كل صفحة بالقصة.',textEn:"Repeats 2–3 words from each page of the story.",stations:['book'],speak:true}
  ]},
  3:{unit:'ثلاث معلومات',unitEn:"three pieces of information",items:[
   {text:'يسمع ثلاث معلومات: مين، شو عم يعمل، ووين («تيتا عم تطبخ بالمطبخ»).',textEn:"Hears three pieces of information: who, what they’re doing and where (“Grandma is cooking in the kitchen”).",stations:['who']},
   {text:'يعرف الشي من وصف استعماله («منه منشوف برّا» = الشباك).',textEn:"Knows a thing from a description of its use (“we look outside through it” = the window).",stations:['build','where']},
   {text:'يجاوب سؤال عن القصة: «شو منعمل بالمطبخ؟».',textEn:"Answers a question about the story: “What do we do in the kitchen?”.",stations:['book']},
   {text:'يكرّر جملة من 5–6 كلمات ويحكي عن بيته.',textEn:"Repeats a 5–6 word sentence and talks about their own house.",stations:['book'],speak:true}
  ]}
 }},
 {id:'my-kitchen',title:'مطبخي',titleEn:"My kitchen",subtitle:'أغراض المطبخ · قصة البسكوتات · نلبّس الطبّاخ · شغلات الطبّاخ',subtitleEn:"Kitchen things · the cookie story · dress the chef · the chef’s jobs",href:'lessons/05-my-kitchen/index.html',cover:'lessons/05-my-kitchen/cover.svg',tint:'#fff1d6',
  stations:[{id:'things',title:'أغراض المطبخ',titleEn:"Kitchen things"},{id:'book',title:'قصة البسكوتات',titleEn:"The cookie story"},{id:'dress',title:'نلبّس الطبّاخ',titleEn:"Dress the chef"},{id:'jobs',title:'شغلات الطبّاخ',titleEn:"The chef’s jobs"}],
  goals:{
  1:{unit:'معلومة واحدة',unitEn:"one piece of information",items:[
   {text:'يسمع اسم غرض من المطبخ ويلاقيه: زبدية، كوباية، شوكة…',textEn:"Hears the name of a kitchen thing and finds it: bowl, cup, fork…",stations:['things']},
   {text:'يفهم «متل بعض» ويطابق الصورة مع الصورة.',textEn:"Understands “the same” and matches picture to picture.",stations:['things']},
   {text:'يتابع قصة البسكوتات ويعرف الصبي من البنت.',textEn:"Follows the cookie story and tells the boy from the girl.",stations:['book']},
   {text:'يكرّر كلمة من كل صفحة بالقصة.',textEn:"Repeats a word from each page of the story.",stations:['book'],speak:true},
   {text:'ينفّذ تعليمة بسيطة: يلبّس أو يشيل قبعة، مريول، منديل، كفوف.',textEn:"Follows a simple direction: put on or take off a hat, apron, neckerchief, mitts.",stations:['dress']},
   {text:'يقول الفعل: «لبّس» و«شيل» وهو عم يلعب دور الطبّاخ.',textEn:"Says the action words “put on” and “take off” while playing chef.",stations:['dress'],speak:true},
   {text:'يسمع فعل (قصّ / اغسل) أو أكلة ويلاقيها.',textEn:"Hears an action (cut / wash) or a food and finds it.",stations:['jobs']}
  ]},
  2:{unit:'معلومتان',unitEn:"two pieces of information",items:[
   {text:'يسمع غرضين بنفس الجملة («الكوباية والشوكة») ويلاقي الاثنين.',textEn:"Hears two things in one sentence (“the cup and the fork”) and finds both.",stations:['things']},
   {text:'يلاقي رقم الصفحة اللي بعدها.',textEn:"Finds the number of the next page.",stations:['book']},
   {text:'يكرّر 2–3 كلمات من كل صفحة بالقصة.',textEn:"Repeats 2–3 words from each page of the story.",stations:['book'],speak:true},
   {text:'يسمع الغرض ولونه: «لبّس المريول الأحمر».',textEn:"Hears the thing and its colour: “put on the red apron”.",stations:['dress']},
   {text:'يسمع فعل + أكلة: «اغسل التفاحة».',textEn:"Hears an action + a food: “wash the apple”.",stations:['jobs']}
  ]},
  3:{unit:'ثلاث معلومات',unitEn:"three pieces of information",items:[
   {text:'يعرف الغرض من وصف استعماله («منصفّي فيها المعكرونة» = المصفاية).',textEn:"Knows a thing from a description of its use (“we drain pasta with it” = the strainer).",stations:['things']},
   {text:'يفهم «قبل» و«بعد» بالقصة.',textEn:"Understands “before” and “after” in the story.",stations:['book']},
   {text:'يكرّر جملة من 4–5 كلمات من القصة.',textEn:"Repeats a 4–5 word sentence from the story.",stations:['book'],speak:true},
   {text:'ينفّذ تعليمتين ورا بعض: «شيل القبعة، وبعدين لبّس الكفوف الحمر».',textEn:"Follows two directions in a row: “take off the hat, then put on the red mitts”.",stations:['dress']},
   {text:'يسمع مين + شو لازم يعمل + بشو: «ماما لازم تغسل التفاحة».',textEn:"Hears who + what they must do + to what: “Mum must wash the apple”.",stations:['jobs']}
  ]}
 }},
 {id:'transport',title:'مواصلات',titleEn:"Transport",subtitle:'صندوق البريد · نرتّب · وين بتروح؟ · الطريق للدكّان',subtitleEn:"The posting box · sort them out · where does it go? · the long way to the shop",href:'lessons/06-transport/index.html',cover:'lessons/06-transport/cover.svg',tint:'#e3f2fb',
  stations:[{id:'post',title:'صندوق البريد',titleEn:"The posting box"},{id:'sort',title:'نرتّب',titleEn:"Sort them out"},{id:'where',title:'وين بتروح؟',titleEn:"Where does it go?"},{id:'trip',title:'الطريق للدكّان',titleEn:"The long way to the shop"}],
  goals:{
  1:{unit:'معلومة واحدة',unitEn:"one piece of information",items:[
   {text:'يسمع اسم وسيلة نقل ويلاقي صورتها، ويفهم «حطّها جوّا».',textEn:"Hears the name of a vehicle, finds its picture and understands “put it in”.",stations:['post']},
   {text:'يقول اسم وسيلة النقل وكلمة «جوّا».',textEn:"Says the name of the vehicle and the word “in”.",stations:['post'],speak:true},
   {text:'يسمع اسم حيوان أو وسيلة نقل ويعرف لأي مجموعة بينتمي، ويفهم «لا» و«إيه».',textEn:"Hears the name of an animal or a vehicle, knows which group it belongs to, and understands “no” and “yes”.",stations:['sort']},
   {text:'يسمع وسيلة النقل والمكان (طريق، سما، بحر) ويعرف وين بتروح.',textEn:"Hears a vehicle and a place (road, sky, sea) and knows where it goes.",stations:['where']},
   {text:'يختار بين اثنتين ويتابع تعليمات بسيطة بالقصة.',textEn:"Chooses between two and follows simple directions in the story.",stations:['trip']},
   {text:'يكرّر كلمة من التعليمات: «قصّ»، «لزّق»، «جوّا».',textEn:"Repeats a word from the directions: “cut”, “stick”, “in”.",stations:['trip'],speak:true}
  ]},
  2:{unit:'معلومتان',unitEn:"two pieces of information",items:[
   {text:'يسمع وسيلتين نقل مع بعض ويلاقي البطاقة: «القطار والسفينة».',textEn:"Hears two vehicles together and finds the card: “the train and the ship”.",stations:['post']},
   {text:'يقول «… و…» ويسأل «عندك…؟».',textEn:"Says “… and …” and asks “Do you have…?”.",stations:['post'],speak:true},
   {text:'يسمع وصف بتلات تلميحات ويحزر الشي ومجموعته.',textEn:"Listens to a three-clue description and guesses the thing and its group.",stations:['sort']},
   {text:'يسمع وسيلة النقل + المكان: «القارب بيروح بالبحيرة».',textEn:"Hears vehicle + place: “the rowboat goes on the lake”.",stations:['where']},
   {text:'يفهم خطوتين مع «وبعدين»: «القطار، وبعدين الباص».',textEn:"Understands two steps with “and then”: “the train, and then the bus”.",stations:['trip']}
  ]},
  3:{unit:'ثلاث معلومات',unitEn:"three pieces of information",items:[
   {text:'يسمع تلات وسائل نقل ويتذكّرهن.',textEn:"Hears three vehicles and remembers them.",stations:['post']},
   {text:'ينفّذ تعليمة فيها شي + مكانين: «حطّ القطار بالنص، بالصف التحتاني».',textEn:"Follows a direction with a thing + a two-part place: “put the train in the middle of the bottom row”.",stations:['sort']},
   {text:'يعطي تعليمة كاملة لغيره (لعبة الحاجز).',textEn:"Gives someone else a complete direction (barrier game).",stations:['sort'],speak:true},
   {text:'يسمع قصة قصيرة ويجاوب: مين؟ شو؟ وين؟',textEn:"Listens to a short story and answers: who? what? where?",stations:['where']},
   {text:'يتذكّر تلات خطوات بالترتيب.',textEn:"Remembers three steps in order.",stations:['trip']},
   {text:'يحكي القصة بالماضي والمستقبل: «رح تركب… ركبت…».',textEn:"Retells the story in the past and future: “she will take… she took…”.",stations:['trip'],speak:true}
  ]}
 }},
 {id:'buses',title:'الباصات',titleEn:"Buses",subtitle:'نبني الباص · دواليب الباص · بطاقات الباصات · مشوار الباص',subtitleEn:"Build the bus · the wheels on the bus · bus cards · the bus trip",href:'lessons/07-buses/index.html',cover:'lessons/07-buses/cover.svg',tint:'#fff3cf',
  stations:[{id:'build',title:'نبني الباص',titleEn:"Build the bus"},{id:'song',title:'دواليب الباص',titleEn:"The wheels on the bus"},{id:'cards',title:'بطاقات الباصات',titleEn:"Bus cards"},{id:'journey',title:'مشوار الباص',titleEn:"The bus trip"}],
  goals:{
  1:{unit:'معلومة واحدة',unitEn:"one piece of information",items:[
   {text:'يسمع اسم جزء من الباص ويلاقيه، ويفهم «اقلبها» و«لزّقها».',textEn:"Hears the name of a bus part, finds it, and understands “turn it over” and “stick it on”.",stations:['build']},
   {text:'يقول اسم جزء من الباص: دولاب، باب، شبّاك.',textEn:"Names a bus part: wheel, door, window.",stations:['build'],speak:true},
   {text:'يتعرّف على الغنية ويعرف عن أي جزء بيحكي كل مقطع.',textEn:"Recognises the song and knows which part each verse is about.",stations:['song']},
   {text:'يكرّر كلمات من الغنية.',textEn:"Repeats words from the song.",stations:['song'],speak:true},
   {text:'يسمع اسم لون ويلاقي البطاقة يلّي متلها («متل بعض»).',textEn:"Hears a colour and finds the matching card (“the same”).",stations:['cards']},
   {text:'يسمع اسم مكان ويلاقيه على اللوح.',textEn:"Hears the name of a place and finds it on the board.",stations:['journey']},
   {text:'يكرّر أسماء الأماكن ويبلّش يعدّ.',textEn:"Repeats place names and starts counting.",stations:['journey'],speak:true}
  ]},
  2:{unit:'معلومتان',unitEn:"two pieces of information",items:[
   {text:'يسمع جزأين من الباص مع بعض: «الباب والشبابيك».',textEn:"Hears two bus parts together: “the door and the windows”.",stations:['build']},
   {text:'يعرف الجزء بالغنية وشو بيعمل: «المسّاحات… شوش شوش».',textEn:"Knows the part in the song and what it does: “the wipers… swish swish”.",stations:['song']},
   {text:'يغنّي الجملة اللي بتتكرّر ويستعمل الجمع.',textEn:"Sings the repeated phrase and uses plurals.",stations:['song'],speak:true},
   {text:'يسمع العدد واللون: «تلات باصات حمر».',textEn:"Hears number and colour: “three red buses”.",stations:['cards']},
   {text:'يقول العدد واللون مع بعض.',textEn:"Says the number and colour together.",stations:['cards'],speak:true},
   {text:'يسمع لون الباص وكم خطوة بيمشي: «الباص الأحمر بيمشي تلاتة».',textEn:"Hears the bus colour and how far it moves: “the red bus moves three”.",stations:['journey']}
  ]},
  3:{unit:'ثلاث معلومات',unitEn:"three pieces of information",items:[
   {text:'يسمع وصف راكب بتلات تفاصيل: صبي/بنت + الشعر + الكنزة.',textEn:"Hears a passenger described with three details: boy/girl + hair + top.",stations:['build']},
   {text:'يوصف الناس ويحكي بالترتيب «قبل» و«بعد».',textEn:"Describes people and retells in order with “before” and “after”.",stations:['build'],speak:true},
   {text:'يتذكّر ترتيب مقاطع الغنية: «شو غنّينا قبل…؟».',textEn:"Remembers the order of the verses: “What did we sing before…?”.",stations:['song']},
   {text:'يسمع الجزء + العدد + اللون: «دواليب باصين حمر».',textEn:"Hears part + number + colour: “the wheels of two red buses”.",stations:['cards']},
   {text:'يسمع مين + وين + ليش: «تيتا نزلت عند الفرن لتشتري خبز».',textEn:"Hears who + where + why: “Grandma got off at the bakery to buy bread”.",stations:['journey']},
   {text:'يشرح اللعبة لغيره ويحكي عن مشاعر الناس.',textEn:"Explains the game to others and talks about people’s feelings.",stations:['journey'],speak:true}
  ]}
 }},
 {"id": "animals", "title": "الحيوانات", "titleEn": "Animals", "subtitle": "دولاب الحيوانات · لمين هالقطعة؟ · شو بياكل؟ · مين متخبّي؟", "subtitleEn": "The animal wheel · whose piece is it? · what does it eat? · who is hiding?", "href": "lessons/08-animals/index.html", "cover": "lessons/08-animals/cover.svg", "tint": "#e4f5e6", "stations": [{"id": "match", "title": "دولاب الحيوانات", "titleEn": "The animal wheel"}, {"id": "parts", "title": "لمين هالقطعة؟", "titleEn": "Whose piece is it?"}, {"id": "eat", "title": "شو بياكل؟", "titleEn": "What does it eat?"}, {"id": "hide", "title": "مين متخبّي؟", "titleEn": "Who is hiding?"}], "goals": {"1": {"unit": "معلومة واحدة", "unitEn": "one piece of information", "items": [{"text": "يسمع اسم حيوان ويلاقي بطاقته.", "textEn": "Hears an animal’s name and finds its card.", "stations": ["match"]}, {"text": "يقول اسم الحيوان: بسّة، كلب، بقرة…", "textEn": "Names the animal: cat, dog, cow…", "stations": ["match"], "speak": true}, {"text": "يسمع جزء من جسم الحيوان ويلاقيه: دنب، دينات، رجلين.", "textEn": "Hears an animal part and finds it: tail, ears, legs.", "stations": ["parts"]}, {"text": "يسمع أكلة ويعرف أي حيوان بياكلها.", "textEn": "Hears a food and knows which animal eats it.", "stations": ["eat"]}, {"text": "يتابع القصة ويعرف الحيوان المتخبّي من اسمه.", "textEn": "Follows the story and finds the hiding animal by name.", "stations": ["hide"]}, {"text": "يكرّر كلمة من كل صفحة.", "textEn": "Repeats a word from each page.", "stations": ["hide"], "speak": true}]}, "2": {"unit": "معلومتان", "unitEn": "two pieces of information", "items": [{"text": "يسمع حيوانين، أو حيوان وحجمه: «الفارة الصغيرة».", "textEn": "Hears two animals, or an animal and its size: “the little mouse”.", "stations": ["match"]}, {"text": "يقول «معي…» ويسأل «مين معه…؟».", "textEn": "Says “I have…” and asks “Who has…?”.", "stations": ["match"], "speak": true}, {"text": "يسمع الحيوان والجزء: «دنب البسّة».", "textEn": "Hears the animal and the part: “the cat’s tail”.", "stations": ["parts"]}, {"text": "يسمع الحيوان والأكلة: «الأرنب بدّه جزرة».", "textEn": "Hears the animal and the food: “the rabbit wants a carrot”.", "stations": ["eat"]}, {"text": "يقول «… بياكل …».", "textEn": "Says “… eats …”.", "stations": ["eat"], "speak": true}, {"text": "يسمع مين ووين: «فارة ورا السيّارة».", "textEn": "Hears who and where: “a mouse behind the car”.", "stations": ["hide"]}, {"text": "يكرّر 2–3 كلمات من القصة.", "textEn": "Repeats 2–3 words from the story.", "stations": ["hide"], "speak": true}]}, "3": {"unit": "ثلاث معلومات", "unitEn": "three pieces of information", "items": [{"text": "يسمع جملة وسؤال ويجاوب عالسؤال: «معي… مين معه…؟».", "textEn": "Hears a sentence and a question and answers the question: “I have… Who has…?”.", "stations": ["match"]}, {"text": "يسمع حيوان وجزأين: «دنب الكلب وديناته».", "textEn": "Hears an animal and two parts: “the dog’s tail and ears”.", "stations": ["parts"]}, {"text": "يعرف الحيوان من تلات معلومات.", "textEn": "Knows an animal from three clues.", "stations": ["eat"]}, {"text": "يقول جملة كاملة: «البقرة بتاكل حشيش».", "textEn": "Says a whole sentence: “The cow eats grass”.", "stations": ["eat"], "speak": true}, {"text": "يعرف الكلمة يلّي على نفس الوزن ويتذكّر وين كان الحيوان.", "textEn": "Works out who is hiding (rhyme, in Arabic) and remembers where.", "stations": ["hide"]}, {"text": "يكرّر جملة من القصة ويقول ليش مضحكة.", "textEn": "Repeats a sentence from the story and says why it is funny.", "stations": ["hide"], "speak": true}]}}}
];
