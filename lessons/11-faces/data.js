'use strict';
/* Lesson 11 · وجوه ومشاعر — all game content, Arabic (simple Modern Standard) and English. Ideas from a themed listening kit
   (MED-EL Lesson Kits, 08 Faces and Hands); words, rounds and art are our own. The Syrian spoken lines are in
   assets/dialects/sy.js under the same numbers: add new lines at the end only. */
(()=>{
const sounds=[],add=(key,text,textEn,use)=>sounds.push({n:sounds.length+1,key,text,textEn,use});
const P={ears:['الأذنين','ears'],hair:['الشعر','hair'],eyes:['العينين','eyes'],nose:['الأنف','nose'],mouth:['الفم','mouth']};
const S={see:['نرى','see'],hear:['نسمع','hear'],smell:['نشمّ','smell'],touch:['نلمس','touch'],taste:['نتذوّق','taste']};
const T={star:['النجمة','the star'],rainbow:['قوس قزح','the rainbow'],bird:['العصفور','the bird'],bell:['الجرس','the bell'],rose:['الوردة','the rose'],soap:['الصابون','the soap'],teddy:['الدبدوب','the teddy'],ball:['الكرة','the ball'],banana:['الموزة','the banana'],icecream:['المثلّجات','the ice cream']};
// boy's word, girl's word, English
const F={happy:['سعيد','سعيدة','happy'],sad:['حزين','حزينة','sad'],angry:['غاضب','غاضبة','angry'],scared:['خائف','خائفة','scared'],tired:['متعب','متعبة','tired'],sick:['مريض','مريضة','sick'],hungry:['جائع','جائعة','hungry'],thirsty:['عطشان','عطشى','thirsty']};
const W={boy:['الولد','The boy'],girl:['البنت','The girl']};
const Y={gift:['هدية','gift'],toy:['سيارة مكسورة','broken car'],dark:['ظلام','dark'],torn:['صورة ممزّقة','torn picture'],spilt:['مثلّجات وقعت','spilt ice cream'],plate:['صحن فارغ','empty plate']};
add('welcome','أهلاً! اليوم سنلعب مع الوجوه والمشاعر.','Hello! Today we’ll play with faces and feelings.','Start');
add('listen','اسمع جيداً.','Listen carefully.','Before each station');add('bravo','رائع!','Well done!','Station done');add('again','اسمع مرة أخرى.','Listen again.','After a wrong choice');add('done','انتهينا! عمل رائع.','All done! Great job.','Lesson done');
add('intro.draw','هيا نرسم وجهاً.','Let’s draw a face.','Draw · intro');add('intro.senses','هيا نُدِر العجلة ونلعب بالحواس الخمس.','Let’s spin the wheel and play with our five senses.','Senses · intro');add('intro.feel','هيا نعرف كيف يشعر الأولاد.','Let’s find out how the children feel.','Feelings · intro');add('intro.same','هيا نبحث عن الوجه الصحيح.','Let’s look for the right face.','Who is it · intro');
// station 1 · draw a face
const D1=['eyes','mouth','hair','nose','ears'],D2=[['hair','ears'],['eyes','mouth'],['nose','hair'],['ears','eyes'],['mouth','nose'],['hair','eyes']],D3=[['eyes','mouth','hair'],['nose','ears','mouth'],['hair','eyes','nose'],['ears','mouth','eyes'],['nose','hair','ears']];
D1.forEach(p=>add('draw.'+p,`ارسم… ${P[p][0]}.`,`Draw… the ${P[p][1]}.`,'Draw · L1'));
D2.forEach(([a,b])=>add(`draw2.${a}.${b}`,`ارسم ${P[a][0]} و${P[b][0]}.`,`Draw the ${P[a][1]} and the ${P[b][1]}.`,'Draw · L2'));
D3.forEach(([a,b,c])=>add(`draw3.${a}.${b}.${c}`,`ارسم ${P[a][0]} و${P[b][0]}، ثم ${P[c][0]}.`,`Draw the ${P[a][1]} and the ${P[b][1]}, and then the ${P[c][1]}.`,'Draw · L3'));
add('face.done','ما أجمل هذا الوجه!','What a lovely face!','Draw · after each face');
// station 2 · the five senses
const N1=[['see','star'],['hear','bell'],['smell','rose'],['touch','teddy'],['taste','banana']],N2=[['see','bird'],['smell','banana'],['touch','ball'],['hear','bell'],['taste','icecream'],['see','rose']],N3=[['hear','bird','bell'],['smell','rose','soap'],['see','star','rainbow'],['touch','teddy','ball'],['taste','banana','icecream'],['see','bird','rose']];
N1.forEach(([s])=>add('sense.'+s,`بماذا… ${S[s][0]}؟`,`What do we use to… ${S[s][1]}?`,'Senses · L1'));
[...new Map([...N1,...N2].map(x=>[x.join('.'),x])).values()].forEach(([s,t])=>add(`sense2.${s}.${t}`,`${S[s][0]} ${T[t][0]}.`,`We ${S[s][1]} ${T[t][1]}.`,'Senses · L1 (after the answer) and L2'));
N3.forEach(([s,a,b])=>add(`sense3.${s}.${a}.${b}`,`${S[s][0]} ${T[a][0]} و${T[b][0]}.`,`We ${S[s][1]} ${T[a][1]} and ${T[b][1]}.`,'Senses · L3'));
// station 3 · how do they feel?
const F1=['happy','sad','angry','scared','tired','sick','hungry','thirsty'],F2=[['girl','scared'],['boy','tired'],['girl','happy'],['boy','angry'],['girl','thirsty'],['boy','sick']];
const F3=[['girl','happy','gift','أخذت هدية','got a present'],['boy','sad','toy','انكسرت سيارته','broke his car'],['girl','scared','dark','في الظلام','is in the dark'],['boy','angry','torn','تمزّقت صورته','tore his picture'],['girl','sad','spilt','وقعت مثلّجاتها','dropped her ice cream'],['boy','hungry','plate','صحنه فارغ','has an empty plate']];
const BC={gift:'لأنها أخذت هدية',toy:'لأن سيارته انكسرت',dark:'لأنها في الظلام',torn:'لأن صورته تمزّقت',spilt:'لأن مثلّجاتها وقعت',plate:'لأن صحنه فارغ'};
F1.forEach(f=>add('feel.'+f,`الولد… ${F[f][0]}.`,`The boy is… ${F[f][2]}.`,'Feelings · L1'));
F2.forEach(([w,f])=>add(`feel2.${w}.${f}`,`${W[w][0]} ${F[f][w==='girl'?1:0]}.`,`${W[w][1]} is ${F[f][2]}.`,'Feelings · L2'));
F3.forEach(([w,f,y,,e])=>add(`feel3.${w}.${f}.${y}`,`${W[w][0]} ${F[f][w==='girl'?1:0]} ${BC[y]}.`,`${W[w][1]} is ${F[f][2]} because ${w==='girl'?'she':'he'} ${e}.`,'Feelings · L3'));
add('q.why','لماذا؟','Why?','Feelings · L3');
// station 4 · who is it? a face is kind:hair:length:glasses:hat; the first of each list is the right one
const K1=[['glasses','بنظارة','with… glasses'],['hat','بقبعة','with… a hat'],['long','بشعر طويل','with… long hair'],['black','بشعر أسود','with… black hair'],['yellow','بشعر أصفر','with… yellow hair'],['brown','بشعر بنّي','with… brown hair']];
const FACES1={glasses:['boy:brown:short:1:0','boy:brown:short:0:1','boy:brown:short:0:0'],hat:['girl:brown:long:0:1','girl:brown:long:1:0','girl:brown:long:0:0'],long:['girl:black:long:0:0','girl:black:short:0:0','boy:black:short:0:0'],black:['boy:black:short:0:0','boy:yellow:short:0:0','boy:brown:short:0:0'],yellow:['girl:yellow:long:0:0','girl:black:long:0:0','girl:brown:long:0:0'],brown:['girl:brown:long:0:0','girl:yellow:long:0:0','girl:black:long:0:0']};
const face=o=>`${o.k}:${o.c||'brown'}:${o.k==='girl'?'long':'short'}:${o.g||0}:${o.h||0}`,flip=k=>k==='boy'?'girl':'boy';
const K2=[['girl',{g:1},'glasses','البنت التي تلبس نظارة','the girl who is wearing glasses'],['boy',{h:1},'hat','الولد الذي يلبس قبعة','the boy who is wearing a hat'],['girl',{h:0},'nohat','البنت التي لا تلبس قبعة','the girl who is not wearing a hat'],['boy',{g:0},'noglasses','الولد الذي لا يلبس نظارة','the boy who is not wearing glasses'],['girl',{c:'yellow'},'yellow','البنت ذات الشعر الأصفر','the girl with yellow hair'],['boy',{c:'black'},'black','الولد ذي الشعر الأسود','the boy with black hair']];
const other=o=>({...o,...('g'in o?{g:1-o.g}:'h'in o?{h:1-o.h}:{c:o.c==='yellow'?'black':'yellow'})});
const FACES2=Object.fromEntries(K2.map(([k,o,n])=>[`${k}.${n}`,[face({k,...o}),face({k:flip(k),...o}),face({k,...other(o)}),face({k:flip(k),...other(o)})]]));
const K3=[['girl','black',{g:1},'glasses','البنت ذات الشعر الأسود التي تلبس نظارة','the girl with black hair who is wearing glasses'],['boy','yellow',{g:0},'noglasses','الولد ذي الشعر الأصفر الذي لا يلبس نظارة','the boy with yellow hair who is not wearing glasses'],['girl','yellow',{h:0},'nohat','البنت ذات الشعر الأصفر التي لا تلبس قبعة','the girl with yellow hair who is not wearing a hat'],['boy','black',{g:1},'glasses','الولد ذي الشعر الأسود الذي يلبس نظارة','the boy with black hair who is wearing glasses'],['girl','brown',{h:1},'hat','البنت ذات الشعر البنّي التي تلبس قبعة','the girl with brown hair who is wearing a hat']];
const FACES3=Object.fromEntries(K3.map(([k,c,o,n])=>[`${k}.${c}.${n}`,[face({k,c,...o}),face({k:flip(k),c,...o}),face({k,c:c==='black'?'yellow':'black',...o}),face({k,c,...other(o)})]]));
K1.forEach(([n,a,e])=>add('who.'+n,`أين الوجه… ${a}؟`,`Where is the face… ${e.replace('… ',' ')}?`.replace('face… with','face with…'),'Who is it · L1'));
K2.forEach(([k,,n,a,e])=>add(`who2.${k}.${n}`,`ابحث عن ${a}.`,`Find ${e}.`,'Who is it · L2'));
K3.forEach(([k,c,,n,a,e])=>add(`who3.${k}.${c}.${n}`,`ابحث عن ${a}.`,`Find ${e}.`,'Who is it · L3'));
add('found','وجدته!','You found it!','Who is it · after each');
window.MY_FACES={sounds,parts:P,senses:S,things:T,feelings:F,people:W,reasons:Y,d1:D1,d2:D2,d3:D3,n1:N1,n2:N2,n3:N3,f1:F1,f2:F2,f3:F3.map(x=>x.slice(0,3)),faces:[FACES1,FACES2,FACES3],
 stations:[{id:'draw',title:'نرسم وجهاً',titleEn:'Draw a face',icon:'pencil'},{id:'senses',title:'الحواس الخمس',titleEn:'The five senses',icon:'senses'},{id:'feel',title:'كيف يشعر؟',titleEn:'How do they feel?',icon:'heart'},{id:'same',title:'من هو؟',titleEn:'Who is it?',icon:'same'}]};
})();
