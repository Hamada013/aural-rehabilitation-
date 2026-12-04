// Writes each lesson's cover.svg (its picture on the road map) from the lesson's own art.js.
// The file has a single <svg> (nested ones become <g transform>) and a fixed size, so every browser and
// dev server (e.g. VS Code Live Server, which injects a script before the first </svg>) shows it.
// Usage: node scripts/cover.cjs
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const LESSONS={
 '04-my-house':w=>w.HOUSE_ART.house({roof:'red',door:'blue',window:'yellow',curtain:'red',chimney:'brick'}),
 '05-my-kitchen':w=>w.KITCHEN_ART.hero(),
 '06-transport':w=>w.TRANSPORT_ART.hero(),
 '07-buses':w=>w.BUSES_ART.hero(),
 '08-animals':w=>w.ANIMALS_ART.hero(),
 '09-cats-dogs':w=>w.PETS_ART.hero(),
 '10-body':w=>w.BODY_ART.hero(),
 '11-faces':w=>w.FACES_ART.hero(),
 '12-food':w=>w.FOOD_ART.hero(),
 '13-fruits':w=>w.FRUITS_ART.hero(),
 '14-zoo':w=>w.ZOO_ART.hero(),
 '15-monkeys':w=>w.MONKEYS_ART.hero(),
 '16-birds':w=>w.BIRDS_ART.hero(),
 '17-nature':w=>w.NATURE_ART.hero(),
 '18-bugs':w=>w.BUGS_ART.hero(),
 '19-ocean':w=>w.OCEAN_ART.hero(),
 '20-sharks':w=>w.SHARKS_ART.hero(),
 '21-clothes':w=>w.CLOTHES_ART.hero(),
 '22-hats':w=>w.HATS_ART.hero(),
 '23-colours':w=>w.COLOURS_ART.hero(),
 '24-shapes':w=>w.SHAPES_ART.hero(),
 '25-jobs':w=>w.JOBS_ART.hero(),
 '26-fire':w=>w.FIRE_ART.hero(),
 '27-family':w=>w.FAMILY_ART.hero(),
 '28-hobbies':w=>w.HOBBIES_ART.hero(),
 '29-tales':w=>w.TALES_ART.hero(),
 '30-pony':w=>w.PONY_ART.hero(),
 '31-shop':w=>w.SHOP_ART.hero(),
 '32-picnic':w=>w.PICNIC_ART.hero(),
 '33-birthday':w=>w.BIRTHDAY_ART.hero()
};
for(const[dir,draw]of Object.entries(LESSONS)){
const d=path.join(root,'lessons',dir),w={};
const pre=[...fs.readFileSync(path.join(d,'index.html'),'utf8').matchAll(/<script src="(\.\.\/[^"]+art\.js)"/g)].map(m=>m[1]);
for(const f of [...pre,'data.js','art.js'])new Function('window',fs.readFileSync(path.join(d,f),'utf8'))(w);
let s=draw(w);
s=s.replace(/ class="[^"]*"/g,'').replace(/ aria-hidden="true"| focusable="false"/g,'');
// Flatten nested <svg x y width height viewBox overflow="visible"> into transformed groups (innermost first).
const attr=(t,n)=>(t.match(new RegExp(`\\s${n}="([^"]*)"`))||[])[1];
for(;;){
 const m=s.match(/<svg(?![^>]*xmlns)([^>]*)>((?:(?!<svg)[\s\S])*?)<\/svg>/);
 if(!m||!attr(m[1],'x'))break;
 const[x,y,wd,ht]=['x','y','width','height'].map(n=>+attr(m[1],n)),[vx,vy,vw,vh]=attr(m[1],'viewBox').split(/\s+/).map(Number);
 s=s.replace(m[0],`<g transform="translate(${x} ${y}) scale(${+(wd/vw).toFixed(4)} ${+(ht/vh).toFixed(4)}) translate(${-vx} ${-vy})">${m[2]}</g>`);
}
// Only the outer <svg> is left: give it the namespace and a fixed size.
s=s.replace(/^<svg([^>]*)>/,(_,a)=>`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250"${a}>`);
if((s.match(/<svg/g)||[]).length!==1)throw new Error('nested <svg> left in cover');
fs.writeFileSync(path.join(d,'cover.svg'),s+'\n');
console.log(`wrote lessons/${dir}/cover.svg`);
}
