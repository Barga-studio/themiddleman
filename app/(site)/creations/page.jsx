import { getContent, getCreations, isPreview, src, whatsappUrl } from "../content";
import LivePreview from "../live-preview";
import InstagramIcon from "../instagram-icon";
import WhatsAppIcon from "../whatsapp-icon";
import Gallery from "./gallery";
import "./creations.css";

export async function generateMetadata() {
  const { settings } = await getContent();
  return { title: `Créations — ${settings.brand}` };
}

export default async function CreationsPage({ searchParams }) {
  const preview = await isPreview(searchParams);
  const [{ items = [], button, buttonUrl }, { home, settings }] = await Promise.all([getCreations(preview), getContent(preview)]);
  const whatsapp = whatsappUrl(settings.whatsapp);
  return <div className="creations-page">
    {preview ? <LivePreview /> : null}
    <header className="header">
      <a className="header-creation" href="/" data-transition={settings.brand}>Accueil</a>
      <a className="wordmark" href="/" data-transition={settings.brand}>{settings.brand}</a>
    </header>
    <main id="contenu">
      <h1 className="creations-sr">Créations</h1>
      <noscript><style>{".creations-tile{opacity:1!important}"}</style></noscript>
      <Gallery items={items.map(({ id, image, name }) => ({ id, name, src: src(image), image: { alt: image.alt, width: image.width, height: image.height } }))} />
      <div className="creations-actions">
        <a className="text-link instagram-link" href={buttonUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon />{button}</a>
        {whatsapp ? <a className="text-link hero-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{home.hero.cta}</a> : null}
      </div>
    </main>
  </div>;
}
