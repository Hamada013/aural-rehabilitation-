---
name: new-lesson
description: Build a new listening lesson (lessons/NN-name/) for the Aural Rehabilitation app, usually from a therapy kit PDF the user shares (e.g. a MED-EL Lesson Kit "03 ..."). Use when the user says "lesson 8", shares a lesson kit, or asks for a new lesson or station.
---

# Building a new lesson

Read `CLAUDE.md` first (rules, drawing style, screen sizes). Lesson 6 (`lessons/06-transport/`) is the newest and most complete
example (builds its sound list in code, Arabic + English, guides): copy its structure, not lesson 4's.

## 1. Turn the kit into four touch games

The kit has 4 activities, each at Level 1/2/3 with listening, speaking and thinking goals. For each activity:
- Keep the **listening goal** as the game mechanic: L1 = one unit (a word, put last in the sentence), L2 = two units
  (e.g. thing + colour, verb + food), L3 = three units or two directions in a row / a description of use.
- Paper crafts, cutting and gluing don't work on a screen — turn them into something a child can see and do clearly
  (e.g. "make a chef's hat" became "dress the chef": drag clothes onto a character). If a craft isn't obvious, replace it.
- A storybook activity becomes a `KIT.book()` story (Arabic page turns, picture left / text right) with: L1 tap the picture
  to hear a word, L2 a listening task per page (find the number…), L3 before/after or "why" questions with picture answers.
  End it with a short playful moment (catch the cookies, etc.).
- Speaking goals (the child says/repeats) become `speak:true` goals: the therapist rates them; never fake them.
- Add one creative touch per station (cards that fly and land, dice in a box, a character that reacts).
- Write all words in simple Modern Standard Arabic, each with an English twin (`textEn`, `nameEn`, `titleEn`…). Never copy the kit's text or pictures; ideas only.
- No emoji anywhere: line icons (`I.icon`) and drawn pictures only.

Show the user the 4-station plan in a few lines before writing code if anything is a real design choice.

## 2. Files to create

1. `lessons/NN-name/data.js` — `window.MY_<NAME>={sounds:[{n,key,text,textEn,use}], …content…, stations:[{id,title,titleEn,icon}]}`.
   Sound keys: `welcome listen bravo again done intro.<station>` + one per spoken line. Numbers start at 1 and stay stable.
2. `lessons/NN-name/art.js` — `window.<NAME>_ART={…, hero, icon}` in the house style (CLAUDE.md "Drawing style").
   People can come from `../04-my-house/art.js` (`HOUSE_ART.person(id)`); load it in `index.html` if needed.
3. `lessons/NN-name/game.js` — copy `lessons/05-my-kitchen/game.js`; change `LID`, `D`, `A`, the four stations, and
   `window.<NAME>_TEST` (the test hook). Keep the engine (start/beginRound/renderStep/pick/completeRound/finishStation),
   `KIT.rate`, `KIT.dragPick`, `KIT.swipe`, the book tools and unlock messages unchanged.
4. `lessons/NN-name/index.html` — copy lesson 5's; title, «الدرس N», scripts. Link `../04-my-house/lesson.css` then `lesson.css`.
5. `lessons/NN-name/lesson.css` — only this lesson's stations. Use container units (`cqw/cqh/cqmin`) so it fits the stage.
   Don't reuse class names lesson 4's CSS already styles (e.g. `.slot`, `.page`, `.room`, `.held`) unless you mean it.
6. `lessons/NN-name/guides.js` — parents' guide for every station × level, `{ar:{goal,home:[],say:[],tip},en:{…}}`, in friendly
   simple Modern Standard Arabic: what the child learns, how to play it at home with household things, examples of what to say, one tip.

## 3. Wire it in

- `assets/lessons.js`: add `{id,title,titleEn,subtitle,subtitleEn,href,cover,tint,stations,goals}`; goals per level have `text`+`textEn`,
  list `stations`, and `speak:true` where the child talks. Station ids must match `data.js` (tests check).
- `scripts/cover.cjs`: add the lesson (`'NN-name':w=>w.<NAME>_ART.hero()`), then `node scripts/cover.cjs`.
- `node scripts/sounds-list.cjs` (writes `sounds/sounds.txt` for recording).
- Rebuild the recording PDF for the user: `NODE_PATH=../vocabulary-builder/node_modules node scripts/recording-pdf.cjs` (writes `recordings.pdf`, all lessons, ticks for recorded files).
- `sw.js`: add every new file to `SHELL`, bump `VERSION`.
- `tests/lessons.cjs`: add a block checking every sound key the rounds use and every picture exists.
- `tests/browser.cjs` plays every lesson by itself (it reads `assets/lessons.js` and the lesson's `_TEST` hook): just run it with `APP_LESSON=NN-name`.
- Write `data.js` and guides in simple Modern Standard Arabic; put the Syrian spoken line of every sound (and girl lines) in `assets/dialects/sy.js`, and written girl lines in `assets/girl-lines.js`; missed items repeat by themselves (`repeatMissed`).
- Reports page: add the lesson's name to `skills` of the `aural` app in `tools/tools/accounts/dashboard.js`, and its id to `NEXT` in `assets/intervention-goals.js`.
- `README.md`: add the lesson to the table and a short description of its stations.

## 4. Check before saying it's done

1. `node tests/check.cjs && node tests/lessons.cjs`.
2. Render all new art on one review sheet and look at it; fix anything unclear.
   Also look at the lesson in English (`localStorage aural:lang=en`): left-to-right layout, English words, book direction.
3. Browser test in Chromium and WebKit; open the screenshots of every station (phone, iPad, laptop) and look at them.
4. Tell the user what to record (`sounds/sounds.txt`) and which Syrian words to double-check.
