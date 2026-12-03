'use strict';
/* Lesson 8 · الحيوانات — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit (MED-EL Lesson Kits,
   05 Animals); words, rounds, rhymes and art are our own. Sounds are numbered in the order they are added: keep numbers
   stable (add new lines at the end). */
(()=>{
const sounds=[];const add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// f: the Arabic name is feminine (كبيرة / بتاكل / بدها)
const A={cat:{name:'القطة',nameEn:'the cat',f:1},dog:{name:'الكلب',nameEn:'the dog'},horse:{name:'الحصان',nameEn:'the horse'},cow:{name:'البقرة',nameEn:'the cow',f:1},sheep:{name:'الخروف',nameEn:'the sheep'},goat:{name:'العنزة',nameEn:'the goat',f:1},rabbit:{name:'الأرنب',nameEn:'the rabbit'},mouse:{name:'الفأرة',nameEn:'the mouse',f:1},fox:{name:'الثعلب',nameEn:'the fox'},deer:{name:'الغزال',nameEn:'the deer'},squirrel:{name:'السنجاب',nameEn:'the squirrel'},duck:{name:'البطة',nameEn:'the duck',f:1}};
const IDS=Object.keys(A),bare=s=>s.replace(/^ال/,''),a_=id=>A[id].nameEn.replace('the ','a ');
add('welcome','أهلاً! اليوم سنلعب مع الحيوانات.','Hello! Today we’ll play with the animals.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.match','هيا ندير العجلة.','Let’s spin the wheel.','Wheel · intro');add('intro.parts','هناك قطع ضائعة! هيا نعيدها.','Some pieces are lost! Let’s put them back.','Parts · intro');add('intro.eat','الحيوانات جائعة. هيا نطعمها.','The animals are hungry. Let’s feed them.','Food · intro');add('intro.hide','من يختبئ؟ هيا نرَ.','Who is hiding? Let’s see.','Book · intro');
add('same','ياي! وجدناها.','Yay! Found it.','Wheel · found');
// station 1 · the wheel
IDS.forEach(k=>add('find.'+k,`أين… ${A[k].name}؟`,`Find… ${A[k].nameEn}.`,'Wheel · L1'));
const PAIRS=[['dog','horse'],['cat','mouse'],['cow','sheep'],['rabbit','fox']];
PAIRS.forEach(([x,y],i)=>add('pair.'+(i+1),`من معه ${A[x].name} و${A[y].name}؟`,`Who has ${A[x].nameEn} and ${A[y].nameEn}?`,'Wheel · L2'));
const adj=(k,s)=>s==='big'?(A[k].f?'الكبيرة':'الكبير'):(A[k].f?'الصغيرة':'الصغير'),sz=(k,s)=>`${A[k].name} ${adj(k,s)}`,szEn=(k,s)=>A[k].nameEn.replace('the ',s==='big'?'the big ':'the little ');
const SIZED=[['mouse','small'],['cow','big'],['dog','small'],['duck','big']];
SIZED.forEach(([k,s],i)=>add('size.'+(i+1),`أين ${sz(k,s)}؟`,`Where is ${szEn(k,s)}?`,'Wheel · L2'));
const CHAIN=[['cat','small','horse','big'],['horse','big','mouse','small'],['mouse','small','deer','big'],['deer','big','sheep','small'],['sheep','small','fox','small'],['fox','small','cow','big']];
CHAIN.forEach(([h,hs,q,qs],i)=>add('chain.'+(i+1),`معي ${sz(h,hs)}. من معه ${sz(q,qs)}؟`,`I have ${szEn(h,hs)}. Who has ${szEn(q,qs)}?`,'Wheel · L3'));
// station 2 · whose piece is it
const PT={tail:{name:'ذيل',def:'الذيل',fem:'ذيلها',masc:'ذيله',nameEn:'tail'},ears:{name:'أذنا',acc:'أذني',def:'الأذنان',fem:'أذنيها',masc:'أذنيه',nameEn:'ears'},legs:{name:'أرجل',def:'الأرجل',fem:'أرجلها',masc:'أرجله',nameEn:'legs'},horns:{name:'قرنا',acc:'قرني',def:'القرنان',fem:'قرنيها',masc:'قرنيه',nameEn:'horns'},beak:{name:'منقار',def:'المنقار',fem:'منقارها',masc:'منقاره',nameEn:'beak'}};
Object.keys(PT).forEach(p=>add('part.'+p,`أين… ${PT[p].def}؟`,`Find… the ${PT[p].nameEn}.`,'Parts · L1'));
const PARTS1=[['cat','tail'],['horse','legs'],['dog','ears'],['cow','horns'],['duck','beak'],['fox','tail'],['goat','legs']];
const PARTS2=[['cat','tail','dog'],['horse','ears','cow'],['dog','legs','cat'],['fox','ears','dog'],['cow','tail','horse'],['goat','horns','cow'],['duck','beak','fox']];
PARTS2.forEach(([k,p],i)=>add('piece.'+(i+1),`أريد ${PT[p].acc||PT[p].name} ${A[k].name}.`,`I need ${A[k].nameEn}’s ${PT[p].nameEn}.`,'Parts · L2'));
const PARTS3=[['dog','tail','ears','cat'],['cow','horns','legs','horse'],['cat','ears','legs','fox'],['horse','tail','legs','cow'],['fox','tail','ears','dog'],['duck','beak','legs','goat']];
PARTS3.forEach(([k,p,q],i)=>add('two.'+(i+1),`أريد ${PT[p].acc||PT[p].name} ${A[k].name} و${A[k].f?PT[q].fem:PT[q].masc}.`,`I need ${A[k].nameEn}’s ${PT[p].nameEn} and ${PT[q].nameEn}.`,'Parts · L3'));
// station 3 · what does it eat
const F={fish:{name:'السمكة',bare:'سمكة',nameEn:'the fish'},bone:{name:'العظمة',bare:'عظمة',nameEn:'the bone'},hay:{name:'التبن',bare:'تبن',nameEn:'the hay'},grass:{name:'العشب',bare:'عشب',nameEn:'the grass'},carrot:{name:'الجزرة',bare:'جزرة',nameEn:'the carrot'},cheese:{name:'الجبنة',bare:'جبنة',nameEn:'the cheese'},chicken:{name:'الدجاجة',bare:'دجاجة',nameEn:'the chicken'},walnut:{name:'الجوزة',bare:'جوزة',nameEn:'the walnut'},leaves:{name:'ورق الشجر',bare:'ورق شجر',nameEn:'the leaves'},corn:{name:'الذرة',bare:'ذرة',nameEn:'the corn'}};
const EATS={cat:'fish',dog:'bone',horse:'hay',cow:'grass',rabbit:'carrot',mouse:'cheese',fox:'chicken',squirrel:'walnut',deer:'leaves',duck:'corn'};
// wrong choices always come from another kind of eater, so the answer is never arguable
const KIND={cat:'meat',dog:'meat',fox:'meat',horse:'green',cow:'green',rabbit:'green',deer:'green',mouse:'seed',squirrel:'seed',duck:'seed'};
const en=k=>F[k].nameEn.replace('the ','')==='hay'||['grass','leaves','corn','cheese'].includes(k)?'some '+F[k].nameEn.slice(4):'a '+F[k].nameEn.slice(4);
const EAT1=['rabbit','cat','mouse','dog','squirrel','horse','duck','cow'];
EAT1.forEach(k=>{add('food.'+EATS[k],`هنا… ${F[EATS[k]].bare}.`,`Here is… ${en(EATS[k])}.`,'Food · L1');});
add('who.eats','من يأكل هذا الطعام؟','Who eats it?','Food · L1 · second step');
// L2: real food and funny food, so the child has to listen to both words
const EAT2=[['rabbit','carrot'],['cat','cheese'],['dog','bone'],['cow','grass'],['duck','fish'],['mouse','cheese'],['horse','corn'],['squirrel','walnut']];
EAT2.forEach(([k,f],i)=>add('want.'+(i+1),`${A[k].name} ${A[k].f?'تريد':'يريد'} ${F[f].name}.`,`${A[k].nameEn.replace('t','T')} wants ${en(f)}.`,'Food · L2'));
const EAT3=[['mouse','حيوان صغير، ذيله طويل، ويحب الجبنة.','A small animal with a long tail that loves cheese.'],['rabbit','حيوان أبيض، أذناه طويلتان، ويقفز.','A white animal with long ears that hops.'],['fox','حيوان برتقالي، ذيله كبير، ويعيش في الغابة.','An orange animal with a big tail that lives in the forest.'],['cow','حيوان كبير، له قرنان، ويعطينا الحليب.','A big animal with horns that gives us milk.'],['duck','حيوان أصفر، له منقار، ويسبح في الماء.','A yellow animal with a beak that swims in the water.'],['squirrel','حيوان صغير، يتسلّق الأشجار، ويحب الجوز.','A small animal that climbs trees and loves walnuts.'],['dog','حيوان له أربع أرجل، ينبح، ويحب العظام.','An animal with four legs that barks and loves bones.']];
EAT3.forEach((x,i)=>add('clue.'+(i+1),x[1],x[2],'Food · L3'));add('what.eats','ماذا يأكل؟','What does it eat?','Food · L3 · second step');
IDS.filter(k=>EATS[k]).forEach(k=>add('yum.'+k,`${A[k].name} ${A[k].f?'تأكل':'يأكل'} ${F[EATS[k]].name}. ممم!`,`${A[k].nameEn.replace('t','T')} eats ${en(EATS[k])}. Yum!`,'Food · L1, L3 · answer'));
// station 4 · who is hiding (a book; our own Arabic rhymes)
// animals whose names sound alike never stand side by side as choices for a rhyme
const SOUNDS_LIKE=[['mouse','cow'],['rabbit','fox','squirrel'],['duck'],['horse']];
const BOOK=[{k:'mouse',p:'car',w:'خلف السيّارة',wEn:'behind the car',r:'السيّارة'},{k:'rabbit',p:'boat',w:'بجانب المركب',wEn:'beside the boat',r:'المركب'},{k:'cow',p:'tree',w:'خلف الشجرة',wEn:'behind the tree',r:'الشجرة'},{k:'fox',p:'field',w:'في الملعب',wEn:'in the goal',r:'الملعب'},{k:'duck',p:'bag',w:'تحت الشنطة',wEn:'under the bag',r:'الشنطة'},{k:'squirrel',p:'door',w:'خلف الباب',wEn:'behind the door',r:'الباب'},{k:'horse',p:'shop',w:'بجانب الدكّان',wEn:'beside the shop',r:'الدكان'}];
BOOK.forEach(b=>{const n=bare(A[b.k].name);
 add('ask.'+b.p,`من يختبئ ${b.w}؟`,`Who is hiding ${b.wEn}?`,'Book · question');
 add('it.'+b.k,`${A[b.k].f?'إنها':'إنه'}… ${n}!`,`It’s… ${a_(b.k)}!`,'Book · L1');
 add('says.'+b.p,`${n} ${b.w}!`,`${a_(b.k)[0].toUpperCase()+a_(b.k).slice(1)} ${b.wEn}!`,'Book · answer, L2');
 add('rhyme.'+b.p,`حيوان اسمه على وزن ${b.r}…`,`The animal hiding ${b.wEn} is ${a_(b.k)}… which one is it?`,'Book · L3');});
add('where.was','أين كان يختبئ؟','Where was it hiding?','Book · L3 · second step');add('wow','يا سلام! وجدنا الجميع.','Hooray! We found them all.','Book · the end');

window.MY_ANIMALS={sounds,animals:A,parts:PT,foods:F,eats:EATS,kind:KIND,pairs:PAIRS,sizedRounds:SIZED,chain:CHAIN,parts1:PARTS1,parts2:PARTS2,parts3:PARTS3,eat1:EAT1,eat2:EAT2,eat3:EAT3.map(x=>x[0]),book:BOOK,soundsLike:SOUNDS_LIKE,
 placeNames:Object.fromEntries(BOOK.map(b=>[b.p,{name:b.w,nameEn:b.wEn}])),match1:['cat','dog','horse','cow','sheep','mouse','duck','rabbit'],
 stations:[{id:'match',title:'عجلة الحيوانات',titleEn:'The animal wheel',icon:'wheel'},{id:'parts',title:'لمن هذه القطعة؟',titleEn:'Whose piece is it?',icon:'piece'},{id:'eat',title:'ماذا يأكل؟',titleEn:'What does it eat?',icon:'eat'},{id:'hide',title:'من يختبئ؟',titleEn:'Who is hiding?',icon:'hide'}]};
})();
