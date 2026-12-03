import { platformAccess } from "@barga-studio/platform";
import type { GlobalConfig } from "payload";

import { text } from "./fields";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Réglages du site",
  admin: { group: "Contenus" },
  access: { read: () => true, update: platformAccess.write },
  fields: [
    text("brand", "Nom de la marque"),
    {
      name: "whatsapp",
      type: "group",
      label: "WhatsApp",
      fields: [
        {
          name: "number",
          type: "text",
          label: "Numéro",
          admin: {
            description:
              "Au format international, ex. +33 6 12 34 56 78. Utilisé par tous les boutons WhatsApp du site (Contacter, Imaginer ma pièce, Écrire sur WhatsApp…). Vide : ces boutons mènent à la section contact.",
          },
          validate: (value: unknown) =>
            value === undefined ||
            value === null ||
            value === "" ||
            /^\+?[\d\s.-]{8,20}$/u.test(String(value)) ||
            "Numéro invalide : chiffres, espaces et + seulement.",
        },
        {
          name: "message",
          type: "textarea",
          label: "Message prérempli",
          admin: { description: "Le texte proposé quand la conversation s'ouvre." },
        },
      ],
    },
    text("instagramUrl", "Lien Instagram de la marque"),
    {
      name: "seo",
      type: "group",
      label: "Référencement et partage",
      fields: [
        text("title", "Titre dans Google"),
        { name: "description", type: "textarea", label: "Description dans Google", required: true },
        text("shareTitle", "Titre au partage"),
        { name: "shareDescription", type: "textarea", label: "Description au partage", required: true },
      ],
    },
  ],
};
