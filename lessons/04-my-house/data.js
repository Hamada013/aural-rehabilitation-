/* Lesson 4 · بيتي — all game content. Inspired by a themed listening kit; words, rounds and art are our own.
   Sounds: each entry is sounds/<n>.m4a. Keep numbers stable once recorded; add new lines with new numbers.
   After changing this list run: node scripts/sounds-list.cjs  (rewrites sounds/sounds.txt). */
window.MY_HOUSE={
sounds:[
 // General
 {n:1,key:'welcome',text:'أهلاً! اليوم رح نلعب ببيتي.',textEn:"Hello! Today we'll play in my house.",use:'Lesson start'},
 {n:2,key:'listen',text:'اسمع منيح.',textEn:"Listen carefully.",use:'Before the first round of a station'},
 {n:3,key:'bravo',text:'برافو!',textEn:"Well done!",use:'End of a station'},
 {n:4,key:'again',text:'اسمع كمان مرة.',textEn:"Listen again.",use:'After a wrong choice'},
 {n:5,key:'done',text:'خلصنا! شاطر كتير.',textEn:"All done! You did great.",use:'All four stations finished'},
 {n:6,key:'intro.build',text:'يلا نبني البيت.',textEn:"Let's build the house.",use:'Station 1 start'},
 {n:7,key:'intro.who',text:'مين بالبيت؟ يلا نشوف.',textEn:"Who's in the house? Let's see.",use:'Station 2 start'},
 {n:8,key:'intro.where',text:'وين بيروح كل غرض؟',textEn:"Where does each thing go?",use:'Station 3 start'},
 {n:9,key:'intro.book',text:'يلا نقرا قصة بيتي.',textEn:"Let's read the story of my house.",use:'Station 4 start'},
 // Station 1 · house parts (Level 1)
 {n:10,key:'part.roof',text:'السطح',textEn:"the roof",use:'Build · L1'},
 {n:11,key:'part.door',text:'الباب',textEn:"the door",use:'Build · L1 · also book word'},
 {n:12,key:'part.window',text:'الشباك',textEn:"the window",use:'Build · L1 · also book word'},
 {n:13,key:'part.curtain',text:'الستارة',textEn:"the curtain",use:'Build · L1'},
 {n:14,key:'part.chimney',text:'المدخنة',textEn:"the chimney",use:'Build · L1'},
 // Station 1 · colour + part (Level 2)
 {n:15,key:'build2.roof',text:'السطح الأحمر',textEn:"the red roof",use:'Build · L2'},
 {n:16,key:'build2.door',text:'الباب الأصفر',textEn:"the yellow door",use:'Build · L2'},
 {n:17,key:'build2.window',text:'الشباك الأزرق',textEn:"the blue window",use:'Build · L2'},
 {n:18,key:'build2.curtain',text:'الستارة الخضرا',textEn:"the green curtain",use:'Build · L2'},
 {n:19,key:'build2.chimney',text:'المدخنة الزرقا',textEn:"the blue chimney",use:'Build · L2'},
 // Station 1 · what it is for (Level 3)
 {n:20,key:'build3.roof',text:'بيحمي البيت من الشتي والشمس.',textEn:"It keeps the house safe from rain and sun.",use:'Build · L3 · roof'},
 {n:21,key:'build3.door',text:'منه منفوت ومنطلع من البيت.',textEn:"We go in and out of the house through it.",use:'Build · L3 · door'},
 {n:22,key:'build3.window',text:'منه منشوف برّا وبيفوت الضو.',textEn:"We look outside through it, and the light comes in.",use:'Build · L3 · window'},
 {n:23,key:'build3.curtain',text:'منسكّرها بالليل لحتى تعتم الغرفة.',textEn:"We close it at night to make the room dark.",use:'Build · L3 · curtain'},
 {n:24,key:'build3.chimney',text:'منه بيطلع الدخان لفوق.',textEn:"The smoke goes up through it.",use:'Build · L3 · chimney'},
 // People
 {n:25,key:'person.dad',text:'بابا',textEn:"Dad",use:'Who · L1'},
 {n:26,key:'person.mom',text:'ماما',textEn:"Mum",use:'Who · L1'},
 {n:27,key:'person.grandpa',text:'جدّو',textEn:"Grandpa",use:'Who · L1'},
 {n:28,key:'person.grandma',text:'تيتا',textEn:"Grandma",use:'Who · L1'},
 {n:29,key:'person.boy',text:'الصبي',textEn:"the boy",use:'Who · L1'},
 {n:30,key:'person.girl',text:'البنت',textEn:"the girl",use:'Who · L1'},
 // Places
 {n:31,key:'place.kitchen',text:'المطبخ',textEn:"the kitchen",use:'Who · L1, Where · after a match, book word'},
 {n:32,key:'place.bath',text:'الحمّام',textEn:"the bathroom",use:'Who · L1, Where'},
 {n:33,key:'place.bedroom',text:'غرفة النوم',textEn:"the bedroom",use:'Who · L1, Where'},
 {n:34,key:'place.living',text:'الصالون',textEn:"the living room",use:'Who · L1, Where'},
 {n:35,key:'place.kids',text:'غرفة الولاد',textEn:"the kids' room",use:'Who · L1, Where'},
 {n:36,key:'place.baby',text:'غرفة البيبي',textEn:"the baby's room",use:'Who · L1, Where'},
 {n:37,key:'place.garage',text:'الكراج',textEn:"the garage",use:'Where'},
 {n:38,key:'place.garden',text:'الجنينة',textEn:"the garden",use:'Where · also book word'},
 // Station 2 · person + place (Level 2)
 {n:39,key:'who2.1',text:'بابا بالمطبخ',textEn:"Dad is in the kitchen",use:'Who · L2'},
 {n:40,key:'who2.2',text:'ماما بالصالون',textEn:"Mum is in the living room",use:'Who · L2'},
 {n:41,key:'who2.3',text:'جدّو بغرفة النوم',textEn:"Grandpa is in the bedroom",use:'Who · L2'},
 {n:42,key:'who2.4',text:'تيتا بغرفة البيبي',textEn:"Grandma is in the baby's room",use:'Who · L2'},
 {n:43,key:'who2.5',text:'الصبي بالحمّام',textEn:"The boy is in the bathroom",use:'Who · L2'},
 {n:44,key:'who2.6',text:'البنت بغرفة الولاد',textEn:"The girl is in the kids' room",use:'Who · L2'},
 // Station 2 · person + action + place (Level 3)
 {n:45,key:'who3.1',text:'تيتا عم تطبخ بالمطبخ',textEn:"Grandma is cooking in the kitchen",use:'Who · L3'},
 {n:46,key:'who3.2',text:'بابا عم يقرا بالصالون',textEn:"Dad is reading in the living room",use:'Who · L3'},
 {n:47,key:'who3.3',text:'جدّو نايم بالصالون',textEn:"Grandpa is sleeping in the living room",use:'Who · L3'},
 {n:48,key:'who3.4',text:'ماما عم تلعب بغرفة الولاد',textEn:"Mum is playing in the kids' room",use:'Who · L3'},
 {n:49,key:'who3.5',text:'الصبي عم يتحمّم بالحمّام',textEn:"The boy is having a bath in the bathroom",use:'Who · L3'},
 {n:50,key:'who3.6',text:'البنت عم تتفرّج عالتلفزيون بغرفة النوم',textEn:"The girl is watching TV in the bedroom",use:'Who · L3'},
 // Objects (Level 1)
 {n:51,key:'obj.pan',text:'المقلاية',textEn:"the frying pan",use:'Where · L1'},
 {n:52,key:'obj.soap',text:'الصابونة',textEn:"the soap",use:'Where · L1'},
 {n:53,key:'obj.brush',text:'فرشاية السنان',textEn:"the toothbrush",use:'Where · L1'},
 {n:54,key:'obj.pillow',text:'المخدّة',textEn:"the pillow",use:'Where · L1'},
 {n:55,key:'obj.tv',text:'التلفزيون',textEn:"the TV",use:'Where · L1'},
 {n:56,key:'obj.ball',text:'الطابة',textEn:"the ball",use:'Where · L1'},
 {n:57,key:'obj.rattle',text:'الخشخيشة',textEn:"the rattle",use:'Where · L1'},
 {n:58,key:'obj.car',text:'السيارة',textEn:"the car",use:'Where · L1'},
 {n:59,key:'obj.can',text:'رشّاشة المي',textEn:"the watering can",use:'Where · L1'},
 // Station 3 · object + place (Level 2)
 {n:60,key:'put.pan',text:'حطّ المقلاية بالمطبخ',textEn:"Put the frying pan in the kitchen",use:'Where · L2'},
 {n:61,key:'put.soap',text:'حطّ الصابونة بالحمّام',textEn:"Put the soap in the bathroom",use:'Where · L2'},
 {n:62,key:'put.brush',text:'حطّ فرشاية السنان بالحمّام',textEn:"Put the toothbrush in the bathroom",use:'Where · L2'},
 {n:63,key:'put.pillow',text:'حطّ المخدّة بغرفة النوم',textEn:"Put the pillow in the bedroom",use:'Where · L2'},
 {n:64,key:'put.tv',text:'حطّ التلفزيون بالصالون',textEn:"Put the TV in the living room",use:'Where · L2'},
 {n:65,key:'put.ball',text:'حطّ الطابة بغرفة الولاد',textEn:"Put the ball in the kids' room",use:'Where · L2'},
 {n:66,key:'put.rattle',text:'حطّ الخشخيشة بغرفة البيبي',textEn:"Put the rattle in the baby's room",use:'Where · L2'},
 {n:67,key:'put.car',text:'حطّ السيارة بالكراج',textEn:"Put the car in the garage",use:'Where · L2'},
 {n:68,key:'put.can',text:'حطّ رشّاشة المي بالجنينة',textEn:"Put the watering can in the garden",use:'Where · L2'},
 // Station 3 · what it is for (Level 3)
 {n:69,key:'desc.pan',text:'منقلي فيها البيض.',textEn:"We fry eggs in it.",use:'Where · L3 · pan'},
 {n:70,key:'desc.soap',text:'منغسل فيها إيدينا لتصير نضاف.',textEn:"We wash our hands with it to get them clean.",use:'Where · L3 · soap'},
 {n:71,key:'desc.brush',text:'منفرك فيها سناننا.',textEn:"We brush our teeth with it.",use:'Where · L3 · toothbrush'},
 {n:72,key:'desc.pillow',text:'منحط راسنا عليها وقت ننام.',textEn:"We rest our head on it when we sleep.",use:'Where · L3 · pillow'},
 {n:73,key:'desc.tv',text:'منتفرّج عليه عالرسوم المتحركة.',textEn:"We watch cartoons on it.",use:'Where · L3 · TV'},
 {n:74,key:'desc.ball',text:'منلعب فيها ومنشوطها.',textEn:"We play with it and kick it.",use:'Where · L3 · ball'},
 {n:75,key:'desc.rattle',text:'البيبي بيهزّها وبتعمل صوت.',textEn:"The baby shakes it and it makes a sound.",use:'Where · L3 · rattle'},
 {n:76,key:'desc.car',text:'منركب فيها ومنروح مشوار.',textEn:"We ride in it and go for a trip.",use:'Where · L3 · car'},
 {n:77,key:'desc.can',text:'منسقي فيها الورد.',textEn:"We water the flowers with it.",use:'Where · L3 · watering can'},
 // Station 4 · story pages
 {n:78,key:'book.door',text:'بيتي فيه باب كبير، لندقّ عليه.',textEn:"My house has a big door, for us to knock on.",use:'Book page 1'},
 {n:79,key:'book.kitchen',text:'بيتي فيه مطبخ كله أغراض بتلمع، لنطبخ فيه.',textEn:"My house has a kitchen full of shiny things, for us to cook in.",use:'Book page 2'},
 {n:80,key:'book.window',text:'بيتي فيه شبابيك عالية، لنتفرّج منها لبرّا.',textEn:"My house has tall windows, for us to look outside.",use:'Book page 3'},
 {n:81,key:'book.garden',text:'بيتي فيه جنينة فيها شمس، لنزرع فيها ورد.',textEn:"My house has a sunny garden, for us to plant flowers.",use:'Book page 4'},
 {n:82,key:'book.table',text:'بيتي فيه طاولة عليها شرشف أحمر، لناكل عليها.',textEn:"My house has a table with a red cloth, for us to eat at.",use:'Book page 5'},
 {n:83,key:'book.chair',text:'بيتي فيه كرسي قديم، لنقرا عليه سوا.',textEn:"My house has an old chair, for us to read in together.",use:'Book page 6'},
 {n:84,key:'book.bear',text:'بيتي فيه دبدوبي الحلو، لأحضنه.',textEn:"My house has my sweet teddy bear, for me to hug.",use:'Book page 7'},
 {n:85,key:'book.bed',text:'وبيتي فيه تخت ناعم ودافي، لنام فيه. تصبح على خير!',textEn:"And my house has a soft warm bed, for me to sleep in. Good night!",use:'Book page 8'},
 // Station 4 · words when the picture is tapped
 {n:86,key:'word.table',text:'الطاولة',textEn:"the table",use:'Book L1 word'},
 {n:87,key:'word.chair',text:'الكرسي',textEn:"the chair",use:'Book L1 word'},
 {n:88,key:'word.bear',text:'الدبدوب',textEn:"the teddy bear",use:'Book L1 word'},
 {n:89,key:'word.bed',text:'التخت',textEn:"the bed",use:'Book L1 word'},
 // Station 4 · questions (Level 3)
 {n:90,key:'ask.door',text:'شو منعمل بالباب؟',textEn:"What do we do with the door?",use:'Book L3 question'},
 {n:91,key:'ask.kitchen',text:'شو منعمل بالمطبخ؟',textEn:"What do we do in the kitchen?",use:'Book L3 question'},
 {n:92,key:'ask.window',text:'شو منعمل بالشباك؟',textEn:"What do we do at the window?",use:'Book L3 question'},
 {n:93,key:'ask.garden',text:'شو منعمل بالجنينة؟',textEn:"What do we do in the garden?",use:'Book L3 question'},
 {n:94,key:'ask.table',text:'شو منعمل عالطاولة؟',textEn:"What do we do at the table?",use:'Book L3 question'},
 {n:95,key:'ask.chair',text:'شو منعمل عالكرسي؟',textEn:"What do we do in the chair?",use:'Book L3 question'},
 {n:96,key:'ask.bear',text:'شو منعمل بالدبدوب؟',textEn:"What do we do with the teddy bear?",use:'Book L3 question'},
 {n:97,key:'ask.bed',text:'شو منعمل بالتخت؟',textEn:"What do we do in the bed?",use:'Book L3 question'},
 // Station 4 · short phrases when the picture is tapped (Level 2)
 {n:98,key:'phrase.door',text:'باب كبير',textEn:"a big door",use:'Book L2 phrase'},
 {n:99,key:'phrase.kitchen',text:'مطبخ بيلمع',textEn:"a shiny kitchen",use:'Book L2 phrase'},
 {n:100,key:'phrase.window',text:'شبابيك عالية',textEn:"tall windows",use:'Book L2 phrase'},
 {n:101,key:'phrase.garden',text:'جنينة فيها شمس',textEn:"a sunny garden",use:'Book L2 phrase'},
 {n:102,key:'phrase.table',text:'شرشف أحمر',textEn:"a red cloth",use:'Book L2 phrase'},
 {n:103,key:'phrase.chair',text:'كرسي قديم',textEn:"an old chair",use:'Book L2 phrase'},
 {n:104,key:'phrase.bear',text:'دبدوبي الحلو',textEn:"my sweet teddy",use:'Book L2 phrase'},
 {n:105,key:'phrase.bed',text:'تخت ناعم ودافي',textEn:"a soft warm bed",use:'Book L2 phrase'}
],
colors:{red:{name:'أحمر',nameEn:"red",hex:'#e5646e'},blue:{name:'أزرق',nameEn:"blue",hex:'#4f9bd9'},yellow:{name:'أصفر',nameEn:"yellow",hex:'#f2c14e'},green:{name:'أخضر',nameEn:"green",hex:'#6cc08b'},brick:{name:'قرميدي',nameEn:"brick",hex:'#c9714f'}},
parts:{
 roof:{name:'السطح',nameEn:"the roof",def:'red'},door:{name:'الباب',nameEn:"the door",def:'blue'},window:{name:'الشباك',nameEn:"the window",def:'yellow'},curtain:{name:'الستارة',nameEn:"the curtain",def:'red'},chimney:{name:'المدخنة',nameEn:"the chimney",def:'brick'}
},
people:{dad:{name:'بابا',nameEn:"Dad"},mom:{name:'ماما',nameEn:"Mum"},grandpa:{name:'جدّو',nameEn:"Grandpa"},grandma:{name:'تيتا',nameEn:"Grandma"},boy:{name:'الصبي',nameEn:"the boy"},girl:{name:'البنت',nameEn:"the girl"}},
places:{kitchen:{name:'المطبخ',nameEn:"the kitchen"},bath:{name:'الحمّام',nameEn:"the bathroom"},bedroom:{name:'غرفة النوم',nameEn:"the bedroom"},living:{name:'الصالون',nameEn:"the living room"},kids:{name:'غرفة الولاد',nameEn:"the kids' room"},baby:{name:'غرفة البيبي',nameEn:"the baby's room"},garage:{name:'الكراج',nameEn:"the garage"},garden:{name:'الجنينة',nameEn:"the garden"}},
rooms:['bath','baby','bedroom','kids','kitchen','living'],
actions:{sleep:{name:'نوم',nameEn:"sleep"},cook:{name:'طبخ',nameEn:"cook"},play:{name:'لعب',nameEn:"play"},read:{name:'قراءة',nameEn:"read"},bathe:{name:'حمّام',nameEn:"bath"},watch:{name:'تلفزيون',nameEn:"TV"},knock:{name:'دقّ',nameEn:"knock"},look:{name:'تفرّج',nameEn:"look"},water:{name:'سقاية',nameEn:"water"},eat:{name:'أكل',nameEn:"eat"},hug:{name:'حضن',nameEn:"hug"}},
whoActions:['sleep','cook','play','read','bathe','watch'],
objects:{
 pan:{name:'المقلاية',nameEn:"the frying pan",place:'kitchen'},soap:{name:'الصابونة',nameEn:"the soap",place:'bath'},brush:{name:'فرشاية السنان',nameEn:"the toothbrush",place:'bath'},
 pillow:{name:'المخدّة',nameEn:"the pillow",place:'bedroom'},tv:{name:'التلفزيون',nameEn:"the TV",place:'living'},ball:{name:'الطابة',nameEn:"the ball",place:'kids'},
 rattle:{name:'الخشخيشة',nameEn:"the rattle",place:'baby'},car:{name:'السيارة',nameEn:"the car",place:'garage'},can:{name:'رشّاشة المي',nameEn:"the watering can",place:'garden'}
},
stations:[
 {id:'build',title:'نبني البيت',titleEn:"Build the house",icon:'build'},
 {id:'who',title:'مين بالبيت؟',titleEn:"Who's in the house?",icon:'people'},
 {id:'where',title:'وين بيروح؟',titleEn:"Where does it go?",icon:'where'},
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
 {id:'door',pic:'door',lines:['بيتي فيه باب كبير','لندقّ عليه.'],linesEn:["My house has a big door,", "for us to knock on."],word:'part.door',action:'knock'},
 {id:'kitchen',pic:'kitchen',lines:['بيتي فيه مطبخ كله أغراض بتلمع','لنطبخ فيه.'],linesEn:["My house has a kitchen full of shiny things,", "for us to cook in."],word:'place.kitchen',action:'cook'},
 {id:'window',pic:'tallwindow',lines:['بيتي فيه شبابيك عالية','لنتفرّج منها لبرّا.'],linesEn:["My house has tall windows,", "for us to look outside."],word:'part.window',action:'look'},
 {id:'garden',pic:'garden',lines:['بيتي فيه جنينة فيها شمس','لنزرع فيها ورد.'],linesEn:["My house has a sunny garden,", "for us to plant flowers."],word:'place.garden',action:'water'},
 {id:'table',pic:'table',lines:['بيتي فيه طاولة عليها شرشف أحمر','لناكل عليها.'],linesEn:["My house has a table with a red cloth,", "for us to eat at."],word:'word.table',action:'eat'},
 {id:'chair',pic:'chair',lines:['بيتي فيه كرسي قديم','لنقرا عليه سوا.'],linesEn:["My house has an old chair,", "for us to read in together."],word:'word.chair',action:'read'},
 {id:'bear',pic:'bear',lines:['بيتي فيه دبدوبي الحلو','لأحضنه.'],linesEn:["My house has my sweet teddy bear,", "for me to hug."],word:'word.bear',action:'hug'},
 {id:'bed',pic:'bed',lines:['وبيتي فيه تخت ناعم ودافي','لنام فيه. تصبح على خير!'],linesEn:["And my house has a soft warm bed,", "for me to sleep in. Good night!"],word:'word.bed',action:'sleep'}
]
};
