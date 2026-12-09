import { platformAccess } from "@barga-studio/platform";
import type { GlobalConfig } from "payload";

import { image, text } from "./fields";

// Page /creations, ouverte par le lien « Créations » de l'en-tête : la liste des photos, sans titre.
export const Creations: GlobalConfig = {
  slug: "creations",
  label: "Page Créations",
  admin: { group: "Contenus", livePreview: { url: ({ locale }) => (locale.code === "en" ? "/en/creations?preview=1" : "/creations?preview=1") } },
  access: { read: () => true, update: platformAccess.write },
  versions: { drafts: { autosave: { interval: 400 } } },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Créations",
      labels: { singular: "Création", plural: "Créations" },
      admin: { description: "Dans l'ordre d'affichage, en mosaïque. Le nom apparaît quand la photo est ouverte en grand." },
      minRows: 1,
      fields: [image("image", "Photo"), text("name", "Nom")],
    },
    text("button", "Bouton en bas de page"),
    text("buttonUrl", "Lien du bouton (Instagram)", true, false),
  ],
};
