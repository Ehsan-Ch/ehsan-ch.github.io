import test from 'node:test';
import assert from 'node:assert/strict';
import {collect,semanticDiff} from '../scripts/sync.mjs';
import {checkSnapshot,loadData,projectList,englishFields} from '../scripts/data.mjs';
import {localeView} from '../scripts/i18n.mjs';
const seed=loadData();
const [a,b,c]=seed.snapshot.repositories;
const prior={...seed.snapshot,repositories:[a,b],expectedCount:2,pages:[]};
const fresh=(r,patch={})=>({id:r.id,name:r.name,html_url:r.url,description:r.description,language:r.language,topics:r.topics,stargazers_count:r.stars,forks_count:r.forks,updated_at:r.updatedAt,archived:r.archived,fork:r.fork,private:false,owner:{login:prior.owner},size:10,homepage:r.homepage,...patch});
const reply=(body,status=200,headers={})=>new Response(status===304?null:JSON.stringify(body),{status,headers});
const noWait=async()=>{};
function transport(repos,overrides={}){
  return async(url,opt)=>{
    if(overrides.route){const value=overrides.route(url,opt);if(value)return value;}
    const endpoint=new URL(url);
    if(endpoint.pathname==='/users/'+prior.owner)return reply({login:prior.owner,public_repos:overrides.count??repos.length});
    if(endpoint.pathname.endsWith('/repos')){const size=Number(endpoint.searchParams.get('per_page')),page=Number(endpoint.searchParams.get('page'));return reply(repos.slice((page-1)*size,page*size),200,{etag:'"page-'+page+'"'});}
    if(endpoint.pathname.startsWith('/repositories/'))return reply({},404);
    throw Error('Unexpected public endpoint '+endpoint.pathname);
  };
}
test('pagination, rename, creation, removal and editorial precedence',async()=>{
  const next=await collect(prior,{request:transport([fresh(a,{name:'test-rename',html_url:'https://github.com/'+prior.owner+'/test-rename'}),fresh(c)]),sleep:noWait,pageSize:1});
  assert.equal(next.pages.length,2);checkSnapshot(next);
  const delta=semanticDiff(prior,next);assert.deepEqual(delta.added,[c.id]);assert.deepEqual(delta.removed,[b.id]);assert.equal(delta.renamed[0].id,a.id);
  const combined=projectList({...seed,snapshot:next});assert.equal(combined.find(p=>p.id===String(a.id)).title,seed.overrides.projects[a.id].title);
});
test('304 pages use the checked prior snapshot',async()=>{
  const first=await collect(prior,{request:transport([fresh(a),fresh(b)]),sleep:noWait,pageSize:1});
  const next=await collect(first,{request:transport([],{count:2,route:(url,opt)=>opt.headers['If-None-Match']?reply(null,304):null}),sleep:noWait,pageSize:1});
  assert.deepEqual(next.repositories,first.repositories);
});
test('rate limit, truncated response, malformed, duplicate, private and network failure preserve prior',async()=>{
  const original=JSON.stringify(prior);
  for(const request of [async()=>reply({},403),async()=>reply({},429),async()=>{throw Error('network');},transport([fresh(a)],{count:2}),transport([fresh(a),fresh(a)]),transport([fresh(a,{private:true}),fresh(b)]),transport([{}])]){
    await assert.rejects(collect(prior,{request,sleep:noWait,pageSize:2}));assert.equal(JSON.stringify(prior),original);
  }
});
test('transfer/removal requires independent confirmation and empty result needs review',async()=>{
  await assert.rejects(collect(prior,{request:transport([]),sleep:noWait}));
  await assert.rejects(collect(prior,{request:transport([fresh(a)],{route:url=>url.includes('/repositories/')?reply({id:b.id,owner:{login:prior.owner},private:false}):null}),sleep:noWait}));
  const next=await collect(prior,{request:transport([fresh(a)],{route:url=>url.includes('/repositories/')?reply({id:b.id,owner:{login:'new-owner'},private:false}):null}),sleep:noWait});
  assert.equal(next.expectedCount,1);
});
test('the last verified inventory includes every public ID exactly once',()=>{checkSnapshot(seed.snapshot);assert.equal(new Set(projectList(seed).map(p=>p.id)).size,seed.snapshot.expectedCount+seed.manual.length);});
test('all supplied numbered CV entries reach the English source and priority translations',()=>{
 const keys=Object.keys(englishFields(seed));
 for(const role of seed.profile.experience)for(const p of role.points||[])assert.ok(keys.includes('profile.experience.'+role.id+'.points.'+p.id+'.text'));
 for(const p of seed.profile.selectedResearch)assert.ok(keys.includes('profile.selectedResearch.'+p.id+'.text'));
 for(const locale of ['en','fa','da'])assert.equal(localeView(seed,locale).fallback.size,0);
});
