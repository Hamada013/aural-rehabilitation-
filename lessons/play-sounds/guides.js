/* Lessons 1–3 — parents' guide for each station and level (the ⓘ on each station; shareable). The goal comes from the
   lesson's goals, the examples from the station's own lines, the tip from its coaching card; the home steps are below. */
(()=>{
const D=window.PLAY_DATA;
const HOME={
 snack:[['جيبوا دبدوب أو لعبة وصحن وأكل حقيقي أو لعب.','Get a teddy, a plate and real or toy food.'],['قولي اسم الأكل قبل ما توريه: «نام نام… موزة!».','Say the food before you show it: “Yum yum… banana!”.'],['استني يطلب بصوته، وبعدين طعمي الدبدوب.','Wait for a sound asking for it, then feed teddy.']],
 bath:[['وقت الحمّام حطّوا حيوانات بلاستيك بالمي.','At bath time put plastic animals in the water.'],['كل حيوان بصوته: «مووو» طويل، «هاو هاو» قصير، «مياو» عالي.','Each animal with its sound: long “moo”, short “woof”, high “meow”.'],['قولي الصوت وخبّي الحيوان، وخلّيه يلاقيه.','Say the sound with the animal hidden and let them find it.']],
 sleep:[['نيّموا الدبدوب ببطانية صغيرة.','Put teddy to bed with a small blanket.'],['«شششش» بصوت واطي، وبعدين «فيييق!» بصوت عالي والدب بينطّ.','A soft “shhh”, then a loud “wake up!” and teddy jumps.'],['استني… خلّيه هو يقول «فيق!».','Wait… let them be the one to say “wake up!”.']],
 monkeys:[['غنّوا أغنية القرود مع أصابيعكم: خمس أصابيع عم تنطّ.','Sing the monkey song with your fingers: five fingers jumping.'],['وقّفي قبل «لا!» واستني يكمّلها.','Stop before “No!” and wait for them to fill it in.'],['هزّوا ونطّوا مع الغنية.','Bounce and sway with the song.']],
 dough:[['العبوا بمعجونة أو عجين.','Play with playdough or real dough.'],['«دوووّر» طويلة وناعمة، «قص قص قص» قصيرة وقوية.','“Roooll” long and smooth, “cut cut cut” short and strong.'],['قولي الكلمة، واستني يعمل الحركة.','Say the word and wait for them to do the action.']],
 paint:[['ارسموا وجه على ورقة بدون عيون وأنف.','Draw a face on paper without eyes or nose.'],['«وين العيون؟ هون عيوني… هون عيونك!».','“Where are the eyes? Here are my eyes… there are yours!”.'],['استني يطلب «كمان» قبل ما تعطيه اللون.','Wait for them to ask for “more” before you give the paint.']],
 story:[['اقرؤوا القصة أو أي كتاب صور.','Read the story or any picture book.'],['احكي عن اللي عم يطلّع عليه هو.','Talk about what they are looking at.'],['مع كل «أوبّا!» وقفي واستني يقلّدها.','At each “uh-oh!” stop and wait for them to copy it.']],
 clean:[['بعد اللعب نظّفوا مع بعض بخرقة ومي.','After play clean up together with a cloth and water.'],['«امسح امسح… خلص!» «كمان وسخ!».','“Wipe wipe… all done!” “More mess!”.'],['خلّيه يقول «باي» للألعاب وهو عم يحطها بالسلّة.','Let them say “bye” to the toys as they go in the basket.']],
 tower:[['ابنوا برج من كاسات أو مكعّبات.','Build a tower of cups or blocks.'],['مع كل كاسة: «فوق… فوق… فووووق!» بصوت طالع.','With each cup: “up… up… uuup!” with a rising voice.'],['استني صوته قبل ما تحطي الكاسة، و«أوبّا!» لما يوقع.','Wait for their sound before the next cup, and “uh-oh!” when it falls.']],
 cars:[['العبوا بسيارات وطيارة وقطار.','Play with cars, a plane and a train.'],['كل وحدة بصوتها: «بيب بيب»، «آآآ»، «تشو تشو».','Each with its sound: “beep beep”, “aaah”, “choo choo”.'],['«واحد، اتنين، تلاتة…» واستني يقول «يلّا!» قبل ما تزحليها.','“Ready, steady…” and wait for “go!” before letting it roll.']],
 walk:[['امشوا بالبيت أو برّا وغنّوا.','Walk at home or outside and sing.'],['المسي الركبة، الأنف، الدينة، الأصابيع وانتو عم تغنّوا.','Touch knee, nose, ear and toes as you sing.'],['وقّفي قبل اسم جزء الجسم واستني.','Stop before the body part and wait.']],
 acts:[['صوّروه وهو عم ينطّ، ياكل، ينام، ويصفّق.','Take photos of them jumping, eating, sleeping and clapping.'],['اعملوا منها كتاب صغير وتفرّجوا عليه سوا.','Make a little book of them and look at it together.'],['«مين عم ينطّ؟ … أنا!».','“Who is jumping? … Me!”.']]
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
