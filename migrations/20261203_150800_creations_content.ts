import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

// Premier contenu de la page Créations, à partir des photos déjà dans la médiathèque.
// Le contenu se change ensuite dans l'admin.
const ITEMS = [
  ["photo-5.webp", "Le 93, porté"],
  ["photo-1.webp", "Le 93, en détail"],
  ["93-campaign.webp", "Le 93 sur cuir"],
  ["photo-9.webp", "Sur le terrain"],
  ["piece-originale.png", "La pièce"],
  ["photo-3.webp", "La rencontre"],
  ["footer-bench-wide.webp", "Le 93 et le maillot"],
  ["photo-10.webp", "Un moment partagé"],
  ["photo-4.webp", "Sur le maillot"],
] as const;

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { docs } = await payload.find({
    collection: "media",
    where: { filename: { in: ITEMS.map(([filename]) => filename) } },
    depth: 0,
    limit: ITEMS.length,
    pagination: false,
    req,
  });
  const idOf = new Map(docs.map((media) => [media.filename, media.id]));
  await payload.updateGlobal({
    slug: "creations",
    req,
    data: {
      items: ITEMS.filter(([filename]) => idOf.has(filename)).map(([filename, name]) => ({
        image: idOf.get(filename)!,
        name,
      })),
    },
  });
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.updateGlobal({ slug: "creations", req, data: { items: [] } });
}
