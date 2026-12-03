/* Lesson 7 · الباصات — all game content, Arabic (Syrian) and English. Ideas from a themed listening kit; words, rounds,
   song words and art are our own. Sounds: each entry is sounds/<n>.m4a (English: sounds/en/<n>.m4a). Numbers come from
   the order below: only ADD new lines at the end, never reorder, so recorded files keep their numbers.
   After changing this file run: node scripts/sounds-list.cjs */
(()=>{
// bus parts (station 1)
const PART={wheels:{name:'الدواليب',nameEn:'the wheels'},door:{name:'الباب',nameEn:'the door'},windows:{name:'الشبابيك',nameEn:'the windows'},
 driver:{name:'الشوفير',nameEn:'the driver'},light:{name:'الضو',nameEn:'the light'},mirror:{name:'المراية',nameEn:'the mirror'}};
// colours: singular (masc), plural, English
const COL={red:{name:'أحمر',pl:'حمر',fem:'حمرا',nameEn:'red',hex:'#e5646e'},blue:{name:'أزرق',pl:'زرق',fem:'زرقا',nameEn:'blue',hex:'#4f9bd9'},
 yellow:{name:'أصفر',pl:'صفر',fem:'صفرا',nameEn:'yellow',hex:'#f6c94c'},green:{name:'أخضر',pl:'خضر',fem:'خضرا',nameEn:'green',hex:'#6cc08b'},
 orange:{name:'برتقاني',pl:'برتقانية',fem:'برتقانية',nameEn:'orange',hex:'#f08a3c'},purple:{name:'بنفسجي',pl:'بنفسجية',fem:'بنفسجية',nameEn:'purple',hex:'#9b7fd1'}};
const HAIR={black:{ar:'أسود',en:'black',hex:'#3d3a3a'},yellow:{ar:'أصفر',en:'yellow',hex:'#f2c14e'},brown:{ar:'بني',en:'brown',hex:'#8a5a3b'}};
const SHIRT={red:'red',blue:'blue',green:'green'};
// song verses (station 2): our own Syrian words to the well-known tune
const SONG=[
 {id:'wheels',ar:['دواليب الباص بتلفّ وبتلفّ،','بتلفّ وبتلفّ… بكل البلد!'],en:['The wheels on the bus go round and round,','round and round, all through the town!'],part:'دواليب الباص',partEn:'the wheels',act:'بتلفّ',actEn:'round and round'},
 {id:'doors',ar:['بواب الباص بتفتح وبتسكّر،','بتفتح وبتسكّر… بكل البلد!'],en:['The doors on the bus go open and shut,','open and shut, all through the town!'],part:'البواب',partEn:'the doors',act:'بتفتح وبتسكّر',actEn:'open and shut'},
 {id:'people',ar:['الناس بالباص بيطلعوا وبينزلوا،','بيطلعوا وبينزلوا… بكل البلد!'],en:['The people on the bus go up and down,','up and down, all through the town!'],part:'الناس',partEn:'the people',act:'بيطلعوا وبينزلوا',actEn:'up and down'},
 {id:'wipers',ar:['مسّاحات الباص بتعمل شوش شوش،','شوش شوش شوش… بكل البلد!'],en:['The wipers on the bus go swish swish swish,','swish swish swish, all through the town!'],part:'المسّاحات',partEn:'the wipers',act:'شوش شوش',actEn:'swish swish'},
 {id:'horn',ar:['زمّور الباص بيعمل بيب بيب،','بيب بيب بيب… بكل البلد!'],en:['The horn on the bus goes beep beep beep,','beep beep beep, all through the town!'],part:'الزمّور',partEn:'the horn',act:'بيب بيب',actEn:'beep beep'},
 {id:'babies',ar:['البيبيات بالباص بيعملوا واء واء،','واء واء واء… بكل البلد!'],en:['The babies on the bus go waah waah waah,','waah waah waah, all through the town!'],part:'البيبيات',partEn:'the babies',act:'واء واء',actEn:'waah waah'},
 {id:'mums',ar:['الماميات بالباص بيقولوا هسّ هسّ،','هسّ هسّ هسّ… بكل البلد!'],en:['The mummies on the bus go shh shh shh,','shh shh shh, all through the town!'],part:'الماميات',partEn:'the mummies',act:'هسّ هسّ',actEn:'shh shh'},
 {id:'driver',ar:['الشوفير بالباص قال: آخر موقف!','آخر موقف… كل الناس تنزل!'],en:['The driver on the bus said: last stop in town!','Last stop in town, everybody get down!'],part:'الشوفير',partEn:'the driver',act:'آخر موقف',actEn:'last stop'}];
// places on the trip board (station 4), in road order; the thing you'd go there for (level 3)
const PL={school:{name:'المدرسة',nameEn:'the school'},bank:{name:'البنك',nameEn:'the bank'},shop:{name:'الدكّان',nameEn:'the shop'},
 bakery:{name:'الفرن',nameEn:'the bakery'},pharmacy:{name:'الصيدلية',nameEn:'the pharmacy'},hospital:{name:'المستشفى',nameEn:'the hospital'},
 post:{name:'البريد',nameEn:'the post office'},fire:{name:'الإطفائية',nameEn:'the fire station'},police:{name:'المخفر',nameEn:'the police station'},
 cinema:{name:'السينما',nameEn:'the cinema'},park:{name:'الحديقة',nameEn:'the park'},pool:{name:'المسبح',nameEn:'the swimming pool'}};
const ROAD=['school','bank','shop','bakery','pharmacy','hospital','post','fire','police','cinema','park','pool'];
const THING={money:{name:'مصاري',nameEn:'money'},medicine:{name:'دوا',nameEn:'medicine'},bread:{name:'خبز',nameEn:'bread'},
 bag:{name:'شنتاية',nameEn:'a school bag'},letter:{name:'مكتوب',nameEn:'a letter'},popcorn:{name:'بوشار',nameEn:'popcorn'}};
const PEOPLE={dad:{name:'بابا',nameEn:'Dad',m:1},mom:{name:'ماما',nameEn:'Mum'},grandpa:{name:'جدّو',nameEn:'Grandpa',m:1},grandma:{name:'تيتا',nameEn:'Grandma'},boy:{name:'الصبي',nameEn:'the boy',m:1},girl:{name:'البنت',nameEn:'the girl'}};
const bare=n=>n.replace(/^ال/,''),NUM_AR=['','واحد','تنين','تلاتة','أربعة','خمسة','ستّة'],NUM_EN=['','one','two','three','four','five','six'];
// "n buses": 1 باص واحد أحمر · 2 باصين حمر · 3–6 تلات باصات حمر
const busesAr=(n,c)=>n===1?`باص واحد ${COL[c].name}`:n===2?`باصين ${COL[c].pl}`:`${['','','','تلات','أربع','خمس','ستّ'][n]} باصات ${COL[c].pl}`;
const busesEn=(n,c)=>`${NUM_EN[n]} ${COL[c].nameEn} bus${n>1?'es':''}`;

const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add('welcome','أهلاً! اليوم رح نلعب بالباص.','Hello! Today we’ll play with the bus.','Lesson start');
add('listen','اسمع منيح.','Listen carefully.','Before the first round');
add('bravo','برافو!','Well done!','End of a station');
add('again','اسمع كمان مرة.','Listen again.','After a wrong choice');
add('done','خلصنا! يلا ننزل من الباص.','All done! Let’s get off the bus.','All four stations finished');
add('intro.build','يلا نبني باص.','Let’s build a bus.','Station 1 start');
add('intro.song','يلا نغنّي غنية الباص.','Let’s sing the bus song.','Station 2 start');
add('intro.cards','يلا نلعب بالبطاقات.','Let’s play with the cards.','Station 3 start');
add('intro.journey','يلا نطلع مشوار بالباص.','Let’s go on a bus trip.','Station 4 start');
add('same','متل بعض!','The same!','Cards · after a match');
add('busReady','الباص جاهز! يلا نطلع!','The bus is ready! Off we go!','Build · end');
// station 1 · build the bus
for(const[k,p]of Object.entries(PART))add('part.'+k,`حطّ… ${p.name}.`,`Put on… ${p.nameEn}.`,'Build · L1');
const TWO=[['door','windows'],['wheels','light'],['driver','mirror']];
TWO.forEach((t,i)=>add('two.'+(i+1),`بدّي ${PART[t[0]].name} و${PART[t[1]].name}.`,`I want ${PART[t[0]].nameEn} and ${PART[t[1]].nameEn}.`,'Build · L2'));
const PASS=[{kind:'girl',hair:'yellow',shirt:'red'},{kind:'boy',hair:'black',shirt:'green'},{kind:'girl',hair:'brown',shirt:'blue'},
 {kind:'boy',hair:'yellow',shirt:'blue'},{kind:'girl',hair:'black',shirt:'green'},{kind:'boy',hair:'brown',shirt:'red'}];
PASS.forEach((p,i)=>add('pass.'+(i+1),p.kind==='girl'?`بدّي البنت يلّي شعرها ${HAIR[p.hair].ar} ولابسة كنزة ${COL[p.shirt].fem}.`:`بدّي الصبي يلّي شعره ${HAIR[p.hair].ar} ولابس كنزة ${COL[p.shirt].fem}.`,
 `I want the ${p.kind} with ${HAIR[p.hair].en} hair and a ${COL[p.shirt].nameEn} top.`,'Build · L3 · passengers'));
// station 2 · the bus song
SONG.forEach(v=>add('verse.'+v.id,v.ar.join(' '),v.en.join(' '),'Song · verse (sing it)'));
add('ask.which','عن شو كانت الغنية؟','What was the song about?','Song · L1–L2');
add('ask.how','وشو بتعمل؟','And what does it do?','Song · L2');
SONG.slice(1).forEach((v,i)=>add('before.'+v.id,`شو غنّينا قبل ${v.part}؟`,`What did we sing before ${v.partEn}?`,'Song · L3'));
// station 3 · bus cards
const L1C=['red','blue','yellow','green','orange','purple'];
L1C.forEach(c=>add('col.'+c,`معي باص… ${COL[c].name}.`,`I’ve got a bus that is… ${COL[c].nameEn}.`,'Cards · L1'));
const NC=[{n:1,c:'yellow'},{n:2,c:'blue'},{n:3,c:'red'},{n:4,c:'purple'},{n:5,c:'orange'},{n:6,c:'green'}];
NC.forEach((x,i)=>add('num.'+(i+1),`معي ${busesAr(x.n,x.c)}.`,`I’ve got ${busesEn(x.n,x.c)}.`,'Cards · L2'));
const PNC=[{p:'wheels',n:2,c:'red'},{p:'windows',n:1,c:'blue'},{p:'light',n:3,c:'yellow'},{p:'windows',n:3,c:'green'},{p:'wheels',n:1,c:'yellow'},{p:'light',n:2,c:'blue'}];
const partOf={wheels:['دواليب','the wheels of'],windows:['شبابيك','the windows of'],light:['ضواو','the lights of']};
PNC.forEach((x,i)=>add('pnc.'+(i+1),`معي ${partOf[x.p][0]} ${busesAr(x.n,x.c)}.`,`I’ve got ${partOf[x.p][1]} ${busesEn(x.n,x.c)}.`,'Cards · L3'));
// station 4 · the bus trip
ROAD.forEach(k=>add('stop.'+k,`الباص رح يوقف… عند ${PL[k].name}.`,`The bus will stop at… ${PL[k].nameEn}.`,'Trip · L1'));
ROAD.forEach(k=>add('at.'+k,`وصلنا ${PL[k].name}!`,`We’re at ${PL[k].nameEn}!`,'Trip · after stopping'));
const MOVES=[{c:'red',n:3},{c:'blue',n:2},{c:'yellow',n:4},{c:'red',n:2},{c:'blue',n:3},{c:'yellow',n:1}];
MOVES.forEach((m,i)=>add('move.'+(i+1),`الباص ال${COL[m.c].name} بيمشي… ${NUM_AR[m.n]}.`,`The ${COL[m.c].nameEn} bus moves… ${NUM_EN[m.n]}.`,'Trip · L2'));
const TRIPS=[{who:'mom',place:'bank',thing:'money'},{who:'dad',place:'pharmacy',thing:'medicine'},{who:'grandma',place:'bakery',thing:'bread'},
 {who:'boy',place:'school',thing:'bag'},{who:'girl',place:'post',thing:'letter'},{who:'grandpa',place:'cinema',thing:'popcorn'}];
const WHY={money:['لتجيب مصاري','to get some money'],medicine:['ليشتري دوا','to buy medicine'],bread:['لتشتري خبز','to buy bread'],bag:['ومعه شنتايته','with his school bag'],letter:['لتبعت مكتوب','to send a letter'],popcorn:['ليحضر فيلم وياكل بوشار','to watch a film and eat popcorn']};
TRIPS.forEach((t,i)=>add('trip.'+(i+1),`${PEOPLE[t.who].name} ${PEOPLE[t.who].m?'نزل':'نزلت'} عند ${PL[t.place].name} ${WHY[t.thing][0]}.`,`${PEOPLE[t.who].nameEn.replace(/^t/,'T')} got off at ${PL[t.place].nameEn} ${WHY[t.thing][1]}.`,'Trip · L3'));
add('trip.who','مين نزل؟','Who got off?','Trip · L3');
add('trip.where','وين نزل؟','Where did they get off?','Trip · L3');
add('trip.why','ليش راح؟','Why did they go?','Trip · L3');
add('roll','ارمي الزهر!','Roll the dice!','Trip · L2');

window.MY_BUSES={sounds,parts:PART,colors:COL,hair:HAIR,shirts:SHIRT,song:SONG,places:PL,road:ROAD,things:THING,people:PEOPLE,
 two:TWO,pass:PASS,l1colors:L1C,nc:NC,pnc:PNC,moves:MOVES,trips:TRIPS,
 stations:[
  {id:'build',title:'نبني الباص',titleEn:'Build the bus',icon:'bus'},
  {id:'song',title:'دواليب الباص',titleEn:'The wheels on the bus',icon:'music'},
  {id:'cards',title:'بطاقات الباصات',titleEn:'Bus cards',icon:'cards'},
  {id:'journey',title:'مشوار الباص',titleEn:'The bus trip',icon:'trip'}]};
})();
