/* Lesson 7 · الباصات — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit; words, rounds,
   song words and art are our own. Sounds: each entry is sounds/<n>.m4a (English: sounds/en/<n>.m4a). Numbers come from
   the order below: only ADD new lines at the end, never reorder, so recorded files keep their numbers.
   After changing this file run: node scripts/sounds-list.cjs */
(()=>{
// bus parts (station 1)
const PART={wheels:{name:'العجلات',nameEn:'the wheels'},door:{name:'الباب',nameEn:'the door'},windows:{name:'النوافذ',nameEn:'the windows'},
 driver:{name:'السائق',nameEn:'the driver'},light:{name:'الضوء',nameEn:'the light'},mirror:{name:'المرآة',nameEn:'the mirror'}};
// colours: singular (masc), plural, English
const COL={red:{name:'أحمر',fem:'حمراء',two:'حمراو',nameEn:'red',hex:'#e5646e'},blue:{name:'أزرق',fem:'زرقاء',two:'زرقاو',nameEn:'blue',hex:'#4f9bd9'},
 yellow:{name:'أصفر',fem:'صفراء',two:'صفراو',nameEn:'yellow',hex:'#f6c94c'},green:{name:'أخضر',fem:'خضراء',two:'خضراو',nameEn:'green',hex:'#6cc08b'},
 orange:{name:'برتقالي',fem:'برتقالية',two:'برتقاليت',nameEn:'orange',hex:'#f08a3c'},purple:{name:'بنفسجي',fem:'بنفسجية',two:'بنفسجيت',nameEn:'purple',hex:'#9b7fd1'}};
const HAIR={black:{ar:'أسود',en:'black',hex:'#3d3a3a'},yellow:{ar:'أشقر',en:'yellow',hex:'#f2c14e'},brown:{ar:'بني',en:'brown',hex:'#8a5a3b'}};
const SHIRT={red:'red',blue:'blue',green:'green'};
// song verses (station 2): our own words to the well-known tune
const SONG=[
 {id:'wheels',ar:['عجلات الحافلة تدور وتدور،','تدور وتدور… في كل المدينة!'],en:['The wheels on the bus go round and round,','round and round, all through the town!'],part:'عجلات الحافلة',partEn:'the wheels',act:'تدور',actEn:'round and round'},
 {id:'doors',ar:['أبواب الحافلة تفتح وتُغلق،','تفتح وتُغلق… في كل المدينة!'],en:['The doors on the bus go open and shut,','open and shut, all through the town!'],part:'الأبواب',partEn:'the doors',act:'تفتح وتُغلق',actEn:'open and shut'},
 {id:'people',ar:['الناس في الحافلة يصعدون وينزلون،','يصعدون وينزلون… في كل المدينة!'],en:['The people on the bus go up and down,','up and down, all through the town!'],part:'الناس',partEn:'the people',act:'يصعدون وينزلون',actEn:'up and down'},
 {id:'wipers',ar:['مسّاحات الحافلة تعمل شوش شوش،','شوش شوش شوش… في كل المدينة!'],en:['The wipers on the bus go swish swish swish,','swish swish swish, all through the town!'],part:'المسّاحات',partEn:'the wipers',act:'شوش شوش',actEn:'swish swish'},
 {id:'horn',ar:['بوق الحافلة يقول بيب بيب،','بيب بيب بيب… في كل المدينة!'],en:['The horn on the bus goes beep beep beep,','beep beep beep, all through the town!'],part:'البوق',partEn:'the horn',act:'بيب بيب',actEn:'beep beep'},
 {id:'babies',ar:['الأطفال في الحافلة يبكون واء واء،','واء واء واء… في كل المدينة!'],en:['The babies on the bus go waah waah waah,','waah waah waah, all through the town!'],part:'الأطفال',partEn:'the babies',act:'واء واء',actEn:'waah waah'},
 {id:'mums',ar:['الأمهات في الحافلة يقلن هسّ هسّ،','هسّ هسّ هسّ… في كل المدينة!'],en:['The mummies on the bus go shh shh shh,','shh shh shh, all through the town!'],part:'الأمهات',partEn:'the mummies',act:'هسّ هسّ',actEn:'shh shh'},
 {id:'driver',ar:['قال سائق الحافلة: آخر موقف!','آخر موقف… هيا ينزل الجميع!'],en:['The driver on the bus said: last stop in town!','Last stop in town, everybody get down!'],part:'السائق',partEn:'the driver',act:'آخر موقف',actEn:'last stop'}];
// places on the trip board (station 4), in road order; the thing you'd go there for (level 3)
const PL={school:{name:'المدرسة',nameEn:'the school'},bank:{name:'البنك',nameEn:'the bank'},shop:{name:'الدكان',nameEn:'the shop'},
 bakery:{name:'المخبز',nameEn:'the bakery'},pharmacy:{name:'الصيدلية',nameEn:'the pharmacy'},hospital:{name:'المستشفى',nameEn:'the hospital'},
 post:{name:'البريد',nameEn:'the post office'},fire:{name:'الإطفائية',nameEn:'the fire station'},police:{name:'مركز الشرطة',nameEn:'the police station'},
 cinema:{name:'السينما',nameEn:'the cinema'},park:{name:'الحديقة',nameEn:'the park'},pool:{name:'المسبح',nameEn:'the swimming pool'}};
const ROAD=['school','bank','shop','bakery','pharmacy','hospital','post','fire','police','cinema','park','pool'];
const THING={money:{name:'نقود',nameEn:'money'},medicine:{name:'دواء',nameEn:'medicine'},bread:{name:'خبز',nameEn:'bread'},
 bag:{name:'حقيبة',nameEn:'a school bag'},letter:{name:'رسالة',nameEn:'a letter'},popcorn:{name:'فشار',nameEn:'popcorn'}};
const PEOPLE={dad:{name:'بابا',nameEn:'Dad',m:1},mom:{name:'ماما',nameEn:'Mum'},grandpa:{name:'جدّي',nameEn:'Grandpa',m:1},grandma:{name:'جدّتي',nameEn:'Grandma'},boy:{name:'الولد',nameEn:'the boy',m:1},girl:{name:'البنت',nameEn:'the girl'}};
const bare=n=>n.replace(/^ال/,''),NUM_AR=['','واحد','اثنتان','ثلاث','أربع','خمس','ست'],NUM_EN=['','one','two','three','four','five','six'];
// "n buses": 1 حافلة واحدة حمراء · 2 حافلتان حمراوان (after a noun: حافلتين حمراوين) · 3–6 ثلاث حافلات حمراء
const busesAr=(n,c,gen)=>n===1?`حافلة واحدة ${COL[c].fem}`:n===2?`${gen?'حافلتين':'حافلتان'} ${COL[c].two}${gen?'ين':'ان'}`:`${NUM_AR[n]} حافلات ${COL[c].fem}`;
const STEPS_AR=['','خطوة واحدة','خطوتين','ثلاث خطوات','أربع خطوات','خمس خطوات','ست خطوات'];
const busesEn=(n,c)=>`${NUM_EN[n]} ${COL[c].nameEn} bus${n>1?'es':''}`;

const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add('welcome','أهلاً! اليوم سنلعب بالحافلة.','Hello! Today we’ll play with the bus.','Lesson start');
add('listen','اسمع جيداً.','Listen carefully.','Before the first round');
add('bravo','رائع!','Well done!','End of a station');
add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');
add('done','انتهينا! هيا ننزل من الحافلة.','All done! Let’s get off the bus.','All four stations finished');
add('intro.build','هيا نبني حافلة.','Let’s build a bus.','Station 1 start');
add('intro.song','هيا نغنّي أغنية الحافلة.','Let’s sing the bus song.','Station 2 start');
add('intro.cards','هيا نلعب بالبطاقات.','Let’s play with the cards.','Station 3 start');
add('intro.journey','هيا نذهب في رحلة بالحافلة.','Let’s go on a bus trip.','Station 4 start');
add('same','متشابهتان!','The same!','Cards · after a match');
add('busReady','الحافلة جاهزة! هيا ننطلق!','The bus is ready! Off we go!','Build · end');
// station 1 · build the bus
for(const[k,p]of Object.entries(PART))add('part.'+k,`ضع… ${p.name}.`,`Put on… ${p.nameEn}.`,'Build · L1');
const TWO=[['door','windows'],['wheels','light'],['driver','mirror']];
TWO.forEach((t,i)=>add('two.'+(i+1),`أريد ${PART[t[0]].name} و${PART[t[1]].name}.`,`I want ${PART[t[0]].nameEn} and ${PART[t[1]].nameEn}.`,'Build · L2'));
const PASS=[{kind:'girl',hair:'yellow',shirt:'red'},{kind:'boy',hair:'black',shirt:'green'},{kind:'girl',hair:'brown',shirt:'blue'},
 {kind:'boy',hair:'yellow',shirt:'blue'},{kind:'girl',hair:'black',shirt:'green'},{kind:'boy',hair:'brown',shirt:'red'}];
PASS.forEach((p,i)=>add('pass.'+(i+1),p.kind==='girl'?`أريد البنت التي شعرها ${HAIR[p.hair].ar} وتلبس كنزة ${COL[p.shirt].fem}.`:`أريد الولد الذي شعره ${HAIR[p.hair].ar} ويلبس كنزة ${COL[p.shirt].fem}.`,
 `I want the ${p.kind} with ${HAIR[p.hair].en} hair and a ${COL[p.shirt].nameEn} top.`,'Build · L3 · passengers'));
// station 2 · the bus song
SONG.forEach(v=>add('verse.'+v.id,v.ar.join(' '),v.en.join(' '),'Song · verse (sing it)'));
add('ask.which','عمّ كانت الأغنية؟','What was the song about?','Song · L1–L2');
add('ask.how','وماذا تفعل؟','And what does it do?','Song · L2');
SONG.slice(1).forEach((v,i)=>add('before.'+v.id,`ماذا غنّينا قبل ${v.part}؟`,`What did we sing before ${v.partEn}?`,'Song · L3'));
// station 3 · bus cards
const L1C=['red','blue','yellow','green','orange','purple'];
L1C.forEach(c=>add('col.'+c,`معي حافلة… ${COL[c].fem}.`,`I’ve got a bus that is… ${COL[c].nameEn}.`,'Cards · L1'));
const NC=[{n:1,c:'yellow'},{n:2,c:'blue'},{n:3,c:'red'},{n:4,c:'purple'},{n:5,c:'orange'},{n:6,c:'green'}];
NC.forEach((x,i)=>add('num.'+(i+1),`معي ${busesAr(x.n,x.c)}.`,`I’ve got ${busesEn(x.n,x.c)}.`,'Cards · L2'));
const PNC=[{p:'wheels',n:2,c:'red'},{p:'windows',n:1,c:'blue'},{p:'light',n:3,c:'yellow'},{p:'windows',n:3,c:'green'},{p:'wheels',n:1,c:'yellow'},{p:'light',n:2,c:'blue'}];
const partOf={wheels:['عجلات','the wheels of'],windows:['نوافذ','the windows of'],light:['أضواء','the lights of']};
PNC.forEach((x,i)=>add('pnc.'+(i+1),`معي ${partOf[x.p][0]} ${busesAr(x.n,x.c,true)}.`,`I’ve got ${partOf[x.p][1]} ${busesEn(x.n,x.c)}.`,'Cards · L3'));
// station 4 · the bus trip
ROAD.forEach(k=>add('stop.'+k,`ستقف الحافلة… عند ${PL[k].name}.`,`The bus will stop at… ${PL[k].nameEn}.`,'Trip · L1'));
ROAD.forEach(k=>add('at.'+k,`وصلنا إلى ${PL[k].name}!`,`We’re at ${PL[k].nameEn}!`,'Trip · after stopping'));
const MOVES=[{c:'red',n:3},{c:'blue',n:2},{c:'yellow',n:4},{c:'red',n:2},{c:'blue',n:3},{c:'yellow',n:1}];
MOVES.forEach((m,i)=>add('move.'+(i+1),`الحافلة ال${COL[m.c].fem} تسير… ${STEPS_AR[m.n]}.`,`The ${COL[m.c].nameEn} bus moves… ${NUM_EN[m.n]}.`,'Trip · L2'));
const TRIPS=[{who:'mom',place:'bank',thing:'money'},{who:'dad',place:'pharmacy',thing:'medicine'},{who:'grandma',place:'bakery',thing:'bread'},
 {who:'boy',place:'school',thing:'bag'},{who:'girl',place:'post',thing:'letter'},{who:'grandpa',place:'cinema',thing:'popcorn'}];
const WHY={money:['ليأخذ النقود','to get some money'],medicine:['ليشتري الدواء','to buy medicine'],bread:['لتشتري الخبز','to buy bread'],bag:['ومعه حقيبته','with his school bag'],letter:['لترسل رسالة','to send a letter'],popcorn:['ليشاهد فيلماً ويأكل الفشار','to watch a film and eat popcorn']};
TRIPS.forEach((t,i)=>add('trip.'+(i+1),`${PEOPLE[t.who].m?'نزل':'نزلت'} ${PEOPLE[t.who].name} عند ${PL[t.place].name} ${WHY[t.thing][0]}.`,`${PEOPLE[t.who].nameEn.replace(/^t/,'T')} got off at ${PL[t.place].nameEn} ${WHY[t.thing][1]}.`,'Trip · L3'));
add('trip.who','من نزل؟','Who got off?','Trip · L3');
add('trip.where','أين نزل؟','Where did they get off?','Trip · L3');
add('trip.why','لماذا ذهب؟','Why did they go?','Trip · L3');
add('roll','ارمِ النرد!','Roll the dice!','Trip · L2');

window.MY_BUSES={sounds,parts:PART,colors:COL,hair:HAIR,shirts:SHIRT,song:SONG,places:PL,road:ROAD,things:THING,people:PEOPLE,
 two:TWO,pass:PASS,l1colors:L1C,nc:NC,pnc:PNC,moves:MOVES,trips:TRIPS,
 stations:[
  {id:'build',title:'نبني الحافلة',titleEn:'Build the bus',icon:'bus'},
  {id:'song',title:'عجلات الحافلة',titleEn:'The wheels on the bus',icon:'music'},
  {id:'cards',title:'بطاقات الحافلات',titleEn:'Bus cards',icon:'cards'},
  {id:'journey',title:'رحلة الحافلة',titleEn:'The bus trip',icon:'trip'}]};
})();
