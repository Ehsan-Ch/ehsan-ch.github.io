import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
function free(scene){const geos=new Set(),mats=new Set(),tex=new Set();scene.traverse(o=>{if(!o.isMesh)return;geos.add(o.geometry);for(const mat of [].concat(o.material)){mats.add(mat);for(const val of Object.values(mat))if(val?.isTexture)tex.add(val);}});for(const t of tex){t.dispose();t.image?.close?.();}for(const m of mats)m.dispose();for(const g of geos)g.dispose();}
export async function viewer(host,name,signal){
 if(name==='tech')return technology(host,signal);
 const canvas=document.createElement('canvas'),renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 const computer=name==='computer',scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(computer?25:45,1,.1,computer?1000:200);
 camera.position.set(...(computer?[20,3,5]:[-4,3,6]));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.setClearColor(0,0);renderer.setPixelRatio(Math.min(devicePixelRatio,computer?2:1.5));
 const controls=new OrbitControls(camera,canvas);controls.enableZoom=false;controls.enablePan=false;controls.minPolarAngle=controls.maxPolarAngle=Math.PI/2;controls.update();controls.saveState();
 if(computer){scene.add(new THREE.HemisphereLight(0xffffff,0x000000,.15));const k=new THREE.SpotLight(0xffffff,1,0,.12,1);k.position.set(-20,50,10);scene.add(k,new THREE.PointLight(0xffffff,1));}
 const poster=host.querySelector('[data-poster]'),btn=host.querySelector('[data-motion]'),events=new AbortController();
 canvas.tabIndex=-1;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',(poster?.alt||'')+' '+(host.dataset.instructions||''));canvas.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight Home');host.append(canvas);
 let active=false,frame=0,previous=0,lost=false,loaded=false;
 controls.autoRotate=!computer;const opts={signal:events.signal};
 function render(now){frame=0;if(!active||lost||!loaded)return;const delta=previous?Math.min((now-previous)/1000,.1):0;if(!controls.autoRotate||!previous||delta>=1/30){previous=now;controls.update(delta);renderer.render(scene,camera);host.dataset.state='live';canvas.tabIndex=0;poster?.setAttribute('aria-hidden','true');if(btn)btn.hidden=false;}if(controls.autoRotate)schedule();}
 function schedule(){if(active&&loaded&&!lost&&!frame)frame=requestAnimationFrame(render);}
 function resize(){const b=host.getBoundingClientRect();if(!b.width||!b.height)return;camera.aspect=b.width/b.height;camera.updateProjectionMatrix();renderer.setSize(b.width,b.height,false);schedule();}
 const ro=new ResizeObserver(resize);ro.observe(host);controls.addEventListener('change',schedule);
 canvas.addEventListener('keydown',e=>{if(e.key==='Home')controls.reset();else if(['ArrowLeft','ArrowRight'].includes(e.key)){camera.position.sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),e.key==='ArrowLeft'?-.18:.18).add(controls.target);controls.update();}else return;e.preventDefault();schedule();},opts);
 btn?.setAttribute('aria-pressed',String(controls.autoRotate));btn?.addEventListener('click',()=>{controls.autoRotate=!controls.autoRotate;btn.setAttribute('aria-pressed',String(controls.autoRotate));previous=0;schedule();},opts);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;canvas.tabIndex=-1;host.dataset.state='poster';poster?.removeAttribute('aria-hidden');if(btn)btn.hidden=true;},opts);
 canvas.addEventListener('webglcontextrestored',()=>{lost=false;previous=0;resize();schedule();},opts);
 function dispose(){active=false;events.abort();ro.disconnect();cancelAnimationFrame(frame);controls.removeEventListener('change',schedule);controls.dispose();free(scene);renderer.dispose();renderer.forceContextLoss();canvas.remove();}
 try{const response=await fetch('/studio/media/'+name+'.glb',{signal});if(!response.ok)throw Error('Missing model');const bytes=await response.arrayBuffer();signal.throwIfAborted();const model=(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'')).scene;scene.add(model);signal.throwIfAborted();
 if(computer){model.scale.setScalar(.75);model.position.set(0,-4.25,-1.5);model.rotation.set(-.01,-.2,-.1);}else model.scale.setScalar(2.5);
 loaded=true;resize();return {setVisible(v){active=v;if(v){previous=0;schedule();}else{cancelAnimationFrame(frame);frame=0;}},dispose};
 }catch(e){dispose();throw e;}
}
function technology(host,signal){
 const balls=[...host.querySelectorAll('[data-tech-ball]')],canvas=document.createElement('canvas');
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setScissorTest(true);
 canvas.className='tech-render';canvas.setAttribute('aria-hidden','true');host.prepend(canvas);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,10);camera.position.z=3.8;
 const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0x7564a5,flatShading:true,roughness:.7,metalness:.18}));scene.add(mesh,new THREE.AmbientLight(0xffffff,1.5));const light=new THREE.DirectionalLight(0xf6eaff,3);light.position.set(-2,3,5);scene.add(light);
 let active=false,frame=0;const angles=new WeakMap(),events=new AbortController();
 function draw(){frame=0;if(!active)return;const b=host.getBoundingClientRect();renderer.setSize(b.width,b.height,false);
 balls.forEach((ball,i)=>{const r=ball.getBoundingClientRect(),x=r.left-b.left,y=b.bottom-r.bottom;renderer.setViewport(x,y,r.width,r.height);renderer.setScissor(x,y,r.width,r.height);mesh.rotation.set(.32+i*.12,(angles.get(ball)||0)+i*.45,0);renderer.render(scene,camera);});host.dataset.state='live';}
 function schedule(){if(active&&!frame)frame=requestAnimationFrame(draw);}
 for(const ball of balls)ball.addEventListener('pointermove',e=>{angles.set(ball,e.offsetX/40);schedule();},{signal:events.signal});
 const ro=new ResizeObserver(schedule);ro.observe(host);signal.throwIfAborted();
 return {setVisible(v){active=v;if(v)schedule();},dispose(){active=false;events.abort();ro.disconnect();cancelAnimationFrame(frame);free(scene);renderer.dispose();renderer.forceContextLoss();canvas.remove();delete host.dataset.state;}};
}
