/** Adresse publique du site, sans barre finale. */
export const siteOrigin = () =>
  (process.env.BARGA_SITE_URL ?? process.env.SERVER_URL ?? "http://127.0.0.1:8096").replace(/\/+$/u, "");
