import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

// Pages légales au passage au CMS (2 décembre 2026), recopiées telles quelles
// (textes provisoires). Figé : le contenu se change ensuite dans l'admin.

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

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const page of PAGES) {
    await payload.create({
      collection: "legal-pages",
      req,
      data: {
        slug: page.slug,
        title: page.title,
        provisional: true,
        sections: page.sections.map(([title, text]) => ({ title, text })),
      },
    });
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: "legal-pages", where: {}, req });
}
