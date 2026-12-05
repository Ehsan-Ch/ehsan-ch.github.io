import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
import {loadData,root,projectList,read} from '../scripts/data.mjs';
import {localeStatus} from '../scripts/i18n.mjs';
import {matchLocale} from '../studio/language.js';
const d=loadData(),dist=resolve(root,'dist'),projects=projectList(d);
test('registered browser variants prefer explicit script and region aliases',()=>{
 for(const [request,id] of [['fa-IR','fa'],['zh-CN','zh-Hans'],['zh-TW','zh-Hant'],['da-DK','da']])assert.equal(matchLocale([request],d.registry)?.id,id);
});
test('all static locale and detail routes resolve and only current pages receive indexing alternates',()=>{
 const status=localeStatus(d).manifest.locales,asText=p=>readFileSync(p,'utf8'),site=asText(resolve(dist,'sitemap.xml')),seen=new Set();
 const cvPoints=d.profile.experience.flatMap(r=>r.points||[]).length, selected=(d.profile.selectedResearch||[]).filter(r=>r.inCurrentCV!==false&&projects.some(p=>p.id===r.projectId)).length;
 function checkLinks(html){for(const m of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)){const path=m[1].split(/[?#]/)[0];if(seen.has(path))continue;seen.add(path);const f=resolve(dist,'.'+decodeURIComponent(path));assert.ok(existsSync(f),path);if(statSync(f).isDirectory())assert.ok(existsSync(resolve(f,'index.html')),path);}}
 for(const l of d.registry){const prefix=l.id==='en'?'':l.id+'/';const home=asText(resolve(dist,prefix,'index.html'));
 assert.match(home,new RegExp('<html lang="'+l.id+'" dir="'+l.dir+'"'));assert.equal((home.match(/data-cv-point=/g)||[]).length,cvPoints);assert.equal((home.match(/data-cv-project=/g)||[]).length,selected);
 assert.equal(site.includes('<loc>https://ehsan-ch.github.io/'+prefix+'</loc>'),!!status[l.id].complete);
 if(status[l.id].complete){assert.ok(home.includes('hrefLang="x-default"')||home.includes('hrefLang="x-default"'.toLowerCase())||home.includes('hrefLang="x-default"'.replace('L','l')));}else{assert.ok(home.includes('noindex,follow'));assert.ok(home.includes('fallback-note'));assert.ok(!/rel="alternate"/.test(home));}
 checkLinks(home);
 const archive=asText(resolve(dist,prefix,'projects/index.html'));assert.equal((archive.match(/class="archive-card"/g)||[]).length,projects.length);checkLinks(archive);
 for(const p of projects)checkLinks(asText(resolve(dist,prefix,'projects',p.id,'index.html')));
 }
 assert.ok(seen.size>1000);
});
test('review builds expose only explicitly visible CV assets and the build record matches this snapshot',()=>{
 const rec=read(resolve(dist,'build-record.json'));assert.equal(rec.publicRepositories,d.snapshot.expectedCount);assert.equal(existsSync(resolve(dist,'cv.pdf')),d.cv.documents.some(c=>c.visible));
 assert.ok(!existsSync(resolve(dist,'downloads/Ehsan_Cheraghi_CV.pdf')));assert.ok(!readFileSync(resolve(dist,'legacy/app.js'),'utf8').includes('downloads/Ehsan_Cheraghi_CV.pdf'));
});
