/* Lessons 1–3 — parents' guide for each station and level (the ⓘ on each station; shareable). The goal comes from the
   lesson's goals, the examples from the station's own lines, the tip from its coaching card; the home steps are below. */
(()=>{
const D=window.PLAY_DATA;
const HOME={
 snack:[['أحضروا دبدوباً أو لعبة وصحناً وطعاماً حقيقياً أو لعبة.','Get a teddy, a plate and real or toy food.'],['قولوا اسم الطعام قبل أن تُروه إياه: «نام نام… موزة!».','Say the food before you show it: “Yum yum… banana!”.'],['انتظروا أن يطلب بصوته، ثم أطعموا الدبدوب.','Wait for a sound asking for it, then feed teddy.']],
 bath:[['في وقت الحمّام ضعوا حيوانات بلاستيكية في الماء.','At bath time put plastic animals in the water.'],['كل حيوان بصوته: «مووو» طويل، «هاو هاو» قصير، «مياو» حادّ.','Each animal with its sound: long “moo”, short “woof”, high “meow”.'],['قولوا الصوت وخبّئوا الحيوان، ودعوه يجده.','Say the sound with the animal hidden and let them find it.']],
 sleep:[['نوّموا الدبدوب ببطانية صغيرة.','Put teddy to bed with a small blanket.'],['«شششش» بصوت خافت، ثم «استيييقظ!» بصوت عالٍ والدب يقفز.','A soft “shhh”, then a loud “wake up!” and teddy jumps.'],['انتظروا… دعوه هو يقول «استيقظ!».','Wait… let them be the one to say “wake up!”.']],
 monkeys:[['غنّوا أغنية القرود بأصابعكم: خمس أصابع تقفز.','Sing the monkey song with your fingers: five fingers jumping.'],['توقّفوا قبل «لا!» وانتظروا أن يكملها.','Stop before “No!” and wait for them to fill it in.'],['اهتزّوا واقفزوا مع الأغنية.','Bounce and sway with the song.']],
 dough:[['العبوا بمعجونة أو عجين.','Play with playdough or real dough.'],['«لُفّفف» طويلة وناعمة، «قص قص قص» قصيرة وقوية.','“Roooll” long and smooth, “cut cut cut” short and strong.'],['قولوا الكلمة، وانتظروا أن يقوم بالحركة.','Say the word and wait for them to do the action.']],
 paint:[['ارسموا وجهاً على ورقة من دون عيون وأنف.','Draw a face on paper without eyes or nose.'],['«أين العيون؟ هنا عيوني… هنا عيونك!».','“Where are the eyes? Here are my eyes… there are yours!”.'],['انتظروا أن يطلب «المزيد» قبل أن تعطوه اللون.','Wait for them to ask for “more” before you give the paint.']],
 story:[['اقرؤوا القصة أو أي كتاب صور.','Read the story or any picture book.'],['تحدّثوا عمّا ينظر إليه هو.','Talk about what they are looking at.'],['مع كل «أوبّا!» توقّفوا وانتظروا أن يقلّدها.','At each “uh-oh!” stop and wait for them to copy it.']],
 clean:[['بعد اللعب نظّفوا معاً بخرقة وماء.','After play clean up together with a cloth and water.'],['«امسح امسح… انتهى!» «مزيد من الوسخ!».','“Wipe wipe… all done!” “More mess!”.'],['دعوه يقول «باي» للألعاب وهو يضعها في السلّة.','Let them say “bye” to the toys as they go in the basket.']],
 tower:[['ابنوا برجاً من كؤوس أو مكعّبات.','Build a tower of cups or blocks.'],['مع كل كأس: «فوق… فوق… فووووق!» بصوت صاعد.','With each cup: “up… up… uuup!” with a rising voice.'],['انتظروا صوته قبل أن تضعوا الكأس، و«أوبّا!» عندما يقع.','Wait for their sound before the next cup, and “uh-oh!” when it falls.']],
 cars:[['العبوا بسيارات وطائرة وقطار.','Play with cars, a plane and a train.'],['كل واحدة بصوتها: «بيب بيب»، «آآآ»، «تشو تشو».','Each with its sound: “beep beep”, “aaah”, “choo choo”.'],['«واحد، اثنان، ثلاثة…» وانتظروا أن يقول «هيا!» قبل أن تدفعوها.','“Ready, steady…” and wait for “go!” before letting it roll.']],
 walk:[['امشوا في البيت أو في الخارج وغنّوا.','Walk at home or outside and sing.'],['المسوا الركبة، الأنف، الأذن، الأصابع وأنتم تغنّون.','Touch knee, nose, ear and toes as you sing.'],['توقّفوا قبل اسم جزء الجسم وانتظروا.','Stop before the body part and wait.']],
 acts:[['صوّروه وهو يقفز، يأكل، ينام، ويصفّق.','Take photos of them jumping, eating, sleeping and clapping.'],['اصنعوا منها كتاباً صغيراً وانظروا إليه معاً.','Make a little book of them and look at it together.'],['«من يقفز؟ … أنا!».','“Who is jumping? … Me!”.']]
};
const G=window.AURAL_GUIDES=window.AURAL_GUIDES||{};
for(const L of window.AURAL_LESSONS||[]){
 if(!D.LESSONS[L.id])continue;
 G[L.id]={};
 for(const s of D.LESSONS[L.id].stations){
  const c=D.COACH[s.coach],lines=(s.items||s.pages||D.SONGS[s.song]||[]).slice(0,3);
  G[L.id][s.id]={};
  for(const lv of [1,2]){
   const goals=(L.goals[lv]?.items||[]).filter(g=>g.stations?.includes(s.id));
   const pick=(x,en)=>x.l1?(lv===1?(en?x.l1En:x.l1):(en?x.l2En:x.l2)):(en?x.textEn:x.text);
   G[L.id][s.id][lv]={
    ar:{goal:goals.map(g=>g.text).join(' ')||c.name,home:HOME[s.id].map(h=>h[0]),say:lines.map(x=>pick(x,false)),tip:`${c.name}: ${c.tip}`},
    en:{goal:goals.map(g=>g.textEn).join(' ')||c.nameEn,home:HOME[s.id].map(h=>h[1]),say:lines.map(x=>pick(x,true)),tip:`${c.nameEn}: ${c.tipEn}`}};
  }
 }
}
})();
