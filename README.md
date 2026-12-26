# Aural Rehabilitation · التأهيل السمعي

Listening lessons for children, played as games on phones and iPads (installable, works offline, Arabic first).

Site: https://hamada013.github.io/aural-rehabilitation-/

This app stands alone: other sites link here, and it does not link back to the main website.

## Dashboard

The home page is a road map for the kid playing. Each lesson is a stop on the road, built from `assets/lessons.js`.

- **Kids**: tap the name at the top to switch kids or add one (name and picture). Each kid's stars and progress are saved separately, on this device only (`assets/store.js`).
- **Unlocking**: level 1 of lesson 1 is open. Playing every station of a level opens the next level of that lesson. Finishing level 1 of a lesson opens level 1 of the next lesson. Therapist mode opens every lesson and level.
- **Side list** (☰): every lesson with its level status, the **therapist mode** switch, the report, the kids and the info sheet.
- **Therapist mode**: switching it on asks for the therapist code (`THERAPIST_CODE` at the top of `assets/app.js`; a light lock so kids don't turn it on by accident, not real security); switching it off needs no code. While it is on, every lesson and level is open, and after each station the end sheet lists that level's goals for the station with **20 / 40 / 60 / 80%** buttons (tap again to clear). 80% marks the goal done; 20–40% marks it as needing support; 60% as being worked on. A rating takes priority over the game's own scores. The switch is one per device.
- **Report**: for each goal, whether it is being worked on now, done, or needs support, plus stars per station and level and the latest sessions, with therapist notes. «PDF / طباعة» opens the print dialog (choose *Save as PDF*, or on iPhone/iPad *Share → Save to Files / WhatsApp*). «مشاركة» shares a text summary.
- **Info** (ⓘ): about the app and the therapist's contact (email, WhatsApp). The contact appears on the dashboard only; set it in `CONTACT` at the top of `assets/app.js`.

A goal's status comes from the stations listed with it in `assets/lessons.js`: *done* when each of them has scored at least 80% correct the first time, *needs support* when it is still under 60% after two tries (or the last try was under 50%), otherwise *working on now*.

## Arabic and English

The whole app (dashboard, report, lessons and games) works in Arabic (default, right to left) or English (left to right). The globe button in the top bar, the side list or the report switches language; the choice is saved on the device. UI words live in `assets/i18n.js`; lesson content has an English twin next to each Arabic field (`text`/`textEn`, `name`/`nameEn`, `lines`/`linesEn`, `title`/`titleEn`). English recordings go in `sounds/en/<number>.m4a`.

## Parents' guides

Every station has an ⓘ button with a guide for parents for each level: what the child is learning, how to play it at home, examples of what to say, and a tip. It can be shared through the phone's share sheet or WhatsApp. Content: `lessons/NN-name/guides.js`.

## Design rules

No emoji anywhere in the interface: icons are simple line drawings (`I.icon(name)` in `assets/i18n.js`), and kid profile pictures are drawn animal faces (`I.avatar(id)`).

## Lessons

| # | Lesson | Folder |
|---|--------|--------|
| 1 | روتين اليوم (Daily routines) | `lessons/01-routines/` |
| 2 | الفوضى (Mess) | `lessons/02-mess/` |
| 3 | يلّا نتحرّك (Let’s move) | `lessons/03-move/` |
| 4 | بيتي (My house) | `lessons/04-my-house/` |
| 5 | مطبخي (My kitchen) | `lessons/05-my-kitchen/` |
| 6 | مواصلات (Transport) | `lessons/06-transport/` |
| 7 | الباصات (Buses) | `lessons/07-buses/` |
| 8 | الحيوانات (Animals) | `lessons/08-animals/` |
| 9 | قطط وكلاب (Cats and dogs) | `lessons/09-cats-dogs/` |
| 10 | جسمي (My body) | `lessons/10-body/` |
| 11 | وجوه ومشاعر (Faces and feelings) | `lessons/11-faces/` |
| 12 | طعامنا (Things we eat) | `lessons/12-food/` |
| 13 | فواكه وخضار (Fruit and vegetables) | `lessons/13-fruits/` |
| 14 | حديقة الحيوان (The zoo) | `lessons/14-zoo/` |
| 15 | القرود (Monkeys) | `lessons/15-monkeys/` |
| 16 | الطيور (Birds) | `lessons/16-birds/` |
| 17 | الطبيعة (Nature) | `lessons/17-nature/` |
| 18 | الحشرات (Bugs) | `lessons/18-bugs/` |
| 19 | البحر (The sea) | `lessons/19-ocean/` |
| 20 | القرش والحوت (Sharks and whales) | `lessons/20-sharks/` |
| 21 | الملابس (Clothes) | `lessons/21-clothes/` |
| 22 | القبّعات والأحذية (Hats and shoes) | `lessons/22-hats/` |
| 23 | الألوان (Colours) | `lessons/23-colours/` |
| 24 | الأشكال والأعداد (Shapes and numbers) | `lessons/24-shapes/` |
| 25 | المهن (Jobs) | `lessons/25-jobs/` |
| 26 | رجال الإطفاء (Firefighters) | `lessons/26-fire/` |
| 27 | عائلتي (My family) | `lessons/27-family/` |
| 28 | هواياتنا (Our hobbies) | `lessons/28-hobbies/` |
| 29 | الحكايات الخيالية (Fairy tales) | `lessons/29-tales/` |
| 30 | سامي يركب المهر (Sami rides a pony) | `lessons/30-pony/` |
| 31 | سامي يتسوّق (Sami goes shopping) | `lessons/31-shop/` |
| 32 | سيران عند النهر (A picnic by the river) | `lessons/32-picnic/` |
| 33 | عيد ميلاد سامي (Sami’s birthday) | `lessons/33-birthday/` |

Each lesson folder holds `index.html`, `lesson.css`, `data.js` (all words, rounds and sound list), `art.js` (original SVG pictures), `game.js` and `cover.svg`. Pieces every lesson shares live in `assets/kit.js`: the therapist rating sheet, the book page flip, swipe, and the star burst.

All games are made for touch screens first (iPad, phone), and every station must fit the screen on a phone, an iPad, a landscape phone and a 13" laptop.

### Lesson 4 · بيتي

Four stations, each at three levels (1, 2 or 3 pieces of information to listen for):

1. **نبني البيت** — hear a part / colour + part / what the part is for; pick the piece and it goes on the house.
2. **مين بالبيت؟** — dollhouse: person / person + room / person + action + room.
3. **وين بيروح؟** — find the object heard, then match it to its place.
4. **قصة بيتي** — read-along book that turns its pages like a real book (tap the arrow or swipe right); the therapist taps the tick when the child repeats; Level 3 adds a question per page.

### Lesson 5 · مطبخي

Lesson 5 reuses lesson 4's styles (`../04-my-house/lesson.css`) and people drawings (`../04-my-house/art.js`).

1. **أغراض المطبخ** — a board of kitchen things. L1: «معي كوباية» (I have a cup); the hidden card turns over and lands on the same picture («متل بعض!» same!). L2: pick your favourite colour of buttons, then hear two things and put a button on each. L3: find the thing from what it's used for.
2. **قصة البسكوتات** — the cookie book, with page flips. L1: find the boy or the girl on the cover and repeat a word per page. L2: find the next page number to turn the page. L3: «before / after» questions. The last page is a game: catch the running cookies.
3. **قبعة الطبّاخ** — make a chef's hat by listening: pick the tool (L1), the tool and where (L2), or two directions in order (L3). The finished hat lands on the kid's own picture.
4. **شغلات الطبّاخ** — the dice roll inside a box the child can't see into, so they must listen: verb, then food (L1); verb + food (L2); who + verb + food (L3). A chef's hat goes on the right food on the cut / wash / cook mat.

Both lessons take their ideas from published themed listening kits; the words, rounds and pictures here are our own.

## Sounds

Each lesson's `sounds/sounds.txt` lists every recording: `<number>.m4a`, the Arabic text, and where it is used. Record each line and save it as `sounds/<number>.m4a`. Until a file exists, the game uses the device's Arabic voice, or shows the words when there is none.

After editing a lesson's `data.js`, run `node scripts/sounds-list.cjs` to rewrite its `sounds.txt`.

## Adding a lesson

1. Copy the structure of `lessons/05-my-kitchen/` (it is the most complete). In its `game.js`, set `LID` to the new lesson's id. Add the lesson to `scripts/cover.cjs` and run `node scripts/cover.cjs` to make its `cover.svg` (a single `<svg>`, so every browser and dev server shows it).
2. Add an entry to `assets/lessons.js`: stations (the same ids as its `data.js`), goals with the stations each goal is measured by, cover and tint.
3. Add the lesson's files to `SHELL` in `sw.js` and bump `VERSION`.

## Checks

- `node tests/check.cjs` — stands alone, manifest, lessons and offline files.
- `node tests/lessons.cjs` — every round's sounds and pictures exist in both lessons; `sounds.txt` is up to date.
- `APP_PLAYWRIGHT=/path/to/node_modules/playwright node tests/browser.cjs` — plays every station of every lesson at every level on phone, iPad, landscape phone and laptop, and checks that it fits and is saved. `APP_LESSON=08-animals`, `APP_ONLY=phone`, `APP_ENGINE=webkit`, `APP_LANG=en` narrow or change the run. Screens go to `output/screens/`.

The font is Baloo Bhaijaan 2 (SIL Open Font License), stored in `assets/fonts/` so it works offline.

Twenty lessons (2, 4–9, 11–13, 17, 20, 22, 23, 28–33) also have a lesson song on their map: one bar of picture cards per sung line, sung by four animals, with a «دورك» button that leaves some words to the child (`assets/song-bar.js`, `lessons/NN-*/song.js`).

The songs (lessons 1, 3, 7, 9, 10, 13–16, 18, 19, 21, 23–27) mix the recorded voice with real instruments: guitar from [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) (CC BY 3.0, credited in the app's info window), piano, harp, bells, flute, xylophone and percussion from [VCSL](https://github.com/sgossner/VCSL) (CC0).

### Lesson 6 · مواصلات

1. **صندوق البريد** — L1: hear a play sound and a vehicle («بيب بيب… سيارة») and post the card into its slot. L2/L3 (Go Fish): «عندك القطار والسفينة؟» — find the card with the two or three vehicles heard.
2. **نرتّب** — sort animals and transport onto two mats. L1 one word; L2 three clues («حيوان… بيعيش بالمزرعة… عنده بقع»); L3 barrier game on a 3×3 grid («حطّ القطار بالنص، بالصف التحتاني»).
3. **وين بتروح؟** — a landscape with road, sky, sea, lake, track and bridge; the vehicle drives, flies or sails to the place tapped. L1 vehicle, L2 vehicle + place, L3 a short story and a question (who / which vehicle / where).
4. **الطريق للدكّان** — a book: the girl travels from an island to the shop; the child picks her vehicle for each part (L1 one of two, L2 two in order with «وبعدين», L3 three in order).

### Lesson 7 · الباصات

1. **نبني الباص** — an empty bus with dashed spaces; drag the part heard onto it (L1 one part, L2 two parts). L3: seat the passenger heard in a three-part description («البنت يلّي شعرها أصفر ولابسة كنزة حمرا»). The finished bus drives away.
2. **دواليب الباص** — the bus song (our own Syrian words to the well-known tune): each verse is a bar of picture cards that move with the voice (wheels spin, doors open, wipers swish); a book in English. L1 which part was the verse about; L2 the part, then what it does; L3 «شو غنّينا قبل…؟».
3. **بطاقات الباصات** — wide puzzle cards: the matching half flies into the empty slot. L1 colour; L2 number + colour («تلات باصات حمر»); L3 part + number + colour («دواليب باصين حمر»).
4. **مشوار الباص** — a board through the town (school, bank, bakery, pharmacy…). L1 tap where the bus will stop; L2 pick the bus colour, then the dice number, and it hops along counting; L3 who got off, where, and why («تيتا نزلت عند الفرن لتشتري خبز»).

Record the song lines (`verse.*` in `lessons/07-buses/sounds/sounds.txt`) sung to the tune.


### Lessons 1–3 · play sounds

The first three stops on the road. Four stations each, two levels (L1: hear a play sound, choose of two pictures; L2: hear
one key word, choose of three). They unlock like every other lesson; therapist mode opens everything. A lesson a child had
already played before they were put first (2026-12-03) stays open. Each station opens with a short coaching card for the
parent (listening first, acoustic highlighting, wait…), and has a parents' guide (ⓘ).

- روتين اليوم: snack (feed teddy), bath (animal sounds of different length and pitch), bedtime (soft «شششش» / loud «فيق!»), five little monkeys song.
- الفوضى: playdough (long «دوووّر» / short «قص قص»), painting a face, the little cook mouse story, cleaning up («خلص»، «كمان»، «باي»).
- يلّا نتحرّك: towers («فوق فوق» rising, on/under), vehicles and «يلّا!», walking song with body parts, actions («مين عم ينطّ؟»).

One engine in `lessons/play-sounds/` (`data.js` content, `art.js` pictures, `game.js`, `guides.js`, `lesson.css`) runs all three;
each lesson folder has its own `index.html` (`<body data-lesson="b-routines|b-mess|b-move">`), `cover.svg` and `sounds/`. Ideas follow the MED-EL Lesson Kits for Babies (01 Routines, 02 Mess,
03 Let's Move); all words, songs, games and pictures are our own. Lines to record: each lesson's `sounds/sounds.txt`.

### Lesson 8 · الحيوانات

Animals are drawn in layers, so parts come off and go back on. 1 the wheel: cards are face up while the name is said, then turn over (L2 two animals or size; L3 «معي… مين معه…؟»). 2 whose piece is it (part / animal + part / animal + two parts). 3 what does it eat (food → animal; animal + food, some funny on purpose so the child listens; three clues). 4 who is hiding, a book with our own Arabic rhymes (L3 finds the rhyme; choices never rhyme with each other).

### Lesson 9 · قطط وكلاب

1 what is it doing (sound or verb / animal + verb / one or two + verb), 2 the dog shop (our own song, then one, two or three details), 3 where is the cat (furniture / colour / size + colour), 4 colouring (part / animal + part / + crayon).

### Lesson 10 · جسمي

1 Sami says (one part / two / three in order, and keep still without «سامي يقول»), 2 the moving dice (one, two, three actions in order), 3 plasters (where / what happened + where / a three-part story), 4 the body song, a book with our own words.

### Lesson 11 · وجوه ومشاعر

1 draw a face (one part / two / two and then a third), 2 the five senses (sense / sense + thing / sense + two things), 3 how do they feel (feeling / who + feeling / who + feeling + because), 4 who is it (one feature / who + feature, some with «لا» / three features).

### Lesson 12 · طعامنا

1 I like it (food, then like or not / two foods + like or not / two foods «لكن» a third), 2 what will you eat (meal, then food / food + meal, some funny / description + meal), 3 make a plate (food or utensil / who + food / who + two foods), 4 our own food book, each name sounds like its food (food / who + food / the page before).

### Lesson 13 · فواكه وخضار

1 the harvest (one, then fruit or vegetable / two / three), 2 vegetable soup, our own song (one in / in or out + which / three in order), 3 I went shopping (food / container + food / three, the shop opens only after the line), 4 colour the fruit (fruit, then colour / fruit + a funny colour / three clues).

### Lesson 14 · حديقة الحيوان

1 the zoo map (animal, then shape / animal + shape / animal + shape + colour), 2 the zoo song, a book with our own words (who / who does it / who was on the page before), 3 find the animal (one / top or bottom + animal / three in order), 4 cards and clues (memory card / two clues / three clues, some with «ليس»).

### Lesson 15 · القرود

1 make a monkey (part / size + part / before and after with three parts), 2 monkey cards (verb / verb + object / one or many + verb + object), 3 our own counting song book (how many / colour + action / three colours in order), 4 where is it hiding (furniture / on, under, behind + furniture / how many + animal + place).

### Lesson 16 · الطيور

1 our own bird song (which bird / flies away or comes back + which / two fly, one comes back), 2 make a bird (part / colour + part / colour + size + part), 3 hungry bird (insect / how many + insect / how many + insect + colour), 4 listen, little bird: the Ling six sounds (sound + its name / thing + place / three sounds alone in order).

### Lesson 17 · الطبيعة

1 who has (thing / how many + thing / answer the question, one or many), 2 the walk (place / movement + place / movement + behind, in front, beside + place), 3 senses in nature (thing / sense + thing / thing + can + cannot), 4 my collection book (thing / thing + look / how many + thing + look). Movements are drawn by lesson 10's art.js, senses by lesson 11's.

### Lesson 18 · الحشرات

1 bug board (bug / colour + bug / how many + colour + bug), 2 whose part, close-ups (part / part + bug / three clues), 3 the little spider, our own song book (what happened / what happened + feeling / three events in order), 4 box and basket (in, on, under, beside / + container / bug + place + container).

### Lesson 19 · البحر

1 under water (one animal / two / animal + above or below + another), 2 big and small (big or small / bigger or smaller than one / between two), 3 fishing for opposites (one word / thing + how it is / two of those), 4 our own fish song book (how many / how many + colour / three events in order).

### Lesson 20 · القرش والحوت

1 what did the shark eat (word / group + use / material + group + use), 2 the ship's window book (yes or no / finish the rhyme / three clues), 3 whale cards (one / two / three animals), 4 make a whale (verb / verb + part / three jobs in order).

### Lesson 21 · الملابس

1 who has it (clothes / + colour / + number), 2 hot and cold (weather / clothes + weather / clothes + activity + season), 3 guess what I wear (body part / + weather / + colour), 4 our own clothes song book (action / if + colour + action / two colours + action).

### Lesson 22 · القبّعات والأحذية

1 find the hat (whose / + where / the person who… + where), 2 I know a word book (last word / same ending / + first sound), 3 pairs of shoes (where / what we do + where / + colour), 4 the hidden shoe (shape / + number / + colour).

### Lesson 23 · الألوان

1 colour cards (thing / + colour / + size), 2 make a rainbow (colour / first, second / after and before), 3 colourful sentences (doing word / who + doing / + where), 4 eat a rainbow book (food / + number / + colour).

### Lesson 24 · الأشكال والأعداد

1 our own counting song book (last word / + colour / count back), 2 number cards (number / + thing / more than, less than), 3 the clock (hour / what we do + hour / + half), 4 shapes around me (shape / two shapes / not, nor, nor).

### Lesson 25 · المهن

1 where do I work (job / job + place / riddle), 2 what do I use (tool / who + tool / three tools), 3 our own hammer song book (hands, feet, head), 4 my town (place / two places / three needs).

### Lesson 26 · رجال الإطفاء

1 the fire engine (part / two parts / what it does), 2 fire station visit (room / who + room / who + how + room), 3 our own firefighters' song book (how many / + action / first, second, third), 4 find the equipment (name / use / thing + where).

### Lesson 27 · عائلتي

1 family tree (one / two / three in order), 2 looking after baby (thing / what it is for / three feelings), 3 who has it (one / two / three things), 4 our own finger family song book.

### Lesson 28 · هواياتنا

1 our hobbies book (one / two / three in order), 2 the field (thing / where + thing / who + where + thing), 3 what we need (one / two / for three hobbies), 4 who likes it (one / two / likes… but not…).

### Lesson 29 · الحكايات الخيالية

1 build a castle (shape / + colour / + left or right), 2 the magic cube (one / who + animal / + place), 3 what are they doing (verb / who + verb / + animal), 4 our tale book (where / who + where / who + feeling + where). Uses the horse, fox and mouse from lesson 8 (`../08-animals/art.js`).

### Lesson 30 · سامي يركب المهر

A story lesson adapted (not translated) from a MED-EL reader: Sami, his toy rabbit Arnoob and the cat Bisbous at a riding club. 1 the story book (key word / who said it / a question), 2 what Sami needs (one / two / three in order), 3 what happened (one event / two events / what next), 4 story order (2 / 3 / 4 events).

### Lesson 31 · سامي يتسوّق

A story lesson adapted (not translated) from a MED-EL reader: Sami and Mum shop at the butcher’s, the bakery, the greengrocer’s and the supermarket; an egg breaks; an ice cream at the end. Stations as lesson 30: story book, the shopping list (one / two / three in order), what happened, story order. Food pictures come from lesson 12 (`../12-food/art.js`).

### Lesson 32 · سيران عند النهر

A story lesson adapted (not translated) from a MED-EL reader: a Syrian «سيران» by the river with Sami, his sister Salma, Mum, Dad and Arnoob — stepping stones, the mat, the grill, tea, fishing, a water pistol, a ball and watermelon. Stations as lesson 30. Food pictures come from lesson 12.

### Lesson 33 · عيد ميلاد سامي

A story lesson adapted (not translated) from a MED-EL reader: Sami’s fifth birthday — balloons, Granny’s cake, friends in party hats, five candles, «سنة حلوة يا جميل», and a white kitten called «ثلجة» in the present box. Stations as lesson 30. The cake picture comes from lesson 12.

## Recording list (PDF)

`recordings.pdf` lists every line to record in every lesson (Arabic, English, file name, a tick when the file exists).
Rebuild after adding a lesson or recordings: `node scripts/sounds-list.cjs && NODE_PATH=../vocabulary-builder/node_modules node scripts/recording-pdf.cjs`.

### Changing lines (review page)

Open `recordings.html` (Live Server), type next to a line, then «حفظ ملف التعديلات» and send the JSON file. Each change names the lesson folder, line number, the text before, and the new spoken line (`assets/dialects/sy.js`; `f` lines: its `girl` part), written text (`data.js` + `assets/girl-lines.js`) or a note.
