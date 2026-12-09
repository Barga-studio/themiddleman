import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Menu calé sur les sections de l'accueil, dans leur ordre : À leur image, De l'idée à la pièce,
// Nos créations, Nous contacter. Après la localisation : chaque langue a sa ligne dans
// « home_locales » (et « _home_v_locales » pour les versions). Ne touche un libellé que s'il porte
// encore le texte d'origine de sa langue (ceux posés par les migrations de contenu).
const RENAMES = [
  ['pieces', { fr: ['Les créations', 'À leur image'], en: ['The creations', 'True to them'] }],
  ['custom', { fr: ['Le sur-mesure', 'De l’idée à la pièce'], en: ['Bespoke', 'From idea to piece'] }],
  ['inspiration', { fr: ['Votre inspiration', 'Nos créations'], en: ['Your inspiration', 'Our creations'] }],
  ['project', { fr: ['Votre projet', 'Nous contacter'], en: ['Your project', 'Contact us'] }],
] as const

const quote = (value: string) => `'${value.replaceAll("'", "''")}'`

async function rename({ db }: MigrateUpArgs | MigrateDownArgs, back: boolean) {
  for (const [field, locales] of RENAMES) {
    for (const [locale, [original, renamed]] of Object.entries(locales)) {
      const [from, to] = back ? [renamed, original] : [original, renamed]
      await db.execute(sql.raw(`
        UPDATE "home_locales" SET "header_menu_${field}" = ${quote(to)}
          WHERE "_locale" = '${locale}' AND "header_menu_${field}" = ${quote(from)};
        UPDATE "_home_v_locales" SET "version_header_menu_${field}" = ${quote(to)}
          WHERE "_locale" = '${locale}' AND "version_header_menu_${field}" = ${quote(from)};`))
    }
  }
}

export async function up(args: MigrateUpArgs): Promise<void> {
  await rename(args, false)
}

export async function down(args: MigrateDownArgs): Promise<void> {
  await rename(args, true)
}
