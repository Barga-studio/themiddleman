/** Pictogramme WhatsApp au trait (bulle et combiné plein), à la couleur du texte. Styles : .whatsapp-icon. */
export default function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="whatsapp-icon" viewBox="0 0 24 24">
      <path d="M3.6 20.4l1.25-4.1a8.5 8.5 0 1 1 3.2 3.1z" />
      <path
        className="whatsapp-handset"
        d="M9.1 8.4c.25-.55.55-.6.85-.6h.55c.2 0 .4.1.5.35l.7 1.65c.1.25 0 .45-.1.6l-.5.6c-.1.15-.15.3-.05.5.6 1 1.4 1.8 2.4 2.35.2.1.35.1.5-.05l.6-.7c.15-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .7-.4 1.35-1 1.65-.7.3-1.6.3-2.95-.3a7.8 7.8 0 0 1-3.9-3.9c-.5-1.2-.4-2.15-.15-2.7z"
      />
    </svg>
  );
}
