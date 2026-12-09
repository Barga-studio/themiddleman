'use client';

import { useCallback, useRef, useState } from 'react';

import PhotoViewer from './photo-viewer';

// Photos de la galerie « À leur image. » de l'accueil ; au clic, la photo s'ouvre en plein écran,
// comme sur la page Créations. Le défilement horizontal reste piloté par public/motion-edition.js.
export default function NetworkPhotos({ photos, enlargeLabel, closeLabel }) {
  const [open, setOpen] = useState(null);
  const tiles = useRef([]);
  const closed = useCallback(() => setOpen(null), []);
  const current = open === null ? null : photos[open];
  return <>
    {photos.map((photo, index) => <figure className="network-photo" key={photo.id}>
      <button type="button" className="network-open" ref={el => { tiles.current[index] = el; }} onClick={() => setOpen(index)} aria-label={`${enlargeLabel} ${photo.caption}`}>
        <img src={photo.src} alt={photo.alt} width={String(photo.width)} height={String(photo.height)} loading="lazy" />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>)}
    {current ? <PhotoViewer photo={{ src: current.src, alt: current.alt, name: current.caption, width: current.width, height: current.height }} tile={tiles.current[open]} onClosed={closed} closeLabel={closeLabel} /> : null}
  </>;
}
