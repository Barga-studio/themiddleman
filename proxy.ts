import { matchCardRoute, shortLinkTarget } from "@barga-studio/platform/cards";
import { NextResponse, type NextRequest } from "next/server";

import { cardsClient, cardsConfig } from "./lib/cards";

// Cartes de visite : leur préfixe se règle dans l'admin, on reconnaît donc
// les adresses ici (`/<préfixe>/<carte>`, `/<préfixe>/<carte>/contact`, lien
// court `/<court>/<code>`) et on les réécrit vers des routes internes.

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Langue du site public : /en… en anglais, le reste en français. Les pages la lisent
  // dans ces en-têtes (app/(site)/i18n.js), toujours réécrits ici.
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const headers = new Headers(request.headers);
  headers.set("x-site-locale", english ? "en" : "fr");
  headers.set("x-site-path", english ? pathname.slice(3) || "/" : pathname);
  const next = () => NextResponse.next({ request: { headers } });
  if (english) return next();
  // Une carte a deux ou trois segments : le reste ne touche pas aux cartes.
  const segments = pathname.split("/").filter(Boolean).length;
  if (segments < 2 || segments > 3) return next();
  const config = await cardsConfig();
  if (config === null) return next();
  const route = matchCardRoute(pathname, config);
  if (route === null) return next();
  if (route.kind === "short") {
    const target = await cardsClient()
      .resolveShort(route.code)
      .catch(() => null);
    if (target === null) return next();
    return NextResponse.redirect(
      new URL(
        shortLinkTarget(target.path, route.consent, request.nextUrl.searchParams),
        request.url,
      ),
    );
  }
  const url = request.nextUrl.clone();
  url.pathname =
    route.kind === "consent"
      ? `/cartes-internes/${route.slug}/contact`
      : `/cartes-internes/${route.slug}`;
  return NextResponse.rewrite(url);
}

// Fichiers statiques, admin, API et routes techniques : pas de proxy.
export const config = {
  matcher: [
    "/((?!_next/|admin|api/|cartes-internes/|favicon|robots.txt|sitemap.xml|.*\\.[a-z0-9]+$).*)",
  ],
};
