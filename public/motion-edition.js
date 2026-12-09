export function initEditorialMotion({gsap,ScrollTrigger,reduced,runtime}){
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const track=document.querySelector('.gallery-track'),brand=document.querySelector('.network-brand');
  const travel=()=>Math.max(0,track.scrollWidth-innerWidth);
  const gallery=gsap.timeline({scrollTrigger:{trigger:'.motion-gallery',start:'top top',end:()=>'+='+Math.max(900,travel()*1.25),pin:true,scrub:.8,invalidateOnRefresh:true}});
  gallery.to(track,{x:()=>-travel(),ease:'none',duration:1},0)
   .to(brand,{x:()=>-Math.max(120,brand.scrollWidth-innerWidth+100),ease:'none',duration:1},0);
  runtime.galleryMotion=gallery;
  // Téléphone : un glissé horizontal sur la galerie fait défiler la page (donc avance la galerie), au même
  // rythme que le doigt ; à la fin de la galerie, il continue vers la section suivante. Le vertical reste natif.
  const section=document.querySelector('.motion-gallery');
  const ratio=()=>Math.max(900,travel()*1.25)/Math.max(1,travel());
  let swipe=null;
  const down=e=>{const t=e.touches[0];swipe={x:t.clientX,y:t.clientY,lastX:t.clientX,time:e.timeStamp,v:0,axis:null};};
  const move=e=>{
   if(!swipe||e.touches.length>1)return;
   const t=e.touches[0];
   if(!swipe.axis){
    const dx=Math.abs(t.clientX-swipe.x),dy=Math.abs(t.clientY-swipe.y);
    if(Math.max(dx,dy)<8)return;
    swipe.axis=dx>dy?'x':'y';
   }
   if(swipe.axis!=='x')return;
   e.preventDefault();
   const delta=swipe.lastX-t.clientX,dt=Math.max(1,e.timeStamp-swipe.time);
   window.scrollBy(0,delta*ratio());
   swipe.v=delta/dt;swipe.lastX=t.clientX;swipe.time=e.timeStamp;
  };
  const up=()=>{
   // Élan : un glissé rapide continue un peu après le lâcher.
   if(swipe?.axis==='x'&&Math.abs(swipe.v)>.25){
    const target=scrollY+swipe.v*ratio()*280;
    if(runtime.lenis)runtime.lenis.scrollTo(target,{duration:.9});else window.scrollTo({top:target,behavior:'smooth'});
   }
   swipe=null;
  };
  section.addEventListener('touchstart',down,{passive:true});
  section.addEventListener('touchmove',move,{passive:false});
  section.addEventListener('touchend',up);
  section.addEventListener('touchcancel',up);
  return ()=>{
   section.removeEventListener('touchstart',down);
   section.removeEventListener('touchmove',move);
   section.removeEventListener('touchend',up);
   section.removeEventListener('touchcancel',up);
  };
 });
 mm.add('(min-width: 768px)',()=>{
  const frames=gsap.utils.toArray('.journey-frame');
  const show=i=>frames.forEach((frame,n)=>frame.classList.toggle('is-active',i===n));
  gsap.utils.toArray('.journey-step').forEach((step,i)=>{
   ScrollTrigger.create({trigger:step,start:'top 55%',end:'bottom 55%',onEnter:()=>show(i),onEnterBack:()=>show(i)});
  });
 });
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.utils.toArray('.journey-step').forEach(step=>gsap.fromTo(step,{opacity:0,y:22},{opacity:1,y:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:step,start:'top 88%',once:true}}));
 });
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.fromTo('.campaign-wordmark',{clipPath:'inset(0 0 65% 0)',y:30},{clipPath:'inset(0 0 0% 0)',y:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.campaign-wordmark',start:'top 92%',once:true}});
 });
 mm.add({desktop:'(min-width: 768px)',mobile:'(max-width: 767px)',motion:'(prefers-reduced-motion: no-preference)'},context=>{
  if(!context.conditions.motion)return;
  const section=document.querySelector(context.conditions.desktop?'.founder-desktop':'.founder-mobile');
  if(!section)return;
  gsap.fromTo(section.querySelector('h2'),{opacity:0,y:26},{opacity:1,y:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 75%',once:true}});
  if(context.conditions.mobile){
   gsap.fromTo(section.querySelector('.signature-photo'),{opacity:0,y:35},{opacity:.85,y:0,duration:1.3,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 70%',once:true}});
  }else{
   section.querySelectorAll('.duo-grid figure').forEach(fig=>gsap.fromTo(fig,{clipPath:'inset(8% 0 0 0)',opacity:0},{clipPath:'inset(0% 0 0 0)',opacity:1,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:fig,start:'top 85%',once:true}}));
  }
 });
 runtime.editorialMotion=mm;
 document.fonts.ready.then(()=>ScrollTrigger.refresh());
 window.addEventListener('pagehide',e=>{if(!e.persisted)mm.revert();},{once:true});
}
