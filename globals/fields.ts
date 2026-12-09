import type { Field } from "payload";

/** Texte d'une ligne, obligatoire et traduit (une valeur par langue) sauf mention contraire. */
export const text = (name: string, label: string, required = true, localized = true): Field => ({
  name,
  type: "text",
  label,
  required,
  localized,
});

/** Titre ou paragraphe sur plusieurs lignes, avec mots en italique. */
export const lines = (name: string, label: string): Field => ({
  name,
  type: "textarea",
  label,
  required: true,
  localized: true,
  admin: {
    description:
      "Chaque ligne du champ devient une ligne à l'écran. Entourez des mots d'astérisques pour les mettre en italique doré : *la pièce.*",
  },
});

/** Image de la médiathèque ; le texte alternatif est celui du média. */
export const image = (
  name: string,
  label: string,
  description?: string,
): Field => ({
  name,
  type: "upload",
  relationTo: "media",
  label,
  required: true,
  ...(description === undefined ? {} : { admin: { description } }),
});

/** Image et sa légende visible. */
export const captioned = (name: string, label: string): Field => ({
  name,
  type: "group",
  label,
  fields: [image("image", "Image"), text("caption", "Légende")],
});
