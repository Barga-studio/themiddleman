import { platformAccess } from "@barga-studio/platform";
import type { GlobalConfig } from "payload";

import { text } from "./fields";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Réglages du site",
  admin: { group: "Contenus" },
  access: { read: () => true, update: platformAccess.write },
  fields: [
    text("brand", "Nom de la marque", true, false),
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
          // Copying a number on iOS adds invisible direction marks (‪…‬): strip them before validating.
          hooks: { beforeValidate: [({ value }) => (typeof value === "string" ? value.replace(/\p{Cf}/gu, "").trim() : value)] },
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
          localized: true,
          admin: { description: "Le texte proposé quand la conversation s'ouvre." },
        },
      ],
    },
    text("instagramUrl", "Lien Instagram de la marque", true, false),
    {
      name: "seo",
      type: "group",
      label: "Référencement et partage",
      fields: [
        text("title", "Titre dans Google"),
        { name: "description", type: "textarea", label: "Description dans Google", required: true, localized: true },
        text("shareTitle", "Titre au partage"),
        { name: "shareDescription", type: "textarea", label: "Description au partage", required: true, localized: true },
      ],
    },
    {
      name: "ui",
      type: "group",
      label: "Textes de l'interface",
      admin: { description: "Petits textes communs à plusieurs pages." },
      fields: [
        text("skipIntro", "Bouton pour passer l'introduction"),
        text("contact", "Bouton flottant WhatsApp (téléphone)"),
        text("home", "Lien « Accueil » de la page Créations"),
        text("backToSite", "Lien de retour des pages légales"),
        text("legalEyebrow", "Surtitre des pages légales"),
        { name: "provisionalNotice", type: "textarea", label: "Avertissement des pages légales provisoires", required: true, localized: true },
      ],
    },
  ],
};
