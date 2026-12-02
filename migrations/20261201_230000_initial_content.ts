import { resolve } from "node:path";

import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

// Contenu du site au passage au CMS (1er décembre 2026) : les textes et les
// photos de la page codée en dur, recopiés tels quels. Figé : on ne modifie
// pas cette migration, le contenu se change ensuite dans l'admin. Les images
// sont lues dans public/ depuis le dossier de lancement (racine du site).

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const media = new Map<string, number>();
  // Un média par couple fichier + texte alternatif : la même photo peut être
  // décrite autrement selon l'endroit.
  const upload = async (file: string, alt: string) => {
    const key = `${file}\n${alt}`;
    const known = media.get(key);
    if (known !== undefined) return known;
    const doc = await payload.create({
      collection: "media",
      data: { alt },
      filePath: resolve(process.cwd(), "public", file),
      req,
    });
    media.set(key, doc.id);
    return doc.id;
  };
  const photo = (n: number, alt: string) =>
    upload(`assets/reseaux/photo-${String(n)}.webp`, alt);

  await payload.updateGlobal({
    slug: "site-settings",
    req,
    data: {
      brand: "themiddleman21",
      whatsapp: {
        number: "",
        message:
          "Bonjour, j’aimerais parler d’un projet de bijou personnalisé.",
      },
      instagramUrl: "https://www.instagram.com/themiddleman.21/",
      seo: {
        title: "themiddleman21 — Bijoux personnalisés",
        description:
          "Un chiffre, une initiale, un symbole. Découvrez le pendentif 93 et imaginez votre projet de bijou personnalisé.",
        shareTitle: "themiddleman21 — Ce qui vous appartient.",
        shareDescription:
          "Des bijoux personnels, pensés autour de ce qui compte pour vous.",
      },
    },
  });

  await payload.updateGlobal({
    slug: "home",
    req,
    data: {
      _status: "published",
      header: {
        creations: "Créations",
        contact: "Contact",
        menu: {
          pieces: "Les créations",
          inspiration: "Votre inspiration",
          custom: "Le sur-mesure",
          project: "Votre projet",
          tagline: "Un bijou. Votre signature.",
        },
      },
      hero: {
        image: await upload(
          "assets/necklace-cutout.webp",
          "Interprétation de campagne du pendentif 93 pavé et de sa chaîne torsadée.",
        ),
        title: "Ce qui vous appartient.",
        description: "Bijoux personnalisés, pensés autour de vous.",
        cta: "Imaginer ma pièce",
        statement:
          "On dessine des bijoux.\nOn façonne du caractère.\nVous leur donnez *du sens.*",
      },
      gallery: {
        title: "À leur image.",
        photos: [
          { image: await photo(5, "Portrait avec le pendentif 93."), caption: "Une signature" },
          {
            image: await photo(1, "Gros plan du pendentif 93 et de sa chaîne sur un pantalon noir."),
            caption: "Le détail",
          },
          {
            image: await photo(4, "Portrait avec le collier 93 porté sur un maillot."),
            caption: "La présence",
          },
          {
            image: await photo(3, "Deux personnes se serrent la main, avec le collier 93 porté."),
            caption: "La rencontre",
          },
          {
            image: await photo(2, "Deux personnes posent ensemble sur un terrain de basket."),
            caption: "Le moment",
          },
        ],
      },
      inspiration: {
        image: await upload(
          "assets/inspirations/93-campaign.webp",
          "Mise en scène illustrative du pendentif 93 et de sa chaîne sur du cuir brun.",
        ),
        intro: "Tout commence\npar ce qui compte\n*pour vous.*",
        hint: "Faites défiler pour découvrir",
        title: "Un chiffre.\nDes initiales.\n*Un symbole.*",
        text: "Votre idée donne le point de départ. Nous précisons ensemble le dessin, les matériaux et le budget.",
        cta: "Imaginer ma pièce",
        credit: "Mise en scène illustrative · Le 93",
      },
      journey: {
        eyebrow: "LE SUR-MESURE",
        title: "De l’idée à *la pièce.*",
        steps: [
          {
            title: "Votre idée.",
            text: "Un chiffre, une initiale, un symbole. Tout commence par ce que vous souhaitez raconter.",
            image: await upload("assets/esquisse.jpg", "Esquisse illustrative du pendentif 93."),
            caption: "Étude illustrative · Le dessin",
          },
          {
            title: "Vos choix.",
            text: "Nous précisons ensemble les formes, les matériaux et le budget.",
            image: await photo(1, "Détail réel du pendentif 93 et de sa chaîne."),
            caption: "Photographie originale · Le détail",
          },
          {
            title: "Votre pièce.",
            text: "Votre projet prend forme, jusque dans les détails.",
            image: await photo(4, "Le collier 93 porté."),
            caption: "Photographie originale · La pièce portée",
          },
        ],
        cta: "Imaginer ma pièce",
      },
      founder: {
        title: "Derrière *la pièce.*",
        linkUrl: "https://www.instagram.com/bouncy_j/",
        mobile: {
          photo: await photo(
            2,
            "Photographie de rencontre sur un terrain de basket, cadrage provisoire pour le portrait.",
          ),
          subtitle: "Une personne.\nUn univers.",
          text: "Découvrez la personne derrière les pièces, son parcours et ce qui l’anime.",
          note: "Présentation provisoire · biographie à compléter.",
          link: "Son univers sur Instagram",
          foot: "LE VISAGE DERRIÈRE LE PROJET",
        },
        desktop: {
          eyebrow: "LE TERRAIN. LE QUOTIDIEN.",
          first: {
            image: await photo(2, "Rencontre sur le terrain de basket."),
            caption: "01 — Sur le terrain",
          },
          second: {
            image: await photo(3, "Un moment partagé autour du collier 93."),
            caption: "02 — Les rencontres",
          },
          subtitle: "Au-delà du bijou.",
          text: "Le parcours, les rencontres, l’envie de créer : un espace pour raconter ce qui a donné naissance à themiddleman21.",
          note: "Texte d’intention · histoire personnelle à confirmer.",
          link: "Découvrir son quotidien",
        },
      },
      contact: {
        title: "Votre histoire.\n*Une pièce à part.*",
        description:
          "Une idée, une envie, un symbole.\nParlons de la pièce que vous avez en tête.",
        button: "Écrire sur WhatsApp",
      },
      questions: {
        title: "Avant de commencer.",
        items: [
          {
            question: "Et si mon idée n’est pas encore précise ?",
            answer:
              "Une inspiration, un symbole ou une photo peuvent servir de point de départ. Vous pouvez aussi expliquer simplement ce que vous aimeriez porter.",
          },
          {
            question: "Peut-on adapter le projet à mon budget ?",
            answer:
              "Le budget fait partie de l’échange initial. Les choix de forme, de métal et de pierres sont à discuter selon les possibilités de votre projet.",
          },
          {
            question: "Comment choisir les matières ?",
            answer:
              "Précisez le rendu que vous aimez et vos préférences. La nature du métal, sa finition et les caractéristiques des pierres doivent être définies pour votre pièce.",
          },
        ],
      },
      footer: {
        invitation: "Une pièce à vous.\nUne histoire à porter.",
        description:
          "Un chiffre, une initiale, un symbole.\nDes bijoux personnalisés autour de votre idée, de vos envies et de ce qui compte pour vous.",
        discover: "Découvrir",
        pieces: "Les créations",
        custom: "Le sur-mesure",
        projectTitle: "Votre projet",
        project: "Imaginer ma pièce",
        questions: "Vos questions",
        social: "Social",
        instagram: "Instagram",
        contactTitle: "Un premier échange",
        contact: "Parlons de votre idée",
        image: await upload(
          "assets/footer-bench-wide.webp",
          "Mise en scène de campagne : le collier 93 pavé sur un maillot et un banc en bois, accompagné d’un ballon de basket.",
        ),
      },
      original: {
        image: await upload(
          "assets/piece-originale.png",
          "Photo originale fournie du pendentif 93 et de sa chaîne.",
        ),
        caption: "La photographie originale du pendentif « 93 ».",
      },
    },
  });
}

// Le contenu reste en place au retour en arrière : la migration précédente
// retire les tables des réglages, et les médias sont à supprimer à la main.
export async function down(_args: MigrateDownArgs): Promise<void> {}
