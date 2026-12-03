'use strict';
/* Lesson 20 · القرش والحوت — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 17 Sharks & Whales); words, rounds, rhymes and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// animal: with «the», English, without «the», m/f
const A={fish:['السمكة','the fish','سمكة','f'],crab:['السلطعون','the crab','سلطعون','m'],dolphin:['الدلفين','the dolphin','دلفين','m'],jelly:['قنديل البحر','the jellyfish','قنديل بحر','m'],octopus:['الأخطبوط','the octopus','أخطبوط','m'],seahorse:['حصان البحر','the seahorse','حصان بحر','m'],seal:['الفقمة','the seal','فقمة','f'],turtle:['السلحفاة','the turtle','سلحفاة','f'],shark:['القرش','the shark','قرش','m'],star:['نجمة البحر','the starfish','نجمة بحر','f'],whale:['الحوت','the whale','حوت','m'],squid:['الحبّار','the squid','حبّار','m'],shell:['الصدفة','the shell','صدفة','f']};
// thing: name, English, group, material, what we do with it (it = شيء, always masculine)
const G={clothes:['من الملابس','a piece of clothing'],tools:['من الأدوات','a tool'],furniture:['من الأثاث','a piece of furniture']},M={cloth:['من القماش','cloth'],wool:['من الصوف','wool'],iron:['من الحديد','iron'],wood:['من الخشب','wood']};
const T={hat:['القبّعة','the hat','clothes','cloth','نلبسه على الرأس','we wear it on our head'],sweater:['الكنزة','the sweater','clothes','wool','نلبسه في البرد على الصدر','we wear it on our chest in the cold'],trousers:['البنطال','the trousers','clothes','cloth','نلبسه على الساقين','we wear it on our legs'],gloves:['القفّازات','the gloves','clothes','wool','نلبسه في اليدين','we wear it on our hands'],hammer:['المطرقة','the hammer','tools','iron','ندقّ به المسمار','we hit a nail with it'],saw:['المنشار','the saw','tools','iron','نقطع به الخشب','we cut wood with it'],scissors:['المقصّ','the scissors','tools','iron','نقصّ به الورق','we cut paper with it'],shovel:['المجرفة','the shovel','tools','iron','نحفر به التراب','we dig the ground with it'],table:['الطاولة','the table','furniture','wood','نضع عليه الصحون','we put plates on it'],chair:['الكرسي','the chair','furniture','wood','نجلس عليه','we sit on it'],bed:['السرير','the bed','furniture','wood','ننام عليه','we sleep on it'],wardrobe:['الخزانة','the wardrobe','furniture','wood','نضع فيه الملابس','we put clothes in it']};
const V={cut:['قصّ','Cut'],glue:['ألصق','Glue'],draw:['ارسم','Draw'],colour:['لوّن','Colour'],erase:['امسح','Rub out']},PT={tail:['الذيل','the tail'],eye:['العين','the eye'],mouth:['الفم','the mouth'],fin:['الزعنفة','the fin']};
add('welcome','أهلاً! اليوم سنلعب مع القرش والحوت.','Hello! Today we’ll play with the shark and the whale.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.eat','القرش جائع جداً! ماذا أكل؟','The shark is very hungry! What did it eat?','What did the shark eat? · intro');add('intro.port','من وراء نافذة السفينة؟','Who is behind the ship’s window?','Ship’s window · intro');add('intro.cards','هيا نلعب ببطاقات الحوت.','Let’s play with the whale cards.','Whale cards · intro');add('intro.make','هيا نصنع حوتاً من الورق.','Let’s make a paper whale.','Make a whale · intro');
// station 1 · what did the shark eat?
const E1=['hat','hammer','table','trousers','scissors','bed'],E2=['chair','gloves','saw','wardrobe','hat','shovel'],E3=['table','sweater','hammer','bed','scissors','trousers'];
E1.forEach(x=>add('eat.'+x,`أكل القرش… ${T[x][0]}!`,`The shark ate… ${T[x][1]}!`,'What did the shark eat? · L1'));
E2.forEach(x=>add('eat2.'+x,`أكل القرش شيئاً ${G[T[x][2]][0]}، ${T[x][4]}.`,`The shark ate ${G[T[x][2]][1]}: ${T[x][5]}.`,'What did the shark eat? · L2 (group + what we do with it)'));
E3.forEach(x=>add('eat3.'+x,`أكل القرش شيئاً مصنوعاً ${M[T[x][3]][0]}، وهو ${G[T[x][2]][0]}، و${T[x][4]}.`,`The shark ate something made of ${M[T[x][3]][1]}: it’s ${G[T[x][2]][1]}, and ${T[x][5]}.`,'What did the shark eat? · L3 (material + group + what we do with it)'));
add('silly','هم هم! ما أغرب هذا الطعام!','Yum yum! What strange food!','What did the shark eat? · after each');
// station 2 · the ship's window
const W1=[['whale','dolphin'],['turtle','turtle'],['crab','star'],['shark','shark'],['dolphin','seal'],['octopus','octopus']];
const W2={whale:['في بطني توت','My spout is like a pail','dolphin','crab'],dolphin:['أحبّ التين','Look at my fin','octopus','shark'],crab:['عندي ليمون','I love to grab','fish','whale'],fish:['هربت من الشبكة','I make a wish','octopus','dolphin'],octopus:['ألعب بالخيوط','Come and play with us','turtle','crab'],seahorse:['نمت على الصخر','I run round the course','shark','whale']};
const W3={shark:['ليس حوتاً، لونه رمادي، وأسنانه حادّة','It’s not a whale, it’s grey, and its teeth are sharp'],whale:['ليس قرشاً، وهو كبير جداً، والماء يخرج من رأسه','It’s not a shark, it’s very big, and water comes out of its head'],turtle:['ليست سمكة، وتمشي ببطء، ولها صدفة على ظهرها','It’s not a fish, it walks slowly, and it has a shell on its back'],octopus:['ليس سلطعوناً، لونه بنفسجي، وأذرعه كثيرة','It’s not a crab, it’s purple, and it has many arms'],seahorse:['ليس سمكة، لونه أصفر، وذيله ملفوف','It’s not a fish, it’s yellow, and its tail is curled']};
const is=a=>A[a][3]==='f'?'هذه':'هذا',a_=a=>A[a][1].replace('the ',a==='octopus'?'an ':'a ');
W1.forEach(([x,q])=>add(`is.${x}.${q}`,`هل ${is(q)} ${A[q][2]}؟`,`Is that ${a_(q)}?`,'Ship’s window · L1 (yes or no)'));
W1.forEach(([x,q])=>add(`ans.${x}.${q}`,x===q?`نعم، ${is(x)} ${A[x][2]}!`:`لا، ${is(x)} ${A[x][2]}!`,x===q?`Yes, that’s ${a_(x)}!`:`No, that’s ${a_(x)}!`,'Ship’s window · L1 (after the answer)'));
for(const[x,r]of Object.entries(W2))add('rh.'+x,`${r[0]}، أنا…`,`${r[1]}, I’m the…`,'Ship’s window · L2 (rhyme: stop before the last word)');
for(const[x,r]of Object.entries(W2))add('rhyme.'+x,`${r[0]}، أنا ${A[x][0]}!`,`${r[1]}, I’m ${A[x][1]}!`,'Ship’s window · L2 (the whole rhyme)');
for(const[x,c]of Object.entries(W3))add('who.'+x,`${c[0]}. من؟`,`${c[1]}. Who is it?`,'Ship’s window · L3 (three clues)');
add('seen','رأيناه!','We see it!','Ship’s window · L3 after each');
// station 3 · whale cards: each card is told apart from the others by every animal on it
const C1=['squid','shell','seal','whale','jelly','shark'],C2=[['shark','seal'],['squid','crab'],['turtle','star'],['whale','shell'],['dolphin','fish'],['octopus','jelly']],C3=[['shark','whale','seal'],['squid','shark','crab'],['turtle','star','shell'],['fish','whale','jelly'],['dolphin','octopus','seahorse']];
const list=(x,i)=>i?x.map((a,k)=>(k?(k===x.length-1?' and ':', '):'')+A[a][1]).join(''):x.map((a,k)=>(k?' و':'')+A[a][0]).join('');
C1.forEach(x=>add('card.'+x,`أريد بطاقة… ${A[x][0]}.`,`I want the card with… ${A[x][1]}.`,'Whale cards · L1'));
C2.forEach(x=>add('card2.'+x.join('.'),`أريد بطاقة فيها ${list(x,0)}.`,`I want the card with ${list(x,1)}.`,'Whale cards · L2'));
C3.forEach(x=>add('card3.'+x.join('.'),`أريد بطاقة فيها ${list(x,0)}.`,`I want the card with ${list(x,1)}.`,'Whale cards · L3'));
add('match','وجدنا البطاقة!','We found the card!','Whale cards · after each');
// station 4 · make a whale
const K1=['cut','glue','draw','colour','erase'],K2=[['draw','eye'],['glue','tail'],['colour','mouth'],['cut','fin'],['draw','mouth'],['colour','tail']],K3=[[['draw','eye'],['colour','mouth'],['glue','tail']],[['cut','fin'],['glue','fin'],['draw','mouth']],[['colour','tail'],['glue','tail'],['draw','eye']],[['draw','mouth'],['cut','tail'],['colour','fin']],[['cut','tail'],['draw','eye'],['glue','fin']]];
K1.forEach(v=>add('do.'+v,`والآن… ${V[v][0]}!`,`And now… ${V[v][1].toLowerCase()}!`,'Make a whale · L1 (one doing word)'));
K2.forEach(([v,q])=>add(`do2.${v}.${q}`,`${V[v][0]} ${PT[q][0]}.`,`${V[v][1]} ${PT[q][1]}.`,'Make a whale · L2 (doing word + part)'));
K3.forEach(x=>add('do3.'+x.map(s=>s.join('-')).join('.'),`أولاً ${V[x[0][0]][0]} ${PT[x[0][1]][0]}، ثم ${V[x[1][0]][0]} ${PT[x[1][1]][0]}، وفي النهاية ${V[x[2][0]][0]} ${PT[x[2][1]][0]}.`,`First ${V[x[0][0]][1].toLowerCase()} ${PT[x[0][1]][1]}, then ${V[x[1][0]][1].toLowerCase()} ${PT[x[1][1]][1]}, and last ${V[x[2][0]][1].toLowerCase()} ${PT[x[2][1]][1]}.`,'Make a whale · L3 (three jobs in order)'));
add('whale','صار عندنا حوت! بششش!','We made a whale! Pshhh!','Make a whale · the end');
window.MY_SHARKS={sounds,animals:A,groups:G,materials:M,things:T,verbs:V,parts:PT,e1:E1,e2:E2,e3:E3,w1:W1,w2:W2,w3:W3,c1:C1,c2:C2,c3:C3,k1:K1,k2:K2,k3:K3,
 stations:[{id:'eat',title:'ماذا أكل القرش؟',titleEn:'What did the shark eat?',icon:'shark20'},{id:'port',title:'نافذة السفينة',titleEn:'The ship’s window',icon:'port20'},{id:'cards',title:'بطاقات الحوت',titleEn:'Whale cards',icon:'cards20'},{id:'make',title:'نصنع حوتاً',titleEn:'Make a whale',icon:'scissors20'}]};
})();
