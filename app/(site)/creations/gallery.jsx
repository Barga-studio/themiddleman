'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// Mosaïque des créations. Au clic, la photo quitte sa place et grandit jusqu'au plein écran
// (transition d'élément partagé, d'après « Shared Element Gallery » sur 21st.dev).
// Fermeture : clic, Échap, bouton, ou glisser la photo vers le haut ou le bas.
const OPEN = { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' };
const CLOSE = { duration: 480, easing: 'cubic-bezier(.65,0,.35,1)' };
const DISMISS = 110;

// Place finale : la photo entière, centrée, avec une marge autour.
function target(ratio) {
  const maxW = innerWidth * (innerWidth < 768 ? .92 : .84), maxH = innerHeight * .8;
  const width = Math.min(maxW, maxH * ratio), height = width / ratio;
  return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height };
}

// Déplacement et échelle qui ramènent la photo plein écran sur la vignette.
const fromRect = (tile, box) => `translate(${tile.left - box.left}px, ${tile.top - box.top}px) scale(${tile.width / box.width}, ${tile.height / box.height})`;

// Pose de départ (ou d'arrivée) : la photo telle qu'elle est dans sa vignette, zoom de survol
// compris, rognée au cadre de la vignette. Évite le petit saut du zoom à l'ouverture.
function inTile(tile, box) {
  const frame = tile.getBoundingClientRect(), image = tile.querySelector('img').getBoundingClientRect();
  const sx = box.width / image.width, sy = box.height / image.height;
  const clip = `inset(${Math.max(0, frame.top - image.top) * sy}px ${Math.max(0, image.right - frame.right) * sx}px ${Math.max(0, image.bottom - frame.bottom) * sy}px ${Math.max(0, frame.left - image.left) * sx}px)`;
  return { transform: fromRect(image, box), clipPath: clip };
}

export default function Gallery({ items, labels }) {
  const [open, setOpen] = useState(null);
  // Photos chargées : chacune apparaît en fondu dès que son image est prête.
  const [loaded, setLoaded] = useState(() => new Set());
  const markLoaded = useCallback(index => setLoaded(previous => previous.has(index) ? previous : new Set(previous).add(index)), []);
  // Images déjà en cache, chargées avant que React ne branche onLoad.
  useEffect(() => { tiles.current.forEach((tile, index) => { if (tile?.querySelector('img').complete) markLoaded(index); }); }, [markLoaded]);
  const tiles = useRef([]);
  const photo = useRef(null);
  const backdrop = useRef(null);
  const closing = useRef(false);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const close = useCallback(() => {
    if (open === null || closing.current) return;
    closing.current = true;
    const tile = tiles.current[open];
    const finish = () => {
      tile.style.visibility = '';
      closing.current = false;
      setOpen(null);
      tile.focus({ preventScroll: true });
    };
    if (reduced()) return finish();
    const box = target(photo.current.naturalWidth / photo.current.naturalHeight || 1);
    const from = getComputedStyle(photo.current).transform;
    backdrop.current.animate([{ opacity: getComputedStyle(backdrop.current).opacity }, { opacity: 0 }], { ...CLOSE, fill: 'forwards' });
    photo.current.animate([{ transform: from === 'none' ? 'none' : from, clipPath: 'inset(0px 0px 0px 0px)' }, inTile(tile, box)], { ...CLOSE, fill: 'forwards' }).finished.then(finish);
  }, [open]);

  // Ouverture : la photo part de la vignette, la vignette s'efface le temps de l'ouverture.
  useEffect(() => {
    if (open === null) return;
    const tile = tiles.current[open], image = photo.current;
    image.parentElement.querySelector('button').focus({ preventScroll: true });
    tile.style.visibility = 'hidden';
    if (!reduced()) {
      const box = target(image.naturalWidth / image.naturalHeight || 1);
      image.animate([inTile(tile, box), { transform: 'none', clipPath: 'inset(0px 0px 0px 0px)' }], OPEN);
      backdrop.current.animate([{ opacity: 0 }, { opacity: 1 }], OPEN);
    }
    const onKey = event => { if (event.key === 'Escape') close(); };
    // La page reste figée derrière, sans masquer sa barre de défilement (pas de saut).
    const stop = event => event.preventDefault();
    addEventListener('keydown', onKey);
    addEventListener('wheel', stop, { passive: false });
    addEventListener('touchmove', stop, { passive: false });
    return () => { removeEventListener('keydown', onKey); removeEventListener('wheel', stop); removeEventListener('touchmove', stop); };
  }, [open, close]);

  // Glisser vers le haut ou le bas pour fermer.
  const drag = useRef(null);
  const onPointerDown = event => { drag.current = { y: event.clientY, moved: 0 }; event.currentTarget.setPointerCapture(event.pointerId); };
  const onPointerMove = event => {
    if (!drag.current || closing.current) return;
    const dy = event.clientY - drag.current.y;
    drag.current.moved = dy;
    photo.current.style.transform = `translateY(${dy}px) scale(${1 - Math.min(Math.abs(dy) / 1800, .12)})`;
    backdrop.current.style.opacity = String(1 - Math.min(Math.abs(dy) / 400, .7));
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    const { moved } = drag.current;
    drag.current = null;
    if (Math.abs(moved) > DISMISS || Math.abs(moved) < 4) return close();
    photo.current.animate([{ transform: photo.current.style.transform }, { transform: 'none' }], OPEN);
    backdrop.current.animate([{ opacity: backdrop.current.style.opacity }, { opacity: 1 }], OPEN);
    photo.current.style.transform = '';
    backdrop.current.style.opacity = '';
  };

  const current = open === null ? null : items[open];
  const box = current ? target(current.image.width && current.image.height ? current.image.width / current.image.height : 1) : null;
  return <>
    <ul className="creations-grid">
      {items.map(({ id, src, image, name }, index) => <li key={id}>
        <button type="button" className={`creations-tile${loaded.has(index) ? ' is-loaded' : ''}`} ref={el => { tiles.current[index] = el; }} onClick={() => setOpen(index)} aria-label={`${labels.enlarge} ${name}`}>
          <img src={src} alt={image.alt} width={image.width ?? undefined} height={image.height ?? undefined} loading={index < 4 ? 'eager' : 'lazy'} onLoad={() => markLoaded(index)} onError={() => markLoaded(index)} />
        </button>
      </li>)}
    </ul>
    {current ? <div className="creations-viewer" role="dialog" aria-modal="true" aria-label={current.name}>
      <div className="creations-viewer-backdrop" ref={backdrop} onClick={close} />
      <img ref={photo} className="creations-viewer-photo" src={current.src} alt={current.image.alt} draggable={false}
        style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} />
      <p className="creations-viewer-name">{current.name}</p>
      <button type="button" className="creations-viewer-close" onClick={close} aria-label={labels.close}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
    </div> : null}
  </>;
}
