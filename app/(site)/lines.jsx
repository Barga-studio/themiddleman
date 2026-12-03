/**
 * Texte du CMS sur plusieurs lignes : chaque ligne devient une ligne à
 * l'écran, et *mots* passe en italique (<em>).
 */
export function Lines({ text }) {
  const out = [];
  text.split("\n").forEach((line, i) => {
    if (i > 0) out.push(<br key={`br-${i}`} />);
    line.split(/(\*[^*\n]+\*)/u).forEach((part, j) => {
      if (part === "") return;
      out.push(
        part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
          <em key={`${i}-${j}`}>{part.slice(1, -1)}</em>
        ) : (
          part
        ),
      );
    });
  });
  return out;
}
