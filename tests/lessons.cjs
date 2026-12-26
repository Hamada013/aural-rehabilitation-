// Lesson content checks: every sound a round uses exists, numbers are unique, every picture is drawn,
// and each lesson's sounds/sounds.txt matches its data.js.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{execFileSync}=require('child_process'),root=path.resolve(__dirname,'..');
const dir=path.join(root,'lessons/04-my-house'),w={};
for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(w);
const D=w.MY_HOUSE,A=w.HOUSE_ART;
const keys=new Set(),nums=new Set();
for(const s of D.sounds){assert.ok(!keys.has(s.key),'duplicate key '+s.key);assert.ok(!nums.has(s.n),'duplicate number '+s.n);assert.ok(s.text&&s.use,s.key);keys.add(s.key);nums.add(s.n);}
const need=k=>assert.ok(keys.has(k),'missing sound '+k);
['welcome','listen','bravo','again','done',...D.stations.map(s=>'intro.'+s.id)].forEach(need);
for(const l of [1,2,3]){
 for(const r of D.build[l]){need(r.say);assert.ok(D.parts[r.part]);if(r.color)assert.ok(D.colors[r.color]);assert.ok(A.piece(r.part,r.color||D.parts[r.part].def).length>200);}
 for(const r of D.who[l]){need(r.say);assert.ok(D.people[r.person],r.person);assert.ok(D.rooms.includes(r.room),r.room);if(r.action)assert.ok(D.whoActions.includes(r.action),r.action);}
}
for(const[o,v]of Object.entries(D.objects)){['obj.','put.','desc.'].forEach(p=>need(p+o));assert.ok(D.places[v.place]);assert.ok(A.object(o).length>200,'no picture for '+o);}
for(const p of Object.keys(D.places)){need('place.'+p);assert.ok(A.place(p).length>200,'no picture for '+p);}
for(const p of Object.keys(D.people)){need('person.'+p);assert.ok(A.person(p).length>200);}
for(const a of Object.keys(D.actions))assert.ok(A.action(a).length>120,'no icon for '+a);
for(const p of D.book){['book.','ask.','phrase.'].forEach(x=>need(x+p.id));need(p.word);assert.ok(D.actions[p.action]);assert.ok(A.object(p.pic).length>200,'no picture for '+p.pic);assert.equal(p.lines.length,2);}
// Level 1 "where" needs at least two objects from other places for every object.
for(const[o,v]of Object.entries(D.objects))assert.ok(Object.values(D.objects).filter(x=>x.place!==v.place).length>=2,o);
// Lesson 5 · مطبخي
{
 const dir2=path.join(root,'lessons/05-my-kitchen'),w2={};
 for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(dir2,f),'utf8'))(w2);
 const K=w2.MY_KITCHEN,KA=w2.KITCHEN_ART,keys2=new Set(),nums2=new Set();
 for(const s of K.sounds){assert.ok(!keys2.has(s.key),'kitchen duplicate key '+s.key);assert.ok(!nums2.has(s.n),'kitchen duplicate number '+s.n);assert.ok(s.text&&s.use,s.key);keys2.add(s.key);nums2.add(s.n);}
 const need2=k=>assert.ok(keys2.has(k),'kitchen missing sound '+k);
 ['welcome','listen','bravo','again','done','same','fav.color','book.cover','cover.boy','cover.girl','catch','yum',...K.stations.map(s=>'intro.'+s.id)].forEach(need2);
 for(const id of K.board1)need2('item.'+id);
 for(const id of K.board2){need2('desc.'+id);assert.ok(K.items[id]&&KA.items.includes(id),'kitchen item '+id);}
 for(const f of K.find){need2(f.say);f.items.forEach(i=>assert.ok(K.board2.includes(i),'find item '+i));}
 K.book.forEach((p,i)=>{['book.','word.','phrase.'].forEach(x=>need2(x+p.id));if(i)need2('num.'+(i+1));assert.ok(KA.scenes.includes(p.id),'no scene for '+p.id);
  if(p.ask){need2('ask.'+p.id);assert.ok(K.book.some(q=>q.id===p.ask.answer)&&K.book.some(q=>q.id===p.ask.other),'ask pages '+p.id);}});
 need2('cook');
 for(const l of [1,2,3]){const worn={...K.dressStart[l]};for(const d of K.dress[l]){need2(d.say);for(const x of d.steps){
  if(x.off){assert.ok(worn[x.off],`dress L${l} ${d.say}: takes off ${x.off}, which isn't worn`);delete worn[x.off];}
  else{assert.ok(K.wear[x.on]&&KA.wears.includes(x.on),'dress thing '+x.on);const c=x.color||K.wear[x.on].def;assert.ok(K.wearColors[c],'dress colour '+c);worn[x.on]=c;}}}}
 for(const l of [1,2,3])for(const j of K.jobs[l]){assert.ok(K.verbs[j.verb]&&K.foods[j.food],'job '+JSON.stringify(j));if(l===1){need2('verb.'+j.verb);need2('food.'+j.food);}else need2(j.say);if(l===3)assert.ok(K.people[j.person],'job person '+j.person);}
 for(const f of K.foodOrder)assert.ok(KA.foods.includes(f),'no picture for food '+f);
 console.log(`PASS: lesson 5 has ${K.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 6 · مواصلات
{
 const d3=path.join(root,'lessons/06-transport'),w3={};
 for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d3,f),'utf8'))(w3);
 const T=w3.MY_TRANSPORT,TA=w3.TRANSPORT_ART,k3=new Set(T.sounds.map(s=>s.key));
 assert.equal(k3.size,T.sounds.length,'lesson 6 duplicate sound keys');for(const s of T.sounds)assert.ok(s.text&&s.textEn,'lesson 6 text '+s.key);
 const need3=k=>assert.ok(k3.has(k),'lesson 6 missing sound '+k);
 ['welcome','listen','bravo','again','done','putIn','mat.ask','mat.animals','mat.transport','where.ask','arrive',...T.stations.map(s=>'intro.'+s.id)].forEach(need3);
 T.box.forEach(v=>{need3('hook.'+v);assert.ok(TA.vehicles.includes(v),'vehicle art '+v);});
 T.pairs.forEach((_,i)=>need3('pair.'+(i+1)));T.triples.forEach((_,i)=>need3('tri.'+(i+1)));
 [...T.sortAnimals,...T.sortVehicles].forEach(x=>{need3('it.'+x);assert.ok(TA.animals.includes(x)||TA.vehicles.includes(x),'art '+x);});
 T.whereL1.forEach(v=>{need3('it.'+v);T.vehicles[v].places.forEach(p=>assert.ok(TA.ZONES[p],'zone '+p));});
 T.clues.forEach((_,i)=>need3('clue.'+(i+1)));T.grid.forEach((_,i)=>need3('grid.'+(i+1)));T.go.forEach((_,i)=>need3('go.'+(i+1)));
 T.stories.forEach((s,i)=>{need3('story.'+(i+1));need3('q.'+(i+1));assert.ok(s.options.includes(s.answer),'story answer '+i);});
 Object.keys(T.places).forEach(p=>{need3('place.'+p);assert.ok(TA.places.includes(p),'place art '+p);});
 Object.keys(T.trip).forEach(p=>{need3('page.'+p);assert.ok(TA.scenes.includes(p),'trip scene '+p);});
 T.legs.forEach((l,i)=>{need3('trip1.'+(i+1));assert.ok(TA.vehicles.includes(l.ans)&&TA.vehicles.includes(l.alt),'leg vehicles '+i);});
 console.log(`PASS: lesson 6 has ${T.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 7 · الباصات
{
 const d4=path.join(root,'lessons/07-buses'),w4={};
 for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d4,f),'utf8'))(w4);
 const B=w4.MY_BUSES,BA=w4.BUSES_ART,k4=new Set(B.sounds.map(s=>s.key));
 assert.equal(k4.size,B.sounds.length,'lesson 7 duplicate sound keys');for(const s of B.sounds)assert.ok(s.text&&s.textEn,'lesson 7 text '+s.key);
 const need4=k=>assert.ok(k4.has(k),'lesson 7 missing sound '+k);
 ['welcome','listen','bravo','again','done','same','busReady','ask.which','ask.how','roll','trip.who','trip.where','trip.why',...B.stations.map(s=>'intro.'+s.id)].forEach(need4);
 Object.keys(B.parts).forEach(p=>{need4('part.'+p);assert.ok(BA.parts.includes(p),'part art '+p);});
 B.two.forEach((t,i)=>{need4('two.'+(i+1));t.forEach(p=>assert.ok(B.parts[p],'part '+p));});B.pass.forEach((_,i)=>need4('pass.'+(i+1)));
 B.song.forEach((v,i)=>{need4('verse.'+v.id);if(i)need4('before.'+v.id);assert.ok(BA.songs.includes(v.id),'song art '+v.id);assert.equal(v.ar.length,2);assert.equal(v.en.length,2);});
 B.l1colors.forEach(c=>need4('col.'+c));B.nc.forEach((_,i)=>need4('num.'+(i+1)));B.pnc.forEach((_,i)=>need4('pnc.'+(i+1)));
 B.road.forEach(k=>{need4('stop.'+k);need4('at.'+k);assert.ok(BA.places.includes(k),'place art '+k);});
 B.moves.forEach((_,i)=>need4('move.'+(i+1)));B.trips.forEach((t,i)=>{need4('trip.'+(i+1));assert.ok(B.road.includes(t.place)&&BA.things.includes(t.thing)&&B.people[t.who],'trip '+i);});
 console.log(`PASS: lesson 7 has ${B.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 8 · الحيوانات
{
 const d8=path.join(root,'lessons/08-animals'),w8={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d8,f),'utf8'))(w8);
 const N=w8.MY_ANIMALS,NA=w8.ANIMALS_ART,k8=new Set(N.sounds.map(s=>s.key)),need8=k=>assert.ok(k8.has(k),'lesson 8 missing sound '+k);
 assert.equal(k8.size,N.sounds.length,'lesson 8 duplicate sound keys');for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),'lesson 8 text '+s.key);
 ['welcome','listen','bravo','again','done','same','who.eats','what.eats','where.was','wow',...N.stations.map(s=>'intro.'+s.id)].forEach(need8);
 for(const k of Object.keys(N.animals)){need8('find.'+k);assert.ok(NA.animals.includes(k));for(const p of NA.PARTS[k]){need8('part.'+p);assert.ok(NA.part(k,p).length>150&&!/undefined/.test(NA.part(k,p)),`part ${k} ${p}`);}}
 N.pairs.forEach((_,i)=>need8('pair.'+(i+1)));N.sizedRounds.forEach((_,i)=>need8('size.'+(i+1)));N.chain.forEach((_,i)=>need8('chain.'+(i+1)));
 N.parts1.forEach(([k,p])=>assert.ok(NA.PARTS[k].includes(p)));N.parts2.forEach(([k,p,o],i)=>{need8('piece.'+(i+1));assert.ok(NA.PARTS[k].includes(p)&&N.animals[o]);});N.parts3.forEach(([k,p,q],i)=>{need8('two.'+(i+1));assert.ok(NA.PARTS[k].includes(p)&&NA.PARTS[k].includes(q));});
 for(const[k,f]of Object.entries(N.eats)){need8('yum.'+k);assert.ok(NA.foods.includes(f)&&N.kind[k]);}
 N.eat1.forEach(k=>need8('food.'+N.eats[k]));N.eat2.forEach(([k,f],i)=>{need8('want.'+(i+1));assert.ok(N.eats[k]&&N.foods[f]);});N.eat3.forEach((k,i)=>{need8('clue.'+(i+1));assert.ok(N.eats[k]);});
 N.book.forEach(b=>{['ask.','says.','rhyme.'].forEach(x=>need8(x+b.p));need8('it.'+b.k);assert.ok(NA.places.includes(b.p)&&N.soundsLike.some(g=>g.includes(b.k)));});
 console.log(`PASS: lesson 8 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 9 · قطط وكلاب
{
 const d9=path.join(root,'lessons/09-cats-dogs'),w9={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d9,f),'utf8'))(w9);
 const N=w9.MY_PETS,NA=w9.PETS_ART,k9=new Set(N.sounds.map(s=>s.key)),n9=k=>assert.ok(k9.has(k),'lesson 9 missing sound '+k);
 assert.equal(k9.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','have.cat','have.dog','song','home','eyes','found','pretty',...N.stations.map(s=>'intro.'+s.id)].forEach(n9);
 N.l1.forEach(x=>n9('do.'+x.join('.')));N.l2.forEach(x=>n9('is.'+x.join('.')));N.l3.forEach(x=>n9('num.'+x.join('.')));
 for(const[i,l]of['s1','s2','s3'].entries())N[l].forEach(x=>n9(`shop${i+1}.`+[].concat(x).join('.')));for(const[i,l]of['w1','w2','w3'].entries())N[l].forEach(x=>n9((i?`under${i+1}.`:'under.')+[].concat(x).join('.')));for(const[i,l]of['k1','k2','k3'].entries())N[l].forEach(x=>n9(`col${i+1}.`+[].concat(x).join('.')));
 for(const v of Object.keys(N.verbs))for(const k of ['cat','dog'])assert.ok(NA.poses.includes(v)&&NA.pet(k,'grey',v).length>300);for(const f of N.w1)assert.ok(NA.furn.includes(f));for(const f of N.s1)assert.ok(!/undefined/.test(NA.shopDog('white',f)));
 for(const k of ['cat','dog'])for(const p of N.k1)assert.equal(NA.SPOT[k][p].length,4);
 console.log(`PASS: lesson 9 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 10 · جسمي
{
 const d=path.join(root,'lessons/10-body'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_BODY,A=w.BODY_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 10 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','rule','fooled','together','q.hit','q.where','better',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.s1.forEach(x=>n('touch.'+x));N.s2.forEach(x=>n('touch2.'+x.join('.')));N.s3.forEach(x=>n('touch3.'+x.slice(1).join('.')));N.m1.forEach(x=>n('do.'+x));N.m2.forEach(x=>n('do2.'+x.join('.')));N.m3.forEach(x=>n('do3.'+x.join('.')));
 N.b1.forEach(x=>n('hurt.'+x));N.b2.forEach(x=>n('hap.'+x.join('.')));N.b3.forEach(x=>n('story.'+x.join('.')));N.song.forEach((x,i)=>{n('sing.'+x);n('which.'+x);if(i)n('before.'+x);assert.ok(A.poses.includes(x));});N.n2.forEach(x=>n('two.'+x.join('.')));
 for(const p of Object.keys(N.parts))assert.ok(A.parts.includes(p),p);for(const v of Object.keys(N.verbs))assert.ok(A.poses.includes(v),v);for(const o of [N.happened,N.doing,N.hit])for(const x of Object.keys(o))assert.ok(A.stories.includes(x)||A.poses.includes(x),x);
 console.log(`PASS: lesson 10 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 11 · وجوه ومشاعر
{
 const d=path.join(root,'lessons/11-faces'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_FACES,A=w.FACES_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 11 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','face.done','q.why','found',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.d1.forEach(x=>{n('draw.'+x);assert.ok(A.pieces.includes(x));});N.d2.forEach(x=>n('draw2.'+x.join('.')));N.d3.forEach(x=>n('draw3.'+x.join('.')));
 N.n1.forEach(x=>{n('sense.'+x[0]);n('sense2.'+x.join('.'));});N.n2.forEach(x=>n('sense2.'+x.join('.')));N.n3.forEach(x=>n('sense3.'+x.join('.')));
 N.f1.forEach(x=>{n('feel.'+x);assert.ok(A.feelings.includes(x));});N.f2.forEach(x=>n('feel2.'+x.join('.')));N.f3.forEach(x=>{n('feel3.'+x.join('.'));assert.ok(A.reasons.includes(x[2]));});
 N.faces.forEach((o,i)=>{for(const[x,l]of Object.entries(o)){n(['who.','who2.','who3.'][i]+x);assert.equal(new Set(l).size,l.length,x);assert.equal(new Set(l.map(A.byId)).size,l.length,'look-alike faces '+x);}});
 console.log(`PASS: lesson 11 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 12 · طعامنا
{
 const d=path.join(root,'lessons/12-food'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_FOOD,A=w.FOOD_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 12 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','yes','no','q.like','q.dislike','yum','q.picture',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.l1.forEach(x=>n('this.'+x[0]));N.l2.forEach(x=>n(`both.${x[0]}.${x[1]}`));N.l3.forEach(x=>n('but.'+x.slice(0,3).join('.')));N.e1.forEach(x=>{n('time.'+x[0]);n('eat.'+x[1]);});N.e2.forEach(x=>n('for.'+x.join('.')));N.e3.forEach(x=>n(`clue.${x[0]}.${x[1]}`));
 N.p1.forEach(x=>n('put.'+x));N.p2.forEach(x=>n('want.'+x.join('.')));N.p3.forEach(x=>n('want2.'+x.join('.')));N.book.forEach(x=>{n('page.'+x[0]);n('ate.'+x[0]);assert.ok(A.people.includes(x[0])&&N.names[x[0]]);});
 for(const f of Object.keys(N.foods))assert.ok(A.foods.includes(f),f);for(const f of Object.keys(N.utensils))assert.ok(A.tools.includes(f));for(const m of Object.keys(N.meals))assert.ok(A.meals.includes(m));for(const p of Object.keys(N.people))assert.ok(A.people.includes(p));
 console.log(`PASS: lesson 12 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 13 · فواكه وخضار
{
 const d=path.join(root,'lessons/13-fruits'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_FRUITS,A=w.FRUITS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 13 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','is.f','is.v','stir','home','q.colour','lovely',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.h1.forEach(x=>n('pick.'+x));N.h2.forEach(x=>n('pick2.'+x.join('.')));N.h3.forEach(x=>n('pick3.'+x.join('.')));N.s1.forEach(x=>n('in.'+x));N.s2.forEach(([m,x])=>n(`${m}2.${x}`));N.s3.forEach(x=>n('seq.'+x.join('.')));
 N.g1.forEach(x=>n('buy.'+x));N.g2.forEach(x=>{n('buy2.'+x.join('.'));assert.ok(A.packs.includes(x[0])&&N.items[x[1]][3]);});N.g3.forEach(x=>n('buy3.'+x.join('.')));N.fruit.forEach(x=>{n('fruit.'+x);n('with.'+N.own[x]);assert.equal(A.own(x),N.own[x]);});N.b2.forEach(x=>n('col.'+x.join('.')));N.b3.forEach(x=>n('clue.'+x));
 for(const x of Object.keys(N.items))assert.ok(A.items.includes(x),x);for(const c of Object.keys(N.colours))assert.ok(A.colours.includes(c));
 console.log(`PASS: lesson 13 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 14 · حديقة الحيوان
{
 const d=path.join(root,'lessons/14-zoo'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_ZOO,A=w.ZOO_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 14 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','refrain','q.who','ticket',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.m1.forEach(x=>{n('have.'+x[0]);n('in.'+x[1]);});N.m2.forEach(x=>n('put.'+x.join('.')));N.m3.forEach(x=>n('put3.'+x.join('.')));N.song.forEach(x=>{n('sing.'+x);n('who.'+x);n('was.'+x);assert.ok(A.acts.includes(x));});
 N.f1.forEach(x=>n('find.'+x));N.f2.forEach(x=>n('at.'+x.join('.')));N.f3.forEach(x=>n('go.'+x.join('.')));N.c1.forEach(x=>n('card.'+x));N.c2.forEach(x=>{n('clue2.'+x);assert.ok(N.board.includes(x));});N.c3.forEach(x=>{n('clue3.'+x);assert.ok(N.board.includes(x));});
 for(const x of Object.keys(N.animals))assert.ok(A.animals.includes(x),x);for(const x of Object.keys(N.things))assert.ok(A.things.includes(x));for(const x of Object.keys(N.shapes))assert.ok(A.shapes.includes(x));for(const x of Object.keys(N.colours))assert.ok(A.colours.includes(x));
 console.log(`PASS: lesson 14 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 15 · القرود
{
 const d=path.join(root,'lessons/15-monkeys'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_MONKEYS,A=w.MONKEYS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 15 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','hello','banana','climb','found','funny',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.m1.forEach(x=>n('part.'+x));N.m2.forEach(x=>n('size.'+x.join('.')));N.m3.forEach(x=>n(x.join('.')));N.k1.forEach(x=>{n('do.'+x);assert.ok(A.acts.includes(x));});N.k2.forEach(x=>n('do2.'+x.join('.')));N.k3.forEach(x=>n('do3.'+x.join('.')));
 N.s1.forEach(x=>n('tree.'+x));N.s2.forEach(x=>n('down.'+x.join('.')));N.s3.forEach(x=>n('row.'+x.join('.')));N.w1.forEach(x=>n('near.'+x));
 N.w2.forEach(([q,f,f2,q2])=>{n(`at.${q}.${f}`);for(const a of [q,q2])for(const b of [f,f2])assert.ok(!/NaN|undefined/.test(A.place('monkey',1,a,b)),a+b);});N.w3.forEach(([a,c,q,f])=>{n(`at3.${c}.${a}.${q}.${f}`);assert.ok(!/NaN|undefined/.test(A.place(a,c,q,f)));});
 for(const[a,b]of [['parts','parts'],['verbs','verbs'],['objects','objects'],['colours','colours'],['downs','downs'],['furniture','furniture'],['animals','animals']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 15 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 16 · الطيور
{
 const d=path.join(root,'lessons/16-birds'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_BIRDS,A=w.BIRDS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 16 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','sing','home','hello','full','say','nest',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.g1.forEach(x=>n('fly.'+x));N.g2.forEach(x=>n(x.join('.')));N.g3.forEach(x=>n('trip.'+x.join('.')));N.m1.forEach(x=>n('part.'+x));N.m2.forEach(x=>n('part2.'+x.join('.')));N.m3.forEach(x=>n('part3.'+x.join('.')));
 N.f1.forEach(x=>n('eat.'+x));N.f2.forEach(x=>n('eat2.'+x.join('.')));N.f3.forEach(x=>n('eat3.'+x.join('.')));N.l1.forEach(x=>{n('hear.'+x);n('ling.'+x);assert.ok(A.things.includes(x));});N.l2.forEach(x=>n('at.'+x.join('.')));N.l3.forEach(x=>n('three.'+x.join('.')));
 for(const[a,b]of [['parts','parts'],['colours','colours'],['insects','insects'],['things','things'],['places','places']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 16 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 17 · الطبيعة
{
 const w={};for(const f of ['17-nature/data.js','10-body/art.js','11-faces/art.js','17-nature/art.js'])new Function('window',fs.readFileSync(path.join(root,'lessons',f),'utf8'))(w);
 const N=w.MY_NATURE,A=w.NATURE_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 17 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','me','here','q.can','q.cannot','basket',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.w1.forEach(x=>n('who.'+x));N.w2.forEach(x=>n('who2.'+x.join('.')));N.w3.forEach(x=>n('who3.'+x.join('.')));N.g1.forEach(x=>n('go.'+x));N.g2.forEach(x=>n('go2.'+x.join('.')));N.g3.forEach(x=>n('go3.'+x.join('.')));
 N.f1.forEach(x=>n('sen.'+x.join('.')));N.f2.forEach(x=>n('sen2.'+x.join('.')));N.f3.forEach(x=>n('sen3.'+x.join('.')));N.b1.forEach(x=>n('got.'+x));N.b2.forEach(x=>n('got2.'+x.join('.')));N.b3.forEach(x=>n('got3.'+x.join('.')));
 for(const[a,b]of [['things','things'],['places','places'],['noticed','senses']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const v of Object.keys(N.verbs))assert.ok(w.BODY_ART.poses.includes(v),v);for(const s of Object.keys(N.senses))assert.ok(w.FACES_ART.organs.includes(s),s);
 console.log(`PASS: lesson 17 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 18 · الحشرات
{
 const d=path.join(root,'lessons/18-bugs'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_BUGS,A=w.BUGS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 18 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','danger','full','hurray','q.feel','pair',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.b1.forEach(x=>n('bug.'+x));N.b2.forEach(x=>n('bug2.'+x.join('.')));N.b3.forEach(x=>n('bug3.'+x.join('.')));[N.b1,N.b2.map(x=>x.join(':')),N.b3.map(x=>x.join(':'))].forEach((l,i)=>l.forEach(x=>assert.ok(N.boards[i].includes(x),'not on the board '+x)));
 N.a1.forEach(x=>n('part.'+x[0]));N.a2.forEach(x=>n('part2.'+x.join('.')));N.a3.forEach(x=>n('part3.'+x.join('.')));[...N.a1,...N.a2,...N.a3].forEach(([p,b])=>{n('of.'+b);assert.ok(A.boxes[p][b],p+b);});
 N.s1.forEach(x=>{n('sing.'+x);assert.ok(A.scenes.includes(x));});N.s2.forEach(x=>n('mood.'+x.join('.')));N.s3.forEach(x=>n('story.'+x.join('.')));N.x1.forEach(x=>n('at.'+x.join('.')));N.x2.forEach(x=>n('at2.'+x.join('.')));N.x3.forEach(x=>n('at3.'+x.join('.')));
 for(const[a,b]of [['bugs','kinds'],['colours','colours'],['events','scenes'],['containers','containers']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 18 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 19 · البحر
{
 const d=path.join(root,'lessons/19-ocean'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_OCEAN,A=w.OCEAN_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 19 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','sea','yes','caught','swim','kind',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.p1.forEach(x=>n('put.'+x));N.p2.forEach(x=>n('put2.'+x.join('.')));N.p3.forEach(x=>n('put3.'+x.join('.')));N.s1.forEach(x=>n('size.'+x.join('.')));N.s2.forEach(x=>n('cmp.'+x.join('.')));N.s3.forEach(x=>{n('mid.'+x.join('.'));assert.ok(N.order.indexOf(x[1])-N.order.indexOf(x[0])>1);});
 N.f1.forEach(x=>n('op.'+x));N.f2.forEach(x=>n('op2.'+x.join('.')));N.f3.forEach(x=>n('op3.'+x.join('.')));N.g1.forEach(x=>n('sing.'+x));N.g2.forEach(x=>n('sing2.'+x.join('.')));N.g3.forEach(x=>n('tell.'+x.join('.')));
 for(const[a,b]of [['animals','animals'],['op1','opposites'],['events','scenes'],['colours','colours']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const[t,v]of Object.entries(N.things))for(const l of Object.keys(v[2]))assert.ok(A.opposites.includes(t+':'+l));assert.deepEqual(N.order,A.sizes);
 console.log(`PASS: lesson 19 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 20 · القرش والحوت
{
 const d=path.join(root,'lessons/20-sharks'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_SHARKS,A=w.SHARKS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 20 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','silly','seen','match','whale',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.e1.forEach(x=>n('eat.'+x));N.e2.forEach(x=>n('eat2.'+x));N.e3.forEach(x=>n('eat3.'+x));N.w1.forEach(([x,q])=>{n(`is.${x}.${q}`);n(`ans.${x}.${q}`);assert.ok(A.views.includes(x));});
 for(const[x,r]of Object.entries(N.w2)){n('rh.'+x);n('rhyme.'+x);assert.ok(A.views.includes(x)&&N.animals[r[2]]&&N.animals[r[3]]);}Object.keys(N.w3).forEach(x=>n('who.'+x));
 N.c1.forEach(x=>n('card.'+x));N.c2.forEach(x=>n('card2.'+x.join('.')));N.c3.forEach(x=>n('card3.'+x.join('.')));N.k1.forEach(x=>n('do.'+x));N.k2.forEach(x=>n('do2.'+x.join('.')));N.k3.forEach(x=>n('do3.'+x.map(s=>s.join('-')).join('.')));
 for(const[a,b]of [['animals','animals'],['things','things'],['verbs','tools'],['parts','parts']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 20 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 21 · الملابس
{
 const d=path.join(root,'lessons/21-clothes'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_CLOTHES,A=w.CLOTHES_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 21 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','have','brr','phew','ready','know','lala','wx.hot','wx.cold',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.w1.forEach(x=>n('who.'+x));N.w2.forEach(x=>n('who2.'+x.join('.')));N.w3.forEach(x=>n('who3.'+x.join('.')));N.s1.forEach(([t,x])=>assert.ok(N.wear[t].includes(x)));N.s2.forEach(x=>n('for.'+x.join('.')));N.s3.forEach(x=>n('for3.'+x.join('.')));
 N.g1.forEach(x=>n('on.'+x));N.g2.forEach(x=>n('on2.'+x.join('.')));N.g3.forEach(x=>n('on3.'+x.join('.')));N.m1.forEach(x=>n('mv.'+x));N.m2.forEach(x=>n('mv2.'+x.join('.')));N.m3.forEach(x=>n('mv3.'+x.join('.')));
 for(const[a,b]of [['items','items'],['colours','colours'],['weather','scenes'],['seasons','scenes'],['acts','acts'],['moves','poses']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const b of Object.values(N.body))for(const x of b.slice(2))if(x)assert.ok(A.fits.includes(x),x);
 console.log(`PASS: lesson 21 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 22 · القبّعات والأحذية
{
 const d=path.join(root,'lessons/22-hats'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_HATS,A=w.HATS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 22 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','found','rhyme','pair','peek',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.a1.forEach(x=>n('hat.'+x));N.a2.forEach(x=>n('hat2.'+x.join('.')));N.a3.forEach(x=>n('hat3.'+x.join('.')));N.b1.forEach(x=>n('same.'+x[x.length-1]));
 for(const[l,q]of [[N.b2,'like.'],[N.b3,'start.']])for(const[m,x]of l){n(q+m+'.'+x);assert.ok(N.rhymes.some(g=>g.includes(m)&&g.includes(x)));}
 for(const[,x,,o]of N.b3)assert.equal(N.words[x][0][0],N.words[o][0][0],'same first sound');
 N.d1.forEach(x=>{n('wear.'+x);n('wear2.'+x);});N.d3.forEach(x=>n('wear3.'+x.join('.')));N.f1.forEach(x=>n('under.'+x));N.f2.forEach(x=>n('under2.'+x.join('.')));N.f3.forEach(x=>n('under3.'+x.join('.')));
 for(const a of ['hats','places','words','shoes','shapes','colours'])for(const x of Object.keys(N[a]))assert.ok(A[a].includes(x),x);
 console.log(`PASS: lesson 22 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 23 · الألوان
{
 const d=path.join(root,'lessons/23-colours'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_COLOURS,A=w.COLOURS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 23 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','bingo','sky','nice','sad','yum',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 for(const[l,q]of [[N.b1,'find'],[N.r1,'strip'],[N.e1,'bite']])l.forEach(x=>n(q+'.'+x));
 for(const[l,q]of [[N.b2,'find2'],[N.b3,'find3'],[N.r2,'strip2'],[N.r3,'strip3'],[N.s1,'doing'],[N.s2,'doing2'],[N.s3,'doing3'],[N.e2,'bite2'],[N.e3,'bite3']])l.forEach(x=>n(q+'.'+x.join('.')));
 for(const[a,b]of [['things','things'],['colours','bow'],['animals','animals'],['places','places'],['foods','foodList']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 23 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 24 · الأشكال والأعداد
{
 const d=path.join(root,'lessons/24-shapes'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_SHAPES,A=w.SHAPES_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 24 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','go','clap','fit','tick','same',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 for(const[l,q]of [[N.a1,'sing'],[N.b1,'have'],[N.b3,'between'],[N.k1,'time'],[N.s1,'like'],[N.s1,'not']])l.forEach(x=>n(q+'.'+x));
 for(const[l,q]of [[N.a2,'sing2'],[N.a3,'back'],[N.b2,'have2'],[N.k2,'time2'],[N.k3,'time3'],[N.s2,'like2']])l.forEach(x=>n(q+'.'+x.join('.')));
 for(const[a,b]of [['rhymes','rhymes'],['counted','counts'],['day','days'],['shapes','shapes'],['things','things']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const s of N.s1)assert.ok(Object.values(N.things).some(t=>t[2]===s));
 console.log(`PASS: lesson 24 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 25 · المهن
{
 const d=path.join(root,'lessons/25-jobs'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_JOBS,A=w.JOBS_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 25 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','here','tool','tired','arrived',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.a1.forEach(x=>{n('who.'+x);n('clue.'+x);n('uses.'+x);});N.a2.forEach(x=>n('visit.'+x.join('.')));N.b1.forEach(x=>n('need.'+x));N.b2.forEach(x=>n('needs.'+x.join('.')));
 N.h1.forEach(x=>n('ham.'+x[0]));N.h2.forEach(x=>n('ham2.'+x[0]));N.h3.forEach(x=>n('ham3.'+x[0]));N.t1.forEach(x=>n('go.'+x));N.t2.forEach(x=>n('go2.'+x.join('.')));N.t3.forEach(x=>n('need3.'+x.join('.')));
 for(const[j,v]of Object.entries(N.jobs)){assert.ok(A.workers.includes(j));assert.ok(A.places.includes(v[2]));v[5].forEach(t=>assert.ok(A.tools.includes(t)&&N.tools[t],t));}
 console.log(`PASS: lesson 25 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 26 · رجال الإطفاء
{
 const d=path.join(root,'lessons/26-fire'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_FIRE,A=w.FIRE_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 26 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','vroom','hello','out','got',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.a1.forEach(x=>{n('part.'+x);n('job.'+x);});N.a2.forEach(x=>n('part2.'+x.join('.')));N.b1.forEach(x=>n('room.'+x));N.b2.forEach(x=>n('room2.'+x.join('.')));N.b3.forEach(x=>n('room3.'+x.join('.')));
 N.c1.forEach(x=>n('row.'+x));N.c2.forEach(x=>n('act.'+x.join('.')));N.c3.forEach(x=>n('carry.'+x.join('.')));N.d1.forEach(x=>{n('find.'+x);n('what.'+x);});N.d3.forEach(x=>n('spot.'+x.join('.')));
 for(const[a,b]of [['parts','parts'],['rooms','rooms'],['equip','equipment'],['refs','refs'],['positions','positions']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 26 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 27 · عائلتي
{
 const d=path.join(root,'lessons/27-family'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_FAMILY,A=w.FAMILY_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 27 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','tree','smile','me','love',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.a1.forEach(x=>n('put.'+x));N.a2.forEach(x=>n('put2.'+x.join('.')));N.a3.forEach(x=>n('put3.'+x.join('.')));N.b1.forEach(x=>n('bring.'+x));N.b2.forEach(x=>n('use.'+x));N.b3.forEach(x=>n('feel.'+x.join('.')));
 N.c1.forEach(x=>n('has.'+x));N.c2.forEach(x=>n('has2.'+x.join('.')));N.c3.forEach(x=>n('has3.'+x.join('.')));N.fingers.forEach(x=>n('where.'+x));N.d2.forEach(x=>n('where2.'+x.join('.')));N.d3.forEach(x=>n('where3.'+x.join('.')));
 for(const[a,b]of [['members','members'],['things','things'],['held','held'],['moods','moods']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 console.log(`PASS: lesson 27 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 28 · هواياتنا
{
 const d=path.join(root,'lessons/28-hobbies'),w={};for(const f of ['data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
 const N=w.MY_HOBBIES,A=w.HOBBIES_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 28 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','all','kick','ready','different',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.a1.forEach(x=>n('likes.'+x.join('.')));N.a2.forEach(x=>n('likes2.'+x.join('.')));N.a3.forEach(x=>n('likes3.'+x.join('.')));N.b1.forEach(x=>n('at.'+x));N.b2.forEach(x=>n('at2.'+x.join('.')));N.b3.forEach(x=>n('at3.'+x.join('.')));
 N.c1.forEach(x=>n('need.'+x));N.c2.forEach(x=>n('need2.'+x.join('.')));N.c3.forEach(x=>n('for.'+x.join('.')));N.d1.forEach(x=>n('who.'+x));N.d2.forEach(x=>n('who2.'+x.join('.')));N.d3.forEach(x=>n('who3.'+x.join('.')));
 for(const[a,b]of [['hobbies','hobbies'],['kids','kids'],['equip','equipment'],['players','players'],['objects','objects'],['positions','positions']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const h of Object.values(N.hobbies))assert.ok(N.equip[h[2]]);
 console.log(`PASS: lesson 28 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 29 · الحكايات الخيالية
{
 const d=path.join(root,'lessons/29-tales'),w={};for(const f of [path.join(root,'lessons/08-animals/art.js'),path.join(d,'data.js'),path.join(d,'art.js')])new Function('window',fs.readFileSync(f,'utf8'))(w);
 const N=w.MY_TALES,A=w.TALES_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 29 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','built','magic','oh','end',...N.stations.map(s=>'intro.'+s.id),...Object.keys(N.shapes).map(s=>'need.'+s)].forEach(n);
 N.a2.forEach(x=>n('need2.'+x.join('.')));N.a3.forEach(x=>n('put.'+x.join('.')));N.b1.forEach(x=>n('roll.'+x));N.b2.forEach(x=>n('roll2.'+x.join('.')));N.b3.forEach(x=>n('roll3.'+x.join('.')));
 N.c1.forEach(x=>n('do.'+x.join('.')));N.c2.forEach(x=>n('do2.'+x.join('.')));N.c3.forEach(x=>n('do3.'+x.join('.')));N.d1.forEach(x=>n('went.'+x.join('.')));N.d2.forEach(x=>n('went2.'+x.join('.')));N.d3.forEach(x=>n('felt.'+x.join('.')));
 for(const[a,b]of [['shapes','pieces'],['people','people'],['animals','animals'],['verbs','verbs'],['places','places'],['moods','moods']])for(const x of Object.keys(N[a]))assert.ok(A[b].includes(x),x);
 for(const x of N.animals&&Object.keys(N.animals))assert.ok(A.beast(x).includes('<svg'),x);
 console.log(`PASS: lesson 29 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 30 · سامي يركب المهر
{
 const d=path.join(root,'lessons/30-pony'),w={};for(const f of [path.join(d,'data.js'),path.join(d,'art.js')])new Function('window',fs.readFileSync(f,'utf8'))(w);
 const N=w.MY_PONY,A=w.PONY_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 30 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','end',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.pages.forEach((p,i)=>{['p','q','ask','ev'].forEach(z=>n(z+'.'+p.id));if(i<N.pages.length-1)n('next.'+p.id);assert.ok(A.pages.includes(p.id),p.id);for(const x of [p.word,p.ans])assert.ok(A.objects.includes(x),x);assert.ok(N.who[p.who],p.who);});
 Object.keys(N.things).forEach(x=>{n('need.'+x);assert.ok(A.objects.includes(x),x);});N.w2.forEach(x=>n('need2.'+x.join('.')));N.w3.forEach(x=>n('need3.'+x.join('.')));
 for(const x of Object.keys(N.who))assert.ok(A.who(x).includes('<svg'),x);
 console.log(`PASS: lesson 30 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 31 · سامي يتسوّق
{
 const d=path.join(root,'lessons/31-shop'),w={};for(const f of [path.join(root,'lessons/12-food/art.js'),path.join(d,'data.js'),path.join(d,'art.js')])new Function('window',fs.readFileSync(f,'utf8'))(w);
 const N=w.MY_SHOP,A=w.SHOP_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 31 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','end',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.pages.forEach((p,i)=>{['p','q','ask','ev'].forEach(z=>n(z+'.'+p.id));if(i<N.pages.length-1)n('next.'+p.id);assert.ok(A.pages.includes(p.id),p.id);for(const x of [p.word,p.ans])assert.ok(A.objects.includes(x),x);assert.ok(N.who[p.who],p.who);});
 [...Object.keys(N.things),...Object.keys(N.more)].forEach(x=>assert.ok(A.objects.includes(x),x));Object.keys(N.things).forEach(x=>n('need.'+x));N.w2.forEach(x=>n('need2.'+x.join('.')));N.w3.forEach(x=>n('need3.'+x.join('.')));
 for(const x of Object.keys(N.who))assert.ok(A.who(x).includes('<svg'),x);
 console.log(`PASS: lesson 31 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 32 · سيران عند النهر
{
 const d=path.join(root,'lessons/32-picnic'),w={};for(const f of [path.join(root,'lessons/12-food/art.js'),path.join(d,'data.js'),path.join(d,'art.js')])new Function('window',fs.readFileSync(f,'utf8'))(w);
 const N=w.MY_PICNIC,A=w.PICNIC_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 32 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','end',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.pages.forEach((p,i)=>{['p','q','ask','ev'].forEach(z=>n(z+'.'+p.id));if(i<N.pages.length-1)n('next.'+p.id);assert.ok(A.pages.includes(p.id),p.id);for(const x of [p.word,p.ans])assert.ok(A.objects.includes(x),x);assert.ok(N.who[p.who],p.who);});
 [...Object.keys(N.things),...Object.keys(N.more)].forEach(x=>assert.ok(A.objects.includes(x),x));Object.keys(N.things).forEach(x=>n('need.'+x));N.w2.forEach(x=>n('need2.'+x.join('.')));N.w3.forEach(x=>n('need3.'+x.join('.')));
 for(const x of Object.keys(N.who))assert.ok(A.who(x).includes('<svg'),x);
 console.log(`PASS: lesson 32 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// Lesson 33 · عيد ميلاد سامي
{
 const d=path.join(root,'lessons/33-birthday'),w={};for(const f of [path.join(root,'lessons/12-food/art.js'),path.join(d,'data.js'),path.join(d,'art.js')])new Function('window',fs.readFileSync(f,'utf8'))(w);
 const N=w.MY_BIRTHDAY,A=w.BIRTHDAY_ART,k=new Set(N.sounds.map(s=>s.key)),n=x=>assert.ok(k.has(x),'lesson 33 missing sound '+x);
 assert.equal(k.size,N.sounds.length);for(const s of N.sounds)assert.ok(s.text&&s.textEn&&!/undefined/.test(s.text+s.textEn),s.key);
 ['welcome','listen','bravo','again','done','end',...N.stations.map(s=>'intro.'+s.id)].forEach(n);
 N.pages.forEach((p,i)=>{['p','q','ask','ev'].forEach(z=>n(z+'.'+p.id));if(i<N.pages.length-1)n('next.'+p.id);assert.ok(A.pages.includes(p.id),p.id);for(const x of [p.word,p.ans])assert.ok(A.objects.includes(x),x);assert.ok(N.who[p.who],p.who);});
 [...Object.keys(N.things),...Object.keys(N.more)].forEach(x=>assert.ok(A.objects.includes(x),x));Object.keys(N.things).forEach(x=>n('need.'+x));N.w2.forEach(x=>n('need2.'+x.join('.')));N.w3.forEach(x=>n('need3.'+x.join('.')));
 for(const x of Object.keys(N.who))assert.ok(A.who(x).includes('<svg'),x);
 console.log(`PASS: lesson 33 has ${N.sounds.length} sounds, all rounds and pictures complete.`);
}
// A step with several answers must wait for all of them.
for(const l of fs.readdirSync(path.join(root,'lessons'))){const f=path.join(root,'lessons',l,'game.js');if(!fs.existsSync(f))continue;const s=fs.readFileSync(f,'utf8');if(/\banswers:/.test(s))assert.ok(s.includes('run.got.length<'),l+': a two-answer step ends after one');}
// The songs shown as a bar of pictures (assets/song-bar.js): files, pictures and moves exist, every card is sung, the words' times rise.
{const bar=fs.readFileSync(path.join(root,'assets/song-bar.js'),'utf8'),moves=new Set([...bar.slice(bar.indexOf('const ACT={'),bar.indexOf('const STAY=')).matchAll(/(?:^|[ ,;{}])([a-z]+):\(c,n,H/gm)].map(m=>m[1])),singers=['cloe','fola','gero','rami'];let songs=0,cards=0;
const parts=[...new Set([...bar.matchAll(/img\('(song\/[a-z-]+)'/g)].map(m=>m[1]))];assert.ok(parts.length>10,'moving parts');for(const k of parts)assert.ok(fs.existsSync(path.join(root,'images',k+'.webp')),'no moving part '+k); // the ball that is thrown, the bus wipers…
for(const f of fs.readdirSync(path.join(root,'images/song')))assert.ok(parts.includes('song/'+f.slice(0,-5)),'images/song/'+f+' is not used');
for(const l of fs.readdirSync(path.join(root,'lessons'))){const at=(...f)=>path.join(root,'lessons',l,...f);if(!fs.existsSync(at('song.js')))continue;songs++;
 const w={},html=fs.readFileSync(at('index.html'),'utf8'),order=['song-bar.css','"song.js"','song-bar.js','game.js"'].map(x=>html.indexOf(x));assert.ok(order.every((x,i)=>x>0&&x>(order[i-1]||0)),l+': song files are missing or in the wrong order in index.html');
 new Function('window',fs.readFileSync(at('song.js'),'utf8'))(w);const S=w.AURAL_SONG;for(const f of ['song.m4a','song-turn.m4a'])assert.ok(fs.statSync(at('sounds/sy',f)).size>1e5,l+' '+f);assert.equal(S.tile.length,3,l+' tile');
 const pic=k=>assert.ok(k==='no'||fs.existsSync(k.startsWith('ps/')?path.join(root,'lessons/play-sounds/img',k.slice(3)+'.webp'):path.join(root,'images/cards',k+'.webp')),`${l}: no picture ${k}`);S.tile.forEach(pic);
 let end=0,asks=0;S.lines.forEach((L,i)=>{const tag=`${l} line ${i+1}`,last={};assert.ok(L.say&&L.who.every(x=>singers.includes(x)),tag);assert.ok(L.cards.length>1&&L.cards.length<6,tag+': 2 to 5 cards');
  L.cards.forEach((c,k)=>{const[n,m='pop']=c.split(':');n.split(/[+>]/).forEach(pic);assert.ok(moves.has(m),`${tag}: no move ${m}`);assert.ok(L.sung.some(q=>q[0]===k),`${tag}: card ${k+1} is never sung`);cards++;});
  assert.ok(L.sung[0][1]>=end-.01,tag+': starts before the line before it ends');for(const[c,t,e,who,ask]of L.sung){assert.ok(L.cards[c]&&L.who[who],tag+' word');assert.ok(e>t&&e<=S.sec&&t>=(last[who]??0),`${tag}: word at ${t}`);last[who]=t;end=Math.max(end,e);asks+=ask;}});
 assert.ok(asks,l+': the child has no words in «دورك»');if(w.AURAL_SONG.lines[0].from!=null)assert.ok(S.lines.every((L,i)=>L.from<L.sung[0][1]&&(!i||L.from>S.lines[i-1].from)),l+': verse starts');}
assert.ok(songs>19,'songs');console.log(`PASS: ${songs} songs as picture bars, ${cards} cards, all pictures, moves, sounds and times in place.`);}
execFileSync(process.execPath,[path.join(root,'scripts/sounds-list.cjs'),'--check'],{stdio:'inherit'});
console.log(`PASS: lesson 4 has ${D.sounds.length} sounds, all rounds and pictures complete, sounds.txt up to date.`);
