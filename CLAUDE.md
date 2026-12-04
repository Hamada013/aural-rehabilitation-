# Aural Rehabilitation · التأهيل السمعي — project guide

Listening games for children with hearing loss (aural rehabilitation), used by a speech-language therapist and by
families. Arabic first (Syrian dialect), right-to-left. Plays on iPads and phones first, then laptops.
Static PWA on GitHub Pages: plain HTML/CSS/JS, no build step, no framework, no backend, works offline.

To build a new lesson from a therapy kit PDF, use the `new-lesson` skill (`.claude/skills/new-lesson/SKILL.md`).

## Map

| Path | What it is |
|---|---|
| `index.html`, `assets/app.js`, `assets/styles.css` | Dashboard: road map of lessons, kids, side list (☰), report/PDF, info sheet. `CONTACT` and `THERAPIST_CODE` are at the top of `app.js`. |
| `assets/lessons.js` | Lesson list: id, title, cover, tint, stations, goals per level (`stations`, `speak:true` for talking goals). |
| `assets/store.js` | Kids + progress in `localStorage` (`aural:v2`): unlocking, stars, goal status, therapist mode and ratings. |
| `assets/i18n.js` | Arabic/English: `t(key)`, `pick(obj,'text')` (→ `textEn` in English), `num()` digits, `apply()` for `data-t`/`data-t-aria`, line icons `icon()`, kid pictures `avatar()`. Load first on every page. |
| `assets/kit.js` | Shared by every lesson: `book()` (open book + page turns), `bookTools()`, `rate()` (therapist ratings), `dragPick()`, `swipe()`, `burst()`, `guide()` (parents' guide sheet), `ar()`, `esc()`. |
| `lessons/NN-name/` | One lesson (04 onward): `index.html`, `lesson.css`, `data.js` (words + English twins, rounds, sound list), `art.js` (SVG), `game.js`, `guides.js` (parents' guide per station × level, ar + en), `cover.svg`, `sounds/` (+ `sounds/en/`). |
| `lessons/04-my-house/lesson.css` | Base game styles every lesson links first (play screen, tray, open book, rating sheet, drag). |
| `scripts/` | `sounds-list.cjs` (writes `sounds/sounds.txt`), `cover.cjs` (writes each `cover.svg`). |
| `tests/` | `check.cjs`, `lessons.cjs`, `browser.cjs` (Playwright; plays everything at 4 screen sizes). |
| `sw.js` | Offline files (`SHELL`) and `VERSION` — add new files and bump `VERSION` on every change. |

## How a lesson works

- Lessons 1–3 (`01-routines`, `02-mess`, `03-move`; ids `b-*`, kept for saved progress) share one engine in `lessons/play-sounds/`, 2 levels.
  Lessons 4–7 each have their own engine, 3 levels. There is one road and no baby mode.
- 4 stations × 3 levels. Level = units of information to listen for: L1 one, L2 two, L3 three (or two directions in a row).
- A station is `{intro, rounds(), init(), round(r), step(r,s,id,btn), tray(r,s), finish(r), tools(r), manual}` in `game.js`.
  A round has `say:[sound keys]` and `steps:[{where:'tray'|'stage', kind, options, answer | answers | taps, only, say}]`.
- Sounds: every key in `data.js` `sounds` → `sounds/sy/<n>.m4a` (English `sounds/en/`); missing files fall back to the device's Arabic voice, then a caption.
  After editing `data.js`, run `node scripts/sounds-list.cjs`. Keep numbers stable once recorded.
- **Building now: `OPEN_ALL=true` in `assets/store.js` opens every lesson and level (user's request, 2026-12-03). Set it to false before publishing.**
- Unlocking: finishing a level (every station played) opens the next level; finishing L1 of a lesson opens L1 of the next.
  Therapist mode (side list switch, code `013`) opens everything and shows 20/40/60/80% goal ratings after each station.
- Goal status: from the goal's stations' first-try scores (done ≥80%, hard <60% after 2 tries), but a therapist rating wins.
  `speak:true` goals (the child talking) are only decided by the therapist's rating — the app can't hear the child.
- Story books use `KIT.book()`: an Arabic book — picture on the LEFT page, text on the RIGHT page; forward = the left page turns
  over to the right (swipe right), back = swipe left / back arrow. One page (picture above text) on tall screens.
  The «كرّر ✓» tick is a therapist mark (shown in therapist mode only). It never records.

## Rules for every change

- **No emoji in the UI** (they look cheap): line-art SVG icons only (`I.icon`), drawn avatars (`I.avatar`). Plain text in `i18n.js` strings.
- **Every text in both languages.** New UI words go in `assets/i18n.js`; new content gets its `…En` twin; check the English screens (dir=ltr) too.

- **Touch first.** Big targets (≥ 64px for kids, ≥ 44px for adults), tap AND drag (`KIT.dragPick`), swipe where natural,
  no hover-only cues. Be creative: things should move, land, flip, hop — kids must want to play.
- **Fit every screen.** Every station must fit the stage on phone 390×844, iPad 1024×768, landscape phone 844×390 and
  laptop 1280×664, in Chromium and WebKit (`APP_ENGINE=webkit`). `tests/browser.cjs` checks this; look at `output/screens/`.
- **Safari quirks seen here:** percentage padding resolves against the container (use px); `aspect-ratio` on stretched
  grid/flex buttons is ignored (size the SVG by width + `aspect-ratio`, `align-self:start`); 3D `backface-visibility`
  is unreliable (the book uses a two-half opacity swap instead); `form.name` is the form's name (use `form.elements.name`).
- **VS Code Live Server** injects a script before the first `</svg>` of an `.svg` file: covers must be a single `<svg>`
  (`scripts/cover.cjs` flattens nested ones; `tests/check.cjs` enforces it).
- **Arabic:** written text = simple Modern Standard Arabic everywhere (screens, books, goals, guides). Spoken lines = Syrian, in
  `assets/dialects/sy.js` by lesson and sound number; recordings in `sounds/sy/`. More dialects may come: one file + one folder each. Short sentences. L1: put the new word last (acoustic highlighting). Arabic-Indic digits via
  `ar()`; write counts as «٣ من ٨», not «٣/٨». All text in HTML, never inside pictures.
- **Kits:** activity ideas may come from published kits (e.g. MED-EL Lesson Kits). Words, rounds and pictures must be our own —
  never copy their text or images.
- Don't commit or push unless asked. Run `node tests/check.cjs && node tests/lessons.cjs` after every change.
- **Test only what changed** (the user asked): a targeted browser run, e.g. `APP_LESSON=08-animals APP_ONLY=phone,ipad`, or a small
  Playwright script on the changed screen. Never the full suite (all lessons × sizes × engines ≈ 20 min) unless asked.

- **Boy / girl:** a line that speaks to the child and changes for a girl has its spoken form in `assets/dialects/sy.js` `girl` (recording `sounds/sy/<n>f.m4a`) and its written form in `assets/girl-lines.js`.
- **Missed items:** every station (except read-along books) ends with one unscored repeat round of the missed items (`repeatMissed` in each `game.js`).
- **Recording list:** after adding a lesson, changing a spoken line or adding recordings, run `node scripts/sounds-list.cjs` then
  `NODE_PATH=../vocabulary-builder/node_modules node scripts/recording-pdf.cjs` (rebuilds `recordings.pdf`, the user's list to record; `tests/check.cjs` fails if it is old).
- **Suite rules:** footer (`suite-footer`) on the home page only; no add row; goals, report and % only in therapist mode (013); parents see only their child.
  `accounts.js` is the shared copy (only `KEY` differs); `suite-footer`, `speech-entry`, `speech-sync` are byte-identical shared copies.

## Drawing style (all pictures are hand-written SVG)

- Outline: navy `#22445a`, `stroke-width` 2.6 for shapes, 1.6 for details; round joins and caps.
- Flat soft fills from this palette: red `#e5646e`, pink `#f2a7b8`, coral `#ef8f8f`, yellow `#f6c94c`, orange `#f08a3c`,
  green `#6cc08b`, blue `#4f9bd9`, light blue `#7cc4e6`, sky `#cdeefa`, wood `#a87b5a`/`#c98f5b`, grey `#c7d0d8`,
  dark `#3d4650`, skin `#f6d1b4`, paper `#fffdf7`.
- One white highlight stroke (`opacity .6`) on round things; a soft ground shadow ellipse (`#22445a`, `opacity .1`).
- Chunky shapes that fill ~80% of their box. Things/food: 80×80. People: 60×126, big head (r≈17), round eyes with a white
  glint, smile, pink cheeks, thick outlined limbs. Scenes: 160×110 with a counter/floor strip. Chef: 200×330.
- Thick handles/spouts/faucets: an outlined stroke (dark wide stroke + coloured narrower stroke on top).
- Build bigger pictures from smaller ones with `put(body,x,y,scale,rotate)`; no nested `<svg>` in covers.
- Before finishing new art, render every picture on one review sheet (a scratch HTML page + Playwright screenshot) and look at it.

## Commands

Offline download (side list, `assets/offline.js`): after ANY file or recording change run `node scripts/offline-list.cjs` (rewrites `assets/offline-files.js` with content hashes; `tests/check.cjs` fails if it is old). Devices that downloaded the app then fetch only the changed files.

```sh
node tests/check.cjs && node tests/lessons.cjs          # fast checks
node scripts/sounds-list.cjs && node scripts/cover.cjs   # after editing data.js / art.js
APP_LESSON=08-animals APP_ONLY=phone APP_PLAYWRIGHT=/path/to/node_modules/playwright node tests/browser.cjs   # targeted run
APP_ENGINE=webkit APP_PLAYWRIGHT=/path/to/node_modules/playwright node tests/browser.cjs   # Safari engine
```
Playwright 1.56.x matches the browsers installed on this Mac (`~/Library/Caches/ms-playwright`, chromium-1194): install it in
a scratch folder (`npm i playwright@1.56.1`), never in the project.
