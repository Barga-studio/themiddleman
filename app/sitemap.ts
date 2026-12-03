import config from "@payload-config";
import type { MetadataRoute } from "next";
import { getPayload } from "payload";

import { cardsClient } from "../lib/cards";
import { siteOrigin } from "../lib/site";

export const dynamic = "force-dynamic";

/** Accueil, pages légales définitives et cartes de visite indexées. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteOrigin();
  const payload = await getPayload({ config });
  const [home, legal, cards] = await Promise.all([
    payload.findGlobal({ slug: "home", depth: 0 }),
    payload.find({
      collection: "legal-pages",
      where: { provisional: { not_equals: true } },
      depth: 0,
      pagination: false,
    }),
    // API des cartes injoignable : le reste du plan reste servi.
    cardsClient()
      .listSitemapEntries(origin)
      .catch(() => []),
  ]);
  return [
    { url: `${origin}/`, lastModified: home.updatedAt ?? undefined },
    ...legal.docs.map((page) => ({
      url: `${origin}/${page.slug}`,
      lastModified: page.updatedAt,
    })),
    ...cards.map((entry) => ({
      url: entry.url,
      lastModified: entry.lastModified ?? undefined,
    })),
  ];
}
