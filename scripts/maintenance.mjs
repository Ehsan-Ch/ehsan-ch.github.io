import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {atomic, checkCV, ensure, hash, loadData, read, root, validateData, writeJSON, englishFields} from './data.mjs';
import {localeStatus} from './i18n.mjs';
import {semanticDiff} from './sync.mjs';

export function developmentOnly(dir=root) {
  const branch=execFileSync('git',['branch','--show-current'],{cwd:dir,encoding:'utf8'}).trim();
  ensure(branch==='redesign-3d-portfolio'||branch.startsWith('content/'),'Use the redesign branch or an authorized content branch');
  return branch;
}
export function contentPolicy(paths) {
  const allowed=/^(?:content\/(?:profile\.json|locales\/[a-zA-Z0-9-]+\/(?:ui|profile|project|sources)\.json|cv\/(?:manifest\.json|files\/[A-Za-z0-9_.-]+\.pdf)|projects\/(?:overrides\.json|manual\/[a-z0-9-]+\.json|media\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp)))|generated\/github-repositories\.json|docs\/(?:maintenance\/(?:CONTENT_STATUS\.json|updates\/[A-Za-z0-9_-]+\.json)|project\/(?:PROGRESS\.json|TASKS\.md|RESUME\.md|TEST_REPORT\.md|LOCALE_STATUS\.json))|CHANGELOG\.md)$/;
  return paths.filter(path=>path.split('/').includes('..')||!allowed.test(path));
}
export function updateCV({file,locale='en',date,publicApproved=false,dir=root}) {
  const data=loadData(dir);
  ensure(data.registry.some(r=>r.id===locale),'Unknown CV locale');
  ensure(/^\d{4}-\d{2}-\d{2}$/.test(date)&&new Date(date+'T00:00:00Z').toISOString().slice(0,10)===date,'Invalid CV update date');
  const bytes=readFileSync(file);
  checkCV(bytes);
  const info=execFileSync('pdfinfo',[resolve(file)],{encoding:'utf8',timeout:12000});
  ensure(/^Pages:\s+[1-9]\d*/m.test(info)&&/^Encrypted:\s+no\b/m.test(info),'Supply a readable, unencrypted PDF');
  const digest=hash(bytes);
  const entry={id:'cv-'+locale.toLowerCase(),locale,version:date+'-'+digest.slice(0,12),date,path:'/content/cv/files/cv-'+locale+'-'+digest.slice(0,12)+'.pdf',sha256:digest,visible:true};
  if(!publicApproved)return {candidate:entry,written:false};
  developmentOnly(dir);
  const manifestPath=resolve(dir,'content/cv/manifest.json'), dest=resolve(dir,'.'+entry.path);
  const current=read(manifestPath), existed=existsSync(dest);
  ensure(!existed||hash(readFileSync(dest))===digest,'CV asset collision');
  ensure(!data.cv.documents.some(c=>c.id===entry.id&&c.locale!==locale),'CV identity conflict');
  const cv={...current,defaultLocale:current.documents.some(c=>c.visible)?current.defaultLocale:locale,documents:[...current.documents.filter(c=>c.locale!==locale),entry].sort((a,b)=>a.locale.localeCompare(b.locale))};
  try {
    if(!existed)atomic(dest,bytes);
    validateData({...data,cv});
    writeJSON(manifestPath,cv);
  } catch(error) {
    if(!existed)rmSync(dest,{force:true});
    throw error;
  }
  return {candidate:entry,written:true,previous:current.documents.find(c=>c.locale===locale)?.sha256??null};
}
export function compareContent(before,after,oldFiles=[],newFiles=[]) {
  const old=englishFields(before),current=englishFields(after);
  const changed=Object.keys(current).filter(k=>current[k]!==old[k]);
  const removed=Object.keys(old).filter(k=>!(k in current));
  const order=d=>[...Object.entries(d.overrides.projects).filter(([,v])=>v.featured).sort((a,b)=>a[1].priority-b[1].priority).map(([k])=>k),...d.manual.filter(v=>v.featured).map(v=>'m-'+v.id)];
  return {repositories:semanticDiff(before.snapshot,after.snapshot),fields:{added:changed.filter(k=>!(k in old)),changed:changed.filter(k=>k in old),removed},featured:{before:order(before),after:order(after)},cv:{before:before.cv.documents,after:after.cv.documents},changedPaths:[...new Set([...oldFiles,...newFiles])],unexpectedPaths:contentPolicy([...oldFiles,...newFiles])};
}
export function queue(data,locale) {
  const status=localeStatus(data);
  ensure(status.views[locale],'Unknown locale');
  const v=status.views[locale];
  return {locale,missing:v.missing,changed:v.stale,removed:v.removed,sourceHashes:Object.fromEntries([...v.missing,...v.stale].map(key=>[key,v.hashes[key]]))};
}
