// Builds recordings.pdf and recordings.html (the review page, where changes are typed): every lesson's lines to record (from lessons/*/sounds/sounds.txt), one section per lesson, with a
// tick for lines already recorded (the .m4a exists). Run again after adding a lesson or recording files:
//   node scripts/sounds-list.cjs && NODE_PATH=<folder with node_modules/playwright> node scripts/recording-pdf.cjs
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
global.window={};require(path.join(root,'assets/lessons.js'));
const LESSONS=window.AURAL_LESSONS||[];
const esc=s=>String(s??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

// one section per lessons/<folder>/sounds/sounds.txt, in road order (folders are numbered)
const dirs=fs.readdirSync(path.join(root,'lessons')).filter(d=>fs.existsSync(path.join(root,'lessons',d,'sounds/sounds.txt'))).sort();
const titleOf=d=>{const ls=LESSONS.filter(l=>l.href.startsWith(`lessons/${d}/`));return ls.length?ls.map(l=>l.title).join(' · '):d;};
const sections=dirs.map(d=>{
 const lines=fs.readFileSync(path.join(root,'lessons',d,'sounds/sounds.txt'),'utf8').split('\n')
  .map(l=>l.split('\t')).filter(c=>/^\d+f?(\.m4a)?$/.test(c[0]))
  .map(([n,ar,en,use,msa])=>{n=n.replace('.m4a','');return{n,ar,en,msa,use:(use||'').replace(/^\(|\)$/g,''),
   done:fs.existsSync(path.join(root,'lessons',d,'sounds/sy',n+'.m4a')),doneEn:fs.existsSync(path.join(root,'lessons',d,'sounds/en',n+'.m4a'))};});
 return{d,title:titleOf(d),lines};
});
const total=sections.reduce((a,s)=>a+s.lines.length,0),done=sections.reduce((a,s)=>a+s.lines.filter(l=>l.done).length,0);
const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
const html=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:Baloo;src:url("file://${path.join(root,'assets/fonts/baloo-bhaijaan-2-arabic.woff2')}")}
@page{size:A4;margin:14mm 12mm}
body{font-family:Baloo,"Geeza Pro",sans-serif;color:#22445a;font-size:11pt;margin:0}
h1{font-size:20pt;margin:0}.meta{color:#587082;margin:2px 0 10px}
.how{background:#f2f8fb;border-radius:10px;padding:8px 12px;margin-bottom:12px;font-size:10pt;line-height:1.6}
h2{font-size:14pt;margin:16px 0 6px;padding:6px 10px;background:#e4f4ee;border-radius:8px;break-after:avoid}
h2 small{font-weight:400;color:#587082;font-size:10pt}
table{width:100%;border-collapse:collapse}tr{break-inside:avoid}
th{font-size:9pt;color:#587082;text-align:start;border-bottom:1.5px solid #22445a;padding:3px 4px}
td{border-bottom:1px solid #dbe7ee;padding:5px 4px;vertical-align:top}
tr.f td{background:#fdf0f4}td.n{width:30px;font-weight:700;text-align:center}td.f{width:54px;direction:ltr;text-align:center;color:#587082;font-size:9pt}
td.ar{font-size:12.5pt;font-weight:600;width:38%}td.en{direction:ltr;text-align:left;color:#3d5566;font-size:10pt}
.msa{display:block;font-weight:400;font-size:9.5pt;color:#587082}.use{display:block;color:#8a9aa6;font-size:8.5pt;font-weight:400;direction:ltr;text-align:right}
td.ok{width:44px;text-align:center}.box{display:inline-block;width:13px;height:13px;border:1.5px solid #22445a;border-radius:3px;vertical-align:middle}
.box.on{background:#2e9e5b;border-color:#2e9e5b}.box.on::after{content:"";display:block;width:4px;height:7px;margin:1px 0 0 4px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
</style></head><body>
<h1>التأهيل السمعي · أصوات للتسجيل</h1>
<p class="meta"><bdi dir="ltr">${date}</bdi> · ${total} جملة · مسجّل منها ${done}</p>
<div class="how">سجّل كل جملة بملف اسمه رقمها، مثلاً الجملة ١٢ ← <bdi dir="ltr"><b>12.m4a</b></bdi>، وضعه في مجلد <b dir="ltr">sounds/sy</b> في الدرس، والإنكليزي في <b dir="ltr">sounds/en</b>. سجّل السطر الكبير (اللهجة السورية)؛ والسطر الصغير تحته هو النص المكتوب في التطبيق بالفصحى.
السطر الوردي هو نفس الجملة للبنت، وملفه رقمها مع حرف f، مثلاً <bdi dir="ltr"><b>12f.m4a</b></bdi>.
صوت دافئ وغنائي وبطيء قليلاً، والمربّع الأخضر يعني أن الملف موجود. يُحدَّث هذا الملف مع كل درس جديد.</div>
${sections.map(s=>`<h2>${esc(s.title)} <small dir="ltr">lessons/${esc(s.d)}/sounds/sy · ${s.lines.length}</small></h2>
<table><thead><tr><th>#</th><th>عربي</th><th>English</th><th>ملف</th><th>ع / En</th></tr></thead><tbody>
${s.lines.map(l=>`<tr${/f$/.test(l.n)?' class="f"':''}><td class="n">${l.n}</td><td class="ar">${esc(l.ar)}<span class="msa">${esc(l.msa)}</span>${/f$/.test(l.n)?'<span class="use" style="display:block">للبنت</span>':l.use?`<span class="use" style="display:block">${esc(l.use)}</span>`:''}</td><td class="en">${esc(l.en)}</td><td class="f">${l.n}.m4a</td><td class="ok"><span class="box${l.done?' on':''}"></span> ${/f$/.test(l.n)?'':`<span class="box${l.doneEn?' on':''}"></span>`}</td></tr>`).join('')}
</tbody></table>`).join('')}
</body></html>`;
// recordings.pdf.hash remembers which lines the PDF was made from: --check (run by tests/check.cjs) fails when it is old.
const hash=require('node:crypto').createHash('sha1').update(JSON.stringify(sections)+fs.readFileSync(path.join(root,'scripts/recordings-page.html'),'utf8')).digest('hex'),stamp=path.join(root,'scripts/recordings.pdf.hash');
if(process.argv.includes('--check')){
 const ok=fs.existsSync(path.join(root,'recordings.pdf'))&&fs.existsSync(path.join(root,'recordings.html'))&&fs.existsSync(stamp)&&fs.readFileSync(stamp,'utf8').trim()===hash;
 if(!ok)console.error('recordings.pdf is out of date: NODE_PATH=../vocabulary-builder/node_modules node scripts/recording-pdf.cjs');
 process.exit(ok?0:1);
}
// recordings.html: the same lines with empty boxes to type changes.
fs.writeFileSync(path.join(root,'recordings.html'),fs.readFileSync(path.join(root,'scripts/recordings-page.html'),'utf8').replace('/*DATA*/[]',()=>JSON.stringify(sections).replace(/</g,'\\u003c')));
(async()=>{
 const {chromium}=require('playwright');
 const b=await chromium.launch(),p=await b.newPage();
 const tmp=path.join(root,'.recordings.html');fs.writeFileSync(tmp,html);
 await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:path.join(root,'recordings.pdf'),format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
  footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#8a9aa6"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',margin:{top:'14mm',bottom:'16mm',left:'12mm',right:'12mm'}});
 fs.unlinkSync(tmp);await b.close();fs.writeFileSync(stamp,hash+'\n');
 console.log(`recordings.pdf: ${sections.length} lessons, ${total} lines, ${done} recorded.`);
})();
