// Écran d'entrée « Du croquis au bijou » : croquis (CSS, déjà en cours), assemblage 3D pré-calculé dans
// Blender (56 images transparentes), puis le bijou rejoint sa place dans le hero.
const FRAMES = 56, FPS = 24, LAND = 30, VERSION = 'v3-boucle-20261203';

export function initHeroIntro({ gsap }) {
 const root = document.documentElement, el = document.querySelector('.intro');
 // L'élément appartient à React : on ne le retire jamais du DOM, le CSS le masque hors html.intro-playing.
 if (!el || !root.classList.contains('intro-playing')) return null;
 const stage = el.querySelector('.intro-stage'), sketch = el.querySelector('.intro-sketch');
 const canvas = el.querySelector('.intro-frames'), context = canvas.getContext('2d');
 const backdrop = el.querySelector('.intro-backdrop'), hero = document.querySelector('.hero-necklace');
 const frames = Array(FRAMES), state = { frame: 0 };
 let next = 0, finished = false, resolveDone;
 const done = new Promise(resolve => { resolveDone = resolve; });

 const worker = async () => {
  while (next < FRAMES && !finished) {
   const i = next++, image = new Image();
   image.src = `/assets/hero-intro/${String(i).padStart(3, '0')}.webp?v=${VERSION}`;
   try { await image.decode(); frames[i] = image; } catch { /* image manquante : repli sur le fondu */ }
  }
 };
 const loaded = Promise.all(Array.from({ length: 4 }, worker)).then(() => frames.every(Boolean));
 const drawn = Promise.all(sketch.getAnimations({ subtree: true }).map(a => a.finished.catch(() => {})));
 const draw = () => {
  const image = frames[Math.min(FRAMES - 1, Math.round(state.frame))];
  if (!image) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
 };

 // Le bas de l'intro a le cadrage 2:3 de l'image du hero (au-dessus : la chaîne qui se referme). Ce bas glisse à
 // la place exacte de l'image du hero, la boucle sort par le haut de l'écran, puis l'écran disparaît.
 const settle = (duration = .95) => {
  if (finished) return;
  finished = true;
  gsap.killTweensOf([state, sketch, stage, backdrop]);
  const from = stage.getBoundingClientRect(), to = hero.getBoundingClientRect();
  const part = from.width * 1.5, scale = to.height / part, above = from.height - part;
  gsap.timeline({ onComplete: () => {
   root.classList.remove('intro-playing');
   frames.length = 0;  // libère les images décodées
   context.clearRect(0, 0, canvas.width, canvas.height);
  } })
   .to([sketch, el.querySelector('.intro-skip')], { opacity: 0, duration: .3 }, 0)
   .to(stage, { x: to.left - from.left, y: to.top - from.top - above * scale, scale, transformOrigin: '0 0', duration, ease: 'power3.inOut' }, 0)
   .to(backdrop, { opacity: 0, duration: duration * .8, ease: 'power1.in' }, duration * .2)
   // Le visuel du hero (1024 px, 512 échantillons) est un peu plus contrasté que les images de l'intro :
   // fondu enchaîné une fois le bijou en place plutôt qu'un échange sec, qui se voyait comme un flash.
   .set(hero, { opacity: 1 }, duration)
   .set(el, { pointerEvents: 'none' }, duration)
   .call(resolveDone, null, duration)
   .to(stage, { opacity: 0, duration: .5, ease: 'power1.inOut' }, duration);
 };
 const skip = () => { if (!finished) { state.frame = FRAMES - 1; draw(); settle(.6); } };
 el.querySelector('.intro-skip').addEventListener('click', skip);
 const onKey = e => { if (e.key === 'Escape') skip(); };
 addEventListener('keydown', onKey);
 done.then(() => removeEventListener('keydown', onKey));

 // Les images ont jusqu'à 6 s (croquis compris) ; au-delà, le croquis cède directement la place au hero.
 const timeout = new Promise(resolve => setTimeout(() => resolve(false), 6000));
 Promise.all([drawn, Promise.race([loaded, timeout])]).then(([, ready]) => {
  if (finished) return;
  if (!ready) { settle(); return; }
  const duration = FRAMES / FPS;
  gsap.timeline({ onComplete: () => settle() })
   .to(state, { frame: FRAMES - 1, duration, ease: 'none', onUpdate: draw }, 0)
   .to(sketch, { opacity: 0, duration: 15 / FPS, ease: 'power1.in' }, LAND / FPS)
   .to({}, { duration: .35 });
 });
 return { done, skip };
}
