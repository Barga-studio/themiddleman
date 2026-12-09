import { siteOrigin } from '../../lib/site';
import { getContent } from './content';
import { getLocale, getPath, localePath } from './i18n';
import PageTransition from './page-transition';

// Contenu lu dans le CMS à chaque requête : une publication se voit aussitôt.
export const dynamic = 'force-dynamic';

export async function generateMetadata() {
 const [{ settings: { seo }, locale }, path] = await Promise.all([getContent(), getPath()]);
 return {
  metadataBase: new URL(siteOrigin()),
  title: seo.title,
  description: seo.description,
  openGraph: { title: seo.shareTitle, description: seo.shareDescription, type: 'website', locale: locale === 'en' ? 'en_GB' : 'fr_FR' },
  // Chaque page existe en français (racine) et en anglais (/en).
  alternates: { canonical: localePath(locale, path), languages: { fr: path, en: localePath('en', path), 'x-default': path } },
 };
}
export const viewport = { themeColor: '#0c0c0b' };
export default async function RootLayout({children}) {
 return <html lang={await getLocale()} suppressHydrationWarning><head>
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
