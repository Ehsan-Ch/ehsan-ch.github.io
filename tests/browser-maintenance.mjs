import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {tsImport} from 'tsx/esm/api';
import {hash, projectList} from '../scripts/data.mjs';
import {localeView} from '../scripts/i18n.mjs';
import {pdf} from './fixture-pdf.mjs';

const {renderPage} = await tsImport('../studio/app/document.tsx', import.meta.url);

function pagesFor(data, locale, dist) {
  const d = structuredClone(data);
  const addedRole = 'fixture-added-role';
  const fallbackImage = '/content/projects/media/fixture-unavailable.webp';
  const title = 'Fixture Δ • پژوهش • 研究 • अध्ययन';
  d.profile.methods = [];
  d.profile.publications = [];
  d.profile.selectedResearch = [];
  d.profile.experience.push({id:addedRole, role:'Engineering simulation', organisation:'Layout fixture', fromDate:'2026-03',
    toDate:null, summary:('A long verified-content layout sample with mixed direction text: پژوهش / 解析 / परीक्षण. ').repeat(34)});
  d.manual.push({schemaVersion:1, id:'layout-probe', title, summary:'Synthetic project for an offline browser test.',
    category:'other', featured:true, priority:0, image:fallbackImage, imageAlt:'A preview for the maintenance fixture', mediaLicense:'Synthetic test only'});
  const projects = projectList(d);
  const project = projects.find(x => x.id === 'm-layout-probe');
  const v = localeView(d,locale);
  const src = readFileSync(resolve(dist, 'index.html'), 'utf8');
  const js = /<script type="module" src="([^"]+)"/.exec(src)[1];
  const css = /<link rel="stylesheet" href="([^"]+)"/.exec(src)[1];
  const bytes = pdf('Public synthetic sample solely for the test');
  const base = locale === 'en' ? '/' : '/' + locale + '/';
  const edition = d.registry.find(l => l.id === locale);
  const complete = locale === 'en';
  const common = {locale:edition, catalog:d.registry, completed:['en'], complete, profile:d.profile, projects,
    strings:v.values, fallback:v.fallback, cv:{locale:'en', path:'/cv.pdf', date:'2026-12-01', sha256:hash(bytes)}};
  const responses = new Map([
    ['/cv.pdf', {status:200, contentType:'application/pdf', body:bytes}],
    [fallbackImage, {status:404, contentType:'text/plain', body:'Missing fixture media'}]
  ]);
  for (const [section, path] of [['home',base],['archive',base+'projects/'],['project',base+'projects/'+project.id+'/']]) {
    responses.set(path,{status:200, contentType:'text/html; charset=utf-8', body:renderPage({...common, section, project:section === 'project' ? project : undefined}, js, css)});
  }
  return {responses, bytes, base, title, id:project.id, addedRole, locale:edition};
}

function layout(page) {
  return page.evaluate(() => {
    const rect = selector => {
      const r = document.querySelector(selector).getBoundingClientRect();
      return {x:r.x, y:r.y, w:r.width, h:r.height};
    };
    return {nav:rect('.nav'), brand:rect('.brand'), hero:rect('.hero'), model:rect('[data-scene=computer]'), photo:rect('.work-image')};
  });
}

export async function testMaintenanceBrowser({context, data, dist, origin, report}) {
  const rows = [];
  for (const [locale,width,height] of [['en',1440,900],['en',390,844],['fa',768,1024],['zh-Hans',390,844],['hi',1280,720],['am',390,844]]) {
    const f = pagesFor(data, locale, dist);
    const ctx = await context({viewport:{width,height}, reducedMotion:'reduce'});
    try {
      const page = await ctx.newPage();
      await page.goto(origin+f.base);
      await page.evaluate(() => document.fonts.ready);
      const before = await layout(page);
      await ctx.route(origin+'/**', route => {
        const response = f.responses.get(new URL(route.request().url()).pathname);
        return response ? route.fulfill(response) : route.fallback();
      });
      await page.reload();
      await page.evaluate(() => document.fonts.ready);
      const after = await layout(page);
      // A new English profile field activates the visible fallback notice on formerly complete editions.
      for (const region of ['nav','brand','model','photo']) {
        for (const key of region === 'nav' || region === 'brand' ? ['x','y','w','h'] : ['w','h']) {
          assert.ok(Math.abs(before[region][key]-after[region][key]) <= 1, [locale,width,region,key].join(' '));
        }
      }
      assert.equal(await page.locator('html').getAttribute('dir'), f.locale.dir);
      assert.equal(await page.locator('#cv-projects').count(),0);
      assert.ok(await page.locator('[data-role-id="'+f.addedRole+'"]').isVisible());
      assert.equal(await page.locator('.work-card').first().getAttribute('data-id'),f.id);
      const img = page.locator('.work-card').first().locator('img');
      await page.locator('.work-card').first().locator('.work-image').scrollIntoViewIfNeeded();
      await img.waitFor({state:'hidden',timeout:8000});
      assert.ok(await page.locator('.work-card').first().locator('.work-image svg').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const cv = await page.evaluate(async () => [...new Uint8Array(await (await fetch('/cv.pdf')).arrayBuffer())]);
      assert.equal(hash(Buffer.from(cv)),hash(f.bytes));
      await page.locator('.archive-link').click();
      await page.locator('[name=q]').fill(f.title);
      const card = page.locator('.archive-card[data-id="'+f.id+'"]');
      await Promise.all([page.waitForURL(origin+f.base+'projects/'+f.id+'/'),card.locator('h3 a').click()]);
      await page.locator('.project-detail').waitFor();
      assert.equal(await page.locator('main h1').innerText(),f.title);
      await page.locator('.project-image').waitFor({state:'hidden'});
      assert.ok((await page.locator('.project-image-frame').boundingBox()).height > 90);
      await page.goBack();
      await page.waitForFunction(title => document.querySelector('[name=q]')?.value === title, f.title);
      assert.equal(await page.locator('[name=q]').inputValue(),f.title);
      rows.push({locale,width,height,layout:true,cv:true,archive:true,missingImage:true,longTimeline:true,emptySections:true});
    } finally {await ctx.close();}
  }
  const f = pagesFor(data,'en',dist);
  const live = await context({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  try {
    await live.route(origin+'/**',route => {
      const response = f.responses.get(new URL(route.request().url()).pathname);
      return response ? route.fulfill(response) : route.fallback();
    });
    const page = await live.newPage();await page.goto(origin+'/');
    const selector = '[data-scene=computer]';
    await page.waitForSelector(selector+'[data-state=live]');
    const canvas = page.locator(selector+' canvas');
    await canvas.focus();
    await canvas.press('ArrowRight');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForSelector('[data-scene=earth][data-state=live]');
    await page.locator('[data-motion]').click();
    assert.equal(await page.locator('[data-motion]').getAttribute('aria-pressed'),'false');
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForSelector(selector+'[data-reason="reduced-motion"]');
    assert.equal(await canvas.count(),0);
  } finally {await live.close();}
  report.maintenance = rows;
  report.features.updatedContentWebGL = true;
}
