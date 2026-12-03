# Projet themiddleman21

Travailler dans ce dépôt, source principale. Ne plus modifier l’ancien dossier outputs/sur-mesure-cinema.

Next.js App Router avec Payload et la plateforme Barga (pnpm, Node 24) : `pnpm db:up` lance Postgres, `pnpm dev` applique les migrations et lance le site sur 8096 ; l'admin est sur /admin. Le site public est dans app/(site) : page dans app/(site)/page.jsx, layout et métadonnées dans app/(site)/layout.jsx, scripts DOM historiques chargés après hydratation via app/(site)/site-scripts.jsx. L'admin et l'API Payload sont dans app/(payload) ; configuration dans payload.config.ts, collections dans collections/, migrations dans migrations/ (jamais de `push`). Bibliothèques locales dans public/vendor/. Styles finaux dans public/central-hero.css ; préserver l'ordre des feuilles dans le layout du site. Lire DESIGN.md et PRODUCT.md avant un changement visuel. Conserver les photos originales et les animations GSAP/Lenis, avec le mode mouvement réduit. source/legacy/index.html est une archive, pas la page active.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
