import { platformAccess } from "@barga-studio/platform";
import type { CollectionConfig } from "payload";

/** Mentions légales et politique de confidentialité, à leur adresse fixe. */
export const LEGAL_SLUGS = ["mentions-legales", "politique-de-confidentialite"] as const;

export const LegalPages: CollectionConfig = {
  slug: "legal-pages",
  labels: { singular: "Page légale", plural: "Pages légales" },
  admin: {
    group: "Contenus",
    useAsTitle: "title",
    defaultColumns: ["title", "provisional", "updatedAt"],
  },
  access: {
    read: () => true,
    // Les deux pages existent toujours : on les modifie, on ne les crée ni ne les supprime.
    create: () => false,
    delete: () => false,
    update: platformAccess.write,
  },
  fields: [
    { name: "title", type: "text", label: "Titre", required: true, localized: true },
    {
      name: "slug",
      type: "select",
      label: "Adresse",
      required: true,
      unique: true,
      options: LEGAL_SLUGS.map((value) => ({ label: `/${value}`, value })),
      admin: { readOnly: true },
    },
    {
      name: "provisional",
      type: "checkbox",
      label: "Contenu provisoire",
      defaultValue: true,
      admin: {
        description:
          "Coché : la page affiche un avertissement et n'est pas indexée par Google. À décocher quand le texte est définitif.",
      },
    },
    {
      name: "sections",
      type: "array",
      label: "Sections",
      labels: { singular: "Section", plural: "Sections" },
      fields: [
        { name: "title", type: "text", label: "Titre", required: true, localized: true },
        {
          name: "text",
          type: "textarea",
          label: "Texte",
          required: true,
          localized: true,
          admin: { description: "Une ligne vide sépare deux paragraphes." },
        },
      ],
    },
  ],
};
