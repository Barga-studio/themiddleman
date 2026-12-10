import type { MetadataRoute } from "next";

import { siteOrigin } from "../lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Les images du site sont servies par l'API des médias : Google doit pouvoir les lire.
      allow: ["/", "/api/media/file/"],
      disallow: ["/admin", "/api/", "/cartes-internes/"],
    },
    sitemap: `${siteOrigin()}/sitemap.xml`,
  };
}
