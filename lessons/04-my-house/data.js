/* Lesson 4 · بيتي — all game content. Inspired by a themed listening kit; words, rounds and art are our own.
   Sounds: each entry is sounds/<n>.m4a. Keep numbers stable once recorded; add new lines with new numbers.
   After changing this list run: node scripts/sounds-list.cjs  (rewrites sounds/sounds.txt). */
window.MY_HOUSE={
sounds:[
 // General
 {n:1,key:'welcome',text:'أهلاً! اليوم سنلعب في بيتي.',textEn:"Hello! Today we'll play in my house.",use:'Lesson start'},
 {n:2,key:'listen',text:'اسمع جيداً.',textEn:"Listen carefully.",use:'Before the first round of a station'},
 {n:3,key:'bravo',text:'رائع!',textEn:"Well done!",use:'End of a station'},
 {n:4,key:'again',text:'اسمع مرة أخرى.',textEn:"Listen again.",use:'After a wrong choice'},
 {n:5,key:'done',text:'انتهينا! عمل رائع.',textEn:"All done! You did great.",use:'All four stations finished'},
 {n:6,key:'intro.build',text:'هيا نبني البيت.',textEn:"Let's build the house.",use:'Station 1 start'},
 {n:7,key:'intro.who',text:'من في البيت؟ هيا نرَ.',textEn:"Who's in the house? Let's see.",use:'Station 2 start'},
 {n:8,key:'intro.where',text:'أين مكان كل غرض؟',textEn:"Where does each thing go?",use:'Station 3 start'},
 {n:9,key:'intro.book',text:'هيا نقرأ قصة بيتي.',textEn:"Let's read the story of my house.",use:'Station 4 start'},
 // Station 1 · house parts (Level 1)
 {n:10,key:'part.roof',text:'السطح',textEn:"the roof",use:'Build · L1'},
 {n:11,key:'part.door',text:'الباب',textEn:"the door",use:'Build · L1 · also book word'},
 {n:12,key:'part.window',text:'النافذة',textEn:"the window",use:'Build · L1 · also book word'},
 {n:13,key:'part.curtain',text:'الستارة',textEn:"the curtain",use:'Build · L1'},
 {n:14,key:'part.chimney',text:'المدخنة',textEn:"the chimney",use:'Build · L1'},
 // Station 1 · colour + part (Level 2)
 {n:15,key:'build2.roof',text:'السطح الأحمر',textEn:"the red roof",use:'Build · L2'},
 {n:16,key:'build2.door',text:'الباب الأصفر',textEn:"the yellow door",use:'Build · L2'},
 {n:17,key:'build2.window',text:'النافذة الزرقاء',textEn:"the blue window",use:'Build · L2'},
 {n:18,key:'build2.curtain',text:'الستارة الخضراء',textEn:"the green curtain",use:'Build · L2'},
 {n:19,key:'build2.chimney',text:'المدخنة الزرقاء',textEn:"the blue chimney",use:'Build · L2'},
 // Station 1 · what it is for (Level 3)
 {n:20,key:'build3.roof',text:'يحمي البيت من المطر والشمس.',textEn:"It keeps the house safe from rain and sun.",use:'Build · L3 · roof'},
 {n:21,key:'build3.door',text:'ندخل منه إلى البيت ونخرج.',textEn:"We go in and out of the house through it.",use:'Build · L3 · door'},
 {n:22,key:'build3.window',text:'ننظر منها إلى الخارج ويدخل منها الضوء.',textEn:"We look outside through it, and the light comes in.",use:'Build · L3 · window'},
 {n:23,key:'build3.curtain',text:'نغلقها في الليل لتصبح الغرفة مظلمة.',textEn:"We close it at night to make the room dark.",use:'Build · L3 · curtain'},
 {n:24,key:'build3.chimney',text:'يخرج منها الدخان إلى الأعلى.',textEn:"The smoke goes up through it.",use:'Build · L3 · chimney'},
 // People
 {n:25,key:'person.dad',text:'بابا',textEn:"Dad",use:'Who · L1'},
 {n:26,key:'person.mom',text:'ماما',textEn:"Mum",use:'Who · L1'},
 {n:27,key:'person.grandpa',text:'جدّي',textEn:"Grandpa",use:'Who · L1'},
 {n:28,key:'person.grandma',text:'جدّتي',textEn:"Grandma",use:'Who · L1'},
 {n:29,key:'person.boy',text:'الولد',textEn:"the boy",use:'Who · L1'},
 {n:30,key:'person.girl',text:'البنت',textEn:"the girl",use:'Who · L1'},
 // Places
 {n:31,key:'place.kitchen',text:'المطبخ',textEn:"the kitchen",use:'Who · L1, Where · after a match, book word'},
 {n:32,key:'place.bath',text:'الحمّام',textEn:"the bathroom",use:'Who · L1, Where'},
 {n:33,key:'place.bedroom',text:'غرفة النوم',textEn:"the bedroom",use:'Who · L1, Where'},
 {n:34,key:'place.living',text:'غرفة الجلوس',textEn:"the living room",use:'Who · L1, Where'},
 {n:35,key:'place.kids',text:'غرفة الأولاد',textEn:"the kids' room",use:'Who · L1, Where'},
 {n:36,key:'place.baby',text:'غرفة الطفل',textEn:"the baby's room",use:'Who · L1, Where'},
 {n:37,key:'place.garage',text:'المرآب',textEn:"the garage",use:'Where'},
 {n:38,key:'place.garden',text:'الحديقة',textEn:"the garden",use:'Where · also book word'},
 // Station 2 · person + place (Level 2)
 {n:39,key:'who2.1',text:'بابا في المطبخ',textEn:"Dad is in the kitchen",use:'Who · L2'},
 {n:40,key:'who2.2',text:'ماما في غرفة الجلوس',textEn:"Mum is in the living room",use:'Who · L2'},
 {n:41,key:'who2.3',text:'جدّي في غرفة النوم',textEn:"Grandpa is in the bedroom",use:'Who · L2'},
 {n:42,key:'who2.4',text:'جدّتي في غرفة الطفل',textEn:"Grandma is in the baby's room",use:'Who · L2'},
 {n:43,key:'who2.5',text:'الولد في الحمّام',textEn:"The boy is in the bathroom",use:'Who · L2'},
 {n:44,key:'who2.6',text:'البنت في غرفة الأولاد',textEn:"The girl is in the kids' room",use:'Who · L2'},
 // Station 2 · person + action + place (Level 3)
 {n:45,key:'who3.1',text:'جدّتي تطبخ في المطبخ',textEn:"Grandma is cooking in the kitchen",use:'Who · L3'},
 {n:46,key:'who3.2',text:'بابا يقرأ في غرفة الجلوس',textEn:"Dad is reading in the living room",use:'Who · L3'},
 {n:47,key:'who3.3',text:'جدّي ينام في غرفة الجلوس',textEn:"Grandpa is sleeping in the living room",use:'Who · L3'},
 {n:48,key:'who3.4',text:'ماما تلعب في غرفة الأولاد',textEn:"Mum is playing in the kids' room",use:'Who · L3'},
 {n:49,key:'who3.5',text:'الولد يستحمّ في الحمّام',textEn:"The boy is having a bath in the bathroom",use:'Who · L3'},
 {n:50,key:'who3.6',text:'البنت تشاهد التلفاز في غرفة النوم',textEn:"The girl is watching TV in the bedroom",use:'Who · L3'},
 // Objects (Level 1)
 {n:51,key:'obj.pan',text:'المقلاة',textEn:"the frying pan",use:'Where · L1'},
 {n:52,key:'obj.soap',text:'الصابونة',textEn:"the soap",use:'Where · L1'},
 {n:53,key:'obj.brush',text:'فرشاة الأسنان',textEn:"the toothbrush",use:'Where · L1'},
 {n:54,key:'obj.pillow',text:'الوسادة',textEn:"the pillow",use:'Where · L1'},
 {n:55,key:'obj.tv',text:'التلفاز',textEn:"the TV",use:'Where · L1'},
 {n:56,key:'obj.ball',text:'الكرة',textEn:"the ball",use:'Where · L1'},
 {n:57,key:'obj.rattle',text:'الخشخيشة',textEn:"the rattle",use:'Where · L1'},
 {n:58,key:'obj.car',text:'السيارة',textEn:"the car",use:'Where · L1'},
 {n:59,key:'obj.can',text:'مرشّة الماء',textEn:"the watering can",use:'Where · L1'},
 // Station 3 · object + place (Level 2)
 {n:60,key:'put.pan',text:'ضع المقلاة في المطبخ',textEn:"Put the frying pan in the kitchen",use:'Where · L2'},
 {n:61,key:'put.soap',text:'ضع الصابونة في الحمّام',textEn:"Put the soap in the bathroom",use:'Where · L2'},
 {n:62,key:'put.brush',text:'ضع فرشاة الأسنان في الحمّام',textEn:"Put the toothbrush in the bathroom",use:'Where · L2'},
 {n:63,key:'put.pillow',text:'ضع الوسادة في غرفة النوم',textEn:"Put the pillow in the bedroom",use:'Where · L2'},
 {n:64,key:'put.tv',text:'ضع التلفاز في غرفة الجلوس',textEn:"Put the TV in the living room",use:'Where · L2'},
 {n:65,key:'put.ball',text:'ضع الكرة في غرفة الأولاد',textEn:"Put the ball in the kids' room",use:'Where · L2'},
 {n:66,key:'put.rattle',text:'ضع الخشخيشة في غرفة الطفل',textEn:"Put the rattle in the baby's room",use:'Where · L2'},
 {n:67,key:'put.car',text:'ضع السيارة في المرآب',textEn:"Put the car in the garage",use:'Where · L2'},
 {n:68,key:'put.can',text:'ضع مرشّة الماء في الحديقة',textEn:"Put the watering can in the garden",use:'Where · L2'},
 // Station 3 · what it is for (Level 3)
 {n:69,key:'desc.pan',text:'نقلي فيها البيض.',textEn:"We fry eggs in it.",use:'Where · L3 · pan'},
 {n:70,key:'desc.soap',text:'نغسل بها أيدينا لتصبح نظيفة.',textEn:"We wash our hands with it to get them clean.",use:'Where · L3 · soap'},
 {n:71,key:'desc.brush',text:'ننظّف بها أسناننا.',textEn:"We brush our teeth with it.",use:'Where · L3 · toothbrush'},
 {n:72,key:'desc.pillow',text:'نضع رأسنا عليها عند النوم.',textEn:"We rest our head on it when we sleep.",use:'Where · L3 · pillow'},
 {n:73,key:'desc.tv',text:'نشاهد عليه الرسوم المتحركة.',textEn:"We watch cartoons on it.",use:'Where · L3 · TV'},
 {n:74,key:'desc.ball',text:'نلعب بها ونركلها.',textEn:"We play with it and kick it.",use:'Where · L3 · ball'},
 {n:75,key:'desc.rattle',text:'يهزّها الطفل فتُصدر صوتاً.',textEn:"The baby shakes it and it makes a sound.",use:'Where · L3 · rattle'},
 {n:76,key:'desc.car',text:'نركب فيها ونذهب في نزهة.',textEn:"We ride in it and go for a trip.",use:'Where · L3 · car'},
 {n:77,key:'desc.can',text:'نسقي بها الزهور.',textEn:"We water the flowers with it.",use:'Where · L3 · watering can'},
 // Station 4 · story pages
 {n:78,key:'book.door',text:'في بيتي باب كبير، لنطرق عليه.',textEn:"My house has a big door, for us to knock on.",use:'Book page 1'},
 {n:79,key:'book.kitchen',text:'في بيتي مطبخ كل ما فيه يلمع، لنطبخ فيه.',textEn:"My house has a kitchen full of shiny things, for us to cook in.",use:'Book page 2'},
 {n:80,key:'book.window',text:'في بيتي نوافذ عالية، لننظر منها إلى الخارج.',textEn:"My house has tall windows, for us to look outside.",use:'Book page 3'},
 {n:81,key:'book.garden',text:'في بيتي حديقة مشمسة، لنزرع فيها الزهور.',textEn:"My house has a sunny garden, for us to plant flowers.",use:'Book page 4'},
 {n:82,key:'book.table',text:'في بيتي طاولة عليها غطاء أحمر، لنأكل عليها.',textEn:"My house has a table with a red cloth, for us to eat at.",use:'Book page 5'},
 {n:83,key:'book.chair',text:'في بيتي كرسي قديم، لنقرأ عليه معاً.',textEn:"My house has an old chair, for us to read in together.",use:'Book page 6'},
 {n:84,key:'book.bear',text:'في بيتي دبدوبي الجميل، لأحضنه.',textEn:"My house has my sweet teddy bear, for me to hug.",use:'Book page 7'},
 {n:85,key:'book.bed',text:'وفي بيتي سرير ناعم دافئ، لأنام فيه. تصبح على خير!',textEn:"And my house has a soft warm bed, for me to sleep in. Good night!",use:'Book page 8'},
 // Station 4 · words when the picture is tapped
 {n:86,key:'word.table',text:'الطاولة',textEn:"the table",use:'Book L1 word'},
 {n:87,key:'word.chair',text:'الكرسي',textEn:"the chair",use:'Book L1 word'},
 {n:88,key:'word.bear',text:'الدبدوب',textEn:"the teddy bear",use:'Book L1 word'},
 {n:89,key:'word.bed',text:'السرير',textEn:"the bed",use:'Book L1 word'},
 // Station 4 · questions (Level 3)
 {n:90,key:'ask.door',text:'ماذا نفعل بالباب؟',textEn:"What do we do with the door?",use:'Book L3 question'},
 {n:91,key:'ask.kitchen',text:'ماذا نفعل في المطبخ؟',textEn:"What do we do in the kitchen?",use:'Book L3 question'},
 {n:92,key:'ask.window',text:'ماذا نفعل عند النافذة؟',textEn:"What do we do at the window?",use:'Book L3 question'},
 {n:93,key:'ask.garden',text:'ماذا نفعل في الحديقة؟',textEn:"What do we do in the garden?",use:'Book L3 question'},
 {n:94,key:'ask.table',text:'ماذا نفعل على الطاولة؟',textEn:"What do we do at the table?",use:'Book L3 question'},
 {n:95,key:'ask.chair',text:'ماذا نفعل على الكرسي؟',textEn:"What do we do in the chair?",use:'Book L3 question'},
 {n:96,key:'ask.bear',text:'ماذا نفعل بالدبدوب؟',textEn:"What do we do with the teddy bear?",use:'Book L3 question'},
 {n:97,key:'ask.bed',text:'ماذا نفعل في السرير؟',textEn:"What do we do in the bed?",use:'Book L3 question'},
 // Station 4 · short phrases when the picture is tapped (Level 2)
 {n:98,key:'phrase.door',text:'باب كبير',textEn:"a big door",use:'Book L2 phrase'},
 {n:99,key:'phrase.kitchen',text:'مطبخ يلمع',textEn:"a shiny kitchen",use:'Book L2 phrase'},
 {n:100,key:'phrase.window',text:'نوافذ عالية',textEn:"tall windows",use:'Book L2 phrase'},
 {n:101,key:'phrase.garden',text:'حديقة مشمسة',textEn:"a sunny garden",use:'Book L2 phrase'},
 {n:102,key:'phrase.table',text:'غطاء أحمر',textEn:"a red cloth",use:'Book L2 phrase'},
 {n:103,key:'phrase.chair',text:'كرسي قديم',textEn:"an old chair",use:'Book L2 phrase'},
 {n:104,key:'phrase.bear',text:'دبدوبي الجميل',textEn:"my sweet teddy",use:'Book L2 phrase'},
 {n:105,key:'phrase.bed',text:'سرير ناعم دافئ',textEn:"a soft warm bed",use:'Book L2 phrase'}
],
colors:{red:{name:'أحمر',nameEn:"red",hex:'#e5646e'},blue:{name:'أزرق',nameEn:"blue",hex:'#4f9bd9'},yellow:{name:'أصفر',nameEn:"yellow",hex:'#f2c14e'},green:{name:'أخضر',nameEn:"green",hex:'#6cc08b'},brick:{name:'قرميدي',nameEn:"brick",hex:'#c9714f'}},
parts:{
 roof:{name:'السطح',nameEn:"the roof",def:'red'},door:{name:'الباب',nameEn:"the door",def:'blue'},window:{name:'النافذة',nameEn:"the window",def:'yellow'},curtain:{name:'الستارة',nameEn:"the curtain",def:'red'},chimney:{name:'المدخنة',nameEn:"the chimney",def:'brick'}
},
people:{dad:{name:'بابا',nameEn:"Dad"},mom:{name:'ماما',nameEn:"Mum"},grandpa:{name:'جدّي',nameEn:"Grandpa"},grandma:{name:'جدّتي',nameEn:"Grandma"},boy:{name:'الولد',nameEn:"the boy"},girl:{name:'البنت',nameEn:"the girl"}},
places:{kitchen:{name:'المطبخ',nameEn:"the kitchen"},bath:{name:'الحمّام',nameEn:"the bathroom"},bedroom:{name:'غرفة النوم',nameEn:"the bedroom"},living:{name:'غرفة الجلوس',nameEn:"the living room"},kids:{name:'غرفة الأولاد',nameEn:"the kids' room"},baby:{name:'غرفة الطفل',nameEn:"the baby's room"},garage:{name:'المرآب',nameEn:"the garage"},garden:{name:'الحديقة',nameEn:"the garden"}},
rooms:['bath','baby','bedroom','kids','kitchen','living'],
actions:{sleep:{name:'نوم',nameEn:"sleep"},cook:{name:'طبخ',nameEn:"cook"},play:{name:'لعب',nameEn:"play"},read:{name:'قراءة',nameEn:"read"},bathe:{name:'استحمام',nameEn:"bath"},watch:{name:'تلفاز',nameEn:"TV"},knock:{name:'طَرق',nameEn:"knock"},look:{name:'نظر',nameEn:"look"},water:{name:'سقاية',nameEn:"water"},eat:{name:'أكل',nameEn:"eat"},hug:{name:'حضن',nameEn:"hug"}},
whoActions:['sleep','cook','play','read','bathe','watch'],
objects:{
 pan:{name:'المقلاة',nameEn:"the frying pan",place:'kitchen'},soap:{name:'الصابونة',nameEn:"the soap",place:'bath'},brush:{name:'فرشاة الأسنان',nameEn:"the toothbrush",place:'bath'},
 pillow:{name:'الوسادة',nameEn:"the pillow",place:'bedroom'},tv:{name:'التلفاز',nameEn:"the TV",place:'living'},ball:{name:'الكرة',nameEn:"the ball",place:'kids'},
 rattle:{name:'الخشخيشة',nameEn:"the rattle",place:'baby'},car:{name:'السيارة',nameEn:"the car",place:'garage'},can:{name:'مرشّة الماء',nameEn:"the watering can",place:'garden'}
},
stations:[
 {id:'build',title:'نبني البيت',titleEn:"Build the house",icon:'build'},
 {id:'who',title:'من في البيت؟',titleEn:"Who's in the house?",icon:'people'},
 {id:'where',title:'أين مكانه؟',titleEn:"Where does it go?",icon:'where'},
 {id:'book',title:'قصة بيتي',titleEn:"My house story",icon:'book'}
],
// Station 1: parts go on in this order, so a curtain always follows its window.
build:{
 1:[{part:'roof',say:'part.roof'},{part:'door',say:'part.door'},{part:'window',say:'part.window'},{part:'curtain',say:'part.curtain'},{part:'chimney',say:'part.chimney'}],
 2:[{part:'roof',color:'red',say:'build2.roof'},{part:'door',color:'yellow',say:'build2.door'},{part:'window',color:'blue',say:'build2.window'},{part:'curtain',color:'green',say:'build2.curtain'},{part:'chimney',color:'blue',say:'build2.chimney'}],
 3:[{part:'roof',say:'build3.roof'},{part:'door',say:'build3.door'},{part:'window',say:'build3.window'},{part:'curtain',say:'build3.curtain'},{part:'chimney',say:'build3.chimney'}]
},
// Station 2. Level 1 alternates "who?" and "which room?"; the person or room not asked about is set by the round.
who:{
 1:[{ask:'person',person:'dad',room:'living',say:'person.dad'},{ask:'room',person:'girl',room:'kitchen',say:'place.kitchen'},{ask:'person',person:'grandma',room:'baby',say:'person.grandma'},{ask:'room',person:'boy',room:'bath',say:'place.bath'},{ask:'person',person:'mom',room:'bedroom',say:'person.mom'},{ask:'room',person:'grandpa',room:'kids',say:'place.kids'}],
 2:[{person:'dad',room:'kitchen',say:'who2.1'},{person:'mom',room:'living',say:'who2.2'},{person:'grandpa',room:'bedroom',say:'who2.3'},{person:'grandma',room:'baby',say:'who2.4'},{person:'boy',room:'bath',say:'who2.5'},{person:'girl',room:'kids',say:'who2.6'}],
 3:[{person:'grandma',action:'cook',room:'kitchen',say:'who3.1'},{person:'dad',action:'read',room:'living',say:'who3.2'},{person:'grandpa',action:'sleep',room:'living',say:'who3.3'},{person:'mom',action:'play',room:'kids',say:'who3.4'},{person:'boy',action:'bathe',room:'bath',say:'who3.5'},{person:'girl',action:'watch',room:'bedroom',say:'who3.6'}]
},
whereRounds:6,
book:[
 {id:'door',pic:'door',lines:['في بيتي باب كبير','لنطرق عليه.'],linesEn:["My house has a big door,", "for us to knock on."],word:'part.door',action:'knock'},
 {id:'kitchen',pic:'kitchen',lines:['في بيتي مطبخ كل ما فيه يلمع','لنطبخ فيه.'],linesEn:["My house has a kitchen full of shiny things,", "for us to cook in."],word:'place.kitchen',action:'cook'},
 {id:'window',pic:'tallwindow',lines:['في بيتي نوافذ عالية','لننظر منها إلى الخارج.'],linesEn:["My house has tall windows,", "for us to look outside."],word:'part.window',action:'look'},
 {id:'garden',pic:'garden',lines:['في بيتي حديقة مشمسة','لنزرع فيها الزهور.'],linesEn:["My house has a sunny garden,", "for us to plant flowers."],word:'place.garden',action:'water'},
 {id:'table',pic:'table',lines:['في بيتي طاولة عليها غطاء أحمر','لنأكل عليها.'],linesEn:["My house has a table with a red cloth,", "for us to eat at."],word:'word.table',action:'eat'},
 {id:'chair',pic:'chair',lines:['في بيتي كرسي قديم','لنقرأ عليه معاً.'],linesEn:["My house has an old chair,", "for us to read in together."],word:'word.chair',action:'read'},
 {id:'bear',pic:'bear',lines:['في بيتي دبدوبي الجميل','لأحضنه.'],linesEn:["My house has my sweet teddy bear,", "for me to hug."],word:'word.bear',action:'hug'},
 {id:'bed',pic:'bed',lines:['وفي بيتي سرير ناعم دافئ','لأنام فيه. تصبح على خير!'],linesEn:["And my house has a soft warm bed,", "for me to sleep in. Good night!"],word:'word.bed',action:'sleep'}
]
};
