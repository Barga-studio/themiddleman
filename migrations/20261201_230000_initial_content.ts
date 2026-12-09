import { randomBytes } from "node:crypto";
import { copyFile, mkdir, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-postgres";
import sharp from "sharp";

// Contenu du site au passage au CMS (1er décembre 2026) : les textes et les
// photos de la page codée en dur, recopiés tels quels. Figé : on ne modifie
// pas cette migration, le contenu se change ensuite dans l'admin. Les images
// sont lues dans public/ depuis le dossier de lancement (racine du site).
//
// Écrite en SQL, sans l'API de Payload : l'API suit la configuration actuelle
// (langues, champs ajoutés depuis), alors que cette migration s'exécute sur le
// schéma de son époque. Elle écrit les mêmes lignes que l'API alors : médias
// (fichier copié, dimensions), réglages, accueil publié et sa première version.

type Db = MigrateUpArgs["db"];
type Value = string | number | null | Value[] | { [key: string]: Value };

const MIME: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const snake = (name: string) => name.replace(/[A-Z]/gu, (letter) => `_${letter.toLowerCase()}`);
const literal = (value: string | number | null) =>
  value === null ? "NULL" : typeof value === "number" ? String(value) : `'${value.replaceAll("'", "''")}'`;
/** Identifiant d'une ligne de tableau, au format de Payload (24 caractères hexadécimaux). */
const objectId = () => randomBytes(12).toString("hex");

async function insert(db: Db, table: string, columns: Record<string, string | number | null>) {
  const names = Object.keys(columns);
  const result = await db.execute(sql.raw(
    `INSERT INTO "${table}" (${names.map((name) => `"${name}"`).join(", ")}) VALUES (${names.map((name) => literal(columns[name])).join(", ")}) RETURNING "id"`,
  ));
  return (result as unknown as { rows: { id: number }[] }).rows[0].id;
}

/** Colonnes d'un document, comme Payload les nomme : groupes joints par « _ », image → « <champ>_id ». */
function flatten(data: Record<string, Value>, prefix = "", columns: Record<string, string | number | null> = {}, arrays: [string, Record<string, Value>[]][] = []) {
  for (const [key, value] of Object.entries(data)) {
    const name = prefix + snake(key);
    // Les seuls nombres du contenu sont des médias (identifiants renvoyés par upload).
    if (typeof value === "number") columns[`${name}_id`] = value;
    else if (Array.isArray(value)) arrays.push([name, value as Record<string, Value>[]]);
    else if (value !== null && typeof value === "object") flatten(value, `${name}_`, columns, arrays);
    else columns[name] = value;
  }
  return { columns, arrays };
}

/** Un global, ses tableaux et, s'il a des versions, sa première version publiée. */
async function insertGlobal(db: Db, table: string, data: Record<string, Value>, versions: boolean) {
  const { columns, arrays } = flatten(data);
  const now = new Date().toISOString();
  const id = await insert(db, table, { ...columns, ...(versions ? { _status: "published" } : {}), updated_at: now, created_at: now });
  const rows = arrays.map(([name, items]) => [name, items.map((item) => ({ uuid: objectId(), ...flatten(item) }))] as const);
  for (const [name, items] of rows) {
    for (const [index, item] of items.entries()) {
      await insert(db, `${table}_${name}`, { _order: index + 1, _parent_id: id, id: item.uuid, ...item.columns });
    }
  }
  if (!versions) return;
  const version = await insert(db, `_${table}_v`, {
    ...Object.fromEntries(Object.entries(columns).map(([name, value]) => [`version_${name}`, value])),
    version__status: "published",
    version_updated_at: now,
    version_created_at: now,
    latest: "true",
    autosave: "false",
  });
  for (const [name, items] of rows) {
    for (const [index, item] of items.entries()) {
      await insert(db, `_${table}_v_version_${name}`, { _order: index + 1, _parent_id: version, _uuid: item.uuid, ...item.columns });
    }
  }
}

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const staticDir = resolve(payload.collections.media.config.upload.staticDir ?? "media");
  await mkdir(staticDir, { recursive: true });
  const media = new Map<string, number>();
  // Un média par couple fichier + texte alternatif : la même photo peut être
  // décrite autrement selon l'endroit. Nom déjà pris : numéro suivant, comme
  // Payload (photo-1 → photo-6 si photo-2 à photo-5 existent, piece → piece-1).
  const upload = async (file: string, alt: string) => {
    const key = `${file}\n${alt}`;
    const known = media.get(key);
    if (known !== undefined) return known;
    const source = resolve(process.cwd(), "public", file);
    const extension = extname(file);
    let name = file.slice(file.lastIndexOf("/") + 1, -extension.length);
    const taken = async (candidate: string) =>
      (await db.execute(sql`SELECT 1 FROM "media" WHERE "filename" = ${candidate + extension}`) as unknown as { rows: unknown[] }).rows.length > 0;
    while (await taken(name)) {
      const numbered = /^(.*-)(\d+)$/u.exec(name);
      name = numbered ? `${numbered[1]}${Number(numbered[2]) + 1}` : `${name}-1`;
    }
    const filename = name + extension;
    await copyFile(source, join(staticDir, filename));
    const [{ width, height }, { size }] = await Promise.all([sharp(source).metadata(), stat(source)]);
    const id = await insert(db, "media", {
      alt,
      url: `/api/media/file/${filename}`,
      filename,
      mime_type: MIME[extension],
      filesize: size,
      width: width ?? null,
      height: height ?? null,
      focal_x: 50,
      focal_y: 50,
    });
    media.set(key, id);
    return id;
  };

  const photo = (n: number, alt: string) =>
    upload(`assets/reseaux/photo-${String(n)}.webp`, alt);

  await insertGlobal(db, "site_settings", {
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
  }, false);

  await insertGlobal(db, "home", {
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
  }, true);
}

// Le contenu reste en place au retour en arrière : la migration précédente
// retire les tables des réglages, et les médias sont à supprimer à la main.
export async function down(_args: MigrateDownArgs): Promise<void> {}
