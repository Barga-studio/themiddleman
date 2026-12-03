import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

// Premier contenu de la page Créations, à partir des photos déjà dans la médiathèque.
// En SQL et non par l'API Payload : l'API attend le schéma final (colonnes ajoutées par
// les migrations suivantes) et échouerait quand toutes les migrations passent d'un coup.
// Le contenu se change ensuite dans l'admin.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    INSERT INTO "creations" ("title", "updated_at", "created_at")
    SELECT '', now(), now() WHERE NOT EXISTS (SELECT 1 FROM "creations");

    INSERT INTO "creations_items" ("_order", "_parent_id", "id", "image_id", "name")
    SELECT v.position, (SELECT "id" FROM "creations" ORDER BY "id" LIMIT 1),
      substr(md5(random()::text || v.position), 1, 24), m."id", v.name
    FROM (VALUES
      (1, 'photo-5.webp', 'Le 93, porté'),
      (2, 'photo-1.webp', 'Le 93, en détail'),
      (3, '93-campaign.webp', 'Le 93 sur cuir'),
      (4, 'photo-9.webp', 'Sur le terrain'),
      (5, 'piece-originale.png', 'La pièce'),
      (6, 'photo-3.webp', 'La rencontre'),
      (7, 'footer-bench-wide.webp', 'Le 93 et le maillot'),
      (8, 'photo-10.webp', 'Un moment partagé'),
      (9, 'photo-4.webp', 'Sur le maillot')
    ) AS v(position, filename, name)
    JOIN "media" m ON m."filename" = v.filename
    WHERE NOT EXISTS (SELECT 1 FROM "creations_items");
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DELETE FROM "creations_items"; DELETE FROM "creations";`);
}
