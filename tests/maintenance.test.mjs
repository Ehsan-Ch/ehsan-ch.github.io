import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,symlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {tsImport} from 'tsx/esm/api';
import {englishFields,hash,loadData,projectList,read,root,validateData,writeJSON} from '../scripts/data.mjs';
import {compareContent,contentPolicy,queue,updateCV} from '../scripts/maintenance.mjs';
import {withContentLock} from '../scripts/content-lock.mjs';
import {cvForLocale,exportCVs} from '../scripts/cv-assets.mjs';
import {importLocale} from '../scripts/import-locale.mjs';
import {localeView} from '../scripts/i18n.mjs';
import {collect} from '../scripts/sync.mjs';
const {renderPage}=await tsImport('../studio/app/document.tsx',import.meta.url);

function fixture(t) {
  const dir=mkdtempSync(resolve(tmpdir(),'portfolio-maintenance-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  cpSync(resolve(root,'content'),resolve(dir,'content'),{recursive:true});
  cpSync(resolve(root,'generated'),resolve(dir,'generated'),{recursive:true});
  writeJSON(resolve(dir,'content/projects/overrides.json'),{schemaVersion:1,projects:{}});
  writeJSON(resolve(dir,'content/cv/manifest.json'),{schemaVersion:1,defaultLocale:'en',documents:[]});
  const git=(...args)=>execFileSync('git',['-c','user.name=Test fixture','-c','user.email=fixture@example.invalid',...args],{cwd:dir,encoding:'utf8'}).trim();
  git('init','--quiet','-b','content/simulation');
  writeFileSync(resolve(dir,'.gitignore'),'.work/\n');
  git('add','.');git('commit','--quiet','-m','Synthetic base state');
  return {dir,git};
}

function pdf(label) {
  const stream='BT /F1 14 Tf 40 400 Td ('+label+') Tj ET';
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    '<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
  let body='%PDF-1.4\n';
  const offsets=[];
  for(const [index,object] of objects.entries()){offsets.push(body.length);body+=(index+1)+' 0 obj\n'+object+'\nendobj\n';}
  const xref=body.length;
  body+='xref\n0 6\n0000000000 65535 f \n'+offsets.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
  return Buffer.from(body,'ascii');
}

function html(d,section,project,locale='en') {
  const view=localeView(d,locale);
  const page={locale:d.registry.find(r=>r.id===locale),catalog:d.registry,completed:['en'],complete:!view.fallback.size,
    profile:d.profile,strings:view.values,fallback:view.fallback,projects:projectList(d),cv:cvForLocale(d.cv,locale),section,project};
  return renderPage(page,'/fixture.js','/fixture.css');
}

test('approved synthetic PDF replacement, language fallback, repeat, invalid input and a non-production Git revert',t=>{
  const {dir,git}=fixture(t),pdfFile=resolve(dir,'.work/sample.pdf');mkdirSync(resolve(dir,'.work'),{recursive:true});
  const input={dir,file:pdfFile,date:'2026-10-24',locale:'en'};
  const apply=(patch={})=>updateCV({...input,publicApproved:true,...patch});
  const originalProfile=readFileSync(resolve(dir,'content/profile.json'));
  writeFileSync(pdfFile,pdf('Test CV edition A'));
  assert.equal(updateCV(input).written,false);
  assert.deepEqual(loadData(dir).cv.documents,[]);
  const a=apply().candidate;
  assert.equal(a.sha256,hash(readFileSync(pdfFile)));
  git('add','content');git('commit','--quiet','-m','Sample edition A');
  const firstTree=git('rev-parse','HEAD:content');
  assert.equal(apply().candidate.sha256,a.sha256);
  assert.equal(git('diff','--name-only','HEAD'),'');
  writeFileSync(pdfFile,pdf('Test CV edition B'));const b=apply({date:'2026-11-02'}).candidate;
  assert.notEqual(a.sha256,b.sha256);assert.deepEqual(readFileSync(resolve(dir,'content/profile.json')),originalProfile);
  writeFileSync(pdfFile,pdf('Persian test edition'));apply({locale:'fa'});
  const data=loadData(dir),output=resolve(dir,'.work/preview');
  exportCVs(data,output);
  assert.equal(hash(readFileSync(resolve(output,'cv.pdf'))),b.sha256);
  assert.equal(hash(readFileSync(resolve(output,'cv/en.pdf'))),b.sha256);
  assert.equal(cvForLocale(data.cv,'de').locale,'en');assert.equal(cvForLocale(data.cv,'fa').path,'/cv/fa.pdf');
  assert.ok(html(data,'home',undefined,'de').includes('href="/cv.pdf"'));
  assert.ok(!existsSync(resolve(output,'.'+a.path)));
  git('add','content');git('commit','--quiet','-m','Test replacement and language variant');
  writeFileSync(pdfFile,'not a PDF');assert.throws(()=>apply(),/PDF/);
  writeFileSync(pdfFile,pdf('Bad input'));assert.throws(()=>apply({date:'2026-02-31'}),/date/);
  const manifest=readFileSync(resolve(dir,'content/cv/manifest.json'));
  withContentLock(dir,()=>assert.throws(()=>apply(),/Another content update/));
  assert.deepEqual(readFileSync(resolve(dir,'content/cv/manifest.json')),manifest);
  git('revert','--no-edit','HEAD');assert.equal(git('rev-parse','HEAD:content'),firstTree);
  const restored=loadData(dir);validateData(restored);assert.equal(restored.cv.documents[0].sha256,a.sha256);
});

test('one profile edit invalidates one source receipt and accepts just the replacement translation',t=>{
  const {dir}=fixture(t);
  const before=loadData(dir),after=structuredClone(before),id='profile.intro';
  after.profile.intro='I build software for the synthetic maintenance example.';
  const baseline=localeView(before,'fa'),updated=localeView(after,'fa');
  assert.deepEqual(updated.stale,[id]);assert.ok(updated.fallback.has(id));
  assert.deepEqual(Object.keys(baseline.hashes).filter(k=>baseline.hashes[k]!==updated.hashes[k]),[id]);
  const receipts=resolve(dir,'content/locales/fa/sources.json'),strings=resolve(dir,'content/locales/fa/profile.json');
  const saved=read(receipts),newText='برای نمونهٔ آزمایشیِ نگهداری، نرم‌افزار می‌سازم.';
  writeJSON(strings,{...read(strings),intro:newText});writeJSON(receipts,{...saved,[id]:{hash:updated.hashes[id],review:'test fixture'}});
  const clean=localeView(after,'fa');assert.deepEqual(clean.stale,[]);assert.equal(clean.values[id],newText);
  const next=read(receipts);
  for(const k of Object.keys(saved).filter(k=>k!==id))assert.deepEqual(next[k],saved[k]);
  const diff=compareContent(before,after,['content/profile.json']);assert.deepEqual(diff.fields.changed,[id]);assert.equal(diff.fieldDiff[0].after,after.profile.intro);
  assert.deepEqual(queue(after,'fa').changed,[]);
});

test('manual project, stable editorial order, long roles, empty sections, omitted artwork and safely escaped repository content',t=>{
  const {dir}=fixture(t),d=loadData(dir);
  const literal='<b data-test="sample">archive example</b>';
  const manual={schemaVersion:1,id:'sample-only',title:literal,summary:'Content update simulation',category:'other',featured:true,priority:1};
  d.manual=[manual];d.profile.experience.push({id:'extra-role',role:'Synthetic role',organisation:'Fixture',fromDate:'2026-10',toDate:null,summary:'Long sample entry. '.repeat(130)});
  d.profile.achievements=[];d.profile.publications=[];d.profile.training=[];d.profile.skills=[];
  const selected=d.snapshot.repositories[0];
  d.overrides.projects[selected.id]={title:'First curated example',featured:true,priority:0,category:'other',summary:{en:'Example summary'}};
  validateData(d);const project=projectList(d).find(p=>p.id==='m-sample-only');
  assert.ok(project);const detail=html(d,'project',project),home=html(d,'home'),archive=html(d,'archive');
  assert.ok(detail.includes('&lt;b data-test=&quot;sample&quot;&gt;'));assert.ok(!detail.includes(literal));
  assert.ok(home.includes('data-role-id="extra-role"'));assert.ok(home.includes('Long sample entry.'));
  assert.ok(!home.includes('class="tech-cloud"'));assert.ok(archive.includes('/projects/m-sample-only/'));
  assert.ok(home.includes('data-scene="computer"')&&home.includes('data-scene="earth"'));
  assert.equal((home.match(/class="work-image"/g)||[]).length,2);
  assert.deepEqual(compareContent(d,d).featured.after,[String(selected.id),'m-sample-only']);
  manual.source='javascript:alert(1)';assert.throws(()=>validateData(d),/Invalid link/);
  delete manual.source;manual.image='/content/projects/media/missing.png';assert.throws(()=>validateData(d),/media|Missing/);
  delete manual.image;d.profile.education[0].completed='2026-02-31';assert.throws(()=>validateData(d),/education date/);
});

test('catalog additions and numeric updates preserve curated entries, translations, and manual project links',async t=>{
  const {dir}=fixture(t),d=loadData(dir),old=d.snapshot.repositories[0],owner=d.snapshot.owner;
  d.snapshot={...d.snapshot,repositories:[old],expectedCount:1,pages:[]};
  d.overrides.projects[old.id]={title:'Curated sample',priority:2,featured:true,summary:{en:'Verified sample'}};
  d.manual=[{schemaVersion:1,id:'standalone',title:'Independent example',summary:'Sample',category:'other'}];
  const r={id:old.id,name:old.name,html_url:old.url,description:old.description,language:old.language,topics:old.topics,
    stargazers_count:old.stars+1,forks_count:0,updated_at:old.updatedAt,archived:false,fork:false,private:false,owner:{login:owner},size:10,homepage:null};
  const add={...r,id:912345,name:'sample-new',html_url:'https://github.com/'+owner+'/sample-new',description:'New example'};
  const response=body=>new Response(JSON.stringify(body),{status:200});
  const next=await collect(d.snapshot,{request:async url=>url.includes('/repos?')?response([r,add]):response({login:owner,public_repos:2})});
  const after={...d,snapshot:next},diff=compareContent(d,after),chosen=projectList(after);
  assert.deepEqual(diff.repositories.added,[add.id]);assert.deepEqual(diff.repositories.updated,[old.id]);
  assert.deepEqual(diff.translations.changedSourceKeys,['project.912345.summary']);
  assert.deepEqual(diff.featured.before,diff.featured.after);
  assert.equal(chosen.find(p=>p.id===String(old.id)).title,'Curated sample');
  assert.deepEqual(projectList(d).find(p=>p.id==='m-standalone'),chosen.find(p=>p.id==='m-standalone'));
  assert.ok(html(after,'archive').includes('/projects/912345/'));
});

test('content-only guard, real image checks, validation failure and compatibility with earlier optional profile fields',t=>{
  const {dir}=fixture(t),data=loadData(dir);
  const safe=['content/cv/manifest.json','content/projects/media/sample-v1.png','docs/maintenance/updates/sample.json','content/locales/fa/profile.json'];
  const denied=['studio/style.css','.github/workflows/review.yml','package.json','content/schema/profile.json','content/projects/media/../a.png','../cv.pdf'];
  assert.deepEqual(contentPolicy([...safe,...denied]),denied);
  for(const key of ['selectedResearch','methods','languages'])delete data.profile[key];
  for(const row of data.profile.experience){delete row.points;delete row.tools;delete row.context;}
  validateData(data);assert.ok(html(data,'home').includes('data-scene="computer"'));
  const media=resolve(dir,'content/projects/media');mkdirSync(media,{recursive:true});
  const name=resolve(media,'test-v1.png'),sample={schemaVersion:1,id:'art-example',title:'Image example',category:'other',summary:'A test.',image:'/content/projects/media/test-v1.png',imageAlt:'Blue square',mediaLicense:'Original synthetic test artwork'};
  data.manual=[sample];execFileSync(process.env.PORTFOLIO_PYTHON||'python3',['-I','-c','from PIL import Image; import sys; Image.new("RGB",(80,48),"blue").save(sys.argv[1])',name]);
  assert.doesNotThrow(()=>validateData(data));assert.equal(englishFields(data)['project.m-art-example.imageAlt'],'Blue square');
  writeFileSync(name,'text with a misleading file extension');assert.throws(()=>validateData(data));
  rmSync(name);symlinkSync(resolve(dir,'content/profile.json'),name);assert.throws(()=>validateData(data),/content root/);
});

test('partial locale packages validate exact sources, reject incomplete receipts and preserve unrelated translations', t => {
  const {dir} = fixture(t);
  const pack = resolve(dir, '.work/test-pack');
  const target = resolve(dir, 'content/locales/zh-Hans');
  const source = englishFields(loadData(dir));
  const key = 'profile.intro';
  const stable = readFileSync(resolve(target, 'ui.json'));
  const priorReceipts = read(resolve(target, 'sources.json'));
  const entry = {hash:hash(source[key]), review:'synthetic test fixture'};
  writeJSON(resolve(pack, 'profile.json'), {intro:'这是仅用于测试的简介。'});
  writeJSON(resolve(pack, 'sources.json'), {[key]:entry});
  assert.equal(importLocale('zh-Hans', pack, {dir}).applied, false);
  assert.deepEqual(read(resolve(target, 'sources.json')), priorReceipts);
  assert.equal(importLocale('zh-Hans', pack, {dir, apply:true}).updated, 1);
  assert.deepEqual(readFileSync(resolve(target, 'ui.json')), stable);
  assert.equal(importLocale('zh-Hans', pack, {dir, apply:true}).updated, 0);
  const committed = readFileSync(resolve(target, 'sources.json'));
  writeJSON(resolve(pack, 'profile.json'), {intro:'这是{wrong}占位符。'});
  assert.throws(() => importLocale('zh-Hans', pack, {dir, apply:true}), /placeholder/);
  writeJSON(resolve(pack, 'sources.json'), {[key]:{...entry, hash:'obsolete'}});
  assert.throws(() => importLocale('zh-Hans', pack, {dir, apply:true}), /source has changed/);
  assert.deepEqual(readFileSync(resolve(target, 'sources.json')), committed);
  for (const [k,v] of Object.entries(priorReceipts)) if (k !== key) assert.deepEqual(read(resolve(target, 'sources.json'))[k],v);
});
