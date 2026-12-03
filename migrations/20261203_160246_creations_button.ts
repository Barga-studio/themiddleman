import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Bouton « Voir toutes les créations » en bas de la page Créations. Valeurs de départ :
// le lien Instagram déjà saisi pour la section « Dernières créations » de l'accueil.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "creations" ADD COLUMN "button" varchar;
  ALTER TABLE "creations" ADD COLUMN "button_url" varchar;
  UPDATE "creations" SET "button" = 'Voir toutes les créations',
    "button_url" = COALESCE((SELECT "founder_link_url" FROM "home" LIMIT 1), 'https://www.instagram.com/');
  ALTER TABLE "creations" ALTER COLUMN "button" SET NOT NULL;
  ALTER TABLE "creations" ALTER COLUMN "button_url" SET NOT NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "creations" DROP COLUMN "button";
  ALTER TABLE "creations" DROP COLUMN "button_url";`)
}
