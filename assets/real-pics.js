/* The therapist's own picture cards (images/cards/, from كلمة and جملة) in place of a lesson's drawings.
   REAL_IMG(name,w,h,x,y): the card as part of an SVG picture, whole, never cropped.
   REAL_PICS(table,{id:card},w,h): puts cards into a lesson's table of drawings. An entry that takes a colour keeps its drawing
   when a colour is asked for (a card has only its own colours). Load before art.js. Covers (scripts/cover.cjs) stay drawn. */
(()=>{
const IMG=(f,w=80,h=w,x=0,y=0)=>`<image href="../../images/cards/${f}.webp" x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" preserveAspectRatio="xMidYMid meet"/>`;
window.REAL_IMG=IMG;
window.REAL_PICS=(table,map,w=80,h=w)=>{for(const[id,f]of Object.entries(map)){const was=table[id];if(was===undefined){console.warn('no drawing',id);continue;}const im=IMG(f,w,h);table[id]=typeof was==='function'?(...a)=>a[0]?was(...a):im:im;}};
})();
