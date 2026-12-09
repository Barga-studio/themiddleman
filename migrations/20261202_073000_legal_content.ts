import { randomBytes } from "node:crypto";

import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-postgres";

// Pages légales au passage au CMS (2 décembre 2026), recopiées telles quelles
// (textes provisoires). Figé : le contenu se change ensuite dans l'admin.
// En SQL, sans l'API de Payload, pour s'exécuter sur le schéma de son époque
// quelle que soit la configuration actuelle (voir 20261201_230000_initial_content).

const PAGES = [
  {
    slug: "mentions-legales",
    title: "Mentions légales",
    sections: [
      ["Éditeur du site", "[À compléter : nom ou raison sociale, statut, adresse et informations d’immatriculation.]"],
      ["Responsable de la publication", "[À compléter : nom du responsable de la publication.]"],
      ["Contact", "[À compléter : adresse e-mail et coordonnées professionnelles.]"],
      ["Hébergement", "[À compléter : nom de l’hébergeur, adresse et coordonnées.]"],
      ["Contenus et propriété intellectuelle", "[Texte provisoire : préciser les droits relatifs aux textes, photographies, créations et autres contenus du site.]"],
    ],
  },
  {
    slug: "politique-de-confidentialite",
    title: "Politique de confidentialité",
    sections: [
      ["Responsable des données", "[À compléter : identité et coordonnées de la personne ou de l’entreprise responsable.]"],
      ["Données et finalités", "[À compléter selon le fonctionnement définitif du site : données traitées, usages et bases applicables.]"],
      ["Contact via WhatsApp", "[À compléter : fonctionnement de la redirection vers WhatsApp et traitement des échanges par les services concernés.]"],
      ["Cookies et services tiers", "[À compléter après vérification des cookies, outils de mesure et services effectivement utilisés.]"],
      ["Destinataires et conservation", "[À compléter : destinataires des données, éventuels transferts et durées de conservation.]"],
      ["Vos droits et votre contact", "[À compléter : modalités d’exercice des droits et coordonnées de contact.]"],
    ],
  },
] as const;

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const page of PAGES) {
    const result = await db.execute(sql`
      INSERT INTO "legal_pages" ("title", "slug", "provisional", "updated_at", "created_at")
      VALUES (${page.title}, ${page.slug}, true, now(), now()) RETURNING "id"`);
    const { id } = (result as unknown as { rows: { id: number }[] }).rows[0];
    for (const [index, [title, text]] of page.sections.entries()) {
      await db.execute(sql`
        INSERT INTO "legal_pages_sections" ("_order", "_parent_id", "id", "title", "text")
        VALUES (${index + 1}, ${id}, ${randomBytes(12).toString("hex")}, ${title}, ${text})`);
    }
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DELETE FROM "legal_pages"`);
}
