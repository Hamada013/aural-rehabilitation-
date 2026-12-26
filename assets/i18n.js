'use strict';
/* Arabic / English for the whole app (load first on every page).
   - I18N.lang: 'ar' (default) or 'en', saved per device in localStorage 'aural:lang'. Sets <html lang dir>.
   - I18N.t(key, vars): a UI string; {name} placeholders are filled from vars.
   - I18N.pick(obj, field): obj[field+'En'] in English when present, else obj[field] (content in data.js / lessons.js).
   - I18N.num(n): Arabic-Indic digits in Arabic, Western digits in English.
   - I18N.apply(root): fills [data-t] (text), [data-t-aria] (aria-label + title) and [data-t-ph] (placeholder).
   - I18N.set(lang): saves and reloads the page so every screen redraws in the new language. */
(()=>{
const KEY='aural:lang';
let lang='ar';try{lang=localStorage.getItem(KEY)==='en'?'en':'ar';}catch{}
document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';
const D={
 // app
 app:['التأهيل السمعي','Aural Rehabilitation'],appSub:['دروس الاستماع للأطفال','Listening lessons for children'],
 lang:['English','عربي'],langAria:['Switch to English','التبديل للعربية'],
 close:['إغلاق','Close'],save:['حفظ','Save'],cancel:['إلغاء','Cancel'],
 allLessons:['كل الدروس','All lessons'],info:['معلومات','Info'],whoPlays:['من يلعب الآن؟','Who is playing?'],
 welcome:['أهلاً وسهلاً!','Welcome!'],welcomeText:['دروس الاستماع للأطفال. اختر حساب الطفل لنبدأ.','Listening lessons for children. Choose the child’s account to start.'],
 newKid:['طفل جديد','New child'],edit:['تعديل','Edit'],name:['الاسم','Name'],picture:['الصورة','Picture'],deleteKid:['حذف الطفل','Delete child'],
 deleteAsk:['حذف {name} وكل تقدّمه؟ لا يمكن التراجع.','Delete {name} and all their progress? This can’t be undone.'],
 hello:['أهلاً {name}! {avatar}','Hello {name}! {avatar}'],letsGo:['هيا يا {name}!','Let’s go, {name}!'],
 lesson:['الدرس {n}','Lesson {n}'],level:['المستوى {n}','Level {n}'],soon:['قريباً','Coming soon'],locked:['مقفل','Locked'],
 starsOf:['{got} من {max}','{got} of {max}'],starsWord:['نجمة','stars'],
 lockedLesson:['أنهِ المستوى ١ من درس «{title}» ليُفتح','Finish level 1 of “{title}” to open this'],
 finishLevel:['أنهِ المستوى {n}','Finish level {n}'],finishLevelToOpen:['أنهِ المستوى {n} ليُفتح','Finish level {n} to open it'],
 play:['هيا نلعب','Let’s play'],goals:['الأهداف','Goals'],lessonGoals:['أهداف الدرس','Lesson goals'],
 lvDone:['مكتمل','done'],lvOpen:['مفتوح','open'],lvLocked:['مقفل','locked'],switchKid:['تبديل','Switch'],
 therapist:['وضع المعالج','Therapist mode'],therapistSub:['بالرمز: يفتح كل الدروس، ويقيّم الأهداف بعد كل محطة','With the code: opens every lesson and rates goals after each station'],
 therapistOn:['وضع المعالج مفعّل: كل الدروس مفتوحة','Therapist mode on every lesson is open'],therapistOff:['وضع المعالج متوقف','Therapist mode off'],
 pinAsk:['اكتب رمز المعالج','Enter the therapist code'],pinWrong:['الرمز غير صحيح، حاول مرة أخرى.','Wrong code, try again.'],turnOn:['تشغيل','Turn on'],
 report:['تقرير التقدّم','Progress report'],board:['لوحة الطفل','Child board'],kids:['الأطفال','Children'],infoContact:['معلومات وتواصل','Info & contact'],about:['عن التطبيق','About the app'],
 pdf:['PDF / طباعة','PDF / Print'],share:['مشاركة','Share'],copied:['نُسخ التقرير، الصقه حيث تريد','Report copied — paste it anywhere'],copyFail:['تعذّر النسخ','Couldn’t copy'],
 whatsapp:['واتساب','WhatsApp'],
 infoText:['دروس استماع للأطفال على شكل ألعاب. في كل درس أربع محطات ومستويات تتدرّج خطوة خطوة.','Listening lessons for children, played as games. Each lesson has four stations, and the levels grow step by step.'],
 repeatRound:['نعيد قليلاً!','Let’s try some again!'],isGirl:['بنت','Girl'],isBoy:['ولد','Boy'],askGender:['من يلعب الآن؟ ولد أم بنت؟','Who is playing: a boy or a girl?'],
 guideNow:['دليل الأهل: ماذا نتدرّب الآن','Parents’ guide: what we work on now'],
 infoHow1:['عندما ينهي الطفل كل محطات المستوى ١ في درس، يُفتح المستوى ٢ من الدرس نفسه والمستوى ١ من الدرس التالي.','When the child finishes every station of level 1 in a lesson, level 2 of that lesson and level 1 of the next lesson open.'],
 infoHow2:['تُحفظ نجوم كل طفل وتقدّمه على هذا الجهاز.','Stars and progress are saved for each child, on this device.'],
 infoHow3:['من «تقرير التقدّم» في وضع المعالج يمكن الطباعة أو حفظ PDF أو مشاركة الأهداف.','From “Progress report” you can print, save a PDF or share the goals.'],
 infoHow4:['في كل محطة زر ⓘ فيه شرح للأهل: كيف نلعبها في البيت، مع مثال.','Each station has an ⓘ button with a guide for parents: how to play it at home, with examples.'],
 // goals
 gDone:['أهداف تحققت','Goals achieved'],gNow:['أهداف نعمل عليها الآن','Goals we are working on'],gHard:['أهداف تحتاج إلى دعم','Goals that need support'],gLater:['لاحقاً','Later'],
 tDone:['تحقق','achieved'],tNow:['نعمل عليه','working on it'],tHard:['يحتاج إلى دعم','needs support'],tLater:['لاحقاً','later'],
 tTalk:['كلام','speaking'],none:['لا يوجد بعد.','None yet.'],
 // report
 rFor:['تقرير التقدّم','Progress report'],rStars:['نجمة','stars'],rLevels:['مستوى مكتمل','levels done'],rPlays:['مرة لعب','times played'],rLast:['آخر مرة','last played'],
 rSummary:['الملخّص','Summary'],rGoals:['الأهداف','Goals'],rLessons:['التقدّم بكل درس','Progress in each lesson'],rRecent:['آخر الجلسات','Recent sessions'],rNotes:['ملاحظات المعالج','Therapist notes'],
 rNotesPh:['اكتب ملاحظاتك هنا… (تُحفظ وتظهر في التقرير)','Write your notes here… (saved and printed with the report)'],
 rStation:['المحطة','Station'],rDate:['التاريخ','Date'],rLesson:['الدرس','Lesson'],rLevel:['المستوى','Level'],rResult:['النتيجة','Result'],
 rTries:['{n} مرة','{n}×'],rNoSessions:['لا توجد جلسات بعد.','No sessions yet.'],rTherapistRate:['تقييم المعالج {pct}٪','therapist {pct}%'],
 rAchieved:['{done} من {all} هدف تحقق','{done} of {all} goals achieved'],rProgress:['التقدّم بالأهداف','Goal progress'],rOverTime:['الأهداف عبر الأيام','Goals over the days'],rDashed:['الخط المتقطع:','Dashed line:'],
 rNext:['الخطوة التالية','Next step'],rNextText:['نتابع العمل على «{goal}» ({lesson} · المستوى {lv}).','Keep working on “{goal}” ({lesson} · level {lv}).'],rNextDone:['ممتاز! كل الأهداف المفتوحة تحققت.','Excellent! Every open goal is achieved.'],
 rLegend:['النجوم من أول محاولة · نسبة الصحيح من أول مرة','first-try stars · % right the first time'],
 // lesson screens
 lessonN:['الدرس {n}','Lesson {n}'],map:['خريطة الدروس','Lessons map'],stations:['المحطات','Stations'],back:['العودة إلى المحطات','Back to stations'],
 listenAgain:['استمع مرة أخرى','Listen again'],again:['العب مرة أخرى','Play again'],next:['المحطة التالية','Next station'],progress:['التقدّم','Progress'],
 rounds:['{n} جولات','{n} rounds'],starsOf3:['{n} من ٣ نجوم','{n} of 3 stars'],
 firstTry:['صحيح من أول مرة: {ok} من {n}','Right the first time: {ok} of {n}'],repeated:['كرّر: {ok} من {n} صفحات','Repeated: {ok} of {n} pages'],
 readAll:['قرأنا القصة كلها','We read the whole story'],levelOpened:['فُتح المستوى {n}!','Level {n} is open!'],lessonOpened:['فُتح درس «{title}»!','“{title}” is open!'],
 rateTitle:['تقييم المعالج','Therapist rating'],rateHint:['٨٠٪ = تحقق الهدف','80% = goal achieved'],rateAria:['نسبة تحقيق الهدف','How well the goal is achieved'],
 pagePrev:['الصفحة السابقة','Previous page'],pageNext:['الصفحة التالية','Next page'],storyEnd:['انتهت القصة','The end'],childRepeated:['الطفل كرّر','The child repeated'],said:['كرّر','Said it'],
 stationDone:['انتهت المحطة','Station finished'],listen:['استمع','Listen'],
 // the lesson's song
 song:['أغنية الدرس','The lesson’s song'],songPlay:['شغّل الأغنية','Play the song'],songPause:['إيقاف','Pause'],songAgain:['الأغنية مرّة أخرى','The song again'],songPrev:['السطر السابق','Previous line'],songNext:['السطر التالي','Next line'],songTurn:['دورك','Your turn'],
 songFail:['تعذّر تحميل الأغنية. حاول مرة أخرى عند توفّر الإنترنت.','Couldn’t load the song. Try again when you are online.'],
 // parent guide
 guide:['دليل الأهل','Parents’ guide'],guideFor:['دليل الأهل · {station}','Parents’ guide · {station}'],
 gGoal:['ماذا سنتعلّم','What we are learning'],gHome:['كيف نلعبها في البيت','How to play it at home'],gSay:['أمثلة لما نقوله','Example of what to say'],gTip:['نصيحة لينجح','Tip for success'],
 gShare:['شارك مع الأهل','Share with parents'],gShared:['نُسخ الدليل','Guide copied'],gLevel:['المستوى {n}','Level {n}'],
 shareHeader:['دليل الأهل: {lesson} · {station} · المستوى {lv}','Parents’ guide: {lesson} · {station} · level {lv}'],
 kidDefault:['بطل','Champ']
};
/* Simple line-art icons (24px, stroke = currentColor) for every page. Never use emoji as icons in this app. */
const ICON={talk:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',steth:'<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
 star:'<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',board:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',report:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
 family:'<circle cx="8" cy="7" r="2.6"/><circle cx="16" cy="7" r="2.6"/><circle cx="12" cy="13" r="2"/><path d="M3.5 20v-3a4.5 4.5 0 0 1 9 0M11.5 20v-3a4.5 4.5 0 0 1 9 0"/>',
 check:'<path d="m5 12.5 5 4.5 9-10"/>',goal:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',chat:'<path d="M5 5h14v10H11l-4 4v-4H5z"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 book:'<path d="M12 6q-4-2-9-1v14q5-1 9 1 4-2 9-1V5q-5-1-9 1z"/><path d="M12 6v14"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'};
/* Kid profile pictures: simple line-art animal faces (48×48), saved on the kid as an id. Old emoji avatars map to ids. */
const K='#22445a',o=`stroke="${K}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const eyes=(y=24,dx=6,c=24)=>`<circle cx="${c-dx}" cy="${y}" r="1.9" fill="${K}"/><circle cx="${c+dx}" cy="${y}" r="1.9" fill="${K}"/>`;
const smile=(y=30)=>`<path d="M21 ${y}q3 2.6 6 0" fill="none" ${o}/>`;
const cheeks=(y=28)=>`<circle cx="15.5" cy="${y}" r="2" fill="#f2a7b8" opacity=".7"/><circle cx="32.5" cy="${y}" r="2" fill="#f2a7b8" opacity=".7"/>`;
const AV={
 lion:`<circle cx="24" cy="25" r="18" fill="#f0a64a" ${o}/><circle cx="24" cy="26" r="12" fill="#f8d48a" ${o}/>${eyes(24,4.6)}<path d="M22 28.5h4l-2 2z" fill="${K}"/>${smile(31)}`,
 bunny:`<path d="M17 18V7q0-4 3-4t3 4v11M25 18V7q0-4 3-4t3 4v11" fill="#fff" ${o}/><circle cx="24" cy="28" r="13" fill="#fff" ${o}/>${eyes(27,5)}<path d="M22.5 31h3l-1.5 1.5z" fill="#f2a7b8"/>${cheeks(31)}`,
 bear:`<circle cx="12" cy="13" r="5" fill="#c98f5b" ${o}/><circle cx="36" cy="13" r="5" fill="#c98f5b" ${o}/><circle cx="24" cy="26" r="15" fill="#c98f5b" ${o}/><ellipse cx="24" cy="31" rx="6" ry="4.5" fill="#f1dcc6" ${o}/>${eyes(23,5.5)}<circle cx="24" cy="29.5" r="1.8" fill="${K}"/>`,
 panda:`<circle cx="12" cy="13" r="5" fill="#3d4650" ${o}/><circle cx="36" cy="13" r="5" fill="#3d4650" ${o}/><circle cx="24" cy="26" r="15" fill="#fff" ${o}/><ellipse cx="18" cy="24" rx="3.6" ry="4.4" fill="#3d4650"/><ellipse cx="30" cy="24" rx="3.6" ry="4.4" fill="#3d4650"/><circle cx="18.5" cy="23.5" r="1.2" fill="#fff"/><circle cx="29.5" cy="23.5" r="1.2" fill="#fff"/><circle cx="24" cy="30" r="1.8" fill="${K}"/>${smile(32.5)}`,
 cat:`<path d="M10 22 9 6l10 8M38 22l1-16-10 8" fill="#f6c94c" ${o}/><circle cx="24" cy="27" r="14" fill="#f6c94c" ${o}/>${eyes(25,5)}<path d="M22.5 29h3l-1.5 1.5z" fill="#f2a7b8"/><path d="M8 29h7M8 32l7-1M40 29h-7M40 32l-7-1" ${o}/>`,
 dog:`<path d="M11 14q-6 2-4 14 2 4 6 0" fill="#a87b5a" ${o}/><path d="M37 14q6 2 4 14-2 4-6 0" fill="#a87b5a" ${o}/><circle cx="24" cy="25" r="14" fill="#e9c9a0" ${o}/><ellipse cx="24" cy="31" rx="6" ry="4.5" fill="#fff" ${o}/>${eyes(23,5)}<ellipse cx="24" cy="29" rx="2.4" ry="1.8" fill="${K}"/>`,
 fox:`<path d="M9 8l6 12M39 8l-6 12" ${o}/><path d="M8 7l8 12 8-4 8 4 8-12-2 18-14 16L10 25z" fill="#f08a3c" ${o}/><path d="M14 27l10 14 10-14-10 2z" fill="#fff" ${o}/>${eyes(24,5.5)}<circle cx="24" cy="36" r="1.8" fill="${K}"/>`,
 frog:`<circle cx="15" cy="13" r="6" fill="#8fd0a5" ${o}/><circle cx="33" cy="13" r="6" fill="#8fd0a5" ${o}/><ellipse cx="24" cy="28" rx="17" ry="13" fill="#8fd0a5" ${o}/><circle cx="15" cy="13" r="2.4" fill="${K}"/><circle cx="33" cy="13" r="2.4" fill="${K}"/><path d="M15 30q9 7 18 0" fill="none" ${o}/>${cheeks(27)}`,
 owl:`<path d="M9 10l6 6M39 10l-6 6" ${o}/><path d="M9 10q15 4 30 0v18q0 14-15 14T9 28z" fill="#b49ad6" ${o}/><circle cx="18" cy="22" r="5.5" fill="#fff" ${o}/><circle cx="30" cy="22" r="5.5" fill="#fff" ${o}/><circle cx="18" cy="22" r="2.2" fill="${K}"/><circle cx="30" cy="22" r="2.2" fill="${K}"/><path d="M22 28l2 3 2-3z" fill="#f6c94c" ${o}/>`,
 chick:`<path d="M24 9q-2-5 2-6M24 9q3-4 6-2" fill="none" ${o}/><circle cx="24" cy="26" r="16" fill="#f7d54a" ${o}/>${eyes(23,5.5)}<path d="M20 28h8l-4 4z" fill="#f08a3c" ${o}/>${cheeks(29)}`,
 turtle:`<ellipse cx="24" cy="30" rx="17" ry="11" fill="#6cc08b" ${o}/><path d="M12 29l12-8 12 8-12 8z" fill="#8fd0a5" ${o}/><circle cx="24" cy="13" r="8" fill="#b9e2c4" ${o}/>${eyes(12,3.2)}<path d="M22 16q2 1.6 4 0" fill="none" ${o}/>`,
 whale:`<path d="M6 26q0-14 17-14 15 0 19 10l2-6 2 6-2 6q-6 12-21 12Q6 40 6 26z" fill="#7cc4e6" ${o}/><path d="M8 30q15 6 32 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="16" cy="24" r="1.9" fill="${K}"/><path d="M13 29q3 2 6 0" fill="none" ${o}/><path d="M20 10q0-5 3-6M20 10q-2-4-6-4" fill="none" ${o}/>`};
const OLD={'\u{1F981}':'lion','\u{1F430}':'bunny','\u{1F43B}':'bear','\u{1F43C}':'panda','\u{1F42F}':'cat','\u{1F438}':'frog','\u{1F435}':'bear','\u{1F98A}':'fox','\u{1F431}':'cat','\u{1F436}':'dog','\u{1F425}':'chick','\u{1F422}':'turtle','\u{1F984}':'owl','\u{1F433}':'whale','\u{1F98B}':'owl','\u{1F680}':'whale'};
const S={
 lang,
 avatars:Object.keys(AV),
 avatarId:a=>AV[a]?a:OLD[a]||'lion',
 avatar:a=>`<svg class="av" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${AV[AV[a]?a:OLD[a]||'lion']}</svg>`,
 icon:(k,c='')=>`<svg class="ic li ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON[k]||''}</svg>`,
 t(k,v={}){const e=D[k];let s=e?e[lang==='en'?1:0]:k;for(const[a,b]of Object.entries(v))s=s.split('{'+a+'}').join(b);return s;},
 pick:(o,f)=>o?(lang==='en'&&o[f+'En']!=null?o[f+'En']:o[f]):'',
 num:n=>lang==='en'?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),
 apply(root=document){
  root.querySelectorAll('[data-t]').forEach(e=>{const x=S.t(e.dataset.t);const ic=e.querySelector(':scope>svg');e.textContent=x;if(ic)e.prepend(ic);});
  root.querySelectorAll('[data-t-aria]').forEach(e=>{const x=S.t(e.dataset.tAria);e.setAttribute('aria-label',x);e.title=x;});
  root.querySelectorAll('[data-t-ph]').forEach(e=>e.placeholder=S.t(e.dataset.tPh));
 },
 set(l){try{localStorage.setItem(KEY,l);}catch{}location.reload();},
 // a small "EN / عربي" button
 button:()=>`<button class="lang-button" type="button" data-lang-toggle aria-label="${S.t('langAria')}" title="${S.t('langAria')}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><span>${S.t('lang')}</span></button>`
};
document.addEventListener('click',e=>{if(e.target.closest('[data-lang-toggle]'))S.set(lang==='en'?'ar':'en');});
window.AURAL_I18N=S;
})();
