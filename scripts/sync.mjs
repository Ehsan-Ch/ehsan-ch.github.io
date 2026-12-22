import {resolve} from 'node:path';
import {withContentLock} from './content-lock.mjs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {checkSnapshot,ensure,read,root,writeJSON,webURL} from './data.mjs';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const api='https://api.github.com';
export async function collect(previous,{request=fetch,sleep=delay,now=()=>new Date(),pageSize=100}={}) {
  checkSnapshot(previous);
  const owner=previous.owner;
  const cacheByURL=new Map((previous.pages||[]).map(p=>[p.url,p]));
  const known=new Map(previous.repositories.map(r=>[r.id,r]));
  async function get(url,etag) {
    ensure(url.startsWith(api+'/'),'Unexpected public endpoint');
    for(let attempt=0;attempt<3;attempt++){
      let response;
      try { response=await request(url,{headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'ehsan-portfolio-sync',...(etag?{'If-None-Match':etag}:{})},redirect:'error',signal:AbortSignal.timeout(20000)});}
      catch(error){if(attempt===2)throw error;await sleep(250*2**attempt);continue;}
      if(![403,429,500,502,503,504].includes(response.status))return response;
      const retry=Number(response.headers.get('retry-after')??0);
      if(attempt===2||retry>8)throw Error('GitHub returned '+response.status+'. Existing snapshot retained.');
      await sleep(Math.max(retry*1000,250*2**attempt));
    }
  }
  async function ownerCount(){
    const response=await get(api+'/users/'+owner);ensure(response.ok,'Could not verify owner count');const p=await response.json();
    ensure(p.login?.toLowerCase()===owner.toLowerCase() && Number.isSafeInteger(p.public_repos) && p.public_repos>=0,'Invalid owner identity/count');return p.public_repos;
  }
  const expected=await ownerCount();ensure(expected>0||!previous.repositories.length,'Unexpected empty owner listing. Confirm manually.');
  const repos=[],pages=[],seen=new Set();let page=1;
  for(;;page++){
    const url=api+'/users/'+owner+'/repos?type=owner&per_page='+pageSize+'&page='+page+'&sort=full_name&direction=asc';
    const old=cacheByURL.get(url), response=await get(url,old?.etag);
    let slice;
    if(response.status===304){ensure(old,'Unexpected uncached 304');slice=old.ids.map(id=>known.get(id));ensure(slice.every(Boolean),'Bad cached page');}
    else {
      ensure(response.ok,'GitHub listing failed ('+response.status+')');const body=await response.json();ensure(Array.isArray(body)&&body.length<=pageSize,'Malformed page');
      slice=[];
      for(const r of body){
        ensure(r.owner?.login?.toLowerCase()===owner.toLowerCase()&&r.private===false&&Number.isSafeInteger(r.id)&&r.id>0,'Nonpublic or invalid repository');
        let empty=false;
        if(r.size===0){const c=await get(api+'/repos/'+owner+'/'+encodeURIComponent(r.name)+'/commits?per_page=1');if(c.status===409)empty=true;else{ensure(c.ok,'Cannot verify empty status');const commits=await c.json();ensure(Array.isArray(commits),'Invalid commit response');empty=commits.length===0;}}
        ensure(Number.isInteger(r.size)&&r.size>=0,'Invalid repository size');
        slice.push({id:r.id,name:r.name,url:r.html_url,description:r.description,language:r.language,topics:r.topics||[],stars:r.stargazers_count,forks:r.forks_count,updatedAt:r.updated_at,archived:r.archived,fork:r.fork,empty,homepage:webURL(r.homepage)?r.homepage:null});
      }
    }
    for(const r of slice){ensure(!seen.has(r.id),'Duplicate repository across pages; retry when inventory is stable');seen.add(r.id);repos.push(r);}
    pages.push({url,etag:response.headers.get('etag')||(response.status===304?old?.etag:null)||null,ids:slice.map(r=>r.id)});
    if(slice.length<pageSize || repos.length===expected)break;
    ensure(repos.length<expected,'Unexpected extra repositories');
  }
  ensure(repos.length===expected && await ownerCount()===expected,'Incomplete or changing inventory');
  for(const old of previous.repositories.filter(r=>!seen.has(r.id))){
    const c=await get(api+'/repositories/'+old.id);
    if(c.status===404||c.status===410)continue;
    ensure(c.ok,'Unable to verify removal of '+old.id);const r=await c.json();
    ensure(r.id===old.id && (r.private===true || r.owner?.login?.toLowerCase()!==owner.toLowerCase()),'Public repository missing from listing');
  }
  const next={schemaVersion:1,owner,fetchedAt:now().toISOString(),expectedCount:expected,repositories:repos,pages};checkSnapshot(next);return next;
}
export function semanticDiff(old,next){
  const before=new Map(old.repositories.map(x=>[x.id,x])),after=new Map(next.repositories.map(x=>[x.id,x]));
  return {added:[...after.keys()].filter(k=>!before.has(k)),removed:[...before.keys()].filter(k=>!after.has(k)),renamed:next.repositories.filter(r=>before.has(r.id)&&before.get(r.id).name!==r.name).map(r=>({id:r.id,from:before.get(r.id).name,to:r.name})),updated:next.repositories.filter(r=>before.has(r.id)&&JSON.stringify(before.get(r.id))!==JSON.stringify(r)).map(r=>r.id)};
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const path=resolve(root,'generated/github-repositories.json');const old=read(path);
 const result=await collect(old);console.log(JSON.stringify(semanticDiff(old,result),null,2));
 if(process.argv.includes('--apply')){
   const branch=execFileSync('git',['branch','--show-current'],{cwd:root,encoding:'utf8'}).trim();
   ensure(branch==='redesign-3d-portfolio'||branch.startsWith('content/'),'Candidate changes require an authorized development branch');
   withContentLock(root,()=>{
     ensure(JSON.stringify(read(path))===JSON.stringify(old),'Snapshot changed during sync; retry against the current version');
     writeJSON(path,result);
   });
   console.log('Validated snapshot saved in this checkout.');
 }
 else {writeJSON(resolve(root,'.work/github-candidate.json'),result);console.log('Candidate at .work/github-candidate.json. Run with --apply on a content branch to update.');}
}
