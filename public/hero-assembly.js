// Blender-rendered assembly, interpolated on a transparent canvas at display cadence.
export function initHeroAssembly(image, reduced, preview) {
 if (!preview || reduced.matches) return null;
 const frames=Array(50), canvas=document.createElement('canvas');
 canvas.width=896;canvas.height=1344;canvas.className='hero-necklace hero-assembly';canvas.setAttribute('aria-hidden','true');
 const context=canvas.getContext('2d');
 if(!context)return null;
 let next=0,disposed=false,started=false;
 const state={progress:0,ready:false,finished:false};
 const release=()=>document.documentElement.classList.remove('hero-assembling');
 state.finish=()=>{state.finished=true;frames.fill(null);canvas.remove();image.style.opacity='';release();preview.draw();};
 state.draw=()=>{
  if(disposed||state.finished||!state.ready)return;
  const position=Math.max(0,Math.min(1,state.progress))*49;
  const first=Math.floor(position),last=Math.min(49,first+1),blend=position-first;
  context.clearRect(0,0,896,1344);
  context.globalCompositeOperation='source-over';context.globalAlpha=1-blend;context.drawImage(frames[first],0,0);
  context.globalCompositeOperation='lighter';context.globalAlpha=blend;context.drawImage(frames[last],0,0);
  context.globalAlpha=1;context.globalCompositeOperation='source-over';
 };
 state.start=()=>{
  if(!state.ready||state.finished||disposed)return false;
  started=true;image.after(canvas);image.style.opacity='0';release();state.draw();return true;
 };
 const worker=async()=>{
  while(next<50&&!disposed&&!state.finished){const i=next++,frame=new Image();frame.src=`/assets/hero-assembly/${String(i).padStart(3,'0')}.webp?v=magnetic-20261104`;try{await frame.decode();if(!state.finished&&!disposed)frames[i]=frame;}catch{state.error='assembly-frame-unavailable';}}
 };
 state.readyPromise=Promise.all(Array.from({length:4},worker)).then(()=>{state.ready=frames.every(Boolean)&&frames.filter(Boolean).length===50;return state.ready;});
 const onReduced=()=>{if(reduced.matches)state.finish();};reduced.addEventListener('change',onReduced);
 state.dispose=()=>{disposed=true;frames.fill(null);canvas.remove();if(started)image.style.opacity='';release();reduced.removeEventListener('change',onReduced);};
 return state;
}
