import { createHash, randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync, renameSync, unlinkSync, statSync, readdirSync, realpathSync, lstatSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import {execFileSync} from 'node:child_process';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const read = path => JSON.parse(readFileSync(path, 'utf8'));
export const hash = value => createHash('sha256').update(value).digest('hex');
export const pathAt = (dir, path) => resolve(dir, path);
export function atomic(path, bytes) {
  mkdirSync(dirname(path), {recursive:true});
  const temp = path + '.' + randomUUID() + '.tmp';
  try { writeFileSync(temp, bytes, {flag:'wx'}); renameSync(temp,path); }
  finally { if (existsSync(temp)) unlinkSync(temp); }
}
export const writeJSON = (path, data) => atomic(path, JSON.stringify(data,null,2)+'\n');
export function ensure(condition, message) { if (!condition) throw Error(message); }
export function localPath(value) {
  if (typeof value !== 'string' || !/^\/(?!\/)/.test(value) || /[\\%\s\u0000-\u001f]/u.test(value)) return false;
  return !value.split(/[?#]/,1)[0].split('/').some(part=>part==='.' || part==='..');
}
export function webURL(value, allowLocal=false) {
  if(allowLocal && localPath(value)) return true;
  try { const u=new URL(value);return u.protocol==='https:' && !u.username && !u.password && !/[\s\\]/u.test(value); }
  catch { return false; }
}
export function resolvedAsset(dir,path) {
  ensure(localPath(path),'Unsafe asset path: '+path);
  const target=resolve(dir,'.'+path.split(/[?#]/,1)[0]);
  ensure(!relative(dir,target).startsWith('..'+sep),'Asset outside content root');
  if(existsSync(target)) {
    const rel=relative(realpathSync(dir),realpathSync(target));
    ensure(rel!=='..'&&!rel.startsWith('..'+sep)&&!lstatSync(target).isSymbolicLink(),'Asset escapes its content root');
  }
  return target;
}
const validateSchema = new Ajv({allErrors:true,strict:true});
const validators = Object.fromEntries(['profile','snapshot','overrides','cv','manual'].map(name=>[name,validateSchema.compile(read(pathAt(root,'content/schema/'+name+'.json')))]));
export function checkShape(type,v) {
  const valid=validators[type]; ensure(valid(v),type+' '+JSON.stringify(valid.errors));
}
export function checkSnapshot(s) {
  checkShape('snapshot',s);
  const seen=new Set(), names=new Set();
  for(const r of s.repositories) {
    ensure(!seen.has(r.id) && !names.has(r.name.toLowerCase()),'Duplicate GitHub identity');
    seen.add(r.id); names.add(r.name.toLowerCase());
    const address=new URL(r.url);
    ensure(webURL(r.url) && address.hostname==='github.com' && decodeURIComponent(address.pathname).toLowerCase()==='/'+s.owner.toLowerCase()+'/'+r.name.toLowerCase(),'Bad GitHub URL for '+r.id);
    ensure(!r.homepage || webURL(r.homepage),'Bad project homepage');
    ensure(Number.isFinite(Date.parse(r.updatedAt)),'Bad project update date');
  }
  ensure(s.expectedCount===s.repositories.length,'Public count mismatch');
  ensure(Number.isFinite(Date.parse(s.fetchedAt)),'Bad capture date');
}
export function profileFields(p) {
  const fields=Object.fromEntries(['title','location','intro','summary'].map(k=>[k,p[k]]));
  for (const [section,keys] of Object.entries({expertise:['title'],experience:['role','summary','context'],education:['qualification','institution'],training:['title','organisation'],publications:['title','summary'],achievements:['title','summary'],methods:['text'],languages:['text'],selectedResearch:['title','text']})) {
    for(const entry of p[section] || []) for (const key of keys) if(entry[key]) fields[section+'.'+entry.id+'.'+key]=entry[key];
  }
  for(const role of p.experience) {
    if(role.organisationTranslatable) fields['experience.'+role.id+'.organisation']=role.organisation;
    for(const point of role.points || []) fields['experience.'+role.id+'.points.'+point.id+'.text']=point.text;
  }
  return fields;
}
export function loadData(dir=root) {
  const get=path=>read(pathAt(dir,path));
  const folder=pathAt(dir,'content/projects/manual');
  return {dir,profile:get('content/profile.json'),registry:get('content/locales/registry.json'),snapshot:get('generated/github-repositories.json'),overrides:get('content/projects/overrides.json'),cv:get('content/cv/manifest.json'),ui:get('content/locales/en/ui.json'),manual:existsSync(folder)?readdirSync(folder).filter(n=>n.endsWith('.json')).sort().map(n=>read(resolve(folder,n))):[]};
}
export function projectList(data) {
  const repos=data.snapshot.repositories.map(r=>{
    const ed=data.overrides.projects[r.id]||{};
    return {...ed,id:String(r.id),repo:r,title:ed.title||r.name,category:ed.category||'other',tags:ed.tags||[],featured:ed.featured||false,priority:ed.priority??9999,summary:ed.summary||{en:r.description||''}};
  });
  return [...repos,...data.manual.map(m=>({...m,id:'m-'+m.id,repo:null,summary:{en:m.summary},finding:m.finding?{en:m.finding}:null,limit:m.limit?{en:m.limit}:null,tags:m.tags||[],priority:m.priority??9999}))];
}
export function englishFields(data) {
  const fields={};
  for (const [k,v] of Object.entries(data.ui)) fields['ui.'+k]=v;
  for (const [k,v] of Object.entries(profileFields(data.profile))) fields['profile.'+k]=v;
  for (const p of projectList(data)) for(const k of ['summary','finding','limit']) if(p[k]?.en) fields['project.'+p.id+'.'+k]=p[k].en;
  for(const p of projectList(data))if(p.imageAlt)fields['project.'+p.id+'.imageAlt']=p.imageAlt;
  return fields;
}
export function validDate(value) {
  if(typeof value!=='string'||!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(value))return false;
  const full=value.length===4?value+'-01-01':value.length===7?value+'-01':value;
  const date=new Date(full+'T12:00:00Z');
  return Number.isFinite(date.valueOf())&&date.toISOString().slice(0,10)===full;
}
export function checkCV(bytes) {
  ensure(bytes.length>100 && bytes.length<=8*1024*1024 && bytes.subarray(0,5).toString()==='%PDF-' && bytes.subarray(-2048).includes(Buffer.from('%%EOF')),
    'Invalid or oversized PDF');
  const info=execFileSync('pdfinfo',['-'],{input:bytes,encoding:'utf8',timeout:12000,stdio:['pipe','pipe','pipe']});
  ensure(/^Pages:\s+[1-9]\d*/m.test(info)&&/^Encrypted:\s+no\b/m.test(info),'Supply a readable, unencrypted PDF');
}
export function validateData(d) {
  checkShape('profile',d.profile);checkShape('overrides',d.overrides);checkShape('cv',d.cv);checkSnapshot(d.snapshot);
  ensure(new Set(d.registry.map(x=>x.id)).size===d.registry.length && d.registry.length>=100,'Locale registry incomplete');
  const required=[...readFileSync(pathAt(root,'docs/project/PROJECT_SPEC.md'),'utf8').matchAll(/^\d{3}\. ([\w-]+) \| .*? \| (LTR|RTL)$/gm)];
  for(const [,id,dir] of required) ensure(d.registry.some(x=>x.id===id && x.dir===dir.toLowerCase() && x.native && x.script),'Missing required locale '+id);
  for(const url of [...Object.values(d.profile.links),...d.profile.sources])ensure(webURL(url),'Bad profile URL');
  for(const section of ['expertise','experience','education','training','achievements','publications','methods','languages','selectedResearch']){
    const ids=(d.profile[section] || []).map(x=>x.id);ensure(ids.length===new Set(ids).size,'Duplicate profile ID in '+section);
  }
  for(const item of d.profile.education)ensure(validDate(item.completed),'Invalid education date');
  for(const role of d.profile.experience){
    ensure(validDate(role.fromDate)&&(!role.toDate||validDate(role.toDate)),'Invalid experience date');
    ensure(!role.toDate || role.fromDate<=role.toDate,'Invalid employment interval');
    const points=(role.points || []).map(point=>point.id);
    ensure(new Set(points).size===points.length,'Duplicate accomplishment in '+role.id);
  }
  for(const record of [...d.profile.publications,...d.profile.achievements]) if(record.source) ensure(webURL(record.source),'Unsafe evidence URL');
  const checkLink=(link,context)=>{
    ensure(webURL(link,true),'Invalid link ('+context+'): '+link);
    if(localPath(link)&&!link.startsWith('/legacy/')) ensure(existsSync(resolvedAsset(d.dir,link)),'Missing local content '+link);
  };
  const ids=new Set();
  for (const m of d.manual){checkShape('manual',m);ensure(!ids.has(m.id),'Duplicate manual project');ids.add(m.id);}
  const ownerImages=new Set();
  for(const p of projectList(d)){
    if(p.image?.startsWith('/content/projects/media/')){
      ensure(p.imageAlt?.trim()&&p.mediaLicense?.trim(),'New project media requires alt text and a rights statement');
      ownerImages.add(resolvedAsset(d.dir,p.image));
    }
    for(const k of ['image','readme','preview','github','source'])if(p[k])checkLink(p[k],k);
    if(p.image?.startsWith('/')){const f=resolvedAsset(d.dir,p.image);ensure(/\.(webp|png|jpe?g|svg)$/i.test(f) && statSync(f).size<=4*1024*1024,'Invalid project image');}
    for(const c of p.charts||[])checkLink(c,'chart');
  }
  if(ownerImages.size)execFileSync(process.env.PORTFOLIO_PYTHON||'python3',['-I',resolve(root,'scripts/check-media.py'),...ownerImages],{timeout:30000,stdio:['ignore','pipe','pipe']});
  const cvIds=new Set(),cvLangs=new Set();
  for(const c of d.cv.documents){ensure(validDate(c.date)&&c.date.length===10,'Invalid CV update date');ensure(!cvIds.has(c.id),'Duplicate CV id');cvIds.add(c.id);
    if(c.visible){ensure(!cvLangs.has(c.locale),'Multiple current CVs per locale');cvLangs.add(c.locale);}
    ensure(d.registry.some(l=>l.id===c.locale),'Unknown CV locale');
    ensure(c.path.startsWith('/content/cv/files/') && /^[-A-Za-z0-9._]+\.pdf$/.test(c.path.split('/').at(-1)),'Unsafe CV filename');
    const file=resolvedAsset(d.dir,c.path);ensure(statSync(file).size<=8*1024*1024,'Oversized PDF');
    const b=readFileSync(file);checkCV(b);ensure(hash(b)===c.sha256,'CV checksum mismatch');
  }
  if(cvLangs.size)ensure(cvLangs.has(d.cv.defaultLocale),'Default CV missing');
  return d;
}
