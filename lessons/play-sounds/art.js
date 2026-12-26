/* Lessons 1–3 (play sounds) · pictures. The user's own picture cards from كلمة and جملة (white cut away) in img/, made by
   previews/aural-pics (make.py, combos.py). Animals and vehicles that come alive use the shared assets/fun-things.js.
   Still waiting for a picture card of their own: flour (a recoloured heap for now), clapping, and the four playdough actions. */
(()=>{
const SRC='../play-sounds/img/',img=(n,c='')=>`<img src="${SRC}${n}.webp" alt="" draggable="false"${c?` class="${c}"`:''}>`;
// picture id -> file in img/ (ids are used by data.js and saved nowhere, the files can change)
const FILE={'food:apple':'apple','food:banana':'banana','food:biscuit':'biscuit','food:milk':'milk','food:bread':'bread',
 'animal:cow':'cow','animal:dog':'dog','animal:cat':'cat','animal:duck':'duck','animal:sheep':'sheep','animal:mouse':'mouse',
 'doll:sleep':'doll-sleep','doll:awake':'doll-awake','doll:sleep2':'doll-sleep2','doll:awake2':'doll-awake2','sleeper:bear':'bear','sleeper:cat':'cat',
 'monkey:doc':'doctor','monkey:mom':'mama','monkey:sit':'monkey','dough:roll':'dough-roll','dough:cut':'dough-cut','dough:squeeze':'dough-squeeze','dough:pat':'dough-pat',
 'part:eyes':'eyes','part:nose':'nose','part:mouth':'mouth','part:ears':'ears','part:hair':'hair',
 'mess:cake':'cake','mess:egg':'egg-broken','mess:flour':'flour','mess:milk':'milk-spill','mess:mouse':'mouse','mess:wipe':'wipe','mess:clean':'table-clean','mess:messy':'table-messy','mess:bye':'bye','mess:basket':'tidy',
 'tower:up':'tower-up','tower:down':'tower-down','tower:under-cat':'cat-under','tower:on-cat':'cat-on',
 'veh:car':'car','veh:plane':'plane','veh:truck':'truck','veh:train':'train','veh:firetruck':'firetruck',
 'body:knee':'knee','body:nose':'nose','body:ear':'ear','body:toes':'toes','body:bee':'bee','body:bird':'bird',
 'act:jump':'jump','act:run':'run','act:sleep':'doll-sleep','act:eat':'eat','act:clap':'clap','act:drink':'drink'};
// the living twin of a picture (assets/fun-things.js)
const LIVE={'animal:cow':'cow','animal:dog':'dog','animal:cat':'cat','animal:duck':'duck','animal:sheep':'sheep','veh:car':'car','veh:plane':'plane','veh:truck':'truck','veh:train':'train','veh:firetruck':'fire','body:bird':'bird'};
// Five little monkeys: n monkeys jumping on the bed, each in its own time
const monkeys=n=>`<div class="b-monkeys">${img('bed','bed')}${Array.from({length:n},(_,i)=>`<span class="m" style="--x:${n===1?50:14+i*72/(n-1)}%;--d:${-i*.23}s">${img('monkey')}</span>`).join('')}</div>`;
const pic=id=>id.startsWith('monkeys:')?monkeys(+id.split(':')[1]):FILE[id]?img(FILE[id]):'';
const PARTS=['hair','ears','eyes','nose','mouth'];
// Station icons (24px line icons)
const ICON={snack:'<path d="M4 12h16M6 12a6 6 0 0 0 12 0"/><path d="M12 6v3"/>',bath:'<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/>',sleep:'<path d="M20 15A8 8 0 1 1 9 4a6 6 0 0 0 11 11z"/>',song:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 dough:'<ellipse cx="12" cy="15" rx="8" ry="4"/><path d="M6 9h12"/>',paint:'<path d="M14 4l6 6-9 9H5v-6z"/>',story:'<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7"/><path d="M20 5v12h-7"/>',clean:'<path d="M5 19h14M7 15h10l-2-7H9z"/>',
 tower:'<rect x="8" y="15" width="8" height="5"/><rect x="8" y="9" width="8" height="5"/><rect x="8" y="3" width="8" height="5"/>',car:'<path d="M3 15l2-5h14l2 5v3H3z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',walk:'<circle cx="12" cy="4" r="2"/><path d="M12 7v6l-3 7M12 13l3 7M8 10h8"/>',act:'<circle cx="12" cy="5" r="2"/><path d="M5 9l7 2 7-2M12 11v5l-4 5M12 16l4 5"/>',
 coach:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20a5 5 0 0 1 10 0M14 20a3 3 0 0 1 6 0"/>'};
const icon=(n,c='icon')=>!ICON[n]?'':`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]||''}</svg>`;
const HERO={routines:()=>img('bear'),mess:()=>img('table-messy'),move:()=>img('jump')};
// what stands behind an outdoor room
const FAR=`<div class="b-far">${img('house')}${img('tree')}</div>`;
window.PLAY_ART={pic,FAR,img,icon,HERO,LIVE,PARTS};
})();
