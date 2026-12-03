/* Lesson 6 · مواصلات — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit; words, rounds and
   art are our own. Sounds: each entry is sounds/<n>.m4a (English: sounds/en/<n>.m4a). Numbers come from the order below:
   only ADD new lines at the end of a group's list, never reorder, so recorded files keep their numbers.
   After changing this file run: node scripts/sounds-list.cjs */
(()=>{
const V={ // vehicles: name, play sound (auditory hook), the places it can go
 car:{f:1,name:'السيارة',nameEn:'the car',hook:'بيب بيب!',hookEn:'Beep beep!',places:['road','bridge']},
 bus:{f:1,name:'الحافلة',nameEn:'the bus',hook:'هووون هووون!',hookEn:'Honk honk!',places:['road','bridge']},
 train:{name:'القطار',nameEn:'the train',hook:'تشو تشو!',hookEn:'Choo choo!',places:['track']},
 plane:{f:1,name:'الطائرة',nameEn:'the plane',hook:'ووووووو!',hookEn:'Zoooom!',places:['sky']},
 helicopter:{f:1,name:'المروحية',nameEn:'the helicopter',hook:'تك تك تك!',hookEn:'Chop chop chop!',places:['sky']},
 ship:{f:1,name:'السفينة',nameEn:'the ship',hook:'توووووت!',hookEn:'Toot toot!',places:['sea']},
 motorbike:{f:1,name:'الدراجة النارية',nameEn:'the motorbike',hook:'برررررم!',hookEn:'Vroom vroom!',places:['road','bridge']},
 firetruck:{f:1,name:'سيارة الإطفاء',nameEn:'the fire engine',hook:'ني نو ني نو!',hookEn:'Nee-naw nee-naw!',places:['road','bridge']},
 truck:{f:1,name:'الشاحنة',nameEn:'the truck',places:['road','bridge']},
 rowboat:{name:'القارب',nameEn:'the rowboat',places:['lake','sea']},
 taxi:{f:1,name:'سيارة الأجرة',nameEn:'the taxi',places:['road']},
 bicycle:{f:1,name:'الدراجة',nameEn:'the bicycle',places:['road']},
 balloon:{name:'المنطاد',nameEn:'the hot-air balloon',places:['sky']},
 tractor:{name:'الجرّار',nameEn:'the tractor',places:['road']}
};
const AN={cat:{name:'القطة',nameEn:'the cat'},dog:{name:'الكلب',nameEn:'the dog'},cow:{name:'البقرة',nameEn:'the cow'},horse:{name:'الحصان',nameEn:'the horse'},
 goat:{name:'العنزة',nameEn:'the goat'},fox:{name:'الثعلب',nameEn:'the fox'},mouse:{name:'الفأرة',nameEn:'the mouse'},sheep:{name:'الخروف',nameEn:'the sheep'}};
const PL={road:{name:'الطريق',nameEn:'the road',on:'على الطريق',onEn:'on the road'},sky:{name:'السماء',nameEn:'the sky',on:'في السماء',onEn:'in the sky'},
 sea:{name:'البحر',nameEn:'the sea',on:'في البحر',onEn:'on the sea'},lake:{name:'البحيرة',nameEn:'the lake',on:'في البحيرة',onEn:'on the lake'},
 track:{name:'سكّة القطار',nameEn:'the train track',on:'على السكّة',onEn:'on the track'},bridge:{name:'الجسر',nameEn:'the bridge',on:'على الجسر',onEn:'over the bridge'}};
const TRIP={island:{name:'الجزيرة',nameEn:'the island'},beach:{name:'الشاطئ',nameEn:'the beach'},forest:{name:'الغابة',nameEn:'the forest'},mountains:{name:'الجبال',nameEn:'the mountains'},
 station:{name:'محطة القطار',nameEn:'the train station'},city:{name:'المدينة',nameEn:'the city'},shop:{name:'الدكان',nameEn:'the shop'}};
const bare=n=>n.replace(/(^| )ال/g,'$1'),to=n=>'إلى '+n;

const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
add('welcome','أهلاً! اليوم سنلعب بوسائل النقل.','Hello! Today we’ll play with things that go.','Lesson start');
add('listen','اسمع جيداً.','Listen carefully.','Before the first round');
add('bravo','رائع!','Well done!','End of a station');
add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');
add('done','انتهينا! وصلنا إلى كل مكان.','All done! We went everywhere.','All four stations finished');
add('intro.post','هيا نلعب بصندوق البريد.','Let’s play the posting box.','Station 1 start');
add('intro.sort','هيا نرتّب: الحيوانات هنا، ووسائل النقل هناك.','Let’s sort: animals here, transport there.','Station 2 start');
add('intro.where','أين تسير كل واحدة؟','Where does each one go?','Station 3 start');
add('intro.trip','الطريق إلى الدكان طويل. هيا نساعد البنت لتصل.','It’s a long way to the shop. Let’s help the girl get there.','Station 4 start');
add('putIn','ضعها في الداخل!','Put it in!','Posting box · after a match');
// station 1 · posting box (level 1): play sound first, the vehicle last
for(const k of ['car','bus','train','plane','helicopter','ship','motorbike','firetruck'])add('hook.'+k,`${V[k].hook} معي… ${bare(V[k].name)}.`,`${V[k].hookEn} I’ve got… ${V[k].nameEn.replace(/^the /,'a ').replace(/^a ([aeiou])/,'an $1')}.`,'Post · L1');
// levels 2–3: "do you have…?" (Go Fish)
const PAIRS=[['train','ship'],['plane','bus'],['motorbike','train'],['car','helicopter'],['firetruck','plane'],['bus','ship']];
const TRIPLES=[['train','ship','helicopter'],['bus','plane','car'],['motorbike','bus','train'],['firetruck','helicopter','ship'],['car','train','motorbike'],['plane','ship','firetruck']];
const list=(ks,en)=>en?ks.map(k=>V[k].nameEn).join(', ').replace(/, ([^,]*)$/,' and $1'):ks.map(k=>V[k].name).join(' و').replace(/ و/g,'، و').replace(/، و([^،]*)$/,' و$1');
PAIRS.forEach((p,i)=>add('pair.'+(i+1),`هل عندك ${p.map(k=>V[k].name).join(' و')}؟`,`Do you have ${list(p,true)}?`,'Post · L2'));
TRIPLES.forEach((p,i)=>add('tri.'+(i+1),`هل عندك ${V[p[0]].name}، و${V[p[1]].name}، و${V[p[2]].name}؟`,`Do you have ${list(p,true)}?`,'Post · L3'));
// station 2 · sort: one item
const SORT_ANIMALS=Object.keys(AN),SORT_VEHICLES=['car','bus','train','plane','rowboat','motorbike','helicopter','truck'];
for(const k of SORT_ANIMALS)add('it.'+k,`معي… ${bare(AN[k].name)}.`,`I’ve got… ${AN[k].nameEn.replace(/^the /,'a ')}.`,'Sort · L1');
for(const k of SORT_VEHICLES)add('it.'+k,`معي… ${bare(V[k].name)}.`,`I’ve got… ${V[k].nameEn.replace(/^the /,'a ')}.`.replace('a ',(V[k].nameEn.match(/^the [aeiou]/)?'an ':'a ')),'Sort · L1, Where · L1');
add('mat.ask','أين نضعها؟ مع الحيوانات أم مع وسائل النقل؟','Where shall we put it? With the animals, or with the transport?','Sort · choose the mat');
add('mat.animals','مع الحيوانات!','With the animals!','Sort · after placing');
add('mat.transport','مع وسائل النقل!','With the transport!','Sort · after placing');
// level 2: clues (group… where… what it looks like)
const CLUES=[
 {item:'cow',ar:'هو حيوان… يعيش في المزرعة… وعلى جلده بقع.',en:'It’s an animal… it lives on a farm… and it has spots.'},
 {item:'truck',ar:'هي من وسائل النقل… تسير على الطريق… وتحمل أشياء ثقيلة.',en:'It’s a vehicle… it goes on the road… and it carries heavy things.'},
 {item:'fox',ar:'هو حيوان… يعيش في الغابة… ولونه برتقالي.',en:'It’s an animal… it lives in the forest… and it is orange.'},
 {item:'plane',ar:'هي من وسائل النقل… تطير في السماء… ولها جناحان.',en:'It’s a vehicle… it flies in the sky… and it has two wings.'},
 {item:'sheep',ar:'هو حيوان… يعيش في المزرعة… وصوفه أبيض.',en:'It’s an animal… it lives on a farm… and its wool is white.'},
 {item:'rowboat',ar:'هو من وسائل النقل… يسير على الماء… ونجدّف فيه.',en:'It’s a vehicle… it goes on the water… and we row it.'}];
CLUES.forEach((c,i)=>add('clue.'+(i+1),c.ar,c.en,'Sort · L2'));
// level 3: barrier game — a thing and a two-part place on a 3×3 grid (row: top/middle/bottom, column: first/middle/last)
const ROW={0:['في الصف العلوي','in the top row'],1:['في الصف الأوسط','in the middle row'],2:['في الصف السفلي','in the bottom row']};
const COL={0:['في البداية','first'],1:['في الوسط','in the middle'],2:['في النهاية','last']};
const GRID=[{item:'train',row:2,col:1},{item:'horse',row:0,col:0},{item:'bus',row:1,col:2},{item:'cat',row:2,col:0},{item:'plane',row:0,col:2},{item:'cow',row:1,col:1}];
const nm=k=>AN[k]||V[k];
GRID.forEach((g,i)=>add('grid.'+(i+1),`ضع ${nm(g.item).name} ${COL[g.col][0]}، ${ROW[g.row][0]}.`,`Put ${nm(g.item).nameEn} ${COL[g.col][1]} ${ROW[g.row][1]}.`,'Sort · L3'));
// station 3 · where does it go
add('where.ask','أين تسير؟','Where does it go?','Where · L1 · after picking');
for(const k of Object.keys(PL))add('place.'+k,PL[k].name,PL[k].nameEn,'Where · after placing');
const GO=[['car','bridge'],['plane','sky'],['ship','sea'],['train','track'],['rowboat','lake'],['bus','road'],['helicopter','sky'],['truck','bridge']];
GO.forEach(([v,p],i)=>add('go.'+(i+1),`${V[v].name} ${p==='sky'?'تطير':V[v].f?'تسير':'يسير'}… ${PL[p].on}.`,`${V[v].nameEn.replace(/^t/,'T')} goes… ${PL[p].onEn}.`,'Where · L2'));
const STORIES=[
 {ar:'بابا يقود السيارة على الجسر كل صباح.',en:'Dad drives the car over the bridge every morning.',q:'من يقود السيارة؟',qEn:'Who drives the car?',kind:'person',answer:'dad',options:['dad','mom','grandpa'],vehicle:'car',place:'bridge'},
 {ar:'ركبت ماما الحافلة على الطريق لتذهب إلى السوق.',en:'Mum took the bus along the road to the market.',q:'ماذا ركبت ماما؟',qEn:'What did Mum ride in?',kind:'veh',answer:'bus',options:['bus','train','ship'],vehicle:'bus',place:'road'},
 {ar:'ذهب جدّي بالقارب في البحيرة ليصيد السمك.',en:'Grandpa went on the lake in the rowboat to catch fish.',q:'أين ذهب جدّي؟',qEn:'Where did Grandpa go?',kind:'place',answer:'lake',options:['lake','sky','track'],vehicle:'rowboat',place:'lake'},
 {ar:'طارت البنت بالطائرة في السماء إلى بيت جدّتي.',en:'The girl flew in the plane in the sky to Grandma’s.',q:'كيف ذهبت البنت إلى جدّتي؟',qEn:'How did the girl get to Grandma’s?',kind:'veh',answer:'plane',options:['plane','car','rowboat'],vehicle:'plane',place:'sky'},
 {ar:'ركب الولد القطار مع بابا، وسار القطار على السكّة.',en:'The boy rode the train with Dad, and the train went along the track.',q:'من ركب مع الولد؟',qEn:'Who rode with the boy?',kind:'person',answer:'dad',options:['dad','grandma','girl'],vehicle:'train',place:'track'},
 {ar:'سارت السفينة الكبيرة في البحر وفيها ناس كثيرون.',en:'The big ship sailed on the sea with lots of people.',q:'أين سارت السفينة؟',qEn:'Where did the ship sail?',kind:'place',answer:'sea',options:['sea','road','bridge'],vehicle:'ship',place:'sea'}];
STORIES.forEach((s,i)=>{add('story.'+(i+1),s.ar,s.en,'Where · L3 · story');add('q.'+(i+1),s.q,s.qEn,'Where · L3 · question');});
// station 4 · it's a long way to the shop
for(const k of Object.keys(TRIP))add('page.'+k,`البنت ${k==='island'?'في الجزيرة':'وصلت '+to(TRIP[k].name)}.`,k==='island'?'The girl is on the island.':`The girl has reached ${TRIP[k].nameEn}.`,'Trip · page');
const LEGS=[{from:'island',to:'beach',ans:'rowboat',alt:'ship'},{from:'beach',to:'forest',ans:'bicycle',alt:'car'},{from:'forest',to:'mountains',ans:'tractor',alt:'bus'},
 {from:'mountains',to:'station',ans:'taxi',alt:'motorbike'},{from:'station',to:'city',ans:'train',alt:'bus'},{from:'city',to:'shop',ans:'bus',alt:'bicycle'}];
LEGS.forEach((l,i)=>add('trip1.'+(i+1),`لتذهب ${to(TRIP[l.to].name)}، تركب… ${V[l.ans].name}.`,`To get to ${TRIP[l.to].nameEn}, let her take… ${V[l.ans].nameEn}.`,'Trip · L1'));
const SEQ2=[[0,1],[2,3],[4,5]],SEQ3=[[0,1,2],[3,4,5]];
SEQ2.forEach((q,i)=>add('trip2.'+(i+1),`ركبت ${V[LEGS[q[0]].ans].name}، ثم ${V[LEGS[q[1]].ans].name}.`,`She took ${V[LEGS[q[0]].ans].nameEn}, and then ${V[LEGS[q[1]].ans].nameEn}.`,'Trip · L2'));
SEQ3.forEach((q,i)=>add('trip3.'+(i+1),`ستركب ${V[LEGS[q[0]].ans].name}، ثم ${V[LEGS[q[1]].ans].name}، ثم ${V[LEGS[q[2]].ans].name}.`,`She will take ${V[LEGS[q[0]].ans].nameEn}, then ${V[LEGS[q[1]].ans].nameEn}, and then ${V[LEGS[q[2]].ans].nameEn}.`,'Trip · L3'));
add('arrive','وصلت إلى الدكان! اشترت الموز والتفاح والحليب. يا سلام!','She made it to the shop! She bought bananas, apples and milk. Hooray!','Trip · the end');
// added later (keep at the end so earlier numbers stay the same)
add('it.ship','معي… سفينة.','I’ve got… a ship.','Where · L1');

window.MY_TRANSPORT={sounds,vehicles:V,animals:AN,places:PL,trip:TRIP,
 people:{dad:{name:'بابا',nameEn:'Dad'},mom:{name:'ماما',nameEn:'Mum'},grandpa:{name:'جدّي',nameEn:'Grandpa'},grandma:{name:'جدّتي',nameEn:'Grandma'},boy:{name:'الولد',nameEn:'the boy'},girl:{name:'البنت',nameEn:'the girl'}},
 box:['car','bus','train','plane','helicopter','ship','motorbike','firetruck'],pairs:PAIRS,triples:TRIPLES,
 sortAnimals:SORT_ANIMALS,sortVehicles:SORT_VEHICLES,clues:CLUES,grid:GRID,
 whereL1:['car','plane','ship','train','rowboat','helicopter','bus','truck'],go:GO,stories:STORIES,
 legs:LEGS,seq:{1:LEGS.map((_,i)=>[i]),2:SEQ2,3:SEQ3},
 stations:[
  {id:'post',title:'صندوق البريد',titleEn:'The posting box',icon:'post'},
  {id:'sort',title:'نرتّب',titleEn:'Sort them out',icon:'sort'},
  {id:'where',title:'أين تسير؟',titleEn:'Where does it go?',icon:'where'},
  {id:'trip',title:'الطريق إلى الدكان',titleEn:'The long way to the shop',icon:'trip'}]};
})();
