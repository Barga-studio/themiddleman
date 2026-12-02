import { matchCardRoute, shortLinkTarget } from "@barga-studio/platform/cards";
import { NextResponse, type NextRequest } from "next/server";

import { cardsClient, cardsConfig } from "./lib/cards";

// Cartes de visite : leur préfixe se règle dans l'admin, on reconnaît donc
// les adresses ici (`/<préfixe>/<carte>`, `/<préfixe>/<carte>/contact`, lien
// court `/<court>/<code>`) et on les réécrit vers des routes internes.

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Une carte a deux ou trois segments : le reste ne touche pas aux cartes.
  const segments = pathname.split("/").filter(Boolean).length;
  if (segments < 2 || segments > 3) return NextResponse.next();
  const config = await cardsConfig();
  if (config === null) return NextResponse.next();
  const route = matchCardRoute(pathname, config);
  if (route === null) return NextResponse.next();
  if (route.kind === "short") {
    const target = await cardsClient()
      .resolveShort(route.code)
      .catch(() => null);
    if (target === null) return NextResponse.next();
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
