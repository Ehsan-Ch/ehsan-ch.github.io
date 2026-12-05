import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {extname,resolve,sep} from 'node:path';
import {root} from './data.mjs';
const arg=(k,d)=>{const i=process.argv.indexOf(k);return i>=0?process.argv[i+1]:d;};
const dist=resolve(root,'dist'),port=Number(arg('--port',process.env.PORT||'4173')),host=arg('--host',process.env.HOST||'127.0.0.1');
if(!existsSync(resolve(dist,'index.html')))throw Error('Run npm run build before starting the preview.');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.glb':'model/gltf-binary','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.mjs':'text/javascript','.mp4':'video/mp4','.pdf':'application/pdf','.xml':'application/xml'};
const server=createServer((req,res)=>{try{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=resolve(dist,'.'+path);
 if(file!==dist&&!file.startsWith(dist+sep)){res.writeHead(400);res.end();return;}
 if(existsSync(file)&&statSync(file).isDirectory()){if(!path.endsWith('/')){res.writeHead(308,{Location:path+'/'+new URL(req.url,'http://localhost').search});res.end();return;}file=resolve(file,'index.html');}
 const ok=existsSync(file)&&statSync(file).isFile();if(!ok)file=resolve(dist,'404.html');
 res.writeHead(ok?200:404,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')res.end();else createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 }catch{res.writeHead(400);res.end();}});
server.listen(port,host,()=>console.log('Portfolio review at http://'+host+':'+server.address().port));
