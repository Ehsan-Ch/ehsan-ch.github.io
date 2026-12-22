import assert from 'node:assert/strict';
import {launchChromium} from './browser-runtime.mjs';
import {testMaintenanceBrowser} from './browser-maintenance.mjs';
import AxeBuilder from '@axe-core/playwright';
import {createHash} from 'node:crypto';
import {existsSync,mkdirSync,readFileSync,statSync,writeFileSync} from 'node:fs';
import {extname,resolve,sep} from 'node:path';
import {loadData,root,writeJSON} from '../scripts/data.mjs';

const origin='https://portfolio.test',dist=resolve(root,'dist'),d=loadData(),out=resolve(root,process.env.EVIDENCE_DIR||'.work/browser-results');
mkdirSync(out,{recursive:true});
const browser=await launchChromium();
const report={browser:browser.version(),utc:new Date().toISOString(),origin:'Playwright intercepted local static output',errors:[],locales:[],widths:[],axe:[],features:{},timings:{}};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.glb':'model/gltf-binary','.png':'image/png','.woff2':'font/woff2','.txt':'text/plain','.pdf':'application/pdf'};
const bytes=new Map();
async function context(config={}){
 const ctx=await browser.newContext({deviceScaleFactor:1,locale:'en-GB',...config});
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url());if(u.origin!==origin)return r.abort();
  let path=resolve(dist,'.'+decodeURIComponent(u.pathname));if(path!==dist&&!path.startsWith(dist+sep))return r.abort();
  if(existsSync(path)&&statSync(path).isDirectory())path=resolve(path,'index.html');
  if(!existsSync(path)){report.errors.push('404 '+u.pathname);return r.fulfill({status:404,body:''});}
  if(!bytes.has(path))bytes.set(path,readFileSync(path));
  return r.fulfill({status:200,contentType:mime[extname(path)]||'application/octet-stream',body:bytes.get(path)});
 });
 ctx.on('page',page=>page.on('pageerror',e=>report.errors.push(String(e.message))));return ctx;
}
const perf=()=>performance.now();
async function setViewport(page,width,height){
 await page.setViewportSize({width,height});
 await page.waitForFunction(([w,h])=>window.innerWidth===w&&window.innerHeight===h,[width,height]);
 await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
}
const baseline=JSON.parse(readFileSync(resolve(root,'docs/project/evidence/design/geometry-v1.json'),'utf8'));
const metric=async page=>page.evaluate(()=>{
 const e=document.querySelector('h1'),r=e.getBoundingClientRect(),nav=document.querySelector('.nav').getBoundingClientRect();
 return {x:r.x,y:r.y,w:r.width,h:r.height,font:getComputedStyle(e).fontSize,navHeight:nav.height,width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth};
});
const requestReady=async(p,path='')=>{await p.goto(origin+'/'+path,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);};
async function audits(p,name){const results=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();report.axe.push({name,violations:results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,4).map(n=>n.target)}))});}
report.scope=process.env.PORTFOLIO_BROWSER_SCOPE==='maintenance'?'maintenance':'full';
try{
 if(report.scope==='full'){
 const ctx=await context({viewport:{width:1440,height:900},reducedMotion:'reduce'}),p=await ctx.newPage();
 const start=perf();await requestReady(p);report.timings.firstLocalHomeMs=Math.round(perf()-start);assert.equal(await p.locator('[data-role-id]').count(),d.profile.experience.length);assert.equal(await p.locator('[data-cv-point]').count(),d.profile.experience.flatMap(r=>r.points||[]).length);
 await p.locator('#cv-projects>summary').click();assert.equal(await p.locator('[data-cv-project]:visible').count(),d.profile.selectedResearch.filter(r=>r.inCurrentCV!==false).length);report.features.cv=true;
 for(const [w,h] of [[1920,1080],[1440,900],[1280,720],[768,1024],[390,844]]){
  await setViewport(p,w,h);await p.evaluate(()=>scrollTo(0,0));const geometry=await metric(p);report.widths.push({viewport:[w,h],...geometry});assert.ok(!geometry.overflow,'Home overflow at '+w);const expected=baseline.widths.find(row=>row.width===w);assert.ok(expected);for(const field of ['x','y','navHeight'])assert.ok(Math.abs(geometry[field]-expected[field])<=baseline.toleranceCssPx,'Geometry '+field+' at '+w);assert.equal(geometry.font,expected.font);await p.screenshot({path:resolve(out,'home-'+w+'x'+h+'.jpg'),type:'jpeg',quality:78,animations:'disabled'});
 }
 await setViewport(p,1440,900);await audits(p,'English home');
 await p.locator('#language-open').click();await p.locator('#language-query').fill('Persian');await p.locator('#language-query').press('ArrowDown');await p.keyboard.press('Enter');await p.waitForURL('**/fa/');assert.equal(await p.locator('html').getAttribute('dir'),'rtl');
 assert.equal(await p.evaluate(()=>localStorage.getItem('portfolio.language')),'fa');
 await p.goto(origin+'/');await p.waitForURL('**/fa/');await p.goto(origin+'/da/');assert.equal(await p.locator('html').getAttribute('lang'),'da');report.features.localeAndPersistence=true;
 await p.locator('#theme').click();assert.equal(await p.locator('html').getAttribute('data-theme'),'light');await p.reload();assert.equal(await p.locator('html').getAttribute('data-theme'),'light');await p.locator('#theme').click();report.features.theme=true;
 await p.goto(origin+'/projects/');const original=d.snapshot.repositories.length+d.manual.length;assert.equal(await p.locator('.archive-card:visible').count(),Math.min(12,original));
 const needle=d.snapshot.repositories[0].name;const card=p.locator('.archive-card[data-id="'+d.snapshot.repositories[0].id+'"]');const title=await card.getAttribute('data-title');await p.locator('[name=q]').fill(title);assert.ok(await card.isVisible());await p.locator('[name=q]').fill('zz-unmatched-19874');assert.ok(await p.locator('#no-results').isVisible());await p.locator('#filters button[type=reset]').click();await p.waitForFunction(()=>document.querySelector('#no-results').hidden);await p.locator('[data-next]').click();assert.ok(p.url().includes('p=2'));await p.reload();assert.ok(await p.locator('[data-prev]').isEnabled());await p.locator('[data-prev]').click();
 await p.getByRole('combobox').nth(0).selectOption({index:1});const cat=await p.locator('[name=category]').inputValue();assert.ok(await p.locator('.archive-card:visible').evaluateAll((cs,c)=>cs.every(x=>x.dataset.category===c),cat));await p.locator('#filters button[type=reset]').click();
 await p.locator('[name=sort]').selectOption('stars');const nums=await p.locator('.archive-card:visible').evaluateAll(cs=>cs.map(c=>Number(c.dataset.stars)));assert.deepEqual(nums,[...nums].sort((a,b)=>b-a));await audits(p,'Archive');report.features.archive=true;
 const id=d.snapshot.repositories[0].id;await p.goto(origin+'/fa/projects/'+id+'/');await p.reload();assert.ok(await p.locator('.project-detail').isVisible());await audits(p,'Persian project');report.features.deepLinks=true;
 let t=perf();
 for(const [w,h] of [[1280,720],[390,844]]){
  await setViewport(p,w,h);
  for(const l of d.registry){const stem=l.id==='en'?'':l.id+'/';await p.goto(origin+'/'+stem+'projects/',{waitUntil:'load'});await p.waitForFunction(()=>document.querySelector('#result-count')?.textContent.length>0&&document.querySelectorAll('.archive-card:not([hidden])').length<=12);
  const a=await p.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,overflow:document.documentElement.scrollWidth>innerWidth}));assert.equal(a.lang,l.id);assert.equal(a.dir,l.dir);assert.ok(!a.overflow,'Archive overflow '+l.id+' '+w);
  await p.locator('[name=q]').fill(title);assert.ok(await p.locator('.archive-card[data-id="'+id+'"]').isVisible(),'Search '+l.id);
  if(l.id==='en')await p.evaluate(()=>localStorage.removeItem('portfolio.language'));
  await p.goto(origin+'/'+stem,{waitUntil:'load'});const g=await metric(p);assert.ok(!g.overflow,'Home overflow '+l.id+' '+w);report.locales.push({id:l.id,width:w,passed:true});
  if(w===390&&['fa','da','zh-Hans','am','hi'].includes(l.id))await p.screenshot({path:resolve(out,'script-'+l.id+'.jpg'),type:'jpeg',quality:74,animations:'disabled'});
  }
 }
 report.timings.allLocaleSmokeMs=Math.round(perf()-t);await ctx.close();
 const live=await context({viewport:{width:1440,height:900},reducedMotion:'no-preference'});const page=await live.newPage();await page.goto(origin+'/');
 const model=page.locator('[data-scene=computer]');await page.waitForFunction(()=>document.querySelector('[data-scene=computer]').dataset.state==='live',null,{timeout:35000});
 const canvas=model.locator('canvas');await canvas.focus();const before=createHash('sha256').update(await canvas.screenshot()).digest('hex');await canvas.press('ArrowRight');await page.waitForTimeout(120);const after=createHash('sha256').update(await canvas.screenshot()).digest('hex');assert.notEqual(before,after);await canvas.press('Home');await page.screenshot({path:resolve(out,'home-live-1440x900.jpg'),type:'jpeg',quality:80});
 await canvas.evaluate(c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());await page.waitForFunction(()=>document.querySelector('[data-scene=computer]').dataset.state==='poster');await page.locator('[data-scene=earth]').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('[data-scene=earth]').dataset.state==='live',null,{timeout:35000});await page.locator('[data-motion]').click();assert.equal(await page.locator('[data-motion]').getAttribute('aria-pressed'),'false');report.features.webgl=true;await live.close();
 const off=await context({viewport:{width:1280,height:720},reducedMotion:'no-preference'});await off.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...args){return ['webgl','webgl2','experimental-webgl'].includes(t)?null:orig.call(this,t,...args);};});const bad=await off.newPage();await bad.goto(origin+'/');await bad.waitForFunction(()=>document.querySelector('[data-scene=computer]').dataset.reason==='unavailable');assert.ok(await bad.locator('[data-scene=computer] img').isVisible());report.features.noWebGL=true;await off.close();
 }
 await testMaintenanceBrowser({context,data:d,dist,origin,report});
 assert.deepEqual(report.errors,[],'Browser page errors and missing assets');assert.equal(report.axe.flatMap(a=>a.violations).filter(v=>v.impact==='critical'||v.impact==='serious').length,0,'Review serious accessibility findings');
 console.log(report.scope==='full'?'Passed '+report.locales.length+' locale/viewport cases and '+report.widths.length+' reference viewports.':'Targeted maintenance suite.');
 console.log('Passed '+report.maintenance.length+' updated-content browser cases and the live 3D maintenance scenario.');
}catch(error){report.failure=String(error.stack||error);throw error;}finally{writeJSON(resolve(out,'report.json'),report);await browser.close();}
