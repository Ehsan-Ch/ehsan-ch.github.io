import {existsSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {ensure,englishFields,hash,projectList,read,writeJSON} from './data.mjs';

export const namespaces=['ui','profile','project'];
const slots=s=>[...s.matchAll(/\{[a-zA-Z][\w]*\}/g)].map(m=>m[0]).sort().join();
export function localeView(data,locale,source=englishFields(data)) {
  const values={},stored={},hashes={},fallback=new Set(),provenance={};
  if(locale==='en')return {values:source,fallback,missing:[],stale:[],removed:[],invariants:[],review:'canonical',reviewLevels:{canonical:Object.keys(source).length},hashes:Object.fromEntries(Object.entries(source).map(([k,v])=>[k,hash(v)]))};
  const dir=resolve(data.dir,'content/locales',locale);
  const optional=(file)=>existsSync(resolve(dir,file))?read(resolve(dir,file)):{};
  const receipts=optional('sources.json');
  for(const ns of namespaces){
    const map=optional(ns+'.json');
    for(const [key,val] of Object.entries(map))stored[ns+'.'+key]=val;
  }
  for(const p of projectList(data))for(const k of ['summary','finding','limit']){
    if(p[k]?.[locale])stored['project.'+p.id+'.'+k]??=p[k][locale];
  }
  const missing=[],stale=[],invariants=[];
  for(const [key,en] of Object.entries(source)){
    const sha=hash(en),r=receipts[key];hashes[key]=sha;const value=stored[key];
    if(!value)missing.push(key);
    else if(typeof value!=='string' || (r?.hash??r)!==sha || slots(en)!==slots(value) || /[<>]/.test(value.replace(/\s[<>]=?\s/g,'')) && !/[<>]/.test(en))stale.push(key);
    else if(value===en && !(typeof r?.invariant==='string' && r.invariant.trim() || r?.invariant===true && typeof r.reason==='string' && r.reason.trim())){stale.push(key);}
    else {values[key]=value;provenance[key]=r?.review||'source hash only';if(r?.invariant)invariants.push(key);continue;}
    values[key]=en;fallback.add(key);
  }
  const removed=[...new Set([...Object.keys(stored),...Object.keys(receipts)])].filter(k=>!(k in source));
  const reviewLevels={};
  for(const label of Object.values(provenance)) reviewLevels[label]=(reviewLevels[label]||0)+1;
  return {values,fallback,missing,stale,removed,invariants,hashes,reviewLevels,review:Object.keys(reviewLevels).sort().join(' / ')||'pending'};
}
export function localeStatus(data) {
  const source=englishFields(data), locales={}, ids=projectList(data).map(p=>p.id),views={};
  for(const r of data.registry){
    const v=localeView(data,r.id,source);views[r.id]=v;
    const counts={};
    for(const ns of namespaces){const keys=Object.keys(source).filter(k=>k.startsWith(ns+'.'));counts[ns]={current:keys.filter(k=>!v.fallback.has(k)).length,required:keys.length};}
    locales[r.id]={name:r.english,native:r.native,direction:r.dir,review:v.review,reviewLevels:v.reviewLevels,invariantCount:v.invariants.length,namespaces:counts,repositoryCoverage:{complete:ids.filter(id=>!v.fallback.has('project.'+id+'.summary')&&source['project.'+id+'.summary']).length,required:ids.length},missing:v.missing,stale:v.stale,removed:v.removed,sourceRevision:hash(JSON.stringify(v.hashes)),complete:!v.fallback.size&&!v.removed.length&&ids.every(id=>source['project.'+id+'.summary'])};
  }
  return {source,views,manifest:{schemaVersion:2,sources:Object.fromEntries(Object.entries(source).map(([k,v])=>[k,hash(v)])),locales}};
}
export function registryCheck(registry){
  const found=new Map();for(const r of registry){new Intl.Locale(r.id);ensure(r.native && r.english && ['ltr','rtl'].includes(r.dir),'Bad locale '+r.id);for(const a of [r.id,...r.aliases]){const k=a.toLowerCase();ensure(!found.has(k),'Duplicate locale/alias '+k);found.set(k,r.id);}}
  return true;
}
export function saveStatus(data) {
  const status=localeStatus(data);const manifest=status.manifest;
  // Reference the shared canonical field hashes once. Per-locale work queues are reproducible.
  const brief={...manifest,locales:{}};
  for(const [id,v] of Object.entries(manifest.locales)){
    const {missing,stale,removed,...rest}=v;
    brief.locales[id]={...rest,missingCount:missing.length,staleCount:stale.length,removedCount:removed.length,queueCommand:'npm run i18n:queue -- '+id};
  }
  writeJSON(resolve(data.dir,'docs/project/LOCALE_STATUS.json'),brief);
  writeJSON(resolve(data.dir,'docs/maintenance/CONTENT_STATUS.json'),{schemaVersion:1,profileId:data.profile.id,profileHash:hash(JSON.stringify(data.profile)),snapshotTime:data.snapshot.fetchedAt,publicRepositories:data.snapshot.expectedCount,featured:projectList(data).filter(x=>x.featured).sort((a,b)=>a.priority-b.priority).map(x=>x.id),cv:data.cv.documents.filter(x=>x.visible).map(({locale,version,sha256})=>({locale,version,sha256})),completeLocales:Object.entries(brief.locales).filter(([,v])=>v.complete).map(([id])=>id)});
  return brief;
}
