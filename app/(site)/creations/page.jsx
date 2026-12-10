import { getContent, getCreations, isPreview, src, whatsappUrl } from "../content";
import { LABELS, localePath } from "../i18n";
import { siteOrigin } from "../../../lib/site";
import LangSwitch from "../lang-switch";
import JsonLd from "../json-ld";
import LivePreview from "../live-preview";
import InstagramIcon from "../instagram-icon";
import WhatsAppIcon from "../whatsapp-icon";
import Gallery from "./gallery";
import "./creations.css";

export async function generateMetadata() {
  const { home, settings, locale } = await getContent();
  const title = `${home.header.creations} — ${settings.brand}`;
  return { title, description: LABELS[locale].creationsDescription };
}

export default async function CreationsPage({ searchParams }) {
  const preview = await isPreview(searchParams);
  const [{ items = [], button, buttonUrl }, { home, settings, locale }] = await Promise.all([getCreations(preview), getContent(preview)]);
  const whatsapp = whatsappUrl(settings.whatsapp);
  const homeHref = localePath(locale, "/");
  const origin = siteOrigin();
  const pageUrl = `${origin}${localePath(locale, "/creations")}`;
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: settings.ui.home, item: `${origin}${homeHref}` },
      { "@type": "ListItem", position: 2, name: home.header.creations, item: pageUrl },
    ] },
    { "@type": "ImageGallery", name: home.header.creations, url: pageUrl, inLanguage: locale === "en" ? "en-GB" : "fr-FR",
      publisher: { "@id": `${origin}/#organization` },
      image: items.map(({ image, name }) => ({ "@type": "ImageObject", contentUrl: `${origin}${src(image)}`, name, caption: image.alt, width: image.width, height: image.height })) },
  ] };
  return <div className="creations-page">
    <JsonLd data={jsonLd} />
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
