import {mkdirSync,rmSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

export function withContentLock(dir,action) {
  const parent=resolve(dir,'.work');
  const lock=resolve(parent,'content-edit.lock');
  mkdirSync(parent,{recursive:true});
  try {
    mkdirSync(lock);
  } catch(error) {
    if(error.code==='EEXIST')throw Error('Another content update holds .work/content-edit.lock. Retry when it finishes.');
    throw error;
  }
  try {
    writeFileSync(resolve(lock,'pid'),String(process.pid));
    return action();
  } finally {
    rmSync(lock,{recursive:true,force:true});
  }
}
