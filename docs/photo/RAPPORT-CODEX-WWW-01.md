# WWW‑01 · Pages Indy et Pro en photos

**En ligne le 1er janvier 2027** sur `www` uniquement, révision `311165237`. Le lanceur a validé le déploiement `pt-20270101-104900-e137a4`. La version est passée de `1798712136827` à `1798800558884`. Aucun retour arrière. Studio et Pocket sont inchangés.

| Page | Français | Anglais |
|---|---:|---:|
| Indy | [511 ko](https://www.pytune.com/fr/for/piano-owners) | [510 ko](https://www.pytune.com/en/for/piano-owners) |
| Pro | [479 ko](https://www.pytune.com/fr/for/technicians-workshops) | [478 ko](https://www.pytune.com/en/for/technicians-workshops) |

Poids transféré en production à 390 px ×2 dans Chromium, cache vide, après défilement complet, images comprises. Limite de 1,5 Mo respectée.

## Contrôles

- `npm run check` donne 0 erreur et 0 avertissement. `npm run build` réussit. Dépôt propre et simulation sur la seule cible `www` avant mise en ligne.
- Le [contrôle automatique](controle-www-01.mjs) retrouve exactement les textes des quatre références, les descriptions d’images et la mention sur l’IA. Un seul H1 par page. Titres conservés, description Pro corrigée. Adresses canoniques, hreflang, plan du site et trois anciennes redirections vérifiés dans les deux langues.
- 20 rendus locaux à 320, 390, 820, 1 180 et 1 440 px. Comparaison avec les huit maquettes JPG. Aucun débordement, texte coupé, prix, clé visible, appel externe ou erreur de console. Navigation au clavier et changement de langue vérifiés. Contrôle de la barre de 320 à 1 440 px par pas de 1 px sur une page photo et une page à titre long, dans les deux langues.
- Accueil, formules et Formation identiques pixel par pixel hors barre avant et après, à 390 et 1 440 px en français et anglais.
- En ligne, les 15 destinations de navigation et d’action répondent en HTTP 200. Rendus revus à 390 et 1 440 px. Les 62 WebP et le plan du site correspondent octet par octet aux fichiers locaux.

## Écarts et anciennes clés

La barre et le pied du site remplacent ceux des maquettes. Le menu apparaît jusqu’à 740 px sur les pages photo et 1 239 px avec titre central. Le chargement différé de Google Analytics est écarté sur les deux pages photo pour éviter tout appel externe. Les essais de rendu ont utilisé Chromium, sans téléphone physique.

Clés conservées dans les deux langues. Les groupes ci-dessous incluent tous leurs descendants.

- Sous `for.piano_owners`, les clés nouvellement inutilisées sont `hero.{badge,care,cta_primary,free,how,measure}`, `logo`, `help.*` et `tools.{title,identifyTitle,identifyText,identifyAction,diagnosis,diagnosisTitle,diagnosisText,diagnosisAction}`. La page À propos utilise toujours `tools.identify`. Les autres anciennes clés Indy étaient déjà inutilisées.
- Sous `pro`, les 106 clés de `hero.*`, `strip.*`, `craft.*`, `how.*`, `lead.*`, `value.*`, `ai.*`, `livesync.*`, `cross_link`, `field`, `exchange.*`, `privacy.*`, `workspace.*`, `tools.*` et `closing.*` ne sont plus utilisées.
- La barre réutilise `navbar.pricing` dans le menu mobile. L’ancienne clé `navbar.mobilePricing` est conservée.
