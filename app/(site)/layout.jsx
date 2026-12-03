import { getContent } from './content';

// Contenu lu dans le CMS à chaque requête : une publication se voit aussitôt.
export const dynamic = 'force-dynamic';

export async function generateMetadata() {
 const { seo } = (await getContent()).settings;
 return {
  title: seo.title,
  description: seo.description,
  openGraph: { title: seo.shareTitle, description: seo.shareDescription, type: 'website' },
 };
}
export const viewport = { themeColor: '#0c0c0b' };
export default function RootLayout({children}) {
 return <html lang="fr" suppressHydrationWarning><head>
<link rel="stylesheet" href="/styles-v3.css" />
<link rel="stylesheet" href="/typography.css" />
<link rel="stylesheet" href="/refinement.css" />
<link rel="stylesheet" href="/motion-edition.css" />
<link rel="stylesheet" href="/central-hero.css" />
<link rel="stylesheet" href="/vendor/lenis/lenis.css" />
<script type="importmap" dangerouslySetInnerHTML={{__html:"{\"imports\": {\"three\": \"/vendor/three/three.module.js\", \"three/addons/\": \"/vendor/addons/\", \"gsap\": \"/vendor/gsap/gsap.js\", \"gsap/ScrollTrigger\": \"/vendor/gsap/ScrollTrigger.js\"}}"}} />
<script dangerouslySetInnerHTML={{__html:"\n// Hide before first paint; recover if the animation module cannot load.\nif (!matchMedia('(prefers-reduced-motion: reduce)').matches) {\n document.documentElement.classList.add('hero-entering');\n // Écran d'entrée : une fois par session (ou avec ?intro), en haut de page, hors aperçu ?hero=blender.\n try {\n  const params = new URLSearchParams(location.search);\n  // ?intro rejoue l'écran d'entrée même s'il a déjà été vu dans la session.\n  if ((params.has('intro') || !sessionStorage.getItem('intro93')) && !location.hash && !params.has('hero')) {\n   sessionStorage.setItem('intro93', '1');\n   history.scrollRestoration = 'manual';\n   document.documentElement.classList.add('intro-playing');\n   setTimeout(() => document.documentElement.classList.remove('intro-playing'), 11000);\n  }\n } catch {}\n if(new URLSearchParams(location.search).get('hero')==='blender')document.documentElement.classList.add('hero-assembling');\n window.heroEntryFallback = setTimeout(() => {\n  document.documentElement.classList.remove('hero-entering','hero-assembling');\n  document.querySelectorAll('.central-hero .hero-copy > *').forEach(el => {\n   el.style.opacity = '1'; el.style.visibility = 'visible'; el.style.transform = 'none';\n  });\n }, 12000);\n}\n"}} />
</head><body>{children}</body></html>;
}
