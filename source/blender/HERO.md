# Hero 93 — reconstruction Blender

Référence visuelle : `assets/necklace-cutout.png`. Il s’agit d’une reconstruction artistique de l’image de campagne, pas d’un relevé technique du bijou original.

L’aperçu reste accessible avec `?hero=blender`. La version image approuvée reste le défaut.

## Construction

`build_hero_v2.py` produit `themiddleman21-93-hero-v2.blend` dans une nouvelle scène. La version précédente `themiddleman21-93.blend` n’est pas modifiée.

La passe dorée comprend :
- des maillons ovales fermés individuels, entrelacés avec une rotation progressive autour de l’axe de la chaîne et une déformation torsadée de chaque anneau, avec côtés en or poli et pavage sur la face supérieure ;
- une courbe en U plus large et des sections de chaîne plus épaisses ;
- des griffes dorées, un pavage de tailles variables et des accents princess en montures d’or ;
- une bélière articulée plus large et plus longue ;
- un fond microserti procédural pour les interstices entre les pierres modélisées ;
- un éclairage de studio à sources rectangulaires fines et des matériaux réglés pour un rendu miel/champagne.

Les pierres emploient une approximation de réflexion pour cette caméra fixe. Leur rendu n’est pas une simulation optique spectrale du diamant. La correspondance avec la référence reste visuelle : maillons, facettes et dessins de sertissage ne sont pas identiques.

## Rendu

Depuis la racine du dépôt :

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background --python source/blender/build_hero_v2.py --python source/blender/render_hero_sequence.py
```

Pour calculer les images dans un dossier de travail avant remplacement de la séquence du site, définir `HERO_RENDER_DIR`.

32 WebP RGBA, 896 × 1344, Cycles 96 échantillons, qualité WebP 93. Le rendu reste transparent : le fond du site est conservé. Les poses couvrent les images 1 à 40 de Blender. Au scroll descendant, le volet avant de la bélière pivote et le 93 descend ; le scroll montant inverse la séquence. Le mode mouvement réduit conserve la pose fermée.

## Boucles resserrées — 3 novembre 2026

La photo fournie sert de référence au **motif des boucles uniquement** : le tracé en U reste celui de la version approuvée. `reshape_chain_reference.py` ouvre une copie de la V2 et remplace seulement les maillons, leur pavage et leurs griffes avec les mêmes matériaux. Le pas passe de 0,19 à 0,145 ; les anneaux sont plus compacts et imbriqués. Le 93, la bélière, leurs pierres, leurs animations, la caméra et les lumières ne sont pas reconstruits.

Source : `themiddleman21-93-hero-reference.blend`. Pour reproduire :

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background source/blender/themiddleman21-93-hero-v2.blend --python source/blender/reshape_chain_reference.py
/Applications/Blender.app/Contents/MacOS/Blender --background source/blender/themiddleman21-93-hero-reference.blend --python source/blender/render_hero_sequence.py
```

La comparaison des géométries hors chaîne, des matériaux, de la caméra, des lumières et des transformations animées sur les 40 poses a confirmé leur conservation. L’image de campagne par défaut reste inchangée.

## Modèle de boucles validé
Le modèle `themiddleman21-93-chain-study.blend`, reconstruit par `build_chain_study.py`, et le rendu `previews/approved-chain.png` ont été validés le 3 novembre. Maillons aplatis diagonaux, vrillés individuellement, espacés de 0,265. Ce modèle remplace l’étude de boucles compactes. Le tracé, le pendentif et les matériaux sont conservés.

## Entrée : construction du collier
`render_assembly.py` charge le modèle de boucles validé et sépare le pavage par maillon sans changer la géométrie. Les maillons gauche/droite se construisent simultanément du haut vers le centre, puis la bélière et le 93 apparaissent. La scène dédiée est `themiddleman21-93-assembly.blend` ; 50 poses WebP transparentes sont interpolées dans `hero-assembly.js` sur 1,65 seconde. Le modèle de référence reste distinct de cette scène animée.

L’entrée n’est jouée que dans l’aperçu `?hero=blender`, en haut de page et sans préférence de mouvement réduit. Une interaction de scroll termine immédiatement la construction pour laisser place à la séquence existante. Échec ou chargement lent : repli sur le collier complet. Les images décodées de l’entrée sont libérées après lecture. La version photographique par défaut reste disponible.

### Variante magnétique — 4 novembre 2026
Les maillons arrivent des deux côtés avec un décalage latéral et une rotation qui s’amortissent. Les étapes se chevauchent : chaîne, bélière, puis pendentif avec une petite remontée amortie. Les textes commencent à 1,2 seconde. La pose finale, les matériaux et le modèle approuvé sont conservés.

## V3 — reconstruction depuis le vrai bijou (2 décembre 2026)
Repart de zéro à partir des photos du bijou réel : métal blanc (argent rhodié), pas d'or. `build_93_v3.py` crée `themiddleman21-93-v3.blend` et les rendus `previews/v3-{front,threequarter,macro,chain}.png`. Les versions précédentes ne sont pas modifiées.

- Chiffres bloc relevés sur les photos : coins chanfreinés, contre-forme carrée du 9, fentes ouvertes à gauche, barre médiane du 3 en retrait, encoches en V entre les chiffres.
- Face en damier sur deux niveaux, entièrement pavée (réseau hexagonal puis comblement), chanfrein et flancs pavés, grains de sertissage.
- 15 pierres fantaisie serties clos (poires, marquises, princesses, baguettes, cerfs-volants), placées d'après les photos.
- Bélière boîte pavée avec anneau de liaison dans l'encoche ; chaîne cubaine glacée dont le pavé est posé uniquement sur la surface visible des mailles (lancer de rayons).

Non modélisés : le fermoir à lettres (invisible de face) et la dispersion des diamants (absente du BSDF Verre de Blender 5.2).

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P source/blender/build_93_v3.py
```
`V3_QUICK=1` pour un aperçu, `V3_VIEWS=front,macro` pour choisir les vues. Environ 1 min 30 pour les quatre vues sur M4 Max.

### Retouche joaillerie — étude du 9 (2 décembre 2026)
Le premier rendu faisait « circuit imprimé » : métal noir, rainures sombres, sertis épais. Corrections :
- **Studio** : tente blanche reflétée par le métal (fond caméra toujours sombre), drapeaux noirs entre les boîtes à lumière, trou d'objectif au zénith pour le cœur sombre des pierres vues de face.
- **Sièges percés** : le métal est transparent pour les rayons qui ont traversé une pierre. La culasse enfoncée ne montre plus le métal à travers la table.
- **Coussins** : carreaux arrondis (`TILE_R`), pavé posé sur le bombé par lancer de rayons.
- **Pavé** : pierres de 0,022 (`V3_D`) en réseau serré orienté différemment sur chaque coussin, interstices comblés par deux tailles plus petites, un grain par triangle de Delaunay. Rangées du chanfrein et trois rangées par flanc à 0,026 (`ROW_D`).
- **Pierres fantaisie** : serti clos fin ; posées sur un coussin si elles y tiennent entières, sinon dans un logement creusé dans les coussins.

- **Chaîne** : pavé des mailles resserré (pierres de 0,027 puis deux tailles de comblement, contrôle d'écart en 3D), la maille est entièrement glacée.

`V3_STUDY=1 V3_VIEWS=nine,nine_front` ne construit et ne rend que le 9 (environ 30 s), dans `V3_PREVIEW_DIR` avec `etude-9.blend`. Appliqué ensuite au 3, à la bélière et à la chaîne ; le `.blend` V3, le croquis, l'assemblage et le visuel du hero ont été recalculés.

## Écran d'entrée « Du croquis au bijou » (2 décembre 2026)
`intro_93_v3.py` part de `themiddleman21-93-v3.blend` et utilise une seule caméra, celle du visuel d'accueil (2:3). Il produit :
- `app/(site)/intro-sketch.json` : le croquis, avec les contours projetés depuis le modèle, dessinés comme à la plume, à la règle et au compas (droites qui se croisent aux coins, cercle de construction au compas, courbes lissées pour les pierres et la chaîne, hachures du chanfrein côté ombre) et minutés par groupe sur 1,65 s ;
- `public/assets/hero-intro/000-055.webp` : l'assemblage éclaté (768×1728, transparent). Les maillons arrivent en nuée, puis le 9, le 3 et la bélière ; la caméra passe du 3/4 à la vue de face à l'image 30 ; une ligne de lumière sertit ensuite les pierres de haut en bas, en pénombre jusqu'à son passage ;
- `public/assets/hero-93-v3.webp` : le visuel final d'accueil (1024×1536), identique au bas 2:3 de la dernière image.

Croquis et assemblage ont un cadre 4:9 : même objectif, décentré vers le haut, le bas 2:3 reste au pixel près celui du hero. Au-dessus, la chaîne se referme (3 décembre 2026) : les mailles sous y = 3,4 ne bougent pas, les suivantes suivent un arc de cercle tangent aux deux brins, au même pas, avec un nombre entier de mailles (51). Ce prolongement n'existe que dans l'intro ; le `.blend` V3 et le visuel du hero gardent les brins droits. La ligne de lumière part du sommet de la boucle, à la même vitesse. Il est à déposer comme image du hero dans le CMS, sinon le bijou atterrit sur l'ancienne image.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b source/blender/themiddleman21-93-v3.blend -P source/blender/intro_93_v3.py
```
`INTRO_STEP=sketch|frames|still`. Environ 7 min 30 pour l'ensemble sur M4 Max. `animate_93_v3.py` garde les deux propositions vidéo d'origine (sertissage, dessin).
