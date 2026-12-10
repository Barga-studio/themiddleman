import { siteOrigin } from '../../lib/site';
import { getContent, src, whatsappUrl } from './content';
import { getPath, localePath } from './i18n';
import JsonLd from './json-ld';
import PageTransition from './page-transition';

// Contenu lu dans le CMS à chaque requête : une publication se voit aussitôt.
export const dynamic = 'force-dynamic';

export async function generateMetadata() {
 const [{ home, settings: { seo, brand }, locale }, path] = await Promise.all([getContent(), getPath()]);
 // Image de partage : la photo du hero, en attendant une image dédiée.
 const image = home.hero.image;
 return {
  metadataBase: new URL(siteOrigin()),
  title: seo.title,
  description: seo.description,
  openGraph: {
   title: seo.shareTitle, description: seo.shareDescription, type: 'website', siteName: brand,
   url: localePath(locale, path), locale: locale === 'en' ? 'en_GB' : 'fr_FR',
   images: [{ url: src(image), width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: { card: 'summary_large_image' },
  // Chaque page existe en français (racine) et en anglais (/en).
  alternates: { canonical: localePath(locale, path), languages: { fr: path, en: localePath('en', path), 'x-default': path } },
 };
}
export const viewport = { themeColor: '#090807' };

/** La marque (toutes les pages) et le site (accueil seulement, pour son nom dans Google). */
function siteJsonLd({ settings, locale, path }) {
 const origin = siteOrigin();
 const whatsapp = whatsappUrl(settings.whatsapp);
 const organization = {
  '@type': 'Organization', '@id': `${origin}/#organization`, name: settings.brand, url: origin,
  description: settings.seo.description,
  sameAs: [settings.instagramUrl].filter(Boolean),
  ...(whatsapp ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', url: whatsapp, availableLanguage: ['fr', 'en'] } } : {}),
 };
 const website = {
  '@type': 'WebSite', '@id': `${origin}/#website`, name: settings.brand, url: origin,
  inLanguage: locale === 'en' ? 'en-GB' : 'fr-FR', publisher: { '@id': `${origin}/#organization` },
 };
 return { '@context': 'https://schema.org', '@graph': path === '/' ? [organization, website] : [organization] };
}
export default async function RootLayout({children}) {
 const [{ settings, locale }, path] = await Promise.all([getContent(), getPath()]);
 return <html lang={locale} suppressHydrationWarning><head>
<JsonLd data={siteJsonLd({ settings, locale, path })} />
<link rel="preload" href="/assets/fonts/instrument-serif-regular.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
<link rel="stylesheet" href="/styles-v3.css" />
<link rel="stylesheet" href="/typography.css" />
<link rel="stylesheet" href="/refinement.css" />
<link rel="stylesheet" href="/motion-edition.css" />
<link rel="stylesheet" href="/central-hero.css" />
<link rel="stylesheet" href="/vendor/lenis/lenis.css" />
<script type="importmap" dangerouslySetInnerHTML={{__html:"{\"imports\": {\"three\": \"/vendor/three/three.module.js\", \"three/addons/\": \"/vendor/addons/\", \"gsap\": \"/vendor/gsap/gsap.js\", \"gsap/ScrollTrigger\": \"/vendor/gsap/ScrollTrigger.js\"}}"}} />
<script dangerouslySetInnerHTML={{__html:"try{const l=sessionStorage.getItem('page-transition');if(l!==null){sessionStorage.removeItem('page-transition');document.documentElement.classList.add('page-arriving','page-covered');document.documentElement.style.setProperty('--transition-label',JSON.stringify(l));}}catch{}"}} />
<script dangerouslySetInnerHTML={{__html:"\n// Hide before first paint; recover if the animation module cannot load.\nif (!matchMedia('(prefers-reduced-motion: reduce)').matches) {\n document.documentElement.classList.add('hero-entering');\n // Écran d'entrée à chaque chargement, en haut de page, hors aperçu ?hero=blender.\n try {\n  const params = new URLSearchParams(location.search);\n  if ((location.pathname === '/' || location.pathname === '/en') && !location.hash && !params.has('hero') && !params.has('preview') && !document.documentElement.classList.contains('page-arriving')) {\n   history.scrollRestoration = 'manual';\n   document.documentElement.classList.add('intro-playing');\n   setTimeout(() => document.documentElement.classList.remove('intro-playing'), 11000);\n  }\n } catch {}\n if(new URLSearchParams(location.search).get('hero')==='blender')document.documentElement.classList.add('hero-assembling');\n window.heroEntryFallback = setTimeout(() => {\n  document.documentElement.classList.remove('hero-entering','hero-assembling');\n  document.querySelectorAll('.central-hero .hero-copy > *').forEach(el => {\n   el.style.opacity = '1'; el.style.visibility = 'visible'; el.style.transform = 'none';\n  });\n }, 12000);\n}\n"}} />
</head><body>{children}<PageTransition /></body></html>;
}
