# themiddleman21

Site vitrine de bijoux personnalisés : Next.js App Router, avec Payload et la plateforme Barga pour l'admin. Node.js 24.18 (`.nvmrc`) et pnpm 10.33 (`corepack enable`).

## Développement

`BARGA_PACKAGES_TOKEN` (jeton GitHub en lecture des paquets) doit être défini pour installer la plateforme.

```sh
pnpm install
cp .env.example .env   # puis remplir PAYLOAD_SECRET et le compte de secours
pnpm db:up             # Postgres local (Docker, port 5438)
pnpm dev
```

Site : http://127.0.0.1:8096/ (y compris `?hero=blender` pour l'aperçu Blender). Admin : http://127.0.0.1:8096/admin, avec le compte de secours de `.env` (`BARGA_RESCUE_EMAILS`, `BARGA_RESCUE_PASSWORD`), créé au premier démarrage sur une base vide.

## Production

```sh
pnpm build
pnpm start
```

## Structure

- `app/(site)/page.jsx` : contenu React rendu côté serveur.
- `app/(site)/layout.jsx` : langue, métadonnées, ordre des styles et préparation de l’entrée du hero.
- `app/(site)/site-scripts.jsx` : chargement des modules d’interaction après hydratation.
- `app/(payload)/` : admin et API de Payload.
- `payload.config.ts`, `collections/`, `migrations/` : configuration du CMS, de la plateforme Barga et du schéma.
- `public/app.js` : navigation, formulaire local, GSAP et Lenis.
- `public/central-hero.css` : dernière feuille de styles du site.
- `public/motion-edition.js` : animations éditoriales et galerie.
- `public/jewel.js` : vue Three.js, chargée à l’approche de la section.
- `public/assets/`, `public/vendor/` : médias et bibliothèques auto-hébergées.
- `source/blender/` : sources Blender.
- `source/legacy/index.html` : sauvegarde HTML avant migration, non servie par Next.js.
- `public/gallery-proposals.html` : anciennes études visuelles accessibles à leur URL.

Les interactions DOM existantes restent dans des modules navigateur afin de conserver les animations. Le contenu est modifié dans les composants React ; ne pas modifier l’archive HTML. Aucune API de formulaire : le brief reste local au navigateur.
