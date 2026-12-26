'use strict';
/* A lesson's song as a bar of pictures. Load after the lesson's song.js (the words, cards and times) and before game.js.
   One sung line is on the screen at a time, pictures only, no written words: an animal sings and jumps from card to card, and
   every card moves with its own word. Everything is worked out from the time of the sound, so no picture runs ahead of the voice.
   - On the lesson's map it adds the song's picture beside the lesson's picture. It opens a whole-screen player: play, the line before,
     the line after, and «دورك»: the child's words are left out of the sound (sounds/sy/song-turn.m4a) and the child's own animal
     comes to sing them. Touching the bar sings only that line. The song is not scored.
   - AURAL_SONG_BAR.verse(stage,tap): one line at a time inside a station (lesson 7): show(i) and follow(audio).
   The songs are sung in Arabic only, so they do not appear in English. Cards: images/cards/NAME.webp ('ps/x' = lessons/play-sounds/img/). */
(()=>{
const SONG=window.AURAL_SONG,I=window.AURAL_I18N;if(!SONG||!I||I.lang==='en')return;
const t=I.t,$=id=>document.getElementById(id);
const el=(cls,html='',tag='div')=>{const e=document.createElement(tag);if(cls)e.className=cls;e.innerHTML=html;return e;};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const part=(now,from,length)=>clamp((now-from)/length);                // how much of a move is done, 0 to 1
const out=u=>1-(1-u)**3,inOut=u=>u<.5?4*u*u*u:1-(-2*u+2)**3/2,hump=u=>u>0&&u<1?Math.sin(Math.PI*u):0;
const CALM=matchMedia('(prefers-reduced-motion:reduce)');
const ICON={play:'<path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z" fill="currentColor"/>',
 pause:'<rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/>',
 again:'<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>',next:'<path d="M15 5l-7 7 7 7"/>',prev:'<path d="M9 5l7 7-7 7"/>',
 back:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- the pictures ---------- */
const src=k=>k.startsWith('ps/')?`../play-sounds/img/${k.slice(3)}.webp`:`../../images/${k.startsWith('song/')?'':'cards/'}${k}.webp`;
const NO='<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="80" fill="#e5484d" stroke="#2b2f3a" stroke-width="5"/><path d="M68 68l64 64M132 68l-64 64" stroke="#fff" stroke-width="22" stroke-linecap="round"/></svg>';
const img=(k,cls='')=>k==='no'?NO:`<img${cls?` class="${cls}"`:''} src="${src(k)}" alt="" draggable="false">`;
const marks=d=>`<svg class="b" viewBox="0 0 100 100" fill="none" stroke="#2f8fb8" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Pictures with a part that moves (a = the picture or its first part, b = the second part or the marks around it, c = a third part).
const LIVE={
 turn:k=>img(k,'a')+marks('<path d="M17.5 17.5A46 46 0 0 1 60 5.1M52.5 .8l8 4.2-5.2 7.2"/><path d="M82.5 82.5A46 46 0 0 1 40 94.9M47.5 99.2l-8-4.2 5.2-7.2"/>'),
 wipe:()=>img('song/windscreen')+img('song/wiper-left','a')+img('song/wiper-right','b'),
 open:k=>img('song/bus-doorway')+`<span class="sb-hole">${img(k,'a')}${img(k,'b')}</span>`,
 say:k=>img(k,'a')+marks('<path d="M15.5 36a24 24 0 0 0 0 28M7.5 29a37 37 0 0 0 0 42M84.5 36a24 24 0 0 1 0 28M92.5 29a37 37 0 0 1 0 42"/>'),
 rise:k=>img(k,'a')+marks('<path d="M89 40V9M79 19 89 8l10 11"/>'),
 steam:k=>img(k,'a')+marks('<path d="M32 24c-5-5 5-9 0-15M50 21c-5-5 5-9 0-15M68 24c-5-5 5-9 0-15"/>'),
 stomp:k=>img(k,'a')+marks('<path d="M8 82 2 76M20 91l-5 7M80 91l5 7M92 82l6-6"/>'),
 hard:k=>img(k,'a')+marks('<path d="M26 17l-7-9M50 12V1M74 17l7-9"/>'),
 throw:()=>img('song/throw-boy','a')+img('song/throw-lines','c')+img('song/throw-ball','b'),
 catch:()=>img('song/catch-boy','a')+img('song/catch-lines','c')+img('song/catch-ball','b'),
 blow:()=>img('song/puff-boy','a')+img('song/puff-air','b'),
 twinkle:()=>img('song/wand','a')+img('song/wand-stars','b'),
 fire:k=>img(k,'a')+img('song/flame','b'),
 swap:k=>k.split('>').map((q,i)=>img(q,'ab'[i])).join(''),
 wear:k=>k.split('+').map((q,i)=>img(q,'ab'[i])).join(''),
 carry:k=>{const[box,...in_]=k.split('+'),cart=box==='trolley',load=in_.map((q,i)=>`<img class="in" style="${cart?'left:33%;top:16%;width:42%;height:42%':`left:${17+i*21}%;top:${32-(i%2)*2}%;width:31%;height:31%`}" src="${src(q)}" alt="" draggable="false">`).join('');return cart?load+img(box):img(box)+load;}};
LIVE.close=LIVE.open;
function picture(card){
 const[names,act='pop']=card.split(':'),n=names.split('+').length,live=LIVE[act];
 return{act,html:`<span class="sb-pic sb-${act}${!live&&n>1?' n'+n:''}">${live?live(names):names.split('+').map((k,i)=>img(k,'abc'[i])).join('')}</span>`};
}

/* ---------- how a card moves while its word is sung ---------- */
// H = every moment of this card in the song {t: start, d: length, k: which one, fx: a sound of the music}
const move=(e,s)=>{if(e._s!==s){e._s=s;e.style.transform=s;}},fade=(e,o)=>{o=o.toFixed(2);if(e._o!==o){e._o=o;e.style.opacity=o;}};
const wave=(now,H,d,f)=>{let v=0;for(const h of H){const u=(now-h.t)/d;if(u>0&&u<1)v=f(u,now-h.t);}return v;};
const swing=n=>u=>Math.sin(2*Math.PI*n*u)*(1-u),jitter=hz=>(u,s)=>Math.sin(2*Math.PI*hz*s)*(1-u);
const begun=(now,H)=>H.length&&now>=H[0].t;
const f2=x=>x.toFixed(2),pct=(x,y)=>`translate(${f2(x)}%,${f2(y)}%)`;
const ACT={
 pop:(c,n,H)=>move(c.pic,`scale(${f2(1+.09*wave(n,H,.34,hump))})`),
 hop:(c,n,H)=>move(c.pic,pct(0,-9*wave(n,H,.4,hump))),
 beat:(c,n,H)=>move(c.pic,`scale(${f2(1+.1*wave(n,H,.6,u=>Math.abs(Math.sin(2*Math.PI*u))*(1-u*.4)))})`),
 nom:(c,n,H)=>move(c.pic,`scale(${f2(1+.09*wave(n,H,.34,hump))}) rotate(${f2(4*wave(n,H,.34,u=>Math.sin(2*Math.PI*u)))}deg)`),
 shake:(c,n,H)=>move(c.pic,`rotate(${f2(8*wave(n,H,.46,swing(2)))}deg)`),
 tilt:(c,n,H)=>move(c.pic,`rotate(${f2(7*wave(n,H,.6,u=>Math.sin(2*Math.PI*u)))}deg)`),
 ding:(c,n,H)=>move(c.pic,`rotate(${f2(5*wave(n,H,.6,swing(2)))}deg)`),
 ring:(c,n,H)=>move(c.pic,`rotate(${f2(17*wave(n,H,.56,swing(2)))}deg)`),
 rock:(c,n,H)=>move(c.pic,`rotate(${f2(5*wave(n,H,1.1,swing(1.5)))}deg)`),
 shiver:(c,n,H)=>move(c.pic,pct(2.2*wave(n,H,.5,jitter(13)),0)),
 giggle:(c,n,H)=>move(c.pic,pct(0,2.6*wave(n,H,.5,jitter(9)))),
 cry:(c,n,H)=>move(c.pic,`rotate(${f2(5*wave(n,H,.42,(u,s)=>Math.sin(16*Math.PI*s)*(1-u*.6)))}deg)`),
 droop:(c,n,H)=>{const v=wave(n,H,.7,hump);move(c.pic,`${pct(0,4*v)} rotate(${f2(-4*v)}deg) scale(1,${f2(1-.05*v)})`);},
 puff:(c,n,H)=>{const v=wave(n,H,.7,hump);move(c.pic,`${pct(-4*v,0)} scale(${f2(1+.1*v)})`);},
 stir:(c,n,H)=>{let x=0,y=0,r=0;for(const h of H){const u=(n-h.t)/.5;if(u>0&&u<1){const a=2*Math.PI*u,q=Math.min(1,u*5,(1-u)*5);x=6*Math.sin(a)*q;y=-3.5*Math.cos(a)*q;r=7*Math.sin(a)*q;}}move(c.pic,`${pct(x,y)} rotate(${f2(r)}deg)`);},
 rub:(c,n,H)=>move(c.pic,pct(5*wave(n,H,.55,u=>Math.sin(4*Math.PI*u)*(1-u*.4)),0)),
 chop:(c,n,H)=>{let y=0,r=0;for(const h of H){const u=(n-h.t+.09)/.24;if(u>0&&u<1){y=-9*hump(Math.min(1,u*1.25));r=-5*hump(u);}}move(c.pic,`${pct(0,y)} rotate(${f2(r)}deg)`);},
 fall:(c,n,H)=>{let y=0,r=0,q=0;if(H.length){const h=H[0],up=part(n,h.t-.3,.26);if(n<h.t){y=-15*inOut(up);r=-7*inOut(up);}else{const u=part(n,h.t,.24);y=-15*(1-u*u);r=-7*(1-u);q=.1*hump(part(n,h.t+.22,.2));}}move(c.pic,`${pct(0,y)} rotate(${f2(r)}deg) scale(${f2(1+q*.6)},${f2(1-q)})`);},
 breathe:(c,n,H)=>{let v=0;for(const h of H)v=Math.max(v,hump(part(n,h.t,Math.max(.7,h.d))));move(c.pic,`scale(${f2(1+.05*v)},${f2(1+.1*v)})`);},
 drive:(c,n,H)=>{const v=wave(n,H,.75,hump);move(c.pic,pct(-6*v,wave(n,H,.75,(u,s)=>-1.6*Math.abs(Math.sin(5*Math.PI*u)))));},
 fly:(c,n,H)=>{const v=wave(n,H,.85,hump);move(c.pic,`${pct(-5*v,-8*v)} rotate(${f2(5*v)}deg)`);},
 float:(c,n,H)=>move(c.pic,`${pct(3*wave(n,H,1.1,u=>Math.sin(2*Math.PI*u)),-8*wave(n,H,1.1,hump))}`),
 swim:(c,n,H)=>move(c.pic,pct(4*wave(n,H,1.2,swing(1.5)),-5*wave(n,H,1.2,u=>Math.abs(Math.sin(2*Math.PI*u))*(1-u)))),
 bounce:(c,n,H)=>{const v=wave(n,H,.4,hump),q=.12*wave(n,H.map(h=>({...h,t:h.t+.36})),.2,hump);move(c.pic,`${pct(0,-15*v)} scale(${f2(1+q*.7)},${f2(1-q)})`);},
 run:(c,n,H)=>move(c.pic,`${pct(-5*wave(n,H,.6,hump),-4*wave(n,H,.6,u=>Math.abs(Math.sin(3*Math.PI*u))))} rotate(${f2(3*wave(n,H,.6,u=>Math.sin(4*Math.PI*u)))}deg)`),
 gallop:(c,n,H)=>move(c.pic,`${pct(-4*wave(n,H,.5,hump),-9*wave(n,H,.5,hump))} rotate(${f2(7*wave(n,H,.5,u=>Math.sin(2*Math.PI*u)))}deg)`),
 kick:(c,n,H)=>move(c.pic,`${pct(-3*wave(n,H,.36,hump),0)} rotate(${f2(9*wave(n,H,.36,hump))}deg)`),
 // the ball waits in the hand and flies off on the word; the next picture catches it on its own word and keeps it
 throw:(c,n,H)=>{const h=H[0],v=h?out(part(n,h.t,.42)):1,q=1-v,to=pct(23*q,4*q-5*hump(v));move(c.a,`rotate(${f2(4*q-(h?3*hump(part(n,h.t+.04,.5)):0))}deg)`);move(c.b,to);move(c.c,to);fade(c.c,clamp((v-.5)*3));},
 catch:(c,n,H)=>{const h=H[0],u=h?part(n,h.t-.06,.34)**1.3:0,q=h?2.2*hump(part(n,h.t+.26,.24)):0,to=h?pct(4-15.7*u,-9+30.5*u+q):pct(0,0);move(c.a,pct(0,q));move(c.b,to);move(c.c,to);fade(c.c,1-clamp((u-.55)*3));},
 // the air streams out of the mouth for as long as the word is sung
 blow:(c,n,H)=>{let v=0,q=0;for(const h of H){v=Math.max(v,out(part(n,h.t,.26))*(1-.5*part(n,h.e+.1,.4)));q=Math.max(q,hump(part(n,h.t-.32,.34)));}const w=v*(1+.05*Math.sin(26*n));move(c.a,`${pct(1.4*v,0)} rotate(${f2(2.4*v-1.8*q)}deg)`);move(c.b,H.length?`${pct(3*v,.4*v)} scale(${f2(.6+.46*w)},${f2(.75+.3*w)})`:'scale(1)');fade(c.b,H.length?.3+.7*v:1);},
 bite:(c,n,H)=>{const v=wave(n,H,.34,hump);move(c.pic,`${pct(-3*v,0)} scale(${f2(1+.13*v)}) rotate(${f2(-6*v)}deg)`);},
 look:(c,n,H)=>move(c.pic,pct(5*wave(n,H,.7,u=>Math.sin(2*Math.PI*u)),0)),
 sniff:(c,n,H)=>move(c.pic,`scale(${f2(1+.08*wave(n,H,.6,u=>Math.abs(Math.sin(2*Math.PI*u))))})`),
 splash:(c,n,H)=>{const v=wave(n,H,.34,hump);move(c.pic,`${pct(0,-3*v)} scale(${f2(1+.07*v)},${f2(1+.13*v)})`);},
 flicker:(c,n,H)=>move(c.pic,`scale(${f2(1+.04*wave(n,H,.8,jitter(5)))},${f2(1+.09*wave(n,H,.8,(u,s)=>Math.abs(Math.sin(12*Math.PI*s))*(1-u)))})`),
 pair:(c,n,H)=>{const u=H.length?out(part(n,H[0].t,.32)):1,x=9*(1-u),y=-7*wave(n,H,.4,hump);move(c.a,pct(x,y));move(c.b,`${pct(-x,y)} scaleX(-1)`);},
 // the whole card goes up or down, the singer with it
 up:(c,n,H)=>{c.lift=-.13*wave(n,H,.6,hump);},down:(c,n,H)=>{c.lift=.13*wave(n,H,.6,hump);},
 // the thing grows at every word
 grow:(c,n,H)=>{let s=1;if(H.length){s=.62;H.forEach((h,i)=>{if(n>=h.t)s=.62+.38*(i+out(part(n,h.t,.3)))/H.length;});}move(c.pic,`scale(${f2(s)})`);},
 turn:(c,n,H)=>{let r=0;for(const h of H)r+=(h.fx?720:360)*inOut(part(n,h.t,h.fx?h.d:Math.min(.58,h.d+.1)));const s=`rotate(${(r%360).toFixed(1)}deg)`;move(c.a,s+' scale(.8)');move(c.b,s);},
 wipe:(c,n,H)=>{let v=0;for(const h of H)if(n>=h.t){const u=inOut(part(n,h.t,h.fx?.46:.34));v=h.k%2?1-u:u;}move(c.a,`rotate(${f2(-46*v)}deg)`);move(c.b,`rotate(${f2(46*v)}deg)`);},
 // a door gets ready just before its word, then opens (or shuts) on the word
 door:(c,n,H,rest)=>{let o=rest;for(const h of H)if(n>=h.t-.3)o=n<h.t?rest+(1-2*rest)*inOut(part(n,h.t-.3,.24)):(1-rest)+(2*rest-1)*out(part(n,h.t,.34));move(c.a,pct(-20.5*o,0));move(c.b,pct(20.5*o,0));},
 open:(c,n,H)=>ACT.door(c,n,H,1),close:(c,n,H)=>ACT.door(c,n,H,0),
 // the picture makes its sound: the lines beside it swell
 say:(c,n,H)=>{const v=wave(n,H,.34,hump),g=Math.max(0,...H.filter(h=>h.d>.5).map(h=>hump(part(n,h.t,h.d)))),q=Math.max(v,g);move(c.a,`scale(${f2(.72*(1+.12*q))})`);move(c.b,`scale(${f2(1+.04*q)})`);fade(c.b,H.length?.3+.7*q:.75);},
 rise:(c,n,H)=>{const v=wave(n,H,.5,hump);move(c.a,`${pct(-7,4-15*v)} scale(.84)`);move(c.b,pct(0,-6*v));fade(c.b,H.length?.4+.6*v:1);},
 steam:(c,n,H)=>{const v=wave(n,H,.42,hump),u=wave(n,H,.42,x=>x);move(c.a,`${pct(0,9)} scale(${f2(.84+.04*v)})`);move(c.b,pct(0,-4*u));fade(c.b,H.length?.4+.6*v:.9);},
 stomp:(c,n,H)=>{let y=0,m=0;for(const h of H){if(n>=h.t-.2&&n<h.t+.07)y=-15*(n<h.t?hump(part(n,h.t-.2,.4)):1-part(n,h.t,.07));if(n>=h.t+.03&&n<h.t+.3)m=1-part(n,h.t+.06,.24);}move(c.a,`${pct(0,y)} scale(.86)`);move(c.b,`scale(${f2(1+.05*m)})`);fade(c.b,H.length?m:.8);},
 hard:(c,n,H)=>{const m=wave(n,H,.36,u=>1-u);move(c.a,`${pct(0,8)} scale(.84)`);move(c.b,`scale(${f2(1+.06*m)})`);fade(c.b,H.length?m:.8);},
 // the wand waves, its stars light up around its own star
 twinkle:(c,n,H)=>{const v=wave(n,H,.6,hump),r=`rotate(${f2(-5*v)}deg)`;move(c.a,r);move(c.b,`${r} translate(41.3%,-61.6%) scale(${f2(H.length?.78+.34*v:1)}) translate(-41.3%,61.6%)`);fade(c.b,H.length?.35+.65*v:1);},
 fire:(c,n,H)=>{let v=H.length?0:.9;for(const h of H)if(n>=h.t)v=out(part(n,h.t,.4))*(1-.9*part(n,h.e+.2,.35))*(1+.07*Math.sin(24*n));move(c.a,`${pct(9,5)} scale(.86) rotate(${f2(begun(n,H)&&v>.2?-4:0)}deg)`);move(c.b,`${pct(3,-49)} rotate(-104deg) scale(${f2(.4*v)},${f2(.6*v)})`);fade(c.b,clamp(v*3));},
 swap:(c,n,H)=>{const on=!H.length||begun(n,H),u=H.length?part(n,H[0].t,.24):1;fade(c.a,on?0:1);fade(c.b,on?1:0);move(c.b,`scale(${f2(.86+.14*out(u)+.08*hump(u))})`);},
 wear:(c,n,H)=>{const u=H.length?part(n,H[0].t-.12,.3):1,drop=1-u*u;fade(c.b,H.length?clamp(u*5):1);move(c.a,`${pct(0,13)} scale(.74)`);move(c.b,`${pct(-7.4,-21.8-26*drop+3*hump(part(n,(H[0]?.t??1e9)+.18,.2)))} scale(.74)`);},
 carry:(c,n,H)=>move(c.pic,`rotate(${f2(4*wave(n,H,.5,u=>Math.sin(2*Math.PI*u)))}deg)`)};
const STAY=new Set(['swap']); // with less motion asked for, only these still change (the egg breaks, the table is clean)

/* ---------- the singers: four animals, and the child's own animal from the accounts window ---------- */
const INK='#26323a',S=`stroke="${INK}" stroke-width="2" stroke-linejoin="round"`,smile=(y,w)=>`<path d="M${32-w} ${y}q${w} ${w} ${w*2} 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
const eyes=(y=34,dx=8)=>[32-dx,32+dx].map(x=>`<circle cx="${x}" cy="${y}" r="3" fill="${INK}"/><circle cx="${x+1}" cy="${y-1}" r="1" fill="#fff"/>`).join('');
const face=(fill,r=20,cy=36)=>`<circle cx="32" cy="${cy}" r="${r}" fill="${fill}" ${S}/>`;
const HEAD={ // the same drawn heads as in the accounts window
 panda:`<circle cx="15" cy="19" r="7" fill="${INK}"/><circle cx="49" cy="19" r="7" fill="${INK}"/>${face('#fff')}<ellipse cx="23" cy="34" rx="6" ry="7.5" fill="${INK}" transform="rotate(25 23 34)"/><ellipse cx="41" cy="34" rx="6" ry="7.5" fill="${INK}" transform="rotate(-25 41 34)"/><circle cx="24" cy="34" r="2" fill="#fff"/><circle cx="40" cy="34" r="2" fill="#fff"/><ellipse cx="32" cy="42" rx="3.5" ry="2.5" fill="${INK}"/>${smile(46,3)}`,
 fox:`<path d="M12 30 14 9l14 12z" fill="#f08a3c" ${S}/><path d="M52 30 50 9 36 21z" fill="#f08a3c" ${S}/><path d="M12 30c0-12 9-18 20-18s20 6 20 18c0 12-10 22-20 24-10-2-20-12-20-24z" fill="#f08a3c" ${S}/><path d="M14 36c6 0 12 4 18 16 6-12 12-16 18-16-2 9-9 16-18 18-9-2-16-9-18-18z" fill="#fff"/>${eyes(33)}<ellipse cx="32" cy="46" rx="3" ry="2.2" fill="${INK}"/>`,
 bear:`<circle cx="16" cy="20" r="7" fill="#a1785c" ${S}/><circle cx="48" cy="20" r="7" fill="#a1785c" ${S}/><circle cx="16" cy="20" r="3" fill="#d7b899"/><circle cx="48" cy="20" r="3" fill="#d7b899"/>${face('#a1785c')}${eyes(33)}<ellipse cx="32" cy="43" rx="9" ry="7" fill="#d7b899"/><ellipse cx="32" cy="40" rx="3.5" ry="2.5" fill="${INK}"/>${smile(45,3)}`,
 frog:`<circle cx="21" cy="21" r="8" fill="#7cc36b" ${S}/><circle cx="43" cy="21" r="8" fill="#7cc36b" ${S}/><ellipse cx="32" cy="38" rx="22" ry="17" fill="#7cc36b" ${S}/><circle cx="21" cy="21" r="4.5" fill="#fff"/><circle cx="43" cy="21" r="4.5" fill="#fff"/><circle cx="21" cy="21" r="2.5" fill="${INK}"/><circle cx="43" cy="21" r="2.5" fill="${INK}"/><circle cx="18" cy="38" r="3.5" fill="#f28b8b" opacity=".55"/><circle cx="46" cy="38" r="3.5" fill="#f28b8b" opacity=".55"/><path d="M18 40q14 10 28 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
 koala:`<circle cx="13" cy="26" r="10" fill="#a9b4bd" ${S}/><circle cx="51" cy="26" r="10" fill="#a9b4bd" ${S}/><circle cx="13" cy="26" r="5" fill="#f2c7cf"/><circle cx="51" cy="26" r="5" fill="#f2c7cf"/>${face('#a9b4bd',19)}${eyes(32,9)}<ellipse cx="32" cy="40" rx="5" ry="7" fill="#4b5560"/>`};
// the middle of the mouth and its size, for every head a child can have
const MOUTH={cat:[32,46,4],dog:[32,47.5,4],bear:[32,47,4.3],bunny:[32,47.5,4.4],fox:[32,52.5,3.8],lion:[32,46,4],panda:[32,47.5,4.2],koala:[32,50.5,3.8],owl:[32,48.5,4.2],frog:[32,44,7],turtle:[32,48,4.6],
 cow:[32,50.8,3.6],monkey:[32,46,4.8],elephant:[24.5,46,3.8],penguin:[32,46.8,4],chick:[32,46.8,4.2],mouse:[32,51.5,3],tiger:[32,48,4],giraffe:[32,50.5,4],sheep:[32,48.5,4],hedgehog:[32,50.5,3],octopus:[32,41,4.6],
 dino:[32,48,5.4],monster:[32,46.5,5],unicorn:[32,46.5,4.4]};
const SINGER={cloe:'panda',fola:'fox',gero:'bear',rami:'frog'};
// the child's animal; a singer with the same animal becomes a koala, so the child knows who is who
let mine=null;
function childHead(){
 if(mine)return mine;const kid=window.AURAL_STORE?.current(),e=kid&&window.SuiteAccounts?.avatarFor(kid),name=e?.dataset.avatar?.split(' ')[0];
 return mine=e&&MOUTH[name]?{name,svg:e.querySelector('svg').innerHTML}:{name:'koala',svg:HEAD.koala};
}
function head(who){
 const me=childHead(),kid=who==='kid',name=kid?me.name:SINGER[who]===me.name?'koala':SINGER[who],[x,y,r]=MOUTH[name];
 const e=el('sb-head'+(kid?' sb-kid':''),`<svg viewBox="0 2 64 60" aria-hidden="true">${kid?me.svg:HEAD[name]}<g class="sb-mouth" style="transform-origin:${x}px ${y}px"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.95}" fill="#7a2636" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${x}" cy="${y+r*.45}" rx="${r*.55}" ry="${r*.35}" fill="#f0838c"/></g></svg>`,'span');
 e.mouth=e.querySelector('.sb-mouth');return e;
}
const sing=(e,v)=>{const k=v<.08?0:.35+.65*v;if(e._m!==k){e._m=k;e.mouth.style.transform=`scale(${k?.75+.25*v:0},${k})`;}};
// how wide the mouth is open now: it opens again on every syllable
const voice=(W,now)=>{let v=0;for(const w of W)for(const q of w.s)v=Math.max(v,hump((now-q+.07)/.2));return v;};

/* ---------- the lines: words, cards and when one bar gives its place to the next ---------- */
const LINES=SONG.lines.map((l,i)=>{
 const words=l.sung.map(([card,b,e,who,ask,...s])=>({card,t:b,e,who:l.who[who],ask:!!ask,s})),music=(l.music||[]).map(([card,b,d])=>({card,t:b,d,e:b+d,fx:1}));
 const end=words.at(-1).e;
 return{i,say:l.say,who:l.who,cards:l.cards,from:l.from??0,words,music,start:words[0].t,stop:Math.max(end,...music.map(m=>m.e)),ask:words.filter(w=>w.ask),
  hits:l.cards.map((_,c)=>[...words.filter(w=>w.card===c).map(w=>({t:w.t,d:w.e-w.t,e:w.e,ask:w.ask})),...music.filter(m=>m.card===c)].map((h,k)=>({...h,k})))};
});
LINES.forEach((l,i)=>{const free=i?LINES[i-1].stop+.05:0;l.in=i?Math.max(free,l.start-.95):-9;l.inD=i?clamp(l.start-.08-l.in,.3,.6):0;});

/* ---------- the bars on the screen ---------- */
// modes: song = the whole song, turn = the child sings some words, line = one line only
function bars(area,tap){
 const st={mode:'song',cur:0,base:0,t:0,on:false};let slide=null,W=0,H=0;area.replaceChildren();
 const B=LINES.map(l=>{
  const e=el('sb-bar','','button');e.type='button';e.setAttribute('aria-label',l.say);e.onclick=()=>tap(l.i);
  const cards=l.cards.map((c,k)=>{const p=picture(c),x=el('sb-card',p.html,'span');e.append(x);return{e:x,act:p.act,pic:x.querySelector('.sb-pic'),a:x.querySelector('.a'),b:x.querySelector('.b'),c:x.querySelector('.c'),hits:l.hits[k]};});
  // four together stand side by side; one or two each sing their own words
  const all=l.who.length>2,heads=l.who.map((who,k)=>({e:head(who),k,all,words:all?l.words:l.words.filter(w=>w.who===who)}));heads.push({e:head('kid'),kid:true,k:0,words:l.ask});
  for(const h of heads){e.append(h.e);
   const own=q=>q.map(w=>({t:w.t,a:w.t,e:w.e,card:w.card})),music=h.k===0&&!h.kid?own(l.music):[]; // the first singer also follows the sounds of the music
   if(h.kid){h.song=[];h.turn=own(h.words);continue;}
   h.song=[...own(h.words),...music];h.sung=h.words.filter(w=>!w.ask);h.turn=h.sung.length?[...own(h.sung),...music]:[];
   // «your turn»: the singer makes room for the child when the child's words begin
   const c0=l.ask[0]?.t??1e9,n=h.turn.findIndex(w=>w.t>c0);if(n>0)h.turn[n].a=Math.min(h.turn[n].t,c0);}
  area.append(e);return{l,i:l.i,e,cards,heads};});
 // One row when it fits; on a tall narrow screen the bar has two rows, so the pictures stay big.
 function size(){
  const r=area.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;const g=clamp(W*.014,8,16),pad=clamp(W*.016,9,18);
  for(const b of B){const n=b.cards.length;let best=null;
   for(let rows=1;rows<=Math.min(2,Math.max(1,n-1));rows++){const cols=Math.ceil(n/rows),fits=s=>{const hs=clamp(s*.5,44,118);return rows*s+(rows-1)*hs*.78+2*pad+hs*.88+s*.3<=H*.96-6;};
    let s=Math.min(270,(W-2*pad-(cols-1)*g)/cols);while(s>40&&!fits(s))s-=1;const v=s*(rows>1?.74:1);if(!best||v>best.v)best={v,s:Math.floor(s),rows,cols};}
   const{s,rows,cols}=best,hs=clamp(s*.5,44,118),gap=hs*.78,bw=cols*s+(cols-1)*g+2*pad,bh=rows*s+(rows-1)*gap+2*pad,room=hs*.88+s*.3;b.s=s;
   b.x=(W-bw)/2;b.y=Math.max(Math.min(room,H-bh-4),(H-bh-hs*.88)/2+hs*.88);b.e.style.cssText=`width:${bw}px;height:${bh}px;--s:${s}px`;
   b.cards.forEach((c,k)=>{const row=Math.floor(k/cols),inRow=row===rows-1?n-cols*(rows-1):cols,col=k-row*cols,w=inRow*s+(inRow-1)*g;c.x=bw-(bw-w)/2-s/2-col*(s+g);c.y=pad+row*(s+gap);c.e.style.cssText=`width:${s}px;height:${s}px;left:${c.x-s/2}px;top:${c.y}px`;});
   for(const h of b.heads){h.size=hs*(h.all?.78:1);h.e.style.width=h.e.style.height=h.size+'px';h.dx=h.all?(1.5-h.k)*h.size*.72:0;}}
  draw(st.t);
 }
 const outro=now=>{const l=LINES.at(-1),a=l.stop+.5;if(st.mode==='line'||now<a||now>SONG.sec-.8)return 0;const u=((now-l.start)/SONG.beat)%1;return Math.min(1,(now-a)*2)*4*u*(1-u);};
 function drawBar(b,now,on){
  const turn=st.mode==='turn',{l,s}=b;
  for(const c of b.cards){
   let hit=null;if(on)for(const h of c.hits)if(now>=h.t-.02&&now<h.e+.1)hit=h;c.e.classList.toggle('sb-lit',!!hit);c.e.classList.toggle('sb-ask',!!hit&&turn&&!!hit.ask);
   if(CALM.matches&&!STAY.has(c.act))ACT[c.act](c,-9,[]);else ACT[c.act](c,on?now:-9,on?c.hits:[]);
   if(CALM.matches){c.lift=0;continue;}
   move(c.e,hit?`translateY(${((hump(part(now,hit.t,.2))*.035+(c.lift||0))*s).toFixed(1)}px) scale(${(1+.05*Math.min(part(now,hit.t-.02,.12),1-part(now,hit.e-.02,.12))).toFixed(3)})`:'');
  }
  for(const h of b.heads){
   const Q=!on?(h.kid?[]:h.song):turn?h.turn:h.song,n=on?now:-9;if(!Q.length){h.e.style.opacity=0;continue;}
   const at=w=>({x:b.cards[w.card].x+h.dx,y:b.cards[w.card].y+h.size*.13});
   let k=-1;Q.forEach((w,q)=>{if(n>=w.a)k=q;});const here=Q[Math.max(0,k)],next=k<0?Q[0]:Q[k+1];
   let{x,y}=at(here),j=0,squash=0,lean=0,seen=1,flying=false;
   if(h.kid){ // the child's animal drops in just before the child's words and leaves after them
    seen=k<0?part(n,Q[0].a-.42,.2):1-part(n,Q.at(-1).e+.5,.24);
    if(k<0){const u=part(n,Q[0].a-.42,.42);j=(1-u*u)*h.size*1.25;}else if(k===Q.length-1)j=out(part(n,Q[k].e+.45,.3))*h.size*.9;}
   if(next&&!(h.kid&&k<0)){ // on the way to the next card
    const gap=k<0?9:next.a-here.a,d=Math.min(.44,gap*.86),u=(n-(next.a-d))/d;
    if(u>0){const to=at(next),far=Math.hypot(to.x-x,to.y-y)/s,v=clamp(u);lean=clamp((x-to.x)/s,-1,1)*-8*Math.sin(Math.PI*v);x+=(to.x-x)*(.5-.5*Math.cos(Math.PI*v));y+=(to.y-y)*v;
     j=4*v*(1-v)*Math.min(s*.3,h.size*(.3+.22*Math.min(2,far))*Math.min(1,gap/.42));flying=true;}}
   if(!flying&&k>=0)squash=.15*hump(part(n,here.a,.22));
   if(on&&!h.kid&&!flying){const d=outro(now);if(d)j=d*h.size*(h.k%2?.3:.22);}
   if(CALM.matches){j=lean=squash=0;({x,y}=at(here));}
   h.e.style.opacity=seen;
   const ride=flying?0:hump(part(n,here.a,.2))*.03+(k>=0&&!CALM.matches&&b.cards[here.card].lift||0);
   h.e.style.transform=`translate(${(x-h.size/2).toFixed(1)}px,${(y-h.size-j+ride*s).toFixed(1)}px) rotate(${lean.toFixed(1)}deg) scale(${(1+squash*.8).toFixed(3)},${(1-squash).toFixed(3)})`;
   sing(h.e,on?voice(turn&&!h.kid?h.sung:h.kid&&!turn?[]:h.words,now):0);}
 }
 function mark(){for(const b of B){const me=b.i===st.cur;b.e.tabIndex=me?0:-1;b.e.setAttribute('aria-hidden',!me);}api.turned?.(st.cur);}
 function draw(now){
  st.t=now;let from=-1,u=1;
  if(st.on&&st.mode!=='line'){let i=st.base;for(const l of LINES)if(l.i>st.base&&now>=l.in)i=l.i;if(i!==st.cur){st.cur=i;mark();}const l=LINES[i];if(i>st.base&&now<l.in+l.inD){from=i-1;u=part(now,l.in,l.inD);}}
  if(slide){const v=part(performance.now(),slide.q,420);if(v>=1)slide=null;else if(from<0){from=slide.from;u=v;}}
  const e=out(u),dir=from<0?1:Math.sign(st.cur-from)||1;
  for(const b of B){const me=b.i===st.cur,old=b.i===from;b.e.style.visibility=me||old?'visible':'hidden';if(!me&&!old)continue;
   // right to left: the next line comes from the left, the old one leaves to the right
   const x=CALM.matches?0:me?-dir*(1-e)*W*.62:dir*e*W*.62;b.e.style.transform=`translate(${(b.x+x).toFixed(1)}px,${b.y.toFixed(1)}px)`;b.e.style.opacity=me?clamp(from<0?1:e*1.4):clamp(1-e*1.5);
   drawBar(b,now,st.on&&(me||now>b.l.start));}
 }
 const watch=new ResizeObserver(()=>area.isConnected?size():watch.disconnect());
 const api={st,size,draw,sliding:()=>!!slide,
  go(i){if(i!==st.cur){slide={from:st.cur,q:performance.now()};st.cur=i;}st.base=i;mark();},
  still(on){area.classList.toggle('sb-still',on);},
  set(o){Object.assign(st,o);}};
 watch.observe(area);size();mark();api.still(true);return api;
}

/* ---------- one clock ---------- */
// The browser tells the time of a sound in steps; between them we count on and correct gently. The time never goes back.
// fix: after fast taps Safari can land the sound in another part of the song; then the sound is brought back to the picture.
function clock(audio,fix){
 let est=0,last=0,tick=performance.now(),moving=false,fixed=tick;const seek=s=>{try{audio.currentTime=s;}catch{}};
 return{audio,seek,set(s){est=last=s;moving=false;fixed=tick=performance.now();},
  now(){const c=audio.currentTime,q=performance.now(),dt=Math.min(.1,(q-tick)/1000);tick=q;
   if(audio.paused){if(fix&&!audio.ended&&!audio.seeking&&q-fixed>700){fixed=q;audio.play().catch(()=>{});}return est;}
   if(fix&&Math.abs(c-est)>1.2){if(q-fixed>300){fixed=q;seek(est);last=est;moving=false;}return est;}
   if(!moving){if(c===last)return est;moving=true;last=c;return est=Math.max(est,c);}
   let e=est+dt*audio.playbackRate;if(c!==last){last=c;const d=c-e;e+=Math.abs(d)>.4?d:d*.2;}return est=Math.max(est,e);}};
}

/* ---------- inside a station: one line at a time, sung by the station's own sound ---------- */
function verse(stage,tap){
 const area=el('sb-area sb-verse');stage.replaceChildren(area);let raf=0,shown=false;const v=bars(area,tap);v.set({mode:'line'});
 const rest=()=>{v.set({on:false});v.still(true);v.draw(0);};
 const slideOn=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{v.draw(v.st.t);if(v.sliding())slideOn();});};
 return{show(i){cancelAnimationFrame(raf);v.set({on:false});v.still(true);if(shown)v.go(i);else v.set({cur:i,base:i});shown=true;v.go(i);v.draw(0);slideOn();},
  // the sound of this line has just been given to `audio`: sing with it until it stops or another sound takes its place
  follow(audio){cancelAnimationFrame(raf);const own=audio.src,l=LINES[v.st.cur],c=clock(audio,false),t0=performance.now();let going=false;c.set(0);v.set({on:true});v.still(false);
   const step=()=>{if(!area.isConnected)return;if(!audio.paused)going=true;const now=l.from+c.now();
    if(audio.src!==own||audio.ended||(going&&audio.paused)||performance.now()-t0>20000||now>l.stop+.6)return rest();
    v.draw(now);raf=requestAnimationFrame(step);};
   raf=requestAnimationFrame(step);}};
}

/* ---------- the whole-screen player ---------- */
let P=null; // made the first time it is opened
function player(){
 const box=el('screen sb-screen',`<div class="sb-top"><button class="icon-button" type="button" data-back aria-label="${t('back')}">${icon('back')}</button><div class="sb-steps" aria-hidden="true">${'<i></i>'.repeat(LINES.length)}</div><span class="sb-side"></span></div>
 <main class="sb-area"></main>
 <footer class="sb-dock"><div class="sb-keys"><button type="button" data-prev aria-label="${t('songPrev')}">${icon('prev')}</button><button type="button" data-play></button><button type="button" data-next aria-label="${t('songNext')}">${icon('next')}</button></div><button class="sb-yours" type="button" data-yours>${t('songTurn')}</button></footer>`,'section');
 box.id='song';box.hidden=true;box.setAttribute('aria-label',t('song'));document.body.append(box);
 const q=s=>box.querySelector(s),bPlay=q('[data-play]'),bPrev=q('[data-prev]'),bNext=q('[data-next]'),bYours=q('[data-yours]'),steps=[...q('.sb-steps').children],last=LINES.length-1;
 const v=bars(q('.sb-area'),i=>start('line',i)),st=v.st;Object.assign(st,{playing:false,ended:false,to:0});
 v.turned=i=>{steps.forEach((e,k)=>e.className=k===i?'on':k<i?'was':'');bPrev.disabled=!ready||i===0;bNext.disabled=!ready||i===last;};
 // both recordings are fetched whole before the first touch, so a touch starts them at once (an iPad asks for that)
 const sound={song:new Audio(),turn:new Audio()};sound.song.preload=sound.turn.preload='auto';let ready=false,c=clock(sound.song,true),raf=0;
 async function load(){
  if(ready)return;box.classList.add('sb-loading');
  try{await Promise.all(['song','turn'].map(async k=>{const r=await fetch(`sounds/sy/${k==='song'?'song':'song-turn'}.m4a`),b=await r.blob();if(!r.ok||!b.size||/text\/html/.test(b.type))throw Error('no song');sound[k].src=URL.createObjectURL(b.type?b:new Blob([b],{type:'audio/mp4'}));}));ready=true;}
  catch{const m=$('caption');if(m){m.textContent=t('songFail');m.hidden=false;setTimeout(()=>m.hidden=true,4000);}}
  box.classList.remove('sb-loading');v.turned(st.cur);paint();
 }
 function halt(){sound.song.pause();sound.turn.pause();st.playing=false;v.still(true);}
 function paint(){
  const k=st.playing?'pause':st.ended&&st.mode!=='line'?'again':'play';bPlay.innerHTML=icon(k);bPlay.setAttribute('aria-label',t({play:'songPlay',pause:'songPause',again:'songAgain'}[k]));
  bPlay.disabled=bYours.disabled=!ready;bYours.setAttribute('aria-pressed',st.playing&&st.mode==='turn');
  bYours.classList.toggle('sb-call',st.ended&&st.mode==='song');bPlay.classList.toggle('sb-call',ready&&!st.playing&&!st.ended&&!st.t);
 }
 function tick(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(!st.playing){if(v.sliding()){v.draw(st.t);tick();}return;}const now=c.now();if(now>=st.to-.03||c.audio.ended)return finish();v.draw(now);tick();});}
 function run(){const a=c.audio,w=a.play();if(w)w.catch(()=>{if(a===c.audio&&a.paused){st.playing=st.on=false;v.still(true);paint();}});paint();tick();}
 // the sound starts inside the touch itself
 function start(mode,i){
  if(!ready)return;const l=LINES[i],a=sound[mode==='turn'?'turn':'song'],from=Math.max(0,l.start-.42);if(c.audio!==a)c.audio.pause();c=clock(a,true);v.go(i);
  v.set({on:true,playing:true,ended:false,mode,t:from,to:mode==='line'?l.stop+.45:SONG.sec});c.set(from);v.still(false);
  const go=()=>{if(a===c.audio&&st.playing)c.seek(from);};if(a.readyState>0)go();else a.addEventListener('loadedmetadata',go,{once:true});run();
 }
 function play(){
  if(st.playing){halt();return paint();}
  if(st.t>0&&!st.ended){st.playing=true;v.still(false);if(Math.abs(c.audio.currentTime-st.t)>.25)c.seek(st.t);c.set(st.t);return run();}
  start('song',st.ended&&(st.mode!=='line'||st.cur===last)?0:st.cur);
 }
 function finish(){halt();st.ended=true;st.on=false;v.draw(st.t);paint();}
 // while the song plays the arrows move inside the song; when it is still they show the next line and sing it once
 const step=d=>{const i=clamp(st.cur+d,0,last);if(i!==st.cur)start(st.playing?st.mode:'line',i);};
 bPlay.onclick=play;bYours.onclick=()=>start('turn',st.ended&&st.mode!=='line'?0:st.cur);bNext.onclick=()=>step(1);bPrev.onclick=()=>step(-1);
 const close=()=>{halt();cancelAnimationFrame(raf);box.hidden=true;$('map').hidden=false;$('open-song')?.focus();};
 q('[data-back]').onclick=close;box.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 // a phone call or another app: the song waits
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&st.playing){halt();paint();}});
 return{box,v,st,sound,load,start,play,step,close,get audio(){return c.audio;},
  open(){Object.assign(st,{on:false,playing:false,ended:false,mode:'song',t:0,cur:0,base:0});$('map').hidden=true;box.hidden=false;scrollTo(0,0);v.size();v.go(0);v.draw(0);paint();load();bPlay.focus({preventScroll:true});},
  // for checks: stand still at a moment of the song
  at(now,mode='song',line=0){halt();cancelAnimationFrame(raf);v.set({on:true,playing:false,ended:false,mode,base:mode==='line'?line:0,cur:mode==='line'?line:0});v.still(false);v.draw(now);paint();}};
}

/* ---------- the song's picture on the lesson's map ---------- */
const main=document.querySelector('.map-main'),title=$('lesson-title');
if(main&&title){
 const tile=el('sb-tile',`<button type="button" id="open-song" aria-label="${t('song')}"><span class="sb-mini">${(SONG.tile||[]).map(k=>`<span>${img(k)}</span>`).join('')}</span><span class="sb-go">${icon('play')}</span></button><p aria-hidden="true">${t('song')}</p>`);
 main.classList.add('has-song');title.after(tile);
 // the first singer stands on the little bar and hops from picture to picture
 const h=head(LINES[0].who[0]);tile.querySelector('.sb-mini').append(h);
 $('open-song').onclick=()=>{P=P||player();P.open();};
}
window.AURAL_SONG_BAR={verse,get player(){return P;},lines:LINES};
})();
