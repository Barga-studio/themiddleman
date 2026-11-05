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
