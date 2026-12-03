import {execFileSync} from 'node:child_process';
import {existsSync, mkdtempSync, rmSync, mkdirSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,dirname} from 'node:path';
import {ensure,loadData,root,validateData,read} from './data.mjs';
import {localeStatus,registryCheck,saveStatus} from './i18n.mjs';
import {compareContent,contentPolicy,queue,updateCV} from './maintenance.mjs';

const [command,...args]=process.argv.slice(2);
const data=loadData();
const print=value=>console.log(JSON.stringify(value,null,2));
const git=argv=>execFileSync('git',argv,{cwd:root,encoding:'utf8',maxBuffer:24*1024*1024});
const flag=(name,fallback)=>{const i=args.indexOf(name);return i<0?fallback:args[i+1];};
const names=(ref)=>[...new Set([...git(['diff','--name-only','--no-renames','-z',ref,'--']).split('\0'),...git(['ls-files','--others','--exclude-standard','-z']).split('\0')].filter(Boolean))];
function fromGit(ref){
  const dir=mkdtempSync(resolve(tmpdir(),'portfolio-diff-'));
  try {
    const paths=git(['ls-tree','-r','--name-only','-z',ref,'--','content','generated']).split('\0').filter(p=>p.endsWith('.json'));
    for(const path of paths){
      const dest=resolve(dir,path);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,git(['show',ref+':'+path]));
    }
    return loadData(dir);
  }finally{rmSync(dir,{recursive:true,force:true});}
}
switch(command){
  case 'validate':
    validateData(data);registryCheck(data.registry);console.log('Validated '+data.snapshot.expectedCount+' public repositories and '+data.registry.length+' locale identities.');break;
  case 'translations':{
    validateData(data);registryCheck(data.registry);const {manifest}=localeStatus(data);
    const complete=Object.entries(manifest.locales).filter(([,v])=>v.complete).map(([id])=>id);
    const invalid=Object.entries(manifest.locales).filter(([,v])=>v.stale.length||v.removed.length);
    print({complete,required:data.registry.length,staleOrObsolete:invalid.map(([id,v])=>({id,stale:v.stale,removed:v.removed}))});
    if(args.includes('--strict'))ensure(complete.length===data.registry.length,'Release requires complete actual translations');
    else ensure(invalid.length===0,'Review or remove invalid/stale receipts before integrating this translation batch');
    break;}
  case 'status':{const s=saveStatus(validateData(data));print({required:Object.keys(s.locales).length,complete:Object.keys(s.locales).filter(id=>s.locales[id].complete)});break;}
  case 'queue':print(queue(data,args[0]||'en'));break;
  case 'update-cv':ensure(args[0]&&!args[0].startsWith('-'),'Provide a PDF path');print(updateCV({file:args[0],locale:flag('--locale','en'),date:flag('--date',new Date().toISOString().slice(0,10)),publicApproved:args.includes('--approve-public')}));break;
  case 'policy':{const ref=flag('--base','HEAD');const files=names(ref);const unexpected=contentPolicy(files);print({base:ref,files:files.length,unexpected});ensure(!unexpected.length,'Content-only policy rejected these paths');break;}
  case 'diff':{const ref=flag('--base','HEAD');print(compareContent(fromGit(ref),data,names(ref)));break;}
  case 'release':{
    validateData(data);registryCheck(data.registry);
    const {manifest}=localeStatus(data);
    const progress=read(resolve(root,'docs/project/PROGRESS.json'));
    const issues=progress.tasks.filter(t=>t.id!=='RELEASE'&&t.status!=='DONE').map(t=>t.id);
    const missing=Object.entries(manifest.locales).filter(([,v])=>!v.complete).map(([id])=>id);
    print({unfinished:issues,incompleteLocales:missing});
    ensure(!issues.length&&!missing.length&&existsSync(resolve(root,'dist/sitemap.xml')),'Review gate remains open');break;}
  default:throw Error('Unknown maintenance command');
}
