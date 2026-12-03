// Browser check: plays every station of every lesson at every level (one wrong choice each), checks the repeat round, that
// each station fits the screen, and that nothing throws. Screens go to output/screens.
// Run: APP_PLAYWRIGHT=/path/to/node_modules/playwright node tests/browser.cjs
// Targeted: APP_LESSON=08-animals,04-my-house  APP_ONLY=phone,ipad,landscape,laptop  APP_ENGINE=webkit  APP_LANG=en
const http=require('http'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const pw=require(process.env.APP_PLAYWRIGHT||'playwright');
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.woff2':'font/woff2'};
const server=http.createServer((q,s)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);s.end();return;}s.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);});
const SIZES={phone:{width:390,height:844},ipad:{width:1024,height:768},landscape:{width:844,height:390},laptop:{width:1280,height:664}};
const gw={};new Function('window',fs.readFileSync(path.join(root,'assets/lessons.js'),'utf8'))(gw);
const LESSONS=gw.AURAL_LESSONS.map(l=>({...l,dir:l.href.split('/')[1]})).filter(l=>!process.env.APP_LESSON||process.env.APP_LESSON.split(',').includes(l.dir));
const out=path.join(root,'output/screens');fs.mkdirSync(out,{recursive:true});
// Speech ends at once and long waits are short, so a full run stays quick.
const FAST=()=>{window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'ar',name:'t'},{lang:'en',name:'t'}],cancel(){},addEventListener(){},speak(u){window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),1);}}});window.SpeechSynthesisUtterance=function(x){this.text=x;};const st=window.setTimeout;window.setTimeout=(f,m,...a)=>st(f,m>=20000?m:Math.min(m||0,15),...a);};
// One move: a wrong choice while any are left to make, else a right one. Returns what happened.
const move=w=>{const $=s=>document.querySelector(s);if($('#done').open)return'done';
 const T=window.PLAY_TEST||Object.entries(window).find(([k])=>/_TEST$/.test(k))?.[1],R=T.run();if(!R||!R.round)return'';
 const vis=[...document.querySelectorAll('[data-choice]')].filter(b=>!b.disabled&&b.offsetParent);let ans;
 if(R.round.options&&!R.round.steps)ans=[R.round.answer];
 else{const s=R.round.steps?.[R.step];if(!s){const n=$('#page-next');if(n){n.click();return'next';}const c=$('#tray .choices [data-choice]');if(c)c.click();return'';}
  if(s.taps){vis.find(b=>!b.classList.contains('caught'))?.click();return'';}ans=(s.accept||s.answers||[s.answer]).map(String);}
 if(w>0){const x=vis.find(b=>!ans.includes(b.dataset.choice));if(x&&!$('.is-correct:not(.done)')){x.click();return'wrong';}}
 vis.find(b=>ans.includes(b.dataset.choice)&&!b.classList.contains('done'))?.click();return'';};
const fit=()=>{const s=stage.getBoundingClientRect(),c=stage.firstElementChild,t=tray.getBoundingClientRect();if(!c||c.classList.contains('turn'))return'';const r=c.getBoundingClientRect();
 if(r.top<s.top-2||r.bottom>s.bottom+2||r.left<s.left-2||r.right>s.right+2)return'stage overflow';if(t.bottom>innerHeight+2)return'tray below the screen';
 for(const b of document.querySelectorAll('#tray .choice')){const x=b.getBoundingClientRect();if(x.left<-1||x.right>innerWidth+1||x.top<-1||x.bottom>innerHeight+1)return'choice off screen';const ear=document.getElementById('ear').getBoundingClientRect();if(x.left<ear.right-2&&x.right>ear.left+2&&x.top<ear.bottom-2&&x.bottom>ear.top+2)return'choice covers the listen button';if(x.width<44||x.height<44)return'choice too small';}return'';};
(async()=>{await new Promise(r=>server.listen(0,r));const base=`http://localhost:${server.address().port}/`,errors=[];let played=0;
 const browser=await pw[process.env.APP_ENGINE||'chromium'].launch();
 for(const[name,viewport]of Object.entries(SIZES)){if(process.env.APP_ONLY&&!process.env.APP_ONLY.split(',').includes(name))continue;
  const c=await browser.newContext({viewport,hasTouch:true,serviceWorkers:'block'});await c.route(/gstatic|googleapis/,r=>r.abort());const page=await c.newPage();
  page.on('pageerror',e=>errors.push(`${name}: ${e.message}`));await page.addInitScript(FAST);
  // the start screen, opened the therapist's way, then the 013 lock on the home page
  await page.goto(base);await page.waitForSelector('dialog.speech-entry');await page.evaluate(lang=>{if(lang)localStorage.setItem('aural:lang',lang);localStorage.setItem('aural-rehabilitation-children-v1',JSON.stringify({schema:1,active:'t1',children:[{id:'t1',name:'سارة',created:new Date().toISOString(),aural:{kid:{gender:'girl'}}}],deletedChildren:{}}));},process.env.APP_LANG||'');
  await page.goto(base);await page.click('dialog.speech-entry [data-therapist]');await page.fill('dialog.speech-entry [data-key]','013');await page.waitForSelector('dialog.speech-entry',{state:'detached'});
  await page.waitForSelector('.stop-btn[data-lesson]');if(await page.$$eval('.stop-btn[data-lesson]',e=>e.length)!==gw.AURAL_LESSONS.length)errors.push(`${name}: road map is missing lessons`);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push(`${name}: home scrolls sideways`);
  await page.click('#therapist-lock');await page.fill('#pin-code','013');await page.click('#pin-form [type=submit]');await page.waitForFunction(()=>window.AURAL_STORE.therapist());
  await page.screenshot({path:`${out}/home-${name}.png`});
  for(const l of LESSONS)for(let lv=1;lv<=(l.levels||3);lv++){
   await page.goto(base+l.href+'?test');await page.waitForSelector('.station');await page.click(`[data-level="${lv}"]`);if(lv===1)await page.screenshot({path:`${out}/${l.dir}-map-${name}.png`});
   for(const s of l.stations){const tag=`${name} ${l.dir} L${lv} ${s.id}`;await page.click(`[data-station="${s.id}"]`);if(await page.$('#coach[open]'))await page.click('#coach-go');
    let wrong=1,done=false,book=false,shot=false;for(let i=0;i<420&&!done;i++){await page.waitForTimeout(15);
     if(!shot&&await page.$('#tray .choices:not(.hidden) [data-choice], #stage [data-choice]:not([disabled])')){shot=true;await page.waitForTimeout(350);const bad=await page.evaluate(fit);if(bad)errors.push(`${tag}: ${bad}`);await page.screenshot({path:`${out}/${l.dir}-${s.id}-L${lv}-${name}.png`});}
     const r=await page.evaluate(move,wrong);if(r==='wrong')wrong--;if(r==='next')book=true;if(r==='done')done=true;}
    if(!done){errors.push(`${tag}: did not finish`);await page.goto(base+l.href+'?test');await page.waitForSelector('.station');await page.click(`[data-level="${lv}"]`);continue;}
    const last=await page.evaluate(()=>window.AURAL_STORE.log().at(-1));if(last.l!==l.id||last.s!==s.id||last.v!==lv)errors.push(`${tag}: result not saved`);
    if(wrong===0&&!book){if(last.pct===100)errors.push(`${tag}: a wrong choice still scored 100%`);}
    played++;await page.click('#done-map');await page.waitForSelector('#map:not([hidden])');}}
  await c.close();}
 await browser.close();server.close();if(errors.length){console.error('FAIL\n'+errors.join('\n'));process.exit(1);}
 console.log(`PASS: ${played} stations played. Screens in output/screens.`);
})().catch(e=>{console.error(e);server.close();process.exit(1);});
