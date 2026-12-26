// Fast checks: the app links nowhere back to the main website, the manifest is complete and every lesson is valid.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),root=path.resolve(__dirname,'..');
const walk=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
for(const f of ['index.html','manifest.webmanifest','sw.js',...walk('assets'),...walk('lessons').filter(f=>/\.(html|js|css|json)$/.test(f))])assert.doesNotMatch(fs.readFileSync(path.join(root,f),'utf8'),/speech-website|forms\.html|resources\.html/,f);
const m=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));for(const k of ['id','name','short_name','start_url','scope','display','icons'])assert.ok(m[k],k);
for(const i of m.icons){const b=fs.readFileSync(path.join(root,i.src));assert.equal(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`,i.sizes,i.src);}
const ctx={window:{}};new Function('window',fs.readFileSync(path.join(root,'assets/lessons.js'),'utf8'))(ctx.window);const lessons=ctx.window.AURAL_LESSONS;
assert.ok(Array.isArray(lessons));const ids=new Set();for(const l of lessons){assert.ok(l.id&&l.title&&l.href,JSON.stringify(l));assert.ok(!ids.has(l.id),'duplicate '+l.id);ids.add(l.id);if(!/^https?:/.test(l.href))assert.ok(fs.existsSync(path.join(root,l.href.split(/[#?]/)[0])),'missing '+l.href);}
// Each lesson's station list and goals in lessons.js must match the lesson's own data.js.
for(const l of lessons){assert.ok(Array.isArray(l.stations)&&l.stations.length,'stations '+l.id);const own=path.dirname(path.join(root,l.href.split(/[#?]/)[0])),shared=!fs.existsSync(path.join(own,'guides.js')),dir=shared?path.join(root,'lessons/play-sounds'):own,w={},LV=Array.from({length:l.levels||3},(_,i)=>i+1);
 if(fs.existsSync(path.join(dir,'data.js'))){new Function('window',fs.readFileSync(path.join(dir,'data.js'),'utf8'))(w);const d=Object.values(w)[0];if(d&&d.stations)assert.deepEqual(l.stations.map(s=>s.id),d.stations.map(s=>s.id),'stations differ for '+l.id);}
 const ids=l.stations.map(s=>s.id);for(const v of [1,2,3])for(const g of l.goals?.[v]?.items||[]){assert.ok(g.text,'goal text '+l.id);for(const s of g.stations||[])assert.ok(ids.includes(s),`goal station ${s} in ${l.id}`);}
 assert.ok(!l.cover||fs.existsSync(path.join(root,l.cover)),'missing cover '+l.cover);
 // every station has a parents' guide for each level, in Arabic and English; every goal has English text
 const gw={AURAL_LESSONS:lessons};if(shared)new Function('window',fs.readFileSync(path.join(dir,'data.js'),'utf8'))(gw);new Function('window',fs.readFileSync(path.join(dir,'guides.js'),'utf8'))(gw);const G=gw.AURAL_GUIDES?.[l.id];assert.ok(G,'no guides for '+l.id);
 for(const s of l.stations)for(const v of LV)for(const lg of ['ar','en']){const g=G[s.id]?.[v]?.[lg];assert.ok(g&&g.goal&&g.home?.length&&g.say?.length&&g.tip,`guide ${l.id} ${s.id} L${v} ${lg}`);}
 assert.ok(l.titleEn&&l.stations.every(s=>s.titleEn),'English titles '+l.id);
 for(const v of [1,2,3])for(const g of l.goals?.[v]?.items||[])assert.ok(g.textEn,'English goal '+g.text);
 if(l.cover&&l.cover.endsWith('.svg'))assert.equal((fs.readFileSync(path.join(root,l.cover),'utf8').match(/<svg/g)||[]).length,1,'cover must have one <svg> (dev servers break nested ones): '+l.cover);}
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');for(const f of JSON.parse(sw.match(/SHELL=(\[[^\]]*\])/)[1].replace(/'/g,'"')))if(f!=='./')assert.ok(fs.existsSync(path.join(root,f)),'offline file missing '+f);
console.log(`PASS: stands alone, manifest and icons valid, ${lessons.length} lessons, offline files present.`);
require('child_process').execFileSync(process.execPath,[path.join(root,'scripts/recording-pdf.cjs'),'--check'],{stdio:'inherit'});
// every sound has its spoken (dialect) line and nothing is left over; written text holds no common dialect words
{const gw={};for(const f of ['dialects/sy','girl-lines'])new Function('window',fs.readFileSync(path.join(root,`assets/${f}.js`),'utf8'))(gw);
for(const f of walk('lessons').filter(f=>f.endsWith('sounds.txt'))){const d=f.split('/')[1],rows=fs.readFileSync(path.join(root,f),'utf8').split('\n').map(l=>l.split('\t')).filter(c=>/^\d+\.m4a$/.test(c[0])),D=gw.AURAL_DIALECTS.sy;
 assert.ok(!rows.some(r=>r[1]==='MISSING'),d+': a sound has no spoken line');assert.deepEqual(Object.keys(D.lines[d]).map(Number),rows.map(r=>parseInt(r[0])),d+': spoken lines and sounds differ');for(const n of Object.keys(D.girl[d]||{}))assert.ok(D.lines[d][n],d+': girl line '+n);}
const bad=/(^|[\s«(…،])(شو|وين|مين|هلّق|منيح|كمان|هاد|هاي|هون|يلّي|اللي|بدّي|بدّه|بدها|لازم|متل|تلات|عم|رح|ليش|حطّ|حطّوا|جيبوا|خلّوه|بيصير|دنب|دينات|البسّة|الباص|تيتا|جدّو|عالطاولة|شوي|لاقي|شيل|الصبي)(?=[\s».،؟!…:)]|$)/;
for(const f of ['assets/lessons.js','assets/i18n.js',...walk('lessons').filter(f=>/(data|guides)\.js$/.test(f))]){const src=fs.readFileSync(path.join(root,f),'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/^\s*\/\/.*$/gm,'');for(const m of src.matchAll(/(['"`])((?:(?!\1)[^\\\n])*)\1/g))assert.ok(!bad.test(m[2]),`dialect word in written text, ${f}: ${m[2]}`);}}
// The offline download list must match the files (run: node scripts/offline-list.cjs).
assert.equal(require('child_process').spawnSync(process.execPath,[path.join(root,'scripts/offline-list.cjs'),'--check']).status,0,'assets/offline-files.js is old: run node scripts/offline-list.cjs');
// The publishing recipe must copy every folder the app uses (the images folder was once forgotten: no picture on the live site).
{const w={};new Function('window',fs.readFileSync(path.join(root,'assets/offline-files.js'),'utf8'))(w);const copied=fs.readFileSync(path.join(root,'.github/workflows/pages.yml'),'utf8').match(/cp -R (.*) output\/pages\//)[1].split(' ');
for(const top of new Set(['sw.js',...w.AURAL_OFFLINE.files.map(f=>f[0].split('/')[0])]))assert.ok(copied.includes(top),'.github/workflows/pages.yml does not publish '+top);}
// Covers load as image files (strict XML): no attribute twice in one tag.
for(const f of walk('lessons').filter(f=>f.endsWith('cover.svg')))for(const tag of fs.readFileSync(path.join(root,f),'utf8').match(/<[a-z][^>]*>/g)||[]){const names=[...tag.matchAll(/\s([a-z-]+)="/g)].map(m=>m[1]);assert.equal(new Set(names).size,names.length,f+': an attribute is set twice in '+tag.slice(0,60));}
