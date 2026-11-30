const { chromium, firefox, webkit } = require('playwright');
const engine = process.env.BROWSER_ENGINE || 'chromium';
const engines = {chromium, firefox, webkit};
assertEngine();
function assertEngine(){if(!engines[engine])throw Error('Unknown engine '+engine);}
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const url = name=>pathToFileURL(path.resolve('docs',name)).href;
(async()=>{
 const browser=await engines[engine].launch({headless:true,...(engine==='chromium'?{args:['--no-sandbox']}:{})});
 try {
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url('index.html'));await page.waitForURL('**/ad-graph.html');
 await page.locator('#network .node').first().waitFor();
 assert.equal(await page.locator('#network .node').count(),56);
 assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'true');
 const initial=await page.locator('#network .node').first().getAttribute('transform');
 await page.waitForFunction(x=>document.querySelector('#network .node').getAttribute('transform')!==x,initial);
 await page.locator('#motion').click();
 assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false');
 const node=page.locator('#network .node').first();
 const rect=await node.boundingBox();
 if(rect&&rect.x>=0&&rect.y>=0&&rect.x+rect.width<1440&&rect.y+rect.height<900){
   await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);
   await page.mouse.down();await page.mouse.move(rect.x+rect.width/2+35,rect.y+rect.height/2+20,{steps:5});await page.mouse.up();
   assert.notEqual(await node.getAttribute('transform'),null);
 }
 await page.goto(url('ad-graph.html')+'#kerberos');
 await page.locator('#deepPanel').waitFor({state:'visible'});
 assert.match(await page.locator('#detailTitle').innerText(),/Kerberos/i);
 assert.match(await page.locator('#threatTitle').innerText(),/Kerberoasting/);
 await page.locator('#focus').click();
 assert(await page.locator('#network .node').count()<56);
 await page.locator('#review').check();
 assert.match(await page.locator('#totalReviewed').innerText(),/1\/56/);
 await page.locator('#review').uncheck();
 for(const id of ['ntlm','ca','delegation','key-management','identityrisk','incident-scope']) {
   await page.goto(url('ad-graph.html')+'#'+id);
   await page.locator('#deepPanel').waitFor({state:'visible'});
   assert((await page.locator('#deepBody').innerText()).length>100,id+' article');
   assert.equal(await page.locator('#deepFlow .flow-step').count(),3,id+' diagram');
   assert(await page.locator('#deepRefs a').count()>=2,id+' topic references');
   await page.locator('#deepPanel summary').click();
   assert(await page.locator('#deepAnswer').isVisible(),id+' knowledge check');
 }
 await page.goto(url('ad-graph.html')+'#apps');
 await page.locator('#deepCase').waitFor({state:'visible'});
 assert.match(await page.locator('#deepCase').getAttribute('href'),/case=CS-002/);
 await page.locator('#deepCase').click();
 await page.waitForURL('**/library.html?case=CS-002#incidents');
 assert.equal(await page.locator('#incident-CS-002').getAttribute('open'),'');
 assert.equal(await page.locator('#incidentList details').count(),1);
 await page.goto(url('index.html')+'#practical-labs');await page.waitForURL('**/library.html#practical-labs');
 assert.equal(await page.locator('#labList details').count(),8);
 await page.goto(url('library.html')+'#reference-desk');
 assert.equal(await page.locator('#refResults details').count(),75);
 await page.locator('#refKind').selectOption('AD CS');
 assert.equal(await page.locator('#refResults details').count(),17);
 await page.locator('#refSearch').fill('ESC17');
 assert.equal(await page.locator('#refResults details').count(),1);
 await page.locator('#refResults summary').click();
 assert.match(await page.locator('#refResults details').innerText(),/Server certificate identity assurance/);
 await page.locator('#refSearch').fill('');
 await page.locator('#refKind').selectOption('CVE');
 assert.equal(await page.locator('#refResults details').count(),9);
 await page.locator('#refKind').selectOption('Tool');
 assert.equal(await page.locator('#refResults details').count(),49);
 await page.goto(url('ad-graph.html')+'#template');
 await page.locator('#pkiDesk a').click();
 await page.waitForURL('**/library.html?kind=AD%20CS#reference-desk');
 assert.equal(await page.locator('#refResults details').count(),17);
 assert.deepEqual(errors,[]);
 const mobile=await browser.newPage({viewport:{width:390,height:844},...(engine==='firefox'?{}:{isMobile:true,hasTouch:true}),reducedMotion:'reduce'});
 const mobileErrors=[];mobile.on('pageerror',e=>mobileErrors.push(e.message));
 await mobile.goto(url('ad-graph.html')+'#kerberos');
 assert.equal(await mobile.locator('#motion').getAttribute('aria-pressed'),'false');
 assert.match(await mobile.locator('#graphTitle').innerText(),/Neighborhood/);
 assert(await mobile.locator('#network .node').count()>1);
 assert.equal(await mobile.locator('#detailTitle').innerText(),'Kerberos');
 assert.deepEqual(mobileErrors,[]);
 console.log('Browser smoke checks passed: default animation, pause, node inspection, case navigation, library routing, review state and reduced-motion mobile view.');
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
