import config from "@payload-config";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import { cache } from "react";

export { Lines } from "./lines";

/** Aperçu de l'admin (?preview) ouvert par une personne connectée : on lit les brouillons. */
export async function isPreview(searchParams) {
  if ((await searchParams).preview === undefined) return false;
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return Boolean(user);
}

/** Page d'accueil (publiée, ou brouillon en aperçu) et réglages, images comprises (une lecture par requête). */
export const getContent = cache(async (draft = false) => {
  const payload = await getPayload({ config });
  const [home, settings, legal] = await Promise.all([
    payload.findGlobal({ slug: "home", depth: 1, draft }),
    payload.findGlobal({ slug: "site-settings", depth: 0 }),
    payload.find({ collection: "legal-pages", depth: 0, limit: 10, pagination: false }),
  ]);
  /** Titre de chaque page légale par adresse, pour les liens du pied de page. */
  const legalTitles = Object.fromEntries(legal.docs.map((page) => [page.slug, page.title]));
  return { home, settings, legalTitles };
});

/** Page Créations (publiée, ou brouillon en aperçu), photos comprises. */
export const getCreations = cache(async (draft = false) => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: "creations", depth: 1, draft });
});

/** Une page légale par son adresse (introuvable : 404). */
export const getLegalPage = cache(async (slug) => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "legal-pages",
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
  });
  if (docs[0] === undefined) notFound();
  return docs[0];
});

/** Adresse d'un média, relative au site (indépendante de l'adresse du serveur). */
export const src = (media) =>
  `/api/media/file/${encodeURIComponent(media.filename)}`;

/** Lien WhatsApp avec le message prérempli, ou null sans numéro. */
export function whatsappUrl(whatsapp) {
  const digits = (whatsapp?.number ?? "").replace(/\D/gu, "");
  if (digits === "") return null;
  const message = whatsapp?.message ?? "";
  return `https://wa.me/${digits}${message === "" ? "" : `?text=${encodeURIComponent(message)}`}`;
}
