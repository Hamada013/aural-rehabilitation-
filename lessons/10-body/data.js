'use strict';
/* Lesson 10 · جسمي — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit (MED-EL
   Lesson Kits, 07 Our Body); words, stories, song words and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
// def: the part; his: «his …» after a verb (the stories)
const P={head:['الرأس','رأسه','head'],eyes:['العينين','عينه','eyes'],ears:['الأذنين','أذنه','ears'],nose:['الأنف','أنفه','nose'],mouth:['الفم','فمه','mouth'],shoulders:['الكتفين','كتفه','shoulders'],elbow:['الكوع','كوعه','elbow'],hands:['اليدين','يده','hands'],tummy:['البطن','بطنه','tummy'],knees:['الركبتين','ركبته','knees'],feet:['القدمين','قدمه','feet']};
const V={run:['اركض','run'],walk:['امشِ','walk'],jump:['اقفز','jump'],clap:['صفّق','clap'],wave:['لوّح بيدك','wave'],crawl:['ازحف','crawl'],sleep:['نم','sleep'],dance:['ارقص','dance']};
add('welcome','أهلاً! اليوم سنلعب مع جسمنا.','Hello! Today we’ll play with our body.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.says','هيا نلعب: سامي يقول.','Let’s play Sami says.','Sami says · intro');add('intro.move','هيا نرمِ النرد ونتحرّك.','Let’s roll the dice and move.','Dice · intro');add('intro.band','سامي يتألّم. هيا نضع له لاصقة.','Sami is hurt. Let’s put a plaster on.','Plasters · intro');add('intro.song','هيا نغنّي أغنية الجسم.','Let’s sing the body song.','Song · intro');
// station 1 · Sami says
const S1=['nose','knees','eyes','hands','ears','tummy','feet','mouth'],S2=[['head','knees'],['nose','feet'],['ears','tummy'],['mouth','hands'],['eyes','shoulders'],['elbow','nose']];
const S3=[[1,'nose','knees','feet'],[1,'eyes','hands','tummy'],[0,'head','elbow','feet'],[1,'mouth','shoulders','knees'],[0,'ears','nose','tummy'],[1,'head','hands','feet']];
S1.forEach(p=>add('touch.'+p,`المس… ${P[p][0]}.`,`Touch… the ${P[p][2]}.`,'Sami says · L1'));
S2.forEach(([a,b])=>add(`touch2.${a}.${b}`,`سامي يقول: المس ${P[a][0]} و${P[b][0]}.`,`Sami says: touch the ${P[a][2]} and the ${P[b][2]}.`,'Sami says · L2'));
add('rule','إذا لم تسمع «سامي يقول»، لا تتحرّك!','If you don’t hear “Sami says”, don’t move!','Sami says · L3 · rule');
S3.forEach(([y,a,b,c])=>add(`touch3.${a}.${b}.${c}`,`${y?'سامي يقول: المس':'المس'} ${P[a][0]} و${P[b][0]} ثم ${P[c][0]}.`,`${y?'Sami says: touch':'Touch'} the ${P[a][2]} and the ${P[b][2]} and then the ${P[c][2]}.`,y?'Sami says · L3':'Sami says · L3 · trick (no “Sami says”)'));
add('fooled','لم تتحرّك! أحسنت.','You didn’t move! Well done.','Sami says · L3 · after a trick');
// station 2 · the moving dice
const M1=['run','clap','jump','sleep','wave','crawl'],M2=[['run','jump'],['clap','sleep'],['walk','wave'],['dance','crawl'],['jump','clap'],['sleep','run']],M3=[['run','clap','sleep'],['jump','wave','crawl'],['walk','dance','clap'],['crawl','jump','run'],['wave','sleep','dance']];
M1.forEach(v=>add('do.'+v,`هيا… ${V[v][0]}!`,`Let’s… ${V[v][1]}!`,'Dice · L1'));
M2.forEach(([a,b])=>add(`do2.${a}.${b}`,`أولاً ${V[a][0]}، ثم ${V[b][0]}.`,`First ${V[a][1]}, and then ${V[b][1]}.`,'Dice · L2'));
M3.forEach(([a,b,c])=>add(`do3.${a}.${b}.${c}`,`أولاً ${V[a][0]}، وثانياً ${V[b][0]}، وثالثاً ${V[c][0]}.`,`First ${V[a][1]}, second ${V[b][1]}, third ${V[c][1]}.`,'Dice · L3'));
add('together','والآن دورك، تحرّك معنا!','Now it’s your turn, move with us!','Dice · after each round');
// station 3 · plasters: where it hurts; what happened + where; doing + what he hit + where
const B1=['knees','hands','head','nose','elbow','feet'];
B1.forEach(p=>add('hurt.'+p,`آخ! سامي يتألّم من… ${P[p][0].replace('العينين','العين').replace('الركبتين','الركبة').replace('اليدين','اليد').replace('القدمين','القدم')}.`,`Ouch! What hurts Sami is his… ${P[p][2].replace(/s$/,'').replace('feet','foot')}.`,'Plasters · L1'));
const HAP={fell:['وقع','fell down'],bumped:['اصطدم بالباب','bumped into the door'],cut:['كان يستعمل المقصّ','was using scissors']};
const B2=[['fell','knees'],['bumped','nose'],['cut','hands'],['fell','elbow'],['bumped','head'],['fell','feet']];
B2.forEach(([h,p])=>add(`hap.${h}.${p}`,`سامي ${HAP[h][0]} وجرح ${P[p][1]}.`,`Sami ${HAP[h][1]} and hurt his ${P[p][2].replace(/s$/,'').replace('feet','foot')}.`,'Plasters · L2'));
const DO={bike:['كان سامي يركب الدراجة','Sami was riding his bike'],ball:['كان سامي يلعب بالكرة','Sami was playing ball'],run:['كان سامي يركض','Sami was running']},HIT={tree:['الشجرة','the tree'],stone:['الحجر','the stone'],door:['الباب','the door']};
const B3=[['bike','tree','elbow'],['run','stone','knees'],['ball','door','head'],['run','tree','nose'],['bike','stone','feet']];
B3.forEach(([d,h,p])=>add(`story.${d}.${h}.${p}`,`${DO[d][0]}، فاصطدم ب${HIT[h][0]} وجرح ${P[p][1]}.`.replace('بال','بال'),`${DO[d][1]}, hit ${HIT[h][1]} and hurt his ${P[p][2].replace(/s$/,'').replace('feet','foot')}.`,'Plasters · L3'));
add('q.doing','ماذا كان يفعل؟','What was he doing?','Plasters · L3');add('q.hit','بماذا اصطدم؟','What did he hit?','Plasters · L3');add('q.where','أين نضع اللاصقة؟','Where does the plaster go?','Plasters · L2–L3');add('better','شُفي سامي! شكراً.','Sami is better! Thank you.','Plasters · after each');
// station 4 · the body song (a book; our own words)
const SONG=['head','shoulders','knees','feet','eyes','ears'],OWN={head:['رأسي','my head'],shoulders:['كتفاي','my shoulders'],knees:['ركبتاي','my knees'],feet:['قدماي','my feet'],eyes:['عيناي','my eyes'],ears:['أذناي','my ears']};
SONG.forEach(p=>add('sing.'+p,`${OWN[p][0]}، ${OWN[p][0]}، ها ${p==='head'?'هو رأسي':['eyes','ears','knees','feet','shoulders'].includes(p)?'هما '+OWN[p][0]:OWN[p][0]}!`,`${OWN[p][1][0].toUpperCase()+OWN[p][1].slice(1)}, ${OWN[p][1]}, here ${p==='head'?'it is':'they are'}!`,'Song · verse (sing it)'));
SONG.forEach(p=>add('which.'+p,`أين صورة… ${P[p][0]}؟`,`Which picture is… the ${P[p][2]}?`,'Song · L1'));
const N2=[['head','shoulders'],['knees','feet'],['eyes','ears'],['shoulders','knees'],['feet','head']];
N2.forEach(([a,b])=>add(`two.${a}.${b}`,`${OWN[a][0]} ثم ${OWN[b][0]}.`,`${OWN[a][1][0].toUpperCase()+OWN[a][1].slice(1)}, then ${OWN[b][1]}.`,'Song · L2'));
SONG.slice(1).forEach(p=>add('before.'+p,`ماذا غنّينا قبل ${P[p][0]}؟`,`What did we sing before the ${P[p][2]}?`,'Song · L3'));
window.MY_BODY={sounds,parts:P,verbs:V,happened:HAP,doing:DO,hit:HIT,song:SONG,own:OWN,s1:S1,s2:S2,s3:S3,m1:M1,m2:M2,m3:M3,b1:B1,b2:B2,b3:B3,n2:N2,
 stations:[{id:'says',title:'سامي يقول',titleEn:'Sami says',icon:'touch'},{id:'move',title:'نرد الحركات',titleEn:'The moving dice',icon:'dice'},{id:'band',title:'اللاصقة',titleEn:'Plasters',icon:'band'},{id:'song',title:'أغنية الجسم',titleEn:'The body song',icon:'song'}]};
})();
