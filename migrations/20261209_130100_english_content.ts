import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

// Version anglaise du site (/en) : chaque texte français connu reçoit sa traduction, dans toutes
// les tables « _locales » (contenu publié et versions, pour que l'admin l'affiche aussi). Un texte
// modifié depuis dans l'admin n'est pas reconnu : il reste vide en anglais et le site affiche le
// français, à traduire dans l'admin. Une traduction anglaise déjà saisie n'est jamais remplacée.

const EN: Record<string, string> = {
  // Accueil : en-tête et menu (libellés d'origine et ceux du menu par sections).
  'Créations': 'Creations',
  'Contact': 'Contact',
  'Les créations': 'The creations',
  'Votre inspiration': 'Your inspiration',
  'Le sur-mesure': 'Bespoke',
  'Votre projet': 'Your project',
  'À leur image': 'True to them',
  'De l’idée à la pièce': 'From idea to piece',
  'Nos créations': 'Our creations',
  'Nous contacter': 'Contact us',
  'Un bijou. Votre signature.': 'One jewel. Your signature.',
  // Accueil
  'Ce qui vous appartient.': 'What is yours.',
  'Bijoux personnalisés, pensés autour de vous.': 'Personalised jewellery, designed around you.',
  'Imaginer ma pièce': 'Design my piece',
  'On dessine des bijoux.\nOn façonne du caractère.\nVous leur donnez *du sens.*':
    'We draw jewellery.\nWe shape character.\nYou give it *meaning.*',
  // Galerie
  'À leur image.': 'True to them.',
  'Une signature': 'A signature',
  'Le détail': 'The detail',
  'La présence': 'Presence',
  'La rencontre': 'The encounter',
  'Le moment': 'The moment',
  // Inspiration
  'Tout commence\npar ce qui compte\n*pour vous.*': 'It all begins\nwith what matters\n*to you.*',
  'Faites défiler pour découvrir': 'Scroll to discover',
  'Un chiffre.\nDes initiales.\n*Un symbole.*': 'A number.\nInitials.\n*A symbol.*',
  'Votre idée donne le point de départ. Nous précisons ensemble le dessin, les matériaux et le budget.':
    'Your idea is the starting point. Together, we refine the design, the materials and the budget.',
  // Sur-mesure
  'LE SUR-MESURE': 'BESPOKE',
  'De l’idée à *la pièce.*': 'From idea to *the piece.*',
  'Votre idée.': 'Your idea.',
  'Un chiffre, une initiale, un symbole. Tout commence par ce que vous souhaitez raconter.':
    'A number, an initial, a symbol. It all begins with the story you want to tell.',
  'Le dessin': 'The sketch',
  'Vos choix.': 'Your choices.',
  'Nous précisons ensemble les formes, les matériaux et le budget.':
    'Together, we refine the shapes, the materials and the budget.',
  'Votre pièce.': 'Your piece.',
  'Votre projet prend forme, jusque dans les détails.': 'Your project takes shape, down to the finest detail.',
  'La pièce portée': 'The piece, worn',
  // Dernières créations
  'Nos dernières *créations.*': 'Our latest *creations.*',
  'Chaque pièce,\nune histoire.': 'Every piece,\na story.',
  'Chaque pièce, une histoire.': 'Every piece, a story.',
  'Des bijoux pensés pour une personne, un chiffre, un symbole. Retrouvez nos dernières pièces sur Instagram.':
    'Jewellery designed for one person, one number, one symbol. Discover our latest pieces on Instagram.',
  'Voir plus de créations': 'See more creations',
  'NOS DERNIÈRES PIÈCES': 'OUR LATEST PIECES',
  '01 — Le 93, porté': '01 — The 93, worn',
  '02 — Le 93, en détail': '02 — The 93, in detail',
  // Contact et questions
  'Votre histoire.\n*Une pièce à part.*': 'Your story.\n*A piece apart.*',
  'Une idée, une envie, un symbole.\nParlons de la pièce que vous avez en tête.':
    'An idea, a wish, a symbol.\nLet’s talk about the piece you have in mind.',
  'Écrire sur WhatsApp': 'Message us on WhatsApp',
  'Avant de commencer.': 'Before we begin.',
  'Et si mon idée n’est pas encore précise ?': 'What if my idea isn’t clear yet?',
  'Une inspiration, un symbole ou une photo peuvent servir de point de départ. Vous pouvez aussi expliquer simplement ce que vous aimeriez porter.':
    'An inspiration, a symbol or a photo can be the starting point. You can also simply describe what you would like to wear.',
  'Peut-on adapter le projet à mon budget ?': 'Can the project be adapted to my budget?',
  'Le budget fait partie de l’échange initial. Les choix de forme, de métal et de pierres sont à discuter selon les possibilités de votre projet.':
    'Budget is part of our first conversation. Shape, metal and stones are discussed according to what your project allows.',
  'Comment choisir les matières ?': 'How do I choose the materials?',
  'Précisez le rendu que vous aimez et vos préférences. La nature du métal, sa finition et les caractéristiques des pierres doivent être définies pour votre pièce.':
    'Tell us the look you love and your preferences. The metal, its finish and the character of the stones are defined for your piece.',
  // Pied de page
  'Une pièce à vous.\nUne histoire à porter.': 'A piece of your own.\nA story to wear.',
  'Un chiffre, une initiale, un symbole.\nDes bijoux personnalisés autour de votre idée, de vos envies et de ce qui compte pour vous.':
    'A number, an initial, a symbol.\nPersonalised jewellery shaped around your idea, your wishes and what matters to you.',
  'Découvrir': 'Discover',
  'Vos questions': 'Your questions',
  'Social': 'Social',
  'Instagram': 'Instagram',
  'Un premier échange': 'A first conversation',
  'Parlons de votre idée': 'Let’s talk about your idea',
  'La photographie originale du pendentif « 93 ».': 'The original photograph of the “93” pendant.',
  // Page Créations
  'Le 93 sur cuir': 'The 93 on leather',
  'Sur le terrain': 'On the court',
  'La pièce': 'The piece',
  'Le 93 et le maillot': 'The 93 and the jersey',
  'Un moment partagé': 'A shared moment',
  'Sur le maillot': 'On the jersey',
  'Le 93, porté': 'The 93, worn',
  'Le 93, en détail': 'The 93, in detail',
  'Voir toutes les créations': 'See all creations',
  // Réglages : WhatsApp, référencement, interface
  'Bonjour, j’aimerais parler d’un projet de bijou personnalisé.':
    'Hello, I’d like to talk about a personalised jewellery project.',
  'themiddleman21 — Bijoux personnalisés': 'themiddleman21 — Personalised jewellery',
  'Un chiffre, une initiale, un symbole. Découvrez le pendentif 93 et imaginez votre projet de bijou personnalisé.':
    'A number, an initial, a symbol. Discover the 93 pendant and imagine your own personalised jewellery.',
  'themiddleman21 — Ce qui vous appartient.': 'themiddleman21 — What is yours.',
  'Des bijoux personnels, pensés autour de ce qui compte pour vous.':
    'Personal jewellery, designed around what matters to you.',
  'Passer l’introduction': 'Skip the introduction',
  'Contacter': 'Contact',
  'Accueil': 'Home',
  'Retour au site ↗': 'Back to the site ↗',
  'Informations': 'Information',
  'Contenu provisoire — cette page sera complétée avec les informations définitives avant la mise en ligne du site.':
    'Provisional content — this page will be completed with the final information before the site goes live.',
  // Textes alternatifs des médias
  'Interprétation de campagne du pendentif 93 pavé et de sa chaîne torsadée.':
    'Campaign interpretation of the pavé 93 pendant and its twisted chain.',
  'Portrait avec le pendentif 93.': 'Portrait wearing the 93 pendant.',
  'Gros plan du pendentif 93 et de sa chaîne sur un pantalon noir.':
    'Close-up of the 93 pendant and its chain against black trousers.',
  'Portrait avec le collier 93 porté sur un maillot.': 'Portrait with the 93 necklace worn over a jersey.',
  'Deux personnes se serrent la main, avec le collier 93 porté.':
    'Two people shaking hands, one wearing the 93 necklace.',
  'Deux personnes posent ensemble sur un terrain de basket.': 'Two people posing together on a basketball court.',
  'Le pendentif 93 et sa chaîne posés sur du cuir brun.': 'The 93 pendant and its chain resting on brown leather.',
  'Esquisse du pendentif 93.': 'Sketch of the 93 pendant.',
  'Détail réel du pendentif 93 et de sa chaîne.': 'Real detail of the 93 pendant and its chain.',
  'Le collier 93 porté.': 'The 93 necklace, worn.',
  'Photographie de rencontre sur un terrain de basket.': 'Photograph of a meeting on a basketball court.',
  'Rencontre sur le terrain de basket.': 'A meeting on the basketball court.',
  'Un moment partagé autour du collier 93.': 'A moment shared around the 93 necklace.',
  'Mise en scène de campagne : le collier 93 pavé sur un maillot et un banc en bois, accompagné d’un ballon de basket.':
    'Campaign staging: the pavé 93 necklace on a jersey and a wooden bench, with a basketball.',
  'Photo originale fournie du pendentif 93 et de sa chaîne.': 'Original photo supplied of the 93 pendant and its chain.',
  // Pages légales (textes provisoires)
  'Mentions légales': 'Legal notice',
  'Politique de confidentialité': 'Privacy policy',
  'Éditeur du site': 'Site publisher',
  '[À compléter : nom ou raison sociale, statut, adresse et informations d’immatriculation.]':
    '[To be completed: name or company name, legal status, address and registration details.]',
  'Responsable de la publication': 'Publication director',
  '[À compléter : nom du responsable de la publication.]': '[To be completed: name of the publication director.]',
  '[À compléter : adresse e-mail et coordonnées professionnelles.]':
    '[To be completed: email address and business contact details.]',
  'Hébergement': 'Hosting',
  '[À compléter : nom de l’hébergeur, adresse et coordonnées.]':
    '[To be completed: name of the hosting provider, address and contact details.]',
  'Contenus et propriété intellectuelle': 'Content and intellectual property',
  '[Texte provisoire : préciser les droits relatifs aux textes, photographies, créations et autres contenus du site.]':
    '[Provisional text: specify the rights relating to the texts, photographs, creations and other content of the site.]',
  'Responsable des données': 'Data controller',
  '[À compléter : identité et coordonnées de la personne ou de l’entreprise responsable.]':
    '[To be completed: identity and contact details of the responsible person or company.]',
  'Données et finalités': 'Data and purposes',
  '[À compléter selon le fonctionnement définitif du site : données traitées, usages et bases applicables.]':
    '[To be completed according to how the site finally works: data processed, purposes and legal bases.]',
  'Contact via WhatsApp': 'Contact via WhatsApp',
  '[À compléter : fonctionnement de la redirection vers WhatsApp et traitement des échanges par les services concernés.]':
    '[To be completed: how the redirection to WhatsApp works and how the services involved handle conversations.]',
  'Cookies et services tiers': 'Cookies and third-party services',
  '[À compléter après vérification des cookies, outils de mesure et services effectivement utilisés.]':
    '[To be completed after checking the cookies, analytics tools and services actually used.]',
  'Destinataires et conservation': 'Recipients and retention',
  '[À compléter : destinataires des données, éventuels transferts et durées de conservation.]':
    '[To be completed: data recipients, any transfers and retention periods.]',
  'Vos droits et votre contact': 'Your rights and how to contact us',
  '[À compléter : modalités d’exercice des droits et coordonnées de contact.]':
    '[To be completed: how to exercise your rights and contact details.]',
}

type Row = Record<string, unknown>
const rows = (result: unknown) => (result as { rows: Row[] }).rows
const quote = (value: string) => `'${value.replaceAll("'", "''")}'`

/** Tables des textes traduits, avec leurs colonnes de texte et leur contrainte NOT NULL. */
async function localeTables({ db }: MigrateUpArgs | MigrateDownArgs) {
  const columns = rows(
    await db.execute(sql`
      SELECT table_name, column_name, is_nullable FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name LIKE '%\_locales'
        AND column_name NOT IN ('id', '_locale', '_parent_id')
      ORDER BY table_name, ordinal_position`),
  )
  const tables = new Map<string, { name: string; required: boolean }[]>()
  for (const { table_name, column_name, is_nullable } of columns) {
    const table = String(table_name)
    tables.set(table, [...(tables.get(table) ?? []), { name: String(column_name), required: is_nullable === 'NO' }])
  }
  return tables
}

export async function up(args: MigrateUpArgs): Promise<void> {
  const { db } = args
  const texts = `english_texts (fr, en) AS (VALUES ${Object.entries(EN).map(([fr, en]) => `(${quote(fr)}, ${quote(en)})`).join(', ')})`
  for (const [table, columns] of await localeTables(args)) {
    // Sans traduction : vide (le site affiche le français), ou le français si le champ est obligatoire en base.
    const values = columns.map(({ name, required }) => {
      const english = `(SELECT en FROM english_texts WHERE fr = "${name}")`
      return required ? `COALESCE(${english}, "${name}")` : english
    })
    await db.execute(sql.raw(`
      WITH ${texts}
      INSERT INTO "${table}" (${columns.map(({ name }) => `"${name}"`).join(', ')}, "_locale", "_parent_id")
      SELECT ${values.join(', ')}, 'en', "_parent_id" FROM "${table}" WHERE "_locale" = 'fr'
      ON CONFLICT ("_locale", "_parent_id") DO NOTHING`))
  }
}

export async function down(args: MigrateDownArgs): Promise<void> {
  for (const table of (await localeTables(args)).keys()) {
    await args.db.execute(sql.raw(`DELETE FROM "${table}" WHERE "_locale" = 'en'`))
  }
}
