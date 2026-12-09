import { getContent, getCreations, isPreview, src, whatsappUrl } from "../content";
import { LABELS, localePath } from "../i18n";
import LangSwitch from "../lang-switch";
import LivePreview from "../live-preview";
import InstagramIcon from "../instagram-icon";
import WhatsAppIcon from "../whatsapp-icon";
import Gallery from "./gallery";
import "./creations.css";

export async function generateMetadata() {
  const { home, settings } = await getContent();
  return { title: `${home.header.creations} — ${settings.brand}` };
}

export default async function CreationsPage({ searchParams }) {
  const preview = await isPreview(searchParams);
  const [{ items = [], button, buttonUrl }, { home, settings, locale }] = await Promise.all([getCreations(preview), getContent(preview)]);
  const whatsapp = whatsappUrl(settings.whatsapp);
  const homeHref = localePath(locale, "/");
  return <div className="creations-page">
    {preview ? <LivePreview /> : null}
    <header className="header">
      <a className="header-creation" href={homeHref} data-transition={settings.brand}>{settings.ui.home}</a>
      <a className="wordmark" href={homeHref} data-transition={settings.brand}>{settings.brand}</a>
      <LangSwitch />
    </header>
    <main id="contenu">
      <h1 className="creations-sr">{home.header.creations}</h1>
      <noscript><style>{".creations-tile{opacity:1!important}"}</style></noscript>
      <Gallery labels={{ enlarge: LABELS[locale].enlarge, close: LABELS[locale].close }} items={items.map(({ id, image, name }) => ({ id, name, src: src(image), image: { alt: image.alt, width: image.width, height: image.height } }))} />
      <div className="creations-actions">
        <a className="text-link instagram-link" href={buttonUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon />{button}</a>
        {whatsapp ? <a className="text-link hero-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{home.hero.cta}</a> : null}
      </div>
    </main>
  </div>;
}
