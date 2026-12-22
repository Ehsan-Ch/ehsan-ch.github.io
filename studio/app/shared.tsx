import React,{createContext,useContext} from 'react';
import type {Page,Project} from './types';
export const Context=createContext<Page|null>(null);
export function usePage(){const p=useContext(Context);if(!p)throw Error('Missing page context');return p;}
export const prefix=(id:string)=>id==='en'?'/':'/'+id+'/';
export const route=(section:Page['section'],id?:string)=>({home:'',archive:'projects/',project:'projects/'+id+'/',languages:'languages/',credits:'credits/',missing:'404.html'})[section];
export function text(p:Page,key:string){return p.strings[key]??'';}
export function T({k}:{k:string}){const p=usePage();const v=text(p,k);return p.fallback.has(k)?<span lang="en" dir="ltr">{v}</span>:<>{v}</>;}
export const U=({k}:{k:string})=><T k={'ui.'+k}/>;
export const P=({k}:{k:string})=><T k={'profile.'+k}/>;
export function formatDate(locale:string,input:string){
 if(/^\d{4}$/.test(input))return new Intl.NumberFormat(locale,{useGrouping:false}).format(Number(input));
 const date=new Date(input.length===7?input+'-01T12:00:00Z':input);
 return Number.isNaN(date.valueOf())?input:new Intl.DateTimeFormat(locale,{year:'numeric',month:'short',timeZone:'UTC'}).format(date);
}
export function Tags({items}:{items?:string[]}){return items?.length?<ul className="tags">{items.map(s=><li key={s}><bdi>{s}</bdi></li>)}</ul>:null;}
export function Ext({href,children,className}:{href:string;children:React.ReactNode;className?:string}){return <a className={className} href={href} {...(href.startsWith('https://')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{children}</a>;}
export function ProjectLink({id,children}:{id:string;children:React.ReactNode}){const p=usePage();return p.projects.some(x=>x.id===id)?<a href={prefix(p.locale.id)+route('project',id)}>{children}</a>:<>{children}</>;}
export function Icon({kind,size=20}:{kind:string;size?:number}){
 const paths:Record<string,React.ReactNode>={globe:<><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,theme:<><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,menu:<path d="M3 6h18M3 12h18M3 18h18"/>,close:<path d="m5 5 14 14m0-14L5 19"/>,network:<><path d="m4 8 8-5 8 5-2 10H6L4 8Zm0 0 8 6 8-6m-8 6v7m0-18v4"/><circle cx="12" cy="13" r="2"/></>,wave:<path d="M2 14h4l3-9 4 15 3-10 2 4h4"/>,focus:<><path d="M3 9V4h5m8 0h5v5m0 7v5h-5m-8 0H3v-5"/><circle cx="12" cy="12" r="4"/></>,arm:<><path d="m4 20 3-6 7-5-3-4 3-2 6 6-4 4-6 4-1 3ZM2 21h11"/><circle cx="8" cy="15" r="2"/></>,code:<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-3 18"/>};
 return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[kind]||paths.code}</svg>;
}
export function Heading({over,title}:{over?:string;title:string}){return <header className="section-title">{over&&<p><U k={over}/></p>}<h2><U k={title}/></h2></header>;}
export function Card({item,compact=false}:{item:Project;compact?:boolean}){const p=usePage(),url=prefix(p.locale.id)+route('project',item.id);return <article className={compact?'archive-card':'work-card'} data-id={item.id} data-category={item.category} data-language={item.repo?.language||''} data-tech={JSON.stringify(item.tags)} data-stars={item.repo?.stars||0} data-updated={item.repo?.updatedAt||''} data-title={item.title}>
 {!compact&&<a href={url} tabIndex={-1} aria-hidden="true" className="work-image"><Icon kind="code" size={54}/>{item.image&&<img data-optional-image="" src={item.image} alt="" loading="lazy" decoding="async" width="600" height="360"/>}</a>}
 <div className="card-content"><p className="category"><U k={'cat.'+(p.strings['ui.cat.'+item.category]?item.category:'other')}/></p><h3><a href={url}><bdi>{item.title}</bdi></a></h3><p className="card-summary"><T k={'project.'+item.id+'.summary'}/></p>
 {!!item.repo?.fork&&<small><U k="fork"/></small>}{!!item.repo?.archived&&<small><U k="archived"/></small>}{!!item.repo?.empty&&<small><U k="empty"/></small>}<Tags items={item.tags.slice(0,3)}/></div></article>;}
