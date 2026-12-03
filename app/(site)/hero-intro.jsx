import sketch from "./intro-sketch.json";

// Écran d'entrée « Du croquis au bijou ». Le croquis est rendu côté serveur et se dessine en CSS dès le
// premier affichage, pendant que public/hero-intro.js charge l'assemblage 3D. Masqué sauf si le script
// d'en-tête a posé html.intro-playing (première visite de la session, mouvement non réduit).
// Traits générés depuis le modèle Blender : source/blender/intro_93_v3.py.
export default function HeroIntro() {
  return (
    <div className="intro">
      <div className="intro-backdrop" />
      <div className="intro-stage">
        <svg aria-hidden="true" className="intro-sketch" viewBox={`0 0 ${sketch.width} ${sketch.height}`}>
          {sketch.strokes.map((s, i) => (
            <path
              d={s.d}
              key={i}
              pathLength="1"
              style={{ "--t": `${s.t}s`, "--d": `${s.dur}s`, strokeWidth: s.w, strokeOpacity: s.o }}
            />
          ))}
        </svg>
        <canvas aria-hidden="true" className="intro-frames" height="1152" width="768" />
      </div>
      <button className="intro-skip" type="button">
        {"Passer l’introduction"}
      </button>
    </div>
  );
}
