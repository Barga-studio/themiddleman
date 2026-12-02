import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";

export { Lines } from "./lines";

/** Page d'accueil et réglages publiés, images comprises (une lecture par requête). */
export const getContent = cache(async () => {
  const payload = await getPayload({ config });
  const [home, settings] = await Promise.all([
    payload.findGlobal({ slug: "home", depth: 1 }),
    payload.findGlobal({ slug: "site-settings", depth: 0 }),
  ]);
  return { home, settings };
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
