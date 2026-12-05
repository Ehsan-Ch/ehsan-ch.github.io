import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,renameSync,rmSync,writeFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {build as bundle} from 'vite';
import {ensure,hash,loadData,projectList,read,root,validateData,writeJSON} from './data.mjs';
import {localeStatus,registryCheck} from './i18n.mjs';
const {tsImport}=await import('tsx/esm/api');
const {renderPage}=await tsImport('../studio/app/document.tsx',import.meta.url);
const d=validateData(loadData());registryCheck(d.registry);
const {views,manifest}=localeStatus(d),complete=Object.keys(manifest.locales).filter(k=>manifest.locales[k].complete);
const projects=projectList(d).sort((a,b)=>(b.repo?.updatedAt||'').localeCompare(a.repo?.updatedAt||'')||a.id.localeCompare(b.id));
const work=resolve(root,'.work');mkdirSync(work,{recursive:true});
const stage=mkdtempSync(resolve(work,'site-')),out=resolve(root,'dist'),back=stage+'-previous';
const write=(name,body)=>{const file=resolve(stage,name);mkdirSync(dirname(file),{recursive:true});writeFileSync(file,body);};
const copy=(from,to=from)=>{mkdirSync(dirname(resolve(stage,to)),{recursive:true});cpSync(resolve(root,from),resolve(stage,to),{recursive:true});};
const xml=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const lock=resolve(work,'static-build.lock');
function liveLock(){try{const pid=Number(readFileSync(resolve(lock,'pid'),'utf8'));process.kill(pid,0);return true;}catch(error){return error.code!=='ESRCH';}}
if(existsSync(lock)&&!liveLock())rmSync(lock,{recursive:true});
mkdirSync(lock);writeFileSync(resolve(lock,'pid'),String(process.pid));
try{
 await bundle({root,configFile:false,publicDir:false,logLevel:'warn',build:{outDir:stage,emptyOutDir:false,assetsDir:'bundles',manifest:true,rollupOptions:{input:resolve(root,'studio/client.js')},chunkSizeWarningLimit:650}});
 const entries=read(resolve(stage,'.vite/manifest.json')),entry=entries['studio/client.js'];
 ensure(entry?.css?.length,'Missing client entry or CSS'); const js='/'+entry.file,css='/'+entry.css[0];
 for(const dir of ['studio/media','assets','previews','readmes','hand','vendor','credits','attribution.html'])copy(dir);
 copy('NOTICE.md','NOTICE.txt');write('.nojekyll','');
 for(const name of ['index.html','app.js','content.js','theme.js','motion.js','theme.css','style.css','redesign.css','hand-demo.js','attribution.html']){
  let raw=readFileSync(resolve(root,name),'utf8');
  if(name==='app.js'){
   const pattern=/html\+=`<a href="downloads\/Ehsan_Cheraghi_CV\.pdf" download>[^\x60]*<\/a>`;/g;
   ensure(pattern.test(raw),'Legacy CV integration changed; inspect it before building');pattern.lastIndex=0;
   raw=raw.replace(pattern,d.cv.documents.some(c=>c.visible)?'html+=`<a href="/cv.pdf" download>${t("cvPdf")}</a>`;':'');
  }
  if(name==='index.html'||name==='attribution.html')raw=raw.replace(/<head>/i,'<head><meta name="robots" content="noindex,follow">');
  // Keep the published demo/credit URLs stable while giving the older interface its own entry.
  raw=raw.replace(/(["'\x60(])(?:\.\/)?(assets|previews|readmes|credits|hand|vendor)\//g,'$1/$2/');
  write('legacy/'+name,raw);
 }
 const visible=d.cv.documents.filter(c=>c.visible),defaultCV=visible.find(c=>c.locale===d.cv.defaultLocale);
 for(const cv of visible)copy(cv.path.slice(1));if(defaultCV)copy(defaultCV.path.slice(1),'cv.pdf');
 const media='content/projects/media';if(existsSync(resolve(root,media)))copy(media);
 const links=[],stats={},all=d.registry.map(l=>({...l,complete:complete.includes(l.id)}));writeJSON(resolve(stage,'language-index.json'),all);
 writeJSON(resolve(stage,'project-aliases.json'),Object.fromEntries(projects.flatMap(p=>[p.slug,p.repo?.name,p.id].filter(Boolean).map(key=>[key,p.id]))));
 const prefix=id=>id==='en'?'':id+'/';
 const pages=[['home',''],['archive','projects/'],['languages','languages/'],['credits','credits/'],['missing','404.html'],...projects.map(p=>['project','projects/'+p.id+'/',p])];
 for(const locale of d.registry){const v=views[locale.id],valid=complete.includes(locale.id);stats[locale.id]=0;
  const common={locale,profile:d.profile,strings:v.values,fallback:v.fallback,projects,cv:visible.find(c=>c.locale===locale.id)||defaultCV,complete:valid,catalog:d.registry,completed:complete};
  for(const [section,suffix,project] of pages){
   const path=prefix(locale.id)+suffix;const body=renderPage({...common,section,project},js,css);
   write(path+(path.endsWith('.html')?'':'index.html'),body);stats[locale.id]++;
   if(valid&&section!=='missing')links.push('https://ehsan-ch.github.io/'+path);
  }
 }
 write('en/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/"><link rel="canonical" href="https://ehsan-ch.github.io/"><title>English</title><a href="/">English</a></html>');
 write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+links.map(url=>'<url><loc>'+xml(url)+'</loc></url>').join('')+'</urlset>');
 write('robots.txt','User-agent: *\nAllow: /\nSitemap: https://ehsan-ch.github.io/sitemap.xml\n');
 writeJSON(resolve(stage,'build-record.json'),{schemaVersion:1,profileHash:hash(JSON.stringify(d.profile)),snapshotTime:d.snapshot.fetchedAt,publicRepositories:d.snapshot.expectedCount,cv:visible.map(({sha256,locale})=>({sha256,locale})),completeLocales:complete,localePages:stats,sitemapURLs:links.length});
 rmSync(resolve(stage,'.vite'),{recursive:true,force:true});
 if(existsSync(out))renameSync(out,back);
 try{renameSync(stage,out);}catch(error){if(existsSync(back))renameSync(back,out);throw error;}
 rmSync(back,{force:true,recursive:true});
 console.log('Built '+Object.values(stats).reduce((a,b)=>a+b,0)+' locale pages, '+projects.length+' projects, '+complete.length+'/'+d.registry.length+' current language editions.');
}finally{rmSync(lock,{recursive:true,force:true});rmSync(stage,{recursive:true,force:true});}
