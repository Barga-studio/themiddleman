'use client';

import { useEffect, useRef } from 'react';
import './page-transition.css';

// Transition « Les fenêtres » entre pages : cinq bandes se ferment depuis le centre
// (le geste de la photo du 93), le titre de la destination passe, puis elles s'ouvrent
// sur la nouvelle page. Les liens concernés portent data-transition="<titre>".
// La navigation reste un chargement complet, pour ne pas perturber les scripts de l'accueil.
const KEY = 'page-transition';
const EASE = 'cubic-bezier(.65,0,.35,1)';
const delay = i => Math.abs(i - 2) * 70;

export default function PageTransition() {
  const root = useRef(null);
  useEffect(() => {
    const html = document.documentElement;
    const bands = [...root.current.querySelectorAll('i')];
    const title = root.current.querySelector('b');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const play = (element, keyframes, options) => element.animate(keyframes, { fill: 'both', ...options }).finished;

    // Arrivée : la page s'affiche bandes fermées (classe posée avant le premier rendu), on les ouvre.
    if (html.classList.contains('page-arriving')) {
      play(title, [{ transform: 'translateY(0)' }, { transform: 'translateY(-110%)' }], { duration: 550, easing: 'cubic-bezier(.7,0,.84,0)' }).then(() => {
        html.classList.remove('page-covered');
        bands.forEach((band, i) => play(band,
          [{ transform: 'scaleY(1)', transformOrigin: i % 2 ? '50% 0%' : '50% 100%' }, { transform: 'scaleY(0)', transformOrigin: i % 2 ? '50% 0%' : '50% 100%' }],
          { duration: 850, delay: delay(i), easing: EASE }));
      });
    }

    const onClick = event => {
      const link = event.target.closest('a[data-transition]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches) return;
      event.preventDefault();
      html.style.setProperty('--transition-label', JSON.stringify(link.dataset.transition));
      root.current.classList.add('is-active');
      Promise.all(bands.map((band, i) => play(band,
        [{ transform: 'scaleY(0)', transformOrigin: i % 2 ? '50% 100%' : '50% 0%' }, { transform: 'scaleY(1)', transformOrigin: i % 2 ? '50% 100%' : '50% 0%' }],
        { duration: 750, delay: delay(i), easing: EASE })))
        .then(() => { html.classList.add('page-covered'); return play(title, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }); })
        .then(() => {
          try { sessionStorage.setItem(KEY, link.dataset.transition); } catch {}
          location.href = link.href;
        });
    };
    // Retour arrière depuis le cache du navigateur : la page revient bandes fermées, on la rend.
    const onPageShow = event => {
      if (!event.persisted) return;
      root.current.classList.remove('is-active');
      html.classList.remove('page-arriving', 'page-covered');
      root.current.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    };
    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onPageShow);
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('pageshow', onPageShow); };
  }, []);
  return <div className="page-transition" ref={root} aria-hidden="true">
    <i /><i /><i /><i /><i />
    <p><span><b /></span></p>
  </div>;
}
