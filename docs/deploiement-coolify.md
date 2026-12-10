# Déploiement sur Coolify

Une seule application : site public, admin, API et tâches programmées des modules, dans un conteneur construit par Coolify à partir du `Dockerfile` du dépôt. Chaque fusion dans `main` redéploie le site, et les migrations s'appliquent au démarrage.

## 1. Ressources

1. **Base PostgreSQL 17** (ressource Coolify). Noter son adresse interne pour `DATABASE_URL`. Activer les sauvegardes planifiées.
2. **Application** depuis GitHub, avec l'application GitHub de Coolify :
   - dépôt `Barga-studio/themiddleman`, branche `main`, déploiement automatique à chaque push ;
   - méthode de build : **Dockerfile** (à la racine) ;
   - port exposé : **3000** ;
   - contrôle de santé : chemin **`/api/barga/health`** ;
   - **une seule instance** : les tâches programmées tournent dans le serveur (`instrumentation.ts`), deux instances les lanceraient en double.
3. **Stockage persistant** de l'application : un volume monté sur **`/app/media`** (images envoyées dans l'admin). À sauvegarder avec la base.
4. **Domaine** en HTTPS (Coolify s'occupe du certificat). La plateforme refuse une adresse publique en `http://` en production. Domaine `themiddleman21.com`, chez OVH : enregistrements A de `@` et `www` vers l'IP du serveur Coolify ; dans Coolify, Domains `https://www.themiddleman21.com,https://themiddleman21.com` avec « Direction » sur « Redirect to www ».

## 2. Variables

Toutes les valeurs secrètes passent par Coolify, jamais par le dépôt (il est public). Les PEM (Wallet) se saisissent sur une ligne, retours à la ligne écrits `\n`, sans guillemets, avec **« Is Literal »** coché.

### Build (case « Build Variable »)

| Variable | Valeur |
| --- | --- |
| `BARGA_PACKAGES_TOKEN` | Jeton GitHub en lecture des paquets (`read:packages`), le même que pour les autres sites Barga. Sert seulement à l'installation ; il n'est pas dans l'image finale. |

### Exécution, obligatoires

| Variable | Valeur |
| --- | --- |
| `DATABASE_URL` | Adresse interne de la base Coolify (`postgres://…`). |
| `PAYLOAD_SECRET` | Chaîne aléatoire d'au moins 32 caractères (ex. `openssl rand -hex 32`). Ne plus la changer ensuite (sessions, liens signés). |
| `SERVER_URL` | Adresse publique du site : `https://www.themiddleman21.com`. |
| `BARGA_SITE_URL` | Même adresse. |
| `BARGA_INTERNAL_URL` | `http://127.0.0.1:3000` (le site lit l'API des cartes sans repasser par Internet). |
| `BARGA_SITE_ID` | `themiddleman` |
| `BARGA_SITE_NAME` | `themiddleman21` |
| `BARGA_RESCUE_EMAILS` | Adresse du compte de secours (créé au premier démarrage, base vide). |
| `BARGA_RESCUE_PASSWORD` | Son mot de passe (gestionnaire de mots de passe). Le changer ici ensuite ne change pas le compte. |

### Exécution, selon les modules

| Module | Variables |
| --- | --- |
| Barga AI et IA du SEO | `OPENROUTER_API_KEY` (budget dans l'admin). |
| E-mails (reçus de consentement des cartes, alertes) | `RESEND_API_KEY`, `BARGA_EMAIL_FROM`. |
| Données SEO | `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD` (budget dans l'admin). |
| Search Console, Bing | `GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_SEARCH_CONSOLE_PROPERTY`, `BING_WEBMASTER_API_KEY`. |
| Réseaux sociaux (Postiz) | `POSTIZ_URL`, `POSTIZ_PUBLIC_URL`, `POSTIZ_API_KEY`, `BARGA_SOCIAL_NETWORKS=instagram`. |
| Barga AI sur Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `TELEGRAM_BOT_USERNAME`. |
| Apple Wallet (cartes) | `BARGA_CARDS_WALLET_PASS_TYPE_ID`, `BARGA_CARDS_WALLET_TEAM_ID`, `BARGA_CARDS_WALLET_CERTIFICATE`, `BARGA_CARDS_WALLET_KEY`, `BARGA_CARDS_WALLET_KEY_PASSPHRASE`, `BARGA_CARDS_WALLET_WWDR` (« Is Literal »). |
| Google Wallet (cartes) | `BARGA_CARDS_GOOGLE_WALLET_ISSUER_ID`, `BARGA_CARDS_GOOGLE_WALLET_SERVICE_ACCOUNT`. |
| Rapport d'état vers Barga | `BARGA_STATUS_REPORT_URL`, `BARGA_STATUS_REPORT_TOKEN`. |
| Couleur de l'admin | `BARGA_ADMIN_ACCENT`, `BARGA_ADMIN_ACCENT_DARK`. |

Sans ces variables, le module concerné le signale dans l'admin ; le reste du site fonctionne.

## 3. Premier déploiement

1. Créer la base, l'application, le volume et les variables ci-dessus, puis déployer.
2. Au premier démarrage, les migrations créent le schéma et recopient le contenu du site (textes, photos dans `/app/media`, pages légales provisoires), puis le compte de secours est créé.
3. Se connecter sur `/admin`, saisir le numéro WhatsApp dans « Réglages du site », et compléter les pages légales (décocher « Contenu provisoire »).

## 4. Mises à jour de la plateforme

Renovate ouvre la PR, le workflow « Mise à jour de la plateforme » la complète, la CI la vérifie : on fusionne, et Coolify redéploie. Voir le README.
