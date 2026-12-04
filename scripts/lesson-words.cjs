// Writes assets/lesson-words.js: the picture words of every lesson (Arabic + English), taken from each lesson's data.js.
// The child board (assets/kid-board.js) counts a lesson's words as learned once its first level is passed.
// Run after adding a lesson: node scripts/lesson-words.cjs
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const w={};new Function('window',fs.readFileSync(path.join(root,'assets/lessons.js'),'utf8'))(w);
const AR=/[؀-ۿ]/,clean=s=>String(s).replace(/^(the|a|an) /i,'').replace(/[.…!؟?]/g,'').trim();
const out={};
for(const l of w.AURAL_LESSONS){
 const dir=path.join(root,path.dirname(l.href)),f=path.join(dir,'data.js');if(!fs.existsSync(f))continue;
 const win={};try{new Function('window',fs.readFileSync(f,'utf8'))(win);}catch{continue;}
 const data=Object.values(win).find(v=>v&&typeof v==='object'&&v.sounds);if(!data)continue;
 const words=new Map();
 const take=(ar,en)=>{ar=clean(ar);en=clean(en||'');if(!ar||!AR.test(ar)||ar.split(' ').length>2||/^(في|على|مع|معه|معها|له|لها) /.test(ar)||words.has(ar))return;words.set(ar,en);};
 for(const [k,v] of Object.entries(data)){if(['sounds','stations','pages'].includes(k)||!v||typeof v!=='object'||Array.isArray(v))continue;
  for(const x of Object.values(v)){
   if(Array.isArray(x)&&typeof x[0]==='string'&&AR.test(x[0])){const en=x.slice(1).find(s=>typeof s==='string'&&!AR.test(s));take(x[0],en);}
   else if(x&&typeof x==='object'&&typeof x.text==='string'&&AR.test(x.text)&&x.text.split(' ').length<=3)take(x.text,x.textEn);
   else if(x&&typeof x==='object'&&typeof x.ar==='string')take(x.ar,x.en);
   else if(x&&typeof x==='object'&&typeof x.name==='string'&&AR.test(x.name))take(x.name,x.nameEn||x.en);}}
 out[l.id]=[...words].slice(0,16);
}
const n=Object.values(out).reduce((a,x)=>a+x.length,0);
fs.writeFileSync(path.join(root,'assets/lesson-words.js'),`/* Written by scripts/lesson-words.cjs (do not edit): picture words per lesson, [Arabic, English]. */\nwindow.AURAL_WORDS=${JSON.stringify(out)};\n`);
console.log(`lesson-words: ${n} words in ${Object.keys(out).length} lessons; empty: ${w.AURAL_LESSONS.filter(l=>!(out[l.id]||[]).length).map(l=>l.id).join(',')||'none'}`);
