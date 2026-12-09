import config from "@payload-config";
import type { MetadataRoute } from "next";
import { getPayload } from "payload";

import { cardsClient } from "../lib/cards";
import { siteOrigin } from "../lib/site";

export const dynamic = "force-dynamic";

/** Accueil, pages légales définitives (en français et en anglais) et cartes de visite indexées. */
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
  // Chaque page en français (racine) et en anglais (/en), chacune annonçant l'autre.
  const bilingual = (path: string, lastModified: string | undefined) => {
    const languages = { fr: `${origin}${path}`, en: `${origin}/en${path === "/" ? "" : path}` };
    return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
  };
  return [
    ...bilingual("/", home.updatedAt ?? undefined),
    ...legal.docs.flatMap((page) => bilingual(`/${page.slug}`, page.updatedAt)),
    ...cards.map((entry) => ({
      url: entry.url,
      lastModified: entry.lastModified ?? undefined,
    })),
  ];
}
