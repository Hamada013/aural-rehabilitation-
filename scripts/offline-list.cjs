// Writes assets/offline-files.js: every file the app needs offline (pages, code, pictures, recordings) with a short
// content hash. The «تنزيل للعمل بدون إنترنت» button (assets/offline.js) downloads them, and later re-downloads only
// the files whose hash changed (e.g. a new recording). Run after any change to files or recordings:
//   node scripts/offline-list.cjs        (tests/check.cjs fails when the list is old)
const fs=require('fs'),path=require('path'),crypto=require('crypto'),root=path.resolve(__dirname,'..');
const KEEP=/\.(html|js|css|svg|png|webp|webmanifest|json|m4a|mp3|woff2?)$/i;
const walk=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=['index.html','manifest.webmanifest',...walk('assets'),...walk('icons'),...walk('images'),...walk('lessons')].map(f=>f.split(path.sep).join('/')).filter(f=>KEEP.test(f)&&f!=='assets/offline-files.js').sort();
let bytes=0;const list=files.map(f=>{const b=fs.readFileSync(path.join(root,f));bytes+=b.length;return[f,crypto.createHash('sha1').update(b).digest('hex').slice(0,10),b.length];});
const all=crypto.createHash('sha1').update(JSON.stringify(list)).digest('hex').slice(0,12);
const text=`/* Written by scripts/offline-list.cjs (do not edit): [file, content hash, bytes] for offline download. */\nwindow.AURAL_OFFLINE={id:'${all}',bytes:${bytes},files:${JSON.stringify(list)}};\n`;
if(process.argv.includes('--check')){const old=fs.existsSync(path.join(root,'assets/offline-files.js'))?fs.readFileSync(path.join(root,'assets/offline-files.js'),'utf8'):'';process.exit(old===text?0:1);}
fs.writeFileSync(path.join(root,'assets/offline-files.js'),text);
console.log(`offline-list: ${files.length} files, ${(bytes/1048576).toFixed(1)} MB (id ${all})`);
