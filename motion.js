// A small CPU-rendered 3D scene. The mesh contains a few hundred faces,
// and only draws while visible. No WebGL context, textures or dependencies.
function makePortal(host,signal,reduced){
 const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)return;
 const cards=[...host.querySelectorAll('.portal-card')],chips=[...host.querySelectorAll('.portal-chip')];
 const compact=matchMedia('(max-width:760px)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const PI=Math.PI,TAU=PI*2, sin=Math.sin,cos=Math.cos,clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 let visible=false,frame=0,last=0,elapsed=0,previous=0,w=640,px=0,py=0,mx=0,my=0,scroll=0;
 let faces=[],orbit=[],minorMode=false;
 const normal=(a,b,c)=>{const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]);const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(v=>v/l)};
 function mesh(){
  minorMode=compact.matches;
  faces=[];orbit=[];
  const seg=minorMode?28:52,tube=minorMode?7:12;
  const point=(u,v)=>{const r=1.68+.26*cos(v);return [r*cos(u),r*sin(u),.26*sin(v)]};
  for(let i=0;i<seg;i++)for(let j=0;j<tube;j++){
   const u=TAU*i/seg,v=TAU*j/tube,du=TAU/seg,dv=TAU/tube;
   const a=point(u,v),b=point(u+du,v),c=point(u+du,v+dv),d=point(u,v+dv);
   faces.push({vertices:[a,b,c,d],normal:normal(a,b,c),phase:i/seg,side:j/tube});
  }
  for(let i=0;i<96;i++)orbit.push(TAU*i/96);
 }
 function resize(){
  w=minorMode?400:640;
  if(canvas.width!==w||canvas.height!==w){canvas.width=w;canvas.height=w}
 }
 const rot=(p,ax,ay,az)=>{let [x,y,z]=p;[x,y]=[x*cos(az)-y*sin(az),x*sin(az)+y*cos(az)];[y,z]=[y*cos(ax)-z*sin(ax),y*sin(ax)+z*cos(ax)];[x,z]=[x*cos(ay)+z*sin(ay),-x*sin(ay)+z*cos(ay)];return [x,y,z]};
 const project=p=>{const k=4.8/(4.8-p[2]);return [w*.5+p[0]*w*.193*k,w*.49-p[1]*w*.193*k,k]};
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const color=(rgb)=>'rgb('+rgb.map(v=>clamp(Math.round(v),0,255)).join(',')+')';
 function path(points){
  ctx.beginPath();points.forEach((p,i)=>{const [x,y]=project(p);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();
 }
 function draw(time){
  const ax=.34+py*.20+sin(time*.35)*.10,ay=-.48+px*.26+sin(time*.27)*.11,az=time*.30;
  ctx.clearRect(0,0,w,w);
  ctx.save();
  // Thin orbital construction rings in three distinct spatial planes.
  for(let ring=0;ring<3;ring++){
   const a=ring===0?.75:ring===1?-.88:1.04,b=ring===0?-.3:ring===1?.74:.18;
   const pts=orbit.map(u=>rot([2.12*cos(u),2.12*sin(u),0],a+py*.10,b+px*.10,az*(ring===1?-0.35:.25)));
   path(pts);
   ctx.strokeStyle=['rgba(91,145,255,.32)','rgba(158,116,255,.34)','rgba(118,105,255,.16)'][ring];ctx.lineWidth=w/620;ctx.stroke();
   const q=rot([2.12*cos(time*(ring+1)*.31+ring),2.12*sin(time*(ring+1)*.31+ring),0],a,b,az*.25);
   const p=project(q);ctx.fillStyle=ring===1?'#bd9fff':'#9bdfff';ctx.beginPath();ctx.arc(p[0],p[1],(2.5+ring*.3)*p[2]*w/640,0,TAU);ctx.fill();
  }
  const drawables=[];
  const push=(v,n,phase,side,kind,rx,ry,rz)=>{
   const points=v.map(p=>rot(p,rx,ry,rz));
   const N=rot(n,rx,ry,rz);
   const z=points.reduce((sum,p)=>sum+p[2],0)/points.length;
   drawables.push({points,N,z,phase,side,kind});
  };
  for(const f of faces)push(f.vertices,f.normal,f.phase,f.side,0,ax,ay,az);
  // A real faceted crystal rotates on a second axis inside the ring.
  const crystal=[[.82,0,0],[0,.98,0],[-.82,0,0],[0,-.98,0],[0,0,.84],[0,0,-.84]];
  for(let i=0;i<4;i++)for(const tip of [4,5]){
   const v=[crystal[i],crystal[(i+1)%4],crystal[tip]];
   push(v,normal(...v),i/4,tip===4?.15:.7,1,-.28+px*.15,time*.64+py*.13,time*.18);
  }
  // Floating cut-glass tetrahedral fragments, each with depth and independent rotation.
  for(let i=0;i<3;i++){
   const ang=time*.22+i*TAU/3+.9,center=rot([2.05*cos(ang),2.05*sin(ang),.35*sin(ang*2)],ax*.45,ay*.45,0);
   const size=i===1?.19:.14,pts=[[size,0,0],[-size*.6,size,0],[-size*.6,-size*.5,size],[-size*.6,-size*.5,-size]];
   for(const idx of [[0,1,2],[0,3,1],[0,2,3],[1,3,2]]){
    const v=idx.map(j=>rot(pts[j],time*.9,time*.55,i).map((x,k)=>x+center[k]));
    drawables.push({points:v,N:normal(...v),z:v.reduce((s,p)=>s+p[2],0)/3,phase:i/3,side:0,kind:2});
   }
  }
  drawables.sort((a,b)=>a.z-b.z);
  const light=[-.48,.6,.63],half=[-.26,.38,.89];
  for(const f of drawables){
   const n=f.N,base=f.kind===1?[57,104,224]:f.kind===2?[103,117,244]:[31,78,185];
   const lit=Math.max(0,dot(n,light)),spec=Math.pow(Math.max(0,dot(n,half)),16),rim=Math.pow(1-Math.abs(n[2]),2)*.6;
   const mix=.5+.5*sin(f.phase*TAU+1.3);
   const red=base[0]+mix*72,green=base[1]-mix*23,blue=base[2]+mix*45;
   const factor=.36+lit*.96+rim*.38;
   const shade=color([red*factor+spec*155,green*factor+spec*180,blue*factor+spec*190]);
   path(f.points);ctx.fillStyle=shade;ctx.fill();ctx.strokeStyle=shade;ctx.lineWidth=.85;ctx.stroke();
   if(f.kind===1||f.kind===2){ctx.strokeStyle='rgba(161,208,255,.45)';ctx.lineWidth=w/690;ctx.stroke()}
  }
  // Fine inner light trace, following the ring in actual 3D.
  const trace=orbit.map(u=>rot([1.43*cos(u),1.43*sin(u),.14],ax,ay,az));
  path(trace);ctx.strokeStyle="rgba(116,188,255,.50)";ctx.lineWidth=w/490;ctx.stroke();
  ctx.restore();
  host.classList.add('portal-ready');
 }
 function place(time){
  const strength=minorMode?.42:1;
  cards.forEach((card,i)=>{
   const phase=time*.75+i*TAU/cards.length;
   const left=i===0||i===3, bottom=i>=2;
   const x=(sin(phase)*10+px*(left?-12:12))*strength,y=(cos(phase)*11+py*10+scroll*(bottom?24:-14))*strength;
   const near=.5+.5*sin(phase-.65);
   card.style.setProperty('--dx',x.toFixed(2)+'px');card.style.setProperty('--dy',y.toFixed(2)+'px');
   card.style.setProperty('--ry',((left?10:-10)+px*4+sin(phase)*2).toFixed(2)+'deg');
   card.style.setProperty('--rx',((bottom?6:-4)+py*3+cos(phase)*2).toFixed(2)+'deg');
   card.style.setProperty('--zoom',(1+near*.075*strength).toFixed(3));
  });
  if(!minorMode)chips.forEach((chip,i)=>{
   const phi=time*.60+i*1.6;
   chip.style.setProperty('--chip-x',(sin(phi)*6+px*5).toFixed(1)+'px');chip.style.setProperty('--chip-y',(cos(phi)*7+py*4).toFixed(1)+'px');
  });
 }
 function render(){
  px+=(mx-px)*.19;py+=(my-py)*.19;
  draw(elapsed);place(elapsed);host.style.setProperty("--portal-scroll",(scroll*18).toFixed(1)+"px");
 }
 function tick(now){
  frame=0;if(!visible||document.hidden||reduced||signal.aborted)return;
  const interval=minorMode?65:42;
  if(now-last>=interval){
   elapsed+=previous?Math.min(now-previous,100)/1000:interval/1000;previous=now;last=now;
   render();
  }
  frame=requestAnimationFrame(tick);
 }
 function start(){
  if(!frame&&visible&&!document.hidden&&!reduced&&!signal.aborted){last=0;previous=0;frame=requestAnimationFrame(tick)}
 }
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;previous=0}
 mesh();resize();render();
 if(!reduced){
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;host.classList.toggle("portal-visible",visible);if(visible)start();else stop()},{rootMargin:'0px'});
  io.observe(host);signal.addEventListener('abort',()=>{io.disconnect();stop()},{once:true});
  host.addEventListener('pointermove',ev=>{
   if(!fine.matches)return;const r=host.getBoundingClientRect();mx=clamp((ev.clientX-r.left)/r.width*2-1,-1,1);my=clamp((ev.clientY-r.top)/r.height*2-1,-1,1)
  },{signal,passive:true});
  host.addEventListener('pointerleave',()=>{mx=0;my=0},{signal});
  window.addEventListener('scroll',()=>{scroll=clamp(scrollY/Math.max(1,innerHeight),0,1)},{signal,passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()},{signal});
 }
 compact.addEventListener('change',()=>{mesh();resize();render()},{signal});
 signal.addEventListener('abort',stop,{once:true});
}

let cleanup;
window.enhance=function(){
 cleanup?.();
 const controller=new AbortController(),signal=controller.signal;
 cleanup=()=>controller.abort();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mobile=$('.mobile'),portal=$('.portal-scene');
 if(portal){
  try{makePortal(portal,signal,reduced)}catch{portal.classList.remove('portal-ready')}
 }
 const progress=$('.scroll-progress');
 let scrollFrame=0;
 function scrollUpdate(){
  scrollFrame=0;
  const total=document.documentElement.scrollHeight-innerHeight;
  if(progress)progress.style.transform='scaleX('+Math.min(1,Math.max(0,total>0?scrollY/total:0))+')';
  if(mobile&&$('.actions'))mobile.classList.toggle('tucked',$('.actions').getBoundingClientRect().bottom>70);
  mark();
 }
 function scroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(scrollUpdate)}
 scroll();window.addEventListener('scroll',scroll,{signal,passive:true});window.addEventListener('resize',scroll,{signal,passive:true});
 signal.addEventListener('abort',()=>{cancelAnimationFrame(scrollFrame)},{once:true});
 if(!reduced&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}
  },{rootMargin:'0px 0px -24px'});
  all('section .wrap').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)observer.observe(el)});
  signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
 }
 if(!reduced&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  all('.project,.tile,.cert').forEach(el=>{
   let raf=0,x=0,y=0;
   el.addEventListener('pointermove',ev=>{
    const r=el.getBoundingClientRect();x=(ev.clientX-r.left)/r.width-.5;y=(ev.clientY-r.top)/r.height-.5;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;el.style.setProperty('--rx',(-y*10).toFixed(2)+'deg');el.style.setProperty('--ry',(x*10).toFixed(2)+'deg');el.style.setProperty('--light',((x+.5)*100).toFixed(0)+'% '+((y+.5)*100).toFixed(0)+'%')});
   },{signal,passive:true});
   const reset=()=>{cancelAnimationFrame(raf);raf=0;el.style.removeProperty('--rx');el.style.removeProperty('--ry');el.style.removeProperty('--light')};
   el.addEventListener('pointerleave',reset,{signal});signal.addEventListener('abort',reset,{once:true});
  });
 }
};
window.enhance();
