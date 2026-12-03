// Writes lessons/<lesson>/sounds/sounds.txt from that lesson's data.js, so the recording list always matches the game.
// Usage: node scripts/sounds-list.cjs            (all lessons)
//        node scripts/sounds-list.cjs --check    (fail if any list is out of date)
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const lessons=fs.readdirSync(path.join(root,'lessons'),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
const PLAY={'01-routines':'b-routines','02-mess':'b-mess','03-move':'b-move'}; // lessons 1–3 share lessons/play-sounds/data.js
function list(dir){
 if(!PLAY[dir]&&dir==='play-sounds')return null;
 const w={};new Function('window',fs.readFileSync(path.join(root,'lessons',PLAY[dir]?'play-sounds':dir,'data.js'),'utf8'))(w);
 const data=PLAY[dir]?{sounds:w.PLAY_DATA.SOUNDS[PLAY[dir]]}:Object.values(w)[0];if(!data?.sounds)return null;
 const gw={};for(const f of ['dialects/sy','girl-lines'])new Function('window',fs.readFileSync(path.join(root,`assets/${f}.js`),'utf8'))(gw);
 const D=gw.AURAL_DIALECTS.sy,L=D.lines[dir]||{},F=D.girl[dir]||{};
 const lines=[`Sounds for lesson ${dir} · spoken: Syrian (written text in the app: standard Arabic)`,'Record each Syrian line as sounds/sy/<number>.m4a (a girl line: <number>f.m4a); the English line goes in sounds/en/<number>.m4a. Missing files use the device voice until you add them.','Columns: file, spoken line, English, use, written line.',''];
 for(const s of data.sounds){lines.push(`${s.n}.m4a\t${L[s.n]||'MISSING'}\t${s.textEn||''}\t(${s.use})\t${s.text}`);if(F[s.n])lines.push(`${s.n}f.m4a\t${F[s.n]}\t\t(for a girl)\t${gw.AURAL_GIRL[s.text]||s.text}`);}
 return lines.join('\n')+'\n';
}
let stale=0;
for(const dir of lessons){
 const text=list(dir);if(text==null)continue;
 const out=path.join(root,'lessons',dir,'sounds','sounds.txt');
 if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==text){console.error('out of date: '+out);stale++;}}
 else{fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,text);console.log('wrote '+path.relative(root,out));}
}
process.exit(stale?1:0);
