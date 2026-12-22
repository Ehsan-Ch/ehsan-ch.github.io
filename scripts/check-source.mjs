import {execFileSync} from 'node:child_process';
import {readdirSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {root} from './data.mjs';
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(resolve(dir,f.name)):resolve(dir,f.name));}
const files=['studio','scripts','tests','content','generated'].flatMap(n=>walk(resolve(root,n)));let checked=0;
for(const f of files){if(/\.(m?js)$/.test(f)){execFileSync(process.execPath,['--check',f]);checked++;}else if(f.endsWith('.json')){JSON.parse(readFileSync(f,'utf8'));checked++;}}
console.log('Parsed '+checked+' JavaScript and JSON sources. TSX is checked by npm run typecheck.');
