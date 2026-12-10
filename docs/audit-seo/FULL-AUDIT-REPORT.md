# Audit SEO — www.themiddleman21.com

Audit du 10 décembre 2026, sur le site en ligne et le code du dépôt. Le contenu éditorial n'était pas la priorité : l'audit porte sur ce dont Google et la Search Console ont besoin (indexation, données structurées, icônes, partage, vérification).

Méthode : scripts du skill SEO (robots, redirections, en-têtes, Open Graph, analyse HTML) et trois sous-agents en lecture seule (technique, JSON-LD, icônes et Search Console). Les constats principaux ont été revérifiés à la main avec `curl`.

## Note globale : 52/100 (à améliorer)

| Catégorie | Poids | Note | Commentaire |
| --- | --- | --- | --- |
| Technique | 25 % | 55 | Images bloquées par robots.txt, redirections temporaires, pas de HSTS |
| Contenu | 20 % | 70 | Hors périmètre ; descriptions dupliquées sur les sous-pages |
| On-page | 15 % | 70 | Titres, canoniques, hreflang et H1 corrects |
| Données structurées | 15 % | 0 | Aucun JSON-LD sur les pages publiques |
| Performance | 10 % | n.d. | PageSpeed indisponible (limite de l'API Google) |
| Images | 10 % | 45 | Bloquées par robots.txt, 9 sans dimensions |
| Recherche IA | 5 % | 40 | Pas de llms.txt, pas de JSON-LD |

## Constats

### 🔴 Critique

**1. robots.txt bloque toutes les images du site.**
- Preuve : toutes les images sont servies depuis `/api/media/file/…`, et `robots.txt` contient `Disallow: /api/` (`app/robots.ts:12`).
- Impact : Googlebot ne peut charger aucune image. Rien n'apparaît dans Google Images, et la page rendue par Google n'a pas de visuels.
- Correction : ajouter `"/api/media/file/"` dans `allow`. Pour Google, la règle la plus longue l'emporte.

**2. Aucune donnée structurée (JSON-LD).**
- Preuve : les 8 pages publiques (FR et EN) n'ont aucun `<script type="application/ld+json">`. Le seul JSON-LD du dépôt concerne les cartes internes (`app/(cards)/cartes-internes/[slug]/page.tsx:25`).
- Impact : Google n'a pas de nom de site officiel (WebSite), pas d'entité de marque (Organization) et pas de fil d'Ariane.
- Correction : un `@graph` Organization + WebSite dans `app/(site)/layout.jsx`, plus BreadcrumbList et ImageGallery sur `/creations`. Le détail est dans le plan d'action.
- À ne pas utiliser : FAQPage (réservé aux sites gouvernementaux ou de santé) et JewelryStore/LocalBusiness (pas d'adresse physique).

**3. Pas d'image de partage (og:image) ni d'og:url.**
- Preuve : `openGraph` dans `app/(site)/layout.jsx:15` n'a ni `images` ni `url`, et `twitter:card` vaut `summary`.
- Impact : un lien partagé sur WhatsApp, iMessage, LinkedIn ou en message Instagram s'affiche sans image. C'est particulièrement dommage pour un site de bijoux.

**4. Favicon provisoire et incomplet.**
- Preuve : `app/icon.svg` est un « s » en Georgia (texte, non vectorisé), couleurs `#c5ab7b` sur `#0c0c0b`. C'est un reste de l'ancien projet « sur-mesure ».
- Fichiers absents (404) : `/favicon.ico`, `apple-icon.png`, le manifest.
- Impact : Google affiche le favicon dans les résultats. Il veut une image carrée, multiple de 48 px, à une URL stable ; beaucoup d'outils demandent `/favicon.ico` en premier.

**5. Site non vérifié dans la Search Console.**
- Preuve : pas de meta `google-site-verification`, et la zone DNS ne contient que le SPF et les entrées OVH.

**6. `/creations` absent du sitemap.**
- Preuve : le sitemap ne liste que `/` et `/en` (`app/sitemap.ts:33`).

### ⚠️ À corriger

**7. Redirections temporaires en deux étapes.**
- `http://themiddleman21.com` → 307 → `https://themiddleman21.com` → 307 → `https://www…`.
- Elles viennent du proxy de Coolify (Traefik), pas du code. Google préfère une seule redirection permanente (301 ou 308).

**8. Aucun en-tête de sécurité.**
- Il manque HSTS, `X-Content-Type-Options`, `Referrer-Policy` et `X-Frame-Options`.

**9. Couleur de thème.**
- `themeColor` vaut `#0c0c0b`, alors que la marque est en `#090807` (DESIGN.md).

**10. Descriptions dupliquées.**
- `/creations` (`creations/page.jsx:12`) et les pages légales (`legal-page.jsx:9`) reprennent la description de l'accueil.

**11. Images sans dimensions.**
- 9 balises `<img>` sur 21 n'ont ni `width` ni `height` (exemple : `app/(site)/page.jsx:68`), ce qui peut décaler la mise en page au chargement.
- 5 ont un `alt=""` ; c'est correct seulement si elles sont décoratives.

**12. Page 404 par défaut de Next.**
- Le statut 404 est correct, mais la page n'a pas la mise en page du site ni de liens de retour. Il n'y a pas de `app/(site)/not-found.jsx`.

**13. IndexNow incomplet.**
- La plateforme envoie `keyLocation: <site>/<clé>.txt`, mais aucun fichier de clé n'est servi.
- À ajouter si `INDEXNOW_KEY` est renseignée.

**14. Pas de llms.txt.**
- Optionnel, mais utile aux moteurs de recherche IA.

**15. x-default absent du sitemap.**
- Il est présent dans le `<head>`, mais pas dans le sitemap. À ajouter par cohérence.

### ✅ Conforme
- Les 8 pages publiques répondent en 200, avec un seul H1, le bon `<html lang>` et un `<title>` par langue.
- Les canoniques sont absolues, en https et www, une par langue.
- Le hreflang est réciproque (fr, en, x-default).
- Les métadonnées sont dans le HTML rendu côté serveur, pas en streaming (`next.config.mjs:15`).
- `/admin` est en `noindex, nofollow` et interdit dans robots.txt. `/api/` et `/cartes-internes/` sont interdits.
- Les pages légales sont en `noindex` tant qu'elles sont marquées « provisoires », et absentes du sitemap ; elles s'y ajouteront automatiquement ensuite.
- Les URL inconnues renvoient un vrai 404. Les barres finales sont normalisées (308).
- Le certificat Let's Encrypt est valide, sans contenu mixte.
- Le hero est en `fetchPriority="high"`, les autres images en lazy-loading.

## Limites de l'audit
- PageSpeed / Core Web Vitals : l'API Google a refusé les requêtes (limite de débit). Ce n'est pas un problème du site. À relancer plus tard ou via la Search Console.
- Le Rich Results Test de Google n'a pas pu être lancé, puisqu'il n'y a pas encore de JSON-LD à tester.
- Les pages de cartes de visite (métadonnées fournies par la plateforme Barga) n'ont pas été auditées.
