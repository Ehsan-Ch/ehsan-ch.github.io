import {copyFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';

export function cvForLocale(manifest,locale){
  const visible=manifest.documents.filter(c=>c.visible);
  const document=visible.find(c=>c.locale===locale)||visible.find(c=>c.locale===manifest.defaultLocale);
  if(!document)return undefined;
  return {...document,path:document.locale===manifest.defaultLocale?'/cv.pdf':'/cv/'+document.locale+'.pdf'};
}

export function exportCVs(data,destination){
  for(const entry of data.cv.documents.filter(c=>c.visible)){
    const source=resolve(data.dir,'.'+entry.path);
    const paths=[entry.path,'/cv/'+entry.locale+'.pdf'];
    if(entry.locale===data.cv.defaultLocale)paths.push('/cv.pdf');
    for(const path of paths){
      const target=resolve(destination,'.'+path);
      mkdirSync(dirname(target),{recursive:true});
      copyFileSync(source,target);
    }
  }
}
