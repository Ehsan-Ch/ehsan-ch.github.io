import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createInterface} from 'node:readline';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {root, writeJSON} from '../scripts/data.mjs';
import {launchChromium} from './browser-runtime.mjs';

const server = spawn(process.execPath,['scripts/serve.mjs','--port','0'],{cwd:root,stdio:['ignore','pipe','inherit']});
const lines = createInterface({input:server.stdout});
const stopped = once(server,'exit');
const startup = new Promise((done,fail) => {
  lines.on('line',line => {
    const match = /http:\/\/127\.0\.0\.1:\d+/.exec(line);
    if (match) done(match[0]);
  });
  server.once('error',fail);
  server.once('exit',code => fail(Error('Preview exited with code ' + code)));
});
const report = {utc:new Date().toISOString(), measurement:'Chromium loopback HTTP; GNU/Linux; 1x DPR; synthetic link shaping; fresh browser context per profile',
  targets:{lcpMs:2500,cls:0.1},budgets:{compressedEntryKiB:180,mobileInitialModelBytes:0},cases:[]};
let browser;
try {
  const origin = await startup;
  browser = await launchChromium();
  report.browser = browser.version();
  for (const [label,width,height,reducedMotion,latency,downMbps] of [
    ['desktop',1440,900,'no-preference',20,20],
    ['mobile',390,844,'no-preference',60,4],
    ['desktop-reduced-motion',1440,900,'reduce',20,20]
  ]) {
    const ctx = await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion,locale:'en-GB'});
    try {
      const page = await ctx.newPage();
      const session = await ctx.newCDPSession(page);
      await session.send('Network.enable');
      await session.send('Network.setBlockedURLs',{urls:['*://raw.githubusercontent.com/*']});
      await session.send('Network.emulateNetworkConditions',{offline:false,latency,
        downloadThroughput:downMbps*1000000/8,uploadThroughput:downMbps*1000000/16});
      await page.addInitScript(() => {
        window.portfolioLab = {lcpMs:null,cls:0,interactionMs:null};
        let group = 0, start = 0, previous = 0;
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) window.portfolioLab.lcpMs = e.startTime;
        }).observe({type:'largest-contentful-paint',buffered:true});
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) {
            if (e.hadRecentInput) continue;
            if (e.startTime-previous > 1000 || e.startTime-start > 5000) {group = 0; start = e.startTime;}
            group += e.value; previous = e.startTime;
            window.portfolioLab.cls = Math.max(window.portfolioLab.cls,group);
          }
        }).observe({type:'layout-shift',buffered:true});
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) if (e.interactionId)
            window.portfolioLab.interactionMs = Math.max(window.portfolioLab.interactionMs || 0,e.duration);
        }).observe({type:'event',buffered:true,durationThreshold:16});
      });
      await page.goto(origin+'/',{waitUntil:'load'});
      await page.evaluate(() => document.fonts.ready);
      if (label === 'desktop') await page.waitForSelector('[data-scene=computer][data-state=live]',{timeout:35000});
      await page.waitForFunction(() => window.portfolioLab.lcpMs !== null);
      await page.evaluate(() => document.getElementById('theme').addEventListener('click', event => {
        const start = event.timeStamp;
        requestAnimationFrame(() => requestAnimationFrame(end => {window.portfolioLab.clickToSecondFrameMs=Math.max(0,end-start);}));
      }, {once:true}));
      await page.locator('#theme').click();
      await page.waitForFunction(() => window.portfolioLab.clickToSecondFrameMs !== undefined);
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      const results = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const resources = performance.getEntriesByType('resource').filter(e => new URL(e.name).origin === location.origin)
          .map(e => ({path:new URL(e.name).pathname,bytes:e.encodedBodySize,transfer:e.transferSize}));
        return {...window.portfolioLab, fcpMs:performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? null,
          domMs:nav.domContentLoadedEventEnd, resources:[{path:'/',bytes:nav.encodedBodySize,transfer:nav.transferSize},...resources]};
      });
      const entry = results.resources.filter(x => x.path === '/' || /\/bundles\/client-[^/]+\.(?:css|js)$/.test(x.path));
      const compressedEntry = entry.reduce((n,x) => n + gzipSync(readFileSync(resolve(root,'dist',x.path === '/' ? 'index.html' : x.path.slice(1)))).length,0);
      const modelBytes = results.resources.filter(x => x.path.endsWith('.glb')).reduce((n,x) => n+x.bytes,0);
      const transfer = results.resources.reduce((n,x) => n+x.transfer,0);
      const {resources,...metrics} = results;
      const row = {label,viewport:[width,height],latencyMs:latency,downloadMbps:downMbps,reducedMotion,
        ...metrics,initialRequests:resources.length,transferBytes:transfer,compressedEntryBytes:compressedEntry,modelBytes,
        lcpTargetMet:metrics.lcpMs<=report.targets.lcpMs,clsTargetMet:metrics.cls<=report.targets.cls};
      report.cases.push(row);
      assert.ok(metrics.lcpMs > 0 && metrics.fcpMs > 0 && transfer > 0);
      assert.ok(compressedEntry <= report.budgets.compressedEntryKiB*1024,'Initial HTML and entry bundles exceed compressed budget');
      if(label !== 'desktop') assert.equal(modelBytes,0,'Unexpected first-load 3D download');
    } finally {await ctx.close();}
  }
  console.log(JSON.stringify(report.cases.map(({label,lcpMs,cls,transferBytes,modelBytes}) => ({label,lcpMs,cls,transferBytes,modelBytes}))));
} catch (error) {
  report.failure = String(error.message || error);throw error;
} finally {
  writeJSON(resolve(root,process.env.EVIDENCE_DIR||'.work/browser-results','performance.json'),report);
  if(browser) await browser.close();
  lines.close();if(server.exitCode === null) server.kill();
  await stopped;
}
