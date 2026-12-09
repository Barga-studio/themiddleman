/** Pictogramme Instagram au trait, à la couleur du texte. Styles : .instagram-icon. */
export default function InstagramIcon() {
  return (
    <svg aria-hidden="true" className="instagram-icon" viewBox="0 0 24 24">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
      <circle cx="12" cy="12" r="3.9" />
      <circle className="instagram-dot" cx="17.1" cy="6.9" r=".9" />
    </svg>
  );
}
