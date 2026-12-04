'use strict';
/* Lesson 26 · رجال الإطفاء — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 23 Firefighters); words, rounds, the song and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const PT={window:['النافذة','the window','ننظر منه إلى الطريق','we look out at the road through'],door:['الباب','the door','نفتحه لنركب','we open to get in'],wheel:['العجلات','the wheels','يدور لتمشي الشاحنة','turns to make the truck go'],ladder:['السلّم','the ladder','نصعد به إلى مكان عالٍ','we climb to go up high'],siren:['صفّارة الإنذار','the siren','يصدر صوتاً عالياً: نينو نينو','makes a loud noise: nee-naw'],hose:['الخرطوم','the hose','يخرج منه الماء','water comes out of']};
const RM={kitchen:['المطبخ','the kitchen'],bedroom:['غرفة النوم','the bedroom'],garage:['المرآب','the garage'],office:['المكتب','the office']};
const KD={boy:['الولد','the boy'],girl:['البنت','the girl']},PO={stand:['الواقف','الواقفة','who is standing'],kneel:['الراكع','الراكعة','who is kneeling'],chair:['الذي على الكرسي المتحرّك','التي على الكرسي المتحرّك','in the wheelchair']};
const NU=['','واحد','اثنان','ثلاثة','أربعة','خمسة'],NE=['','one','two','three','four','five'];
const AC={hose:['يسحبون الخرطوم','pull the hose'],ladder:['يصعدون السلّم','climb the ladder'],water:['يرشّون الماء','spray the water']};
const EQ={helmet:['الخوذة','the helmet','نلبسه على الرأس','we wear on our head'],boots:['الجزمة','the boots','نلبسه في القدمين','we wear on our feet'],hose:['الخرطوم','the hose','يخرج منه الماء','water comes out of'],ladder:['السلّم','the ladder','نصعد عليه','we climb up'],extinguisher:['طفّاية الحريق','the fire extinguisher','نطفئ به ناراً صغيرة','puts out a small fire'],torch:['المصباح','the torch','يضيء في العتمة','shines in the dark'],jacket:['المعطف','the jacket','يحمي الجسم من النار','keeps the body safe from fire']};
const RF={table:['الطاولة','the table'],chair:['الكرسي','the chair'],box:['الصندوق','the box']},PS={on:['على','on'],under:['تحت','under'],beside:['بجانب','beside']};
add('welcome','أهلاً! اليوم سنلعب مع رجال الإطفاء.','Hello! Today we’ll play with the firefighters.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.truck','هيا نصنع شاحنة الإطفاء.','Let’s build the fire engine.','Fire engine · intro');add('intro.visit','هيا نزور مركز الإطفاء.','Let’s visit the fire station.','Fire station visit · intro');add('intro.song','هيا نغنّي أغنية رجال الإطفاء.','Let’s sing the firefighters’ song.','Firefighters’ song · intro');add('intro.find','أين المعدّات؟ هيا نبحث.','Where is the equipment? Let’s look.','Find the equipment · intro');
// station 1 · the fire engine
const A1=['ladder','siren','wheel','hose','window','door'],A2=[['window','wheel'],['ladder','door'],['siren','hose'],['wheel','ladder'],['door','siren'],['hose','window']];
A1.forEach(x=>add('part.'+x,`نركّب… ${PT[x][0]}.`,`We put on… ${PT[x][1]}.`,'Fire engine · L1'));
A2.forEach(([a,b])=>add(`part2.${a}.${b}`,`نركّب ${PT[a][0]} و${PT[b][0]}.`,`We put on ${PT[a][1]} and ${PT[b][1]}.`,'Fire engine · L2 (two parts)'));
A1.forEach(x=>add('job.'+x,`أريد الشيء الذي… ${PT[x][2]}.`,`I want the part ${/^we /.test(PT[x][3])?'':'that '}${PT[x][3]}.`,'Fire engine · L3 (what it does)'));
add('vroom','نينو نينو! الشاحنة جاهزة.','Nee-naw! The fire engine is ready.','Fire engine · after each');
// station 2 · visiting the fire station
const B1=['kitchen','bedroom','garage','office','kitchen','garage'],B2=[['girl','bedroom'],['boy','garage'],['girl','kitchen'],['boy','office'],['boy','bedroom'],['girl','garage']],B3=[['boy','chair','kitchen'],['girl','kneel','garage'],['boy','stand','bedroom'],['girl','chair','office'],['boy','kneel','office'],['girl','stand','kitchen']];
const kidT=(g,p)=>`${KD[g][0]} ${PO[p][g==='girl'?1:0]}`,kidE=(g,p)=>`${KD[g][1]} ${PO[p][2]}`;
[...new Set(B1)].forEach(r=>add('room.'+r,`يذهب الولد إلى… ${RM[r][0]}.`,`The boy goes to… ${RM[r][1]}.`,'Fire station visit · L1'));
B2.forEach(([g,r])=>add(`room2.${g}.${r}`,`ضع ${KD[g][0]} في ${RM[r][0]}.`,`Put ${KD[g][1]} in ${RM[r][1]}.`,'Fire station visit · L2 (who + room)'));
B3.forEach(([g,p,r])=>add(`room3.${g}.${p}.${r}`,`ضع ${kidT(g,p)} في ${RM[r][0]}.`,`Put ${kidE(g,p)} in ${RM[r][1]}.`,'Fire station visit · L3 (who + how + room)'));
add('hello','مرحباً! أهلاً بكم في مركز الإطفاء.','Hello! Welcome to the fire station.','Fire station visit · after each');
// station 3 · the firefighters' song (our own)
const C1=[5,4,3,2,1],C2=[[3,'hose'],[2,'ladder'],[4,'water'],[5,'hose'],[1,'ladder']],C3=[['helmet','ladder','hose'],['boots','helmet','torch'],['hose','jacket','extinguisher'],['torch','ladder','boots'],['extinguisher','helmet','jacket']];
C1.forEach(n=>add('row.'+n,`في الصف… ${n===1?'رجل إطفاء واحد':n===2?'رجلا إطفاء':NU[n]+' رجال إطفاء'}!`,`In a row… ${NE[n]} firefighter${n>1?'s':''}!`,'Firefighters’ song · L1 (sing it)'));
C2.forEach(([n,a])=>add(`act.${n}.${a}`,`${n===1?'واحد':n===2?'اثنان':NU[n]} ${n===1?AC[a][0].replace(/ون /,' ').replace(/^ي/,'ي'):AC[a][0]}.`,`${NE[n][0].toUpperCase()+NE[n].slice(1)} ${n===1?AC[a][1].replace(/^(\w+)/,'$1s'):AC[a][1]}.`,'Firefighters’ song · L2 (how many + what they do)'));
C3.forEach(x=>add('carry.'+x.join('.'),`الأوّل يحمل ${EQ[x[0]][0]}، والثاني يحمل ${EQ[x[1]][0]}، والثالث يحمل ${EQ[x[2]][0]}.`,`The first carries ${EQ[x[0]][1]}, the second carries ${EQ[x[1]][1]}, and the third carries ${EQ[x[2]][1]}.`,'Firefighters’ song · L3 (first, second, third)'));
add('out','انطفأت النار! شكراً يا رجال الإطفاء.','The fire is out! Thank you, firefighters.','Firefighters’ song · the end');
// station 4 · find the equipment
const D1=['helmet','boots','hose','torch','extinguisher','jacket'],D3=[['helmet','on','table'],['boots','under','chair'],['torch','beside','box'],['jacket','under','table'],['extinguisher','beside','chair'],['hose','on','box']];
D1.forEach(x=>add('find.'+x,`أين… ${EQ[x][0]}؟`,`${x==='boots'?'Where are':'Where is'}… ${EQ[x][1]}?`,'Find the equipment · L1'));
D1.forEach(x=>add('what.'+x,`أين الشيء الذي ${EQ[x][2]}؟`,`Where is the thing ${/^we /.test(EQ[x][3])?'':'that '}${EQ[x][3]}?`,'Find the equipment · L2 (what it is for)'));
D3.forEach(([x,p,r])=>add(`spot.${x}.${p}.${r}`,`${EQ[x][0]} ${PS[p][0]} ${RF[r][0]}.`,`${EQ[x][1][0].toUpperCase()+EQ[x][1].slice(1)} ${x==='boots'?'are':'is'} ${PS[p][1]} ${RF[r][1]}.`,'Find the equipment · L3 (thing + where + what)'));
add('got','وجدناه!','We found it!','Find the equipment · after each');
window.MY_FIRE={sounds,parts:PT,rooms:RM,kids:KD,poses:PO,numbers:NU,numbersEn:NE,acts:AC,equip:EQ,refs:RF,positions:PS,a1:A1,a2:A2,b1:B1,b2:B2,b3:B3,c1:C1,c2:C2,c3:C3,d1:D1,d3:D3,
 stations:[{id:'truck',title:'شاحنة الإطفاء',titleEn:'The fire engine',icon:'truck26'},{id:'visit',title:'زيارة المركز',titleEn:'Fire station visit',icon:'house26'},{id:'song',title:'أغنية رجال الإطفاء',titleEn:'Firefighters’ song',icon:'song24'},{id:'find',title:'أين المعدّات؟',titleEn:'Find the equipment',icon:'find26'}]};
})();
