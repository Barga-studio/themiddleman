import type { CollectionConfig } from "payload";

// Comptes de l'admin. L'étape 1 y branche la connexion Zitadel et les rôles.
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  fields: [],
};
