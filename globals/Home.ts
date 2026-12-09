import { platformAccess } from "@barga-studio/platform";
import type { GlobalConfig } from "payload";

import { captioned, image, lines, text } from "./fields";

// Tout le contenu de la page d'accueil, un onglet par section. La structure
// HTML (dont dépendent les animations) reste dans le code du site.
export const Home: GlobalConfig = {
  slug: "home",
  label: "Page d'accueil",
  // Aperçu en direct : le site lit le brouillon, enregistré à chaque modification.
  admin: { group: "Contenus", livePreview: { url: ({ locale }) => (locale.code === "en" ? "/en?preview=1" : "/?preview=1") } },
  access: { read: () => true, update: platformAccess.write },
  versions: { drafts: { autosave: { interval: 400 } } },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          name: "header",
          label: "En-tête et menu",
          fields: [
            text("creations", "Lien « Créations »"),
            text("contact", "Lien « Contact »"),
            {
              name: "menu",
              type: "group",
              label: "Menu",
              fields: [
                text("pieces", "1er lien : section « À leur image »"),
                text("custom", "2e lien : section « De l'idée à la pièce »"),
                text("inspiration", "3e lien : section « Nos dernières créations »"),
                text("project", "4e lien : contact, en bas de page"),
                text("tagline", "Phrase en bas du menu"),
              ],
            },
          ],
        },
        {
          name: "hero",
          label: "Accueil",
          fields: [
            image(
              "image",
              "Collier détouré",
              "PNG ou WebP à fond transparent, en hauteur (environ 1024 × 1536).",
            ),
            text("title", "Titre"),
            text("description", "Texte"),
            text("cta", "Bouton"),
            lines("statement", "Manifeste (sous l'accueil)"),
          ],
        },
        {
          name: "gallery",
          label: "Galerie",
          fields: [
            text("title", "Titre"),
            {
              name: "photos",
              type: "array",
              label: "Photos",
              minRows: 1,
              labels: { singular: "Photo", plural: "Photos" },
              fields: [image("image", "Photo"), text("caption", "Légende")],
            },
          ],
        },
        {
          name: "inspiration",
          label: "Inspiration",
          fields: [
            image("image", "Image (paysage)"),
            lines("intro", "Phrase d'ouverture"),
            text("hint", "Invitation à faire défiler"),
            lines("title", "Titre"),
            text("text", "Texte"),
            text("cta", "Bouton"),
            text("credit", "Crédit de l'image", false),
          ],
        },
        {
          name: "journey",
          label: "Sur-mesure",
          fields: [
            text("eyebrow", "Surtitre"),
            lines("title", "Titre"),
            {
              name: "steps",
              type: "array",
              label: "Étapes",
              minRows: 1,
              labels: { singular: "Étape", plural: "Étapes" },
              fields: [
                text("title", "Titre"),
                text("text", "Texte"),
                image("image", "Image"),
                text("caption", "Légende de l'image"),
              ],
            },
            text("cta", "Bouton"),
          ],
        },
        {
          name: "founder",
          label: "Dernières créations",
          fields: [
            lines("title", "Titre"),
            text("linkUrl", "Lien du bouton (Instagram)", true, false),
            {
              name: "mobile",
              type: "group",
              label: "Sur téléphone",
              fields: [
                image("photo", "Photo"),
                lines("subtitle", "Sous-titre"),
                text("text", "Texte"),
                text("note", "Note", false),
                text("link", "Texte du bouton"),
                text("foot", "Mention en bas"),
              ],
            },
            {
              name: "desktop",
              type: "group",
              label: "Sur ordinateur",
              fields: [
                text("eyebrow", "Surtitre", false),
                captioned("first", "Grande photo"),
                captioned("second", "Petite photo"),
                text("subtitle", "Sous-titre"),
                text("text", "Texte"),
                text("note", "Note", false),
                text("link", "Texte du bouton"),
              ],
            },
          ],
        },
        {
          name: "contact",
          label: "Contact",
          fields: [
            lines("title", "Titre"),
            lines("description", "Texte"),
            text("button", "Bouton WhatsApp"),
          ],
        },
        {
          name: "questions",
          label: "Questions",
          fields: [
            text("title", "Titre"),
            {
              name: "items",
              type: "array",
              label: "Questions",
              labels: { singular: "Question", plural: "Questions" },
              fields: [
                text("question", "Question"),
                { name: "answer", type: "textarea", label: "Réponse", required: true, localized: true },
              ],
            },
          ],
        },
        {
          name: "footer",
          label: "Pied de page",
          fields: [
            lines("invitation", "Invitation"),
            lines("description", "Texte"),
            text("discover", "Titre « Découvrir »"),
            text("pieces", "Lien vers les créations"),
            text("custom", "Lien vers le sur-mesure"),
            text("projectTitle", "Titre « Votre projet »"),
            text("project", "Lien vers le projet"),
            text("questions", "Lien vers les questions"),
            text("social", "Titre « Social »"),
            text("instagram", "Lien Instagram"),
            text("contactTitle", "Titre du contact"),
            text("contact", "Lien de contact"),
            image("image", "Image de campagne"),
          ],
        },
        {
          name: "original",
          label: "Photo originale",
          fields: [
            image("image", "Photo"),
            text("caption", "Légende"),
          ],
        },
      ],
    },
  ],
};
