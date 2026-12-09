// Signature « Création Barga Studio », en bas à gauche du pied de page. Logo Barga Studio repris
// (trois plaques isométriques), teintes orange remplacées par l'or et l'ivoire du site.
export default function BargaCredit() {
  const tile = (y0, y1) =>
    `M230,${y0 + 88}L230,${y1 - 88}C230,${y1 - 39.4} 196.7,${y1} 155.7,${y1}L-155.7,${y1}C-196.7,${y1} -230,${y1 - 39.4} -230,${y1 - 88}L-230,${y0 + 88}C-230,${y0 + 39.4} -196.7,${y0} -155.7,${y0}L155.7,${y0}C196.7,${y0} 230,${y0 + 39.4} 230,${y0 + 88}Z`;
  return (
    <a className="barga-credit" href="https://www.bargastudio.com" rel="noopener" target="_blank">
      <svg aria-hidden="true" viewBox="337.4 340.2 318.5 257.4">
        <g transform="matrix(0.344785,0.189632,-0.344785,0.189632,498.409,469.941) translate(103.914,-60.9088)">
          <path d={tile(-60, 400)} fill="#e3a83a" />
          <path d={tile(-200, 260)} fill="#f7cb6b" transform="translate(-108.337,29.9129)" />
          <path d={tile(-340, 120)} fill="#fff6e2" transform="translate(-219.299,62.4511)" />
        </g>
      </svg>
      <span>
        <small>Création</small> <b>Barga</b> Studio
      </span>
    </a>
  );
}
