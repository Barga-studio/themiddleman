'use client';

import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import './photo-viewer.css';

// Photo en plein écran : elle quitte sa vignette et grandit jusqu'au centre (transition d'élément
// partagé, d'après « Shared Element Gallery » sur 21st.dev), puis y retourne à la fermeture.
// Fermeture : clic, Échap, bouton, ou glisser la photo vers le haut ou le bas.
// Utilisée par la mosaïque de la page Créations et la galerie de l'accueil. Styles : .creations-viewer.
const OPEN = { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' };
const CLOSE = { duration: 480, easing: 'cubic-bezier(.65,0,.35,1)' };
const DISMISS = 110;

// Place finale : la photo entière, centrée, avec une marge autour.
function target(ratio) {
  const maxW = innerWidth * (innerWidth < 768 ? .92 : .84), maxH = innerHeight * .8;
  const width = Math.min(maxW, maxH * ratio), height = width / ratio;
  return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height };
}

// Déplacement et échelle qui ramènent la photo plein écran sur un rectangle de la page.
const fromRect = (rect, box) => `translate(${rect.left - box.left}px, ${rect.top - box.top}px) scale(${rect.width / box.width}, ${rect.height / box.height})`;

// L'image entière telle qu'elle est dessinée, même rognée par object-fit: cover (galerie de l'accueil).
function drawn(img) {
  const r = img.getBoundingClientRect(), style = getComputedStyle(img);
  if (style.objectFit !== 'cover' || !img.naturalWidth) return r;
  const s = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
  const width = img.naturalWidth * s, height = img.naturalHeight * s;
  const [x, y] = style.objectPosition.split(' ').map(v => (parseFloat(v) || 50) / 100);
  const left = r.left + (r.width - width) * x, top = r.top + (r.height - height) * y;
  return { left, top, width, height, right: left + width, bottom: top + height };
}

// Pose de départ (ou d'arrivée) : la photo telle qu'elle est dans sa vignette, zoom de survol
// compris, rognée au cadre visible. Évite tout saut à l'ouverture et à la fermeture.
function inTile(tile, box) {
  const img = tile.querySelector('img'), outer = tile.getBoundingClientRect(), shown = img.getBoundingClientRect();
  const frame = { top: Math.max(outer.top, shown.top), right: Math.min(outer.right, shown.right), bottom: Math.min(outer.bottom, shown.bottom), left: Math.max(outer.left, shown.left) };
  const image = drawn(img), sx = box.width / image.width, sy = box.height / image.height;
  const clip = `inset(${Math.max(0, frame.top - image.top) * sy}px ${Math.max(0, image.right - frame.right) * sx}px ${Math.max(0, image.bottom - frame.bottom) * sy}px ${Math.max(0, frame.left - image.left) * sx}px)`;
  return { transform: fromRect(image, box), clipPath: clip };
}

/** photo : { src, alt, name, width, height } ; tile : le bouton de la vignette ; onClosed : après la fermeture. */
export default function PhotoViewer({ photo, tile, onClosed, closeLabel }) {
  const image = useRef(null);
  const backdrop = useRef(null);
  const closing = useRef(false);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ratio = () => image.current?.naturalWidth ? image.current.naturalWidth / image.current.naturalHeight : (photo.width && photo.height ? photo.width / photo.height : 1);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const finish = () => {
      tile.style.visibility = '';
      onClosed();
      tile.focus({ preventScroll: true });
    };
    if (reduced()) return finish();
    const box = target(ratio());
    const from = getComputedStyle(image.current).transform;
    backdrop.current.animate([{ opacity: getComputedStyle(backdrop.current).opacity }, { opacity: 0 }], { ...CLOSE, fill: 'forwards' });
    image.current.animate([{ transform: from === 'none' ? 'none' : from, clipPath: 'inset(0px 0px 0px 0px)' }, inTile(tile, box)], { ...CLOSE, fill: 'forwards' }).finished.then(finish);
  }, [tile, onClosed]);

  // Ouverture : la photo part de la vignette, la vignette s'efface le temps de l'ouverture.
  useEffect(() => {
    image.current.parentElement.querySelector('button').focus({ preventScroll: true });
    tile.style.visibility = 'hidden';
    if (!reduced()) {
      const box = target(ratio());
      image.current.animate([inTile(tile, box), { transform: 'none', clipPath: 'inset(0px 0px 0px 0px)' }], OPEN);
      backdrop.current.animate([{ opacity: 0 }, { opacity: 1 }], OPEN);
    }
    const onKey = event => { if (event.key === 'Escape') close(); };
    // La page reste figée derrière, sans masquer sa barre de défilement (pas de saut).
    const stop = event => event.preventDefault();
    addEventListener('keydown', onKey);
    addEventListener('wheel', stop, { passive: false });
    addEventListener('touchmove', stop, { passive: false });
    return () => { removeEventListener('keydown', onKey); removeEventListener('wheel', stop); removeEventListener('touchmove', stop); };
  }, [tile, close]);

  // Glisser vers le haut ou le bas pour fermer.
  const drag = useRef(null);
  const onPointerDown = event => { drag.current = { y: event.clientY, moved: 0 }; event.currentTarget.setPointerCapture(event.pointerId); };
  const onPointerMove = event => {
    if (!drag.current || closing.current) return;
    const dy = event.clientY - drag.current.y;
    drag.current.moved = dy;
    image.current.style.transform = `translateY(${dy}px) scale(${1 - Math.min(Math.abs(dy) / 1800, .12)})`;
    backdrop.current.style.opacity = String(1 - Math.min(Math.abs(dy) / 400, .7));
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    const { moved } = drag.current;
    drag.current = null;
    if (Math.abs(moved) > DISMISS || Math.abs(moved) < 4) return close();
    image.current.animate([{ transform: image.current.style.transform }, { transform: 'none' }], OPEN);
    backdrop.current.animate([{ opacity: backdrop.current.style.opacity }, { opacity: 1 }], OPEN);
    image.current.style.transform = '';
    backdrop.current.style.opacity = '';
  };

  const box = target(photo.width && photo.height ? photo.width / photo.height : 1);
  // Rendue dans <body> : un parent transformé (galerie épinglée de l'accueil) casserait position: fixed.
  // data-lenis-prevent : le défilement doux de l'accueil ignore la molette sur la photo ouverte.
  return createPortal(<div className="creations-viewer" role="dialog" aria-modal="true" aria-label={photo.name} data-lenis-prevent="">
    <div className="creations-viewer-backdrop" ref={backdrop} onClick={close} />
    <img ref={image} className="creations-viewer-photo" src={photo.src} alt={photo.alt} draggable={false}
      style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} />
    <p className="creations-viewer-name">{photo.name}</p>
    <button type="button" className="creations-viewer-close" onClick={close} aria-label={closeLabel}>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>
    </button>
  </div>, document.body);
}
