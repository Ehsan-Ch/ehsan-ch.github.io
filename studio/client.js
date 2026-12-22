import './style.css';
import {revealSections} from './reveal.js';
import {matchLocale} from './language.js';
const root=document.documentElement;
const by=id=>document.getElementById(id);
const readPreference=k=>{try{return localStorage.getItem('portfolio.'+k);}catch{return null;}};
const save=(k,v)=>{try{localStorage.setItem('portfolio.'+k,v);}catch{}};
if(readPreference('theme')==='light')root.dataset.theme='light';
function theme(){const light=root.dataset.theme==='light';by('theme').setAttribute('aria-pressed',String(light));}
theme();by('theme').addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';save('theme',root.dataset.theme);theme();});
const nav=by('navigation'),trigger=by('nav-open');
function menu(on){nav.classList.toggle('open',on);trigger.setAttribute('aria-expanded',String(on));}
trigger.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);trigger.focus();}});
function scroll(){document.querySelector('.nav').classList.toggle('scrolled',scrollY>100);}
scroll();addEventListener('scroll',scroll,{passive:true});
const dialog=by('language-dialog'),opener=by('language-open'),query=by('language-query'),list=by('language-results');let languages;
async function languageData(){if(!languages){const res=await fetch('/language-index.json');if(!res.ok)throw Error('Language index failed');languages=await res.json();}return languages;}
function norm(s){return String(s).normalize('NFKC').toLocaleLowerCase();}
const folder=id=>id==='en'?'/':'/'+id+'/';
function links(){if(!languages)return;const needle=norm(query.value.trim());list.replaceChildren();const sep=root.dataset.suffix;
 const preferred=matchLocale([readPreference('language'),...(navigator.languages||[])].filter(Boolean),languages);
 const ordered=preferred?[preferred,...languages.filter(l=>l.id!==preferred.id)]:languages;
 for(const l of ordered){if(needle&&!norm([l.id,l.native,l.english,...l.aliases].join(' ')).includes(needle))continue;
 const a=document.createElement('a');a.href=folder(l.id)+sep+location.search+location.hash;a.dataset.locale=l.id;if(l.id===root.lang)a.setAttribute('aria-current','true');
 const n=document.createElement('bdi');n.lang=l.id;n.dir=l.dir;n.textContent=l.native;const status=document.createElement('small');status.textContent=l.complete?l.english:by('picker-pending')?.textContent||'English';a.append(n,status);list.append(a);}}
opener.addEventListener('click',async e=>{if(!dialog.showModal)return;e.preventDefault();dialog.showModal();query.value='';query.focus();try{await languageData();links();}catch{by('language-error').hidden=false;}});
query.addEventListener('input',links);by('language-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener.focus());
dialog.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;const a=[...list.querySelectorAll('a')];if(!a.length)return;e.preventDefault();let i=a.indexOf(document.activeElement);a[(i+(e.key==='ArrowDown'?1:-1)+a.length)%a.length].focus();});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-locale]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0)save('language',a.dataset.locale);});
if(location.pathname==='/'){
 const old=new URLSearchParams(location.search),chosen=old.get('lang')||readPreference('language');
 if(old.has('project')||chosen&&chosen!=='en')languageData().then(async rows=>{
   const lang=matchLocale([chosen||'en'],rows)?.id||'en';let suffix='';
   if(old.has('project')){const r=await fetch('/project-aliases.json');if(!r.ok)return;const id=(await r.json())[old.get('project')];if(!id)return;suffix='projects/'+id+'/';}
   old.delete('lang');old.delete('project');const qs=old.toString();const dest=folder(lang)+suffix+(qs?'?'+qs:'')+location.hash;
   if(dest!==location.pathname+location.search+location.hash)location.replace(dest);
 }).catch(()=>{});
}
if(root.dataset.page==='home'){
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)for(const card of document.querySelectorAll('.work-card,.expertise-card'))card.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect();card.style.setProperty('--tilt-x',((.5-(e.clientY-b.top)/b.height)*5)+'deg');card.style.setProperty('--tilt-y',(((e.clientX-b.left)/b.width-.5)*5)+'deg');});
 import('./scene.js').then(m=>m.initialize()).catch(()=>{});
}
if(root.dataset.page==='home')revealSections();
function optionalImageFailed(image){
 if(image.matches('img[data-optional-image]')) {
  image.hidden=true;
  if(image.alt){image.parentElement.setAttribute('role','img');image.parentElement.setAttribute('aria-label',image.alt);}
 }
}
document.addEventListener('error',event=>{if(event.target instanceof HTMLImageElement)optionalImageFailed(event.target);},true);
for(const image of document.querySelectorAll('img[data-optional-image]'))if(image.complete&&!image.naturalWidth)optionalImageFailed(image);
if(by('filters'))initializeArchive();
function initializeArchive(){
 const form=by('filters'),grid=by('archive-grid'),cards=[...grid.children],params=new URLSearchParams(location.search);
 const size=12,keys=['q','category','language','technology','sort'];let pg=Math.max(1,Number(params.get('p'))||1);
 for(const k of keys){if(params.has(k)){const el=form.elements.namedItem(k);el.value=params.get(k);}}
 function update(changeURL){const f=Object.fromEntries(new FormData(form)),needle=norm(f.q.trim()),collator=new Intl.Collator(root.lang,{numeric:true,sensitivity:'base'});
 const result=cards.filter(c=>(!f.category||f.category===c.dataset.category)&&(!f.language||f.language===c.dataset.language)&&(!f.technology||JSON.parse(c.dataset.tech).includes(f.technology))&&(!needle||norm(c.textContent+' '+c.dataset.tech+' '+c.dataset.language).includes(needle)));
 const alphabetical=(a,b)=>collator.compare(a.dataset.title,b.dataset.title)||a.dataset.id.localeCompare(b.dataset.id);
 result.sort(f.sort==='title'?alphabetical:f.sort==='stars'?(a,b)=>Number(b.dataset.stars)-Number(a.dataset.stars)||alphabetical(a,b):(a,b)=>b.dataset.updated.localeCompare(a.dataset.updated)||alphabetical(a,b));
 const pages=Math.max(1,Math.ceil(result.length/size));pg=Math.min(pages,Math.max(1,pg));for(const c of cards)c.hidden=true;
 for(const c of result.slice((pg-1)*size,pg*size)){grid.append(c);c.hidden=false;}
 by('no-results').hidden=!!result.length;by('result-count').textContent=result.length.toLocaleString(root.lang);by('pager').hidden=pages===1;by('pager').querySelector('[data-prev]').disabled=pg===1;by('pager').querySelector('[data-next]').disabled=pg===pages;by('pager').querySelector('[data-page-count]').textContent=pg.toLocaleString(root.lang)+' / '+pages.toLocaleString(root.lang);
 if(changeURL){const u=new URL(location.href);for(const k of keys){if(f[k]&&(k!=='sort'||f[k]!=='recent'))u.searchParams.set(k,f[k]);else u.searchParams.delete(k);}if(pg>1)u.searchParams.set('p',pg);else u.searchParams.delete('p');history.replaceState(null,'',u);}
 }
 const filter=()=>{pg=1;update(true);}; form.addEventListener('input',e=>{if(e.target.name==='q')filter();});form.addEventListener('change',e=>{if(e.target instanceof HTMLSelectElement)filter();});form.addEventListener('submit',e=>{e.preventDefault();filter();});form.addEventListener('reset',()=>setTimeout(filter,0));
 by('pager').querySelector('[data-prev]').addEventListener('click',()=>{pg--;update(true);});by('pager').querySelector('[data-next]').addEventListener('click',()=>{pg++;update(true);});update(false);
}
