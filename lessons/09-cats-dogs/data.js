'use strict';
/* Lesson 9 · قطط وكلاب — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 06 Cats and Dogs); words, rounds, song words and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const A={cat:{name:'القطة',bare:'قطة',two:'القطتان',f:1,nameEn:'the cat',pl:'the cats'},dog:{name:'الكلب',bare:'كلب',two:'الكلبان',nameEn:'the dog',pl:'the dogs'}};
// verbs: feminine, masculine, two of them (feminine, masculine)
const V={sleep:['تنام','ينام','تنامان','ينامان','sleeping'],eat:['تأكل','يأكل','تأكلان','يأكلان','eating'],jump:['تقفز','يقفز','تقفزان','يقفزان','jumping'],play:['تلعب','يلعب','تلعبان','يلعبان','playing'],sit:['تجلس','يجلس','تجلسان','يجلسان','sitting'],walk:['تمشي','يمشي','تمشيان','يمشيان','walking']};
const verb=(k,v)=>V[v][A[k].f?0:1],verb2=(k,v)=>V[v][A[k].f?2:3];
add('welcome','أهلاً! اليوم سنلعب مع القطط والكلاب.','Hello! Today we’ll play with cats and dogs.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.doing','ماذا يفعل؟ هيا نرَ.','What is it doing? Let’s see.','Doing · intro');add('intro.shop','هيا نزور دكان الكلاب.','Let’s visit the dog shop.','Shop · intro');add('intro.where','القطة تختبئ! هيا نجدها.','The cat is hiding! Let’s find it.','Where · intro');add('intro.colour','هيا نلوّن القطة والكلب.','Let’s colour the cat and the dog.','Colouring · intro');
// station 1 · what is it doing
add('have.cat','مياو… معي قطة.','Meow… I’ve got a cat.','Doing · L1');add('have.dog','هاو هاو… معي كلب.','Woof woof… I’ve got a dog.','Doing · L1');
const L1=[['cat','sleep'],['dog','eat'],['cat','jump'],['dog','play'],['cat','sit'],['dog','walk']];
L1.forEach(([k,v])=>add(`do.${k}.${v}`,`ماذا ${A[k].f?'تفعل':'يفعل'} ${A[k].name}؟ … ${verb(k,v)}.`,`What is ${A[k].nameEn} doing? … It’s ${V[v][4]}.`,'Doing · L1'));
const L2=[['cat','sleep'],['dog','sleep'],['cat','eat'],['dog','jump'],['cat','play'],['dog','sit'],['cat','walk']];
L2.forEach(([k,v])=>add(`is.${k}.${v}`,`${A[k].name} ${verb(k,v)}.`,`${A[k].nameEn.replace('t','T')} is ${V[v][4]}.`,'Doing · L2'));
const L3=[['cat',2,'sleep'],['dog',1,'sleep'],['dog',2,'jump'],['cat',1,'jump'],['cat',2,'play'],['dog',2,'eat']];
L3.forEach(([k,n,v])=>add(`num.${k}.${n}.${v}`,n===2?`${A[k].two} ${verb2(k,v)}.`:`${A[k].name} ${verb(k,v)}.`,n===2?`${A[k].pl.replace('t','T')} are ${V[v][4]}.`:`${A[k].nameEn.replace('t','T')} is ${V[v][4]}.`,'Doing · L3'));
// station 2 · the dog shop: our own little song, then a description
add('song','يا كلب الدكان الجميل، من سيأخذك إلى البيت؟','Little dog in the shop so sweet, who will take you home?','Shop · song (sing it)');
const F={stick:['في فمه عصا','with a stick in its mouth'],bow:['على رأسه ربطة','with a bow on its head'],ball:['معه كرة','with a ball'],mud:['وجهه متّسخ','with a muddy face'],wag:['يهزّ ذيله','wagging its tail']};
const C={white:['الأبيض','white'],brown:['البني','brown'],grey:['الرمادي','grey']};
const S1=['stick','bow','ball','mud','wag'],S2=[['white','stick'],['brown','bow'],['grey','ball'],['white','mud'],['brown','wag'],['grey','stick']],S3=[['big','white','stick'],['small','brown','bow'],['big','grey','ball'],['small','white','mud'],['big','brown','wag'],['small','grey','stick']];
S1.forEach(f=>add('shop1.'+f,`أريد الكلب الذي… ${F[f][0]}.`,`I want the dog… ${F[f][1]}.`,'Shop · L1'));
S2.forEach(([c,f])=>add(`shop2.${c}.${f}`,`أريد الكلب ${C[c][0]} الذي ${F[f][0]}.`,`I want the ${C[c][1]} dog ${F[f][1]}.`,'Shop · L2'));
S3.forEach(([z,c,f])=>add(`shop3.${z}.${c}.${f}`,`أريد الكلب ${z==='big'?'الكبير':'الصغير'} ${C[c][0]} الذي ${F[f][0]}.`,`I want the ${z==='big'?'big':'little'} ${C[c][1]} dog ${F[f][1]}.`,'Shop · L3'));
add('home','هيا إلى البيت!','Let’s go home!','Shop · after choosing');
// station 3 · where is the cat
const FU={bed:['السرير','the bed'],chair:['الكرسي','the chair'],table:['الطاولة','the table'],sofa:['الأريكة','the sofa'],cupboard:['الخزانة','the cupboard']};
const CC={orange:['البرتقالية','orange'],grey:['الرمادية','grey'],white:['البيضاء','white']};
const W1=['bed','chair','table','sofa','cupboard'],W2=[['orange','chair'],['grey','bed'],['white','table'],['orange','sofa'],['grey','cupboard'],['white','bed']],W3=[['small','grey','table'],['big','orange','bed'],['small','white','chair'],['big','grey','sofa'],['small','orange','cupboard'],['big','white','table']];
add('eyes','أغمض عينيك… أين القطة؟','Close your eyes… where is the cat?','Where · start');
W1.forEach(f=>add('under.'+f,`القطة تحت… ${FU[f][0]}.`,`The cat is under… ${FU[f][1]}.`,'Where · L1'));
W2.forEach(([c,f])=>add(`under2.${c}.${f}`,`القطة ${CC[c][0]} تحت ${FU[f][0]}.`,`The ${CC[c][1]} cat is under ${FU[f][1]}.`,'Where · L2'));
W3.forEach(([z,c,f])=>add(`under3.${z}.${c}.${f}`,`القطة ${z==='big'?'الكبيرة':'الصغيرة'} ${CC[c][0]} تحت ${FU[f][0]}.`,`The ${z==='big'?'big':'little'} ${CC[c][1]} cat is under ${FU[f][1]}.`,'Where · L3'));
add('found','وجدناها!','We found it!','Where · after finding');
// station 4 · colouring
const PT={tail:['الذيل','ذيل','tail'],ears:['الأذنين','أذني','ears'],head:['الرأس','رأس','head'],body:['البطن','بطن','tummy'],legs:['الأرجل','أرجل','legs']};
const CR={red:['بالأحمر','red'],blue:['بالأزرق','blue'],green:['بالأخضر','green'],yellow:['بالأصفر','yellow']};
const K1=['tail','ears','legs','head','body'],K2=[['cat','tail'],['dog','ears'],['cat','legs'],['dog','tail'],['cat','head'],['dog','body']],K3=[['cat','tail','green'],['dog','ears','blue'],['cat','body','yellow'],['dog','tail','red'],['cat','legs','blue'],['dog','head','yellow']];
K1.forEach(p=>add('col1.'+p,`لوّن… ${PT[p][0]}.`,`Colour… the ${PT[p][2]}.`,'Colouring · L1'));
K2.forEach(([k,p])=>add(`col2.${k}.${p}`,`لوّن ${PT[p][1]} ${A[k].name}.`,`Colour ${A[k].nameEn}’s ${PT[p][2]}.`,'Colouring · L2'));
K3.forEach(([k,p,c])=>add(`col3.${k}.${p}.${c}`,`لوّن ${PT[p][1]} ${A[k].name} ${CR[c][0]}.`,`Colour ${A[k].nameEn}’s ${PT[p][2]} ${CR[c][1]}.`,'Colouring · L3'));
add('pretty','ما أجملهما!','How lovely they look!','Colouring · end');
window.MY_PETS={sounds,animals:A,verbs:V,features:F,dogColours:C,furniture:FU,catColours:CC,parts:PT,crayons:CR,l1:L1,l2:L2,l3:L3,s1:S1,s2:S2,s3:S3,w1:W1,w2:W2,w3:W3,k1:K1,k2:K2,k3:K3,
 stations:[{id:'doing',title:'ماذا يفعل؟',titleEn:'What is it doing?',icon:'doing'},{id:'shop',title:'دكان الكلاب',titleEn:'The dog shop',icon:'shop'},{id:'where',title:'أين القطة؟',titleEn:'Where is the cat?',icon:'sofa'},{id:'colour',title:'هيا نلوّن',titleEn:'Let’s colour',icon:'brush'}]};
})();
