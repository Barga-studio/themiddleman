# Plan d'action SEO — www.themiddleman21.com

Les tâches sont classées par impact, en séparant ce qui se fait dans le code, dans Coolify ou chez OVH, et ce qui attend le logo final.

## 1. Dans le code, tout de suite

1. **robots.txt** (`app/robots.ts`) : passer à `allow: ["/", "/api/media/file/"]` pour que Google puisse charger les images.
2. **Sitemap** (`app/sitemap.ts`) :
   - ajouter `...bilingual("/creations", …)` ;
   - ajouter `"x-default"` dans les alternates.
3. **JSON-LD** (`app/(site)/json-ld.jsx`, un petit composant serveur qui échappe `<`, comme le recommande le guide Next) :
   - dans `layout.jsx`, sur toutes les pages : `Organization` avec `name`, `url`, `description` traduite, `sameAs` (Instagram de `SiteSettings`) et `contactPoint` (WhatsApp). Le `logo` viendra avec le logo final ;
   - sur l'accueil seulement (`/` et `/en`) : `WebSite` avec `name`, `alternateName`, `url` et `inLanguage` ;
   - dans `creations/page.jsx` : `BreadcrumbList` (Accueil › Créations) et `ImageGallery` avec les images de la galerie ;
   - toutes les URL sont construites avec `siteOrigin()`, et rien n'est émis en mode aperçu.
4. **Open Graph** (`layout.jsx`, `generateMetadata`) :
   - ajouter `openGraph.url`, `siteName` et `twitter.card: "summary_large_image"` ;
   - en attendant le logo, prendre comme image de partage une photo existante, recadrée en 1200×630.
5. **Descriptions** : ajouter une `description` propre à `/creations` et aux pages légales.
6. **Couleur de thème** : passer `themeColor` à `#090807`.
7. **En-têtes de sécurité** (`next.config.mjs`, `headers()`) :
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains` ;
   - `X-Content-Type-Options: nosniff` ;
   - `Referrer-Policy: strict-origin-when-cross-origin` ;
   - `X-Frame-Options: SAMEORIGIN`, sauf sur `/admin` si l'aperçu en direct en a besoin.
8. **Page 404** : ajouter `app/(site)/not-found.jsx`, avec la mise en page du site et un lien vers l'accueil.
9. **Images** : donner `width` et `height` aux 9 images qui n'en ont pas, et vérifier les 5 `alt=""`.
10. **Optionnel** :
    - `public/llms.txt` (nom, description, pages clés) ;
    - fichier de clé IndexNow `public/<clé>.txt`, si `INDEXNOW_KEY` est utilisée.

## 2. Chez OVH et dans la Search Console (toi)

1. Dans la Search Console, créer une **propriété de domaine** `themiddleman21.com`.
2. Copier l'enregistrement `TXT google-site-verification=…` que Google fournit dans la **zone DNS OVH** (sous-domaine vide), puis cliquer sur « Vérifier ».
3. Soumettre `https://www.themiddleman21.com/sitemap.xml`. À faire après le déploiement du point 1.2, pour que `/creations` y figure.
4. Optionnel, pour brancher les modules SEO de la plateforme Barga dans Coolify :
   - `GOOGLE_SEARCH_CONSOLE_PROPERTY=sc-domain:themiddleman21.com` ;
   - `GOOGLE_SERVICE_ACCOUNT_JSON` (compte de service ajouté en « Accès total » sur la propriété) ;
   - Bing Webmaster (import depuis la Search Console, puis `BING_WEBMASTER_API_KEY`) ;
   - `INDEXNOW_KEY`.

## 3. Dans Coolify (toi)

- Passer les redirections en permanentes (301/308), idéalement en une seule étape vers `https://www.themiddleman21.com`.
- Si l'interface ne le permet pas, la redirection peut être faite dans `proxy.ts`.

## 4. Quand le logo sera final

| Fichier | Taille | Rôle |
| --- | --- | --- |
| `app/favicon.ico` | 16, 32 et 48 dans le même fichier | Favicon racine |
| `app/icon.svg` | vectoriel, tracés sans police | Remplace le « s » provisoire |
| `app/icon.png` | 192×192 | Favicon pour Google (multiple de 48) |
| `app/apple-icon.png` | 180×180, fond `#090807` opaque | Écran d'accueil iOS |
| `app/manifest.ts` + `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | 192 / 512 | Manifest web |
| `public/logo-512.png` | 512×512 | `logo` de l'Organization (JSON-LD) |
| `app/(site)/opengraph-image.jpg` + `.alt.txt` (et `en/`) | 1200×630 | Image de partage définitive |

Next génère seul les balises `<link>` à partir de ces fichiers : il n'y a rien à ajouter dans le layout.

## À confirmer avant le JSON-LD
- Le numéro WhatsApp peut-il apparaître comme `telephone` public ? Il est déjà visible sur le site, via le lien `wa.me`.
- Quel `alternateName` choisir : « The Middleman 21 », « themiddleman » ?
