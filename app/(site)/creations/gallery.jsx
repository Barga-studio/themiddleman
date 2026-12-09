'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import PhotoViewer from '../photo-viewer';

// Mosaïque des créations. Au clic, la photo s'ouvre en plein écran (PhotoViewer).
export default function Gallery({ items, labels }) {
  const [open, setOpen] = useState(null);
  // Photos chargées : chacune apparaît en fondu dès que son image est prête.
  const [loaded, setLoaded] = useState(() => new Set());
  const markLoaded = useCallback(index => setLoaded(previous => previous.has(index) ? previous : new Set(previous).add(index)), []);
  const tiles = useRef([]);
  // Images déjà en cache, chargées avant que React ne branche onLoad.
  useEffect(() => { tiles.current.forEach((tile, index) => { if (tile?.querySelector('img').complete) markLoaded(index); }); }, [markLoaded]);
  const closed = useCallback(() => setOpen(null), []);

  const current = open === null ? null : items[open];
  return <>
    <ul className="creations-grid">
      {items.map(({ id, src, image, name }, index) => <li key={id}>
        <button type="button" className={`creations-tile${loaded.has(index) ? ' is-loaded' : ''}`} ref={el => { tiles.current[index] = el; }} onClick={() => setOpen(index)} aria-label={`${labels.enlarge} ${name}`}>
          <img src={src} alt={image.alt} width={image.width ?? undefined} height={image.height ?? undefined} loading={index < 4 ? 'eager' : 'lazy'} onLoad={() => markLoaded(index)} onError={() => markLoaded(index)} />
        </button>
      </li>)}
    </ul>
    {current ? <PhotoViewer photo={{ src: current.src, alt: current.image.alt, name: current.name, width: current.image.width, height: current.image.height }} tile={tiles.current[open]} onClosed={closed} closeLabel={labels.close} /> : null}
  </>;
}
