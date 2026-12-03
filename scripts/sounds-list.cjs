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
 const lines=[`Sounds for lesson ${dir}`,'Record each line as sounds/<number>.m4a (for example 1.m4a); the English line goes in sounds/en/<number>.m4a. Missing files use the device voice until you add them.','Online, new files are picked up automatically; once played they also work offline.',''];
 const gw={};new Function('window',fs.readFileSync(path.join(root,'assets/girl-lines.js'),'utf8'))(gw);
 for(const s of data.sounds){lines.push(`${s.n}.m4a\t${s.text}\t${s.textEn||''}\t(${s.use})`);if(gw.AURAL_GIRL[s.text])lines.push(`${s.n}f.m4a\t${gw.AURAL_GIRL[s.text]}\t\t(for a girl)`);}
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
