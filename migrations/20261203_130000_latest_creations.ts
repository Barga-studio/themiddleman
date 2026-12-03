import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// La section « Portrait » devient « Dernières créations », avec un bouton vers Instagram.
// Réécrit la page publiée et sa dernière version, pour que l'admin affiche le même contenu.
const set = sql`
  "founder_title" = 'Nos dernières *créations.*',
  "founder_desktop_eyebrow" = NULL,
  "founder_desktop_first_caption" = '01 — Le 93, porté',
  "founder_desktop_second_caption" = '02 — Le 93, en détail',
  "founder_desktop_subtitle" = 'Chaque pièce, une histoire.',
  "founder_desktop_text" = 'Des bijoux pensés pour une personne, un chiffre, un symbole. Retrouvez nos dernières pièces sur Instagram.',
  "founder_desktop_link" = 'Voir plus de créations',
  "founder_mobile_subtitle" = 'Chaque pièce,
une histoire.',
  "founder_mobile_text" = 'Des bijoux pensés pour une personne, un chiffre, un symbole. Retrouvez nos dernières pièces sur Instagram.',
  "founder_mobile_link" = 'Voir plus de créations',
  "founder_mobile_foot" = 'NOS DERNIÈRES PIÈCES'
`

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`UPDATE "home" SET ${set}`)
  await db.execute(sql`
    UPDATE "_home_v" SET
      "version_founder_title" = h."founder_title",
      "version_founder_desktop_eyebrow" = h."founder_desktop_eyebrow",
      "version_founder_desktop_first_caption" = h."founder_desktop_first_caption",
      "version_founder_desktop_second_caption" = h."founder_desktop_second_caption",
      "version_founder_desktop_subtitle" = h."founder_desktop_subtitle",
      "version_founder_desktop_text" = h."founder_desktop_text",
      "version_founder_desktop_link" = h."founder_desktop_link",
      "version_founder_mobile_subtitle" = h."founder_mobile_subtitle",
      "version_founder_mobile_text" = h."founder_mobile_text",
      "version_founder_mobile_link" = h."founder_mobile_link",
      "version_founder_mobile_foot" = h."founder_mobile_foot"
    FROM "home" h
    WHERE "_home_v"."id" = (SELECT "id" FROM "_home_v" ORDER BY "updated_at" DESC LIMIT 1)
  `)
}

// Les anciens textes parlaient du fondateur, qui ne veut plus être mis en avant.
export async function down(_: MigrateDownArgs): Promise<void> {}
