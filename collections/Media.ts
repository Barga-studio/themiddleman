import { platformAccess } from "@barga-studio/platform";
import { resolve } from "node:path";
import type { CollectionConfig } from "payload";

// Images du site d'exemple. Stockage disque (volume `media-data` dans la
// stack) ; un site client peut passer à S3 ou R2 sans changer le schéma.
export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Contenus" },
  labels: { singular: "Média", plural: "Médias" },
  access: {
    read: () => true,
    create: platformAccess.write,
    update: platformAccess.write,
    delete: platformAccess.publish,
  },
  upload: {
    // `BARGA_MEDIA_DIR` dans la stack (site et cms-worker partagent le volume).
    staticDir: process.env.BARGA_MEDIA_DIR ?? resolve(process.cwd(), "media"),
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Texte alternatif",
      required: true,
      localized: true,
    },
  ],
};
