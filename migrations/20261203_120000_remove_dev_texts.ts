import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Retire les mentions de travail (« illustrative », « provisoire », « à confirmer »)
// du contenu initial. Ne touche un champ que s'il porte encore le texte d'origine.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "home" SET "inspiration_credit" = NULL WHERE "inspiration_credit" = 'Mise en scène illustrative · Le 93';
    UPDATE "home" SET "founder_mobile_note" = NULL WHERE "founder_mobile_note" = 'Présentation provisoire · biographie à compléter.';
    UPDATE "home" SET "founder_desktop_note" = NULL WHERE "founder_desktop_note" = 'Texte d’intention · histoire personnelle à confirmer.';
    UPDATE "_home_v" SET "version_inspiration_credit" = NULL WHERE "version_inspiration_credit" = 'Mise en scène illustrative · Le 93';
    UPDATE "_home_v" SET "version_founder_mobile_note" = NULL WHERE "version_founder_mobile_note" = 'Présentation provisoire · biographie à compléter.';
    UPDATE "_home_v" SET "version_founder_desktop_note" = NULL WHERE "version_founder_desktop_note" = 'Texte d’intention · histoire personnelle à confirmer.';
    UPDATE "home_journey_steps" SET "caption" = regexp_replace("caption", '^(Étude illustrative|Photographie originale) · ', '');
    UPDATE "_home_v_version_journey_steps" SET "caption" = regexp_replace("caption", '^(Étude illustrative|Photographie originale) · ', '');
    UPDATE "media" SET "alt" = 'Le pendentif 93 et sa chaîne posés sur du cuir brun.' WHERE "alt" = 'Mise en scène illustrative du pendentif 93 et de sa chaîne sur du cuir brun.';
    UPDATE "media" SET "alt" = 'Esquisse du pendentif 93.' WHERE "alt" = 'Esquisse illustrative du pendentif 93.';
    UPDATE "media" SET "alt" = 'Photographie de rencontre sur un terrain de basket.' WHERE "alt" = 'Photographie de rencontre sur un terrain de basket, cadrage provisoire pour le portrait.';
  `)
}

// Rien à rétablir : les anciens textes étaient des notes de travail.
export async function down(_: MigrateDownArgs): Promise<void> {}
