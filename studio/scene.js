export function initialize(){
 for(const host of document.querySelectorAll('.model[data-scene]'))observe(host);
 const tech=document.querySelector('.tech-cloud');
 if(tech)observe(tech);
}
function observe(host){
 const name=host.dataset.scene, reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:500px)');
 let inView=false,instance,request,visible=false,failed=false,revision=0;
 const permitted=()=>!reduced.matches&&!(name==='computer'&&mobile.matches)&&!navigator.connection?.saveData;
 function fallback(reason){host.dataset.state='poster';host.dataset.reason=reason;const btn=host.querySelector('[data-motion]');if(btn)btn.hidden=true;host.querySelector('[data-poster]')?.removeAttribute('aria-hidden');}
 async function update(){
  visible=inView&&!document.hidden&&permitted();
  if(!permitted()){++revision;request?.abort();request=null;instance?.dispose();instance=null;fallback(reduced.matches?'reduced-motion':'compact');return;}
  if(instance){instance.setVisible(visible);return;}
  if(!visible||request||failed)return;
  const n=++revision,ac=new AbortController();request=ac;let viewer;
  try {const m=await import('./viewer.js');if(n!==revision)return;viewer=await m.viewer(host,name,ac.signal);if(n!==revision){viewer.dispose();return;}instance=viewer;instance.setVisible(visible);}
  catch(e){viewer?.dispose();if(!ac.signal.aborted){failed=true;fallback('unavailable');}}
  finally{if(n===revision)request=null;}
 }
 fallback('initial');if(!('IntersectionObserver' in window)||!('ResizeObserver' in window))return;
 const io=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;void update();});io.observe(host);
 reduced.addEventListener('change',update);mobile.addEventListener('change',update);document.addEventListener('visibilitychange',update);navigator.connection?.addEventListener?.('change',update);
}
