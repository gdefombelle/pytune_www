# TACHE-CODEX-WWW-01 · Mettre en ligne les pages Indy et Pro en photos

`www.pytune.com` · 1er janvier 2027 · rédigée par Claude, pour Codex · point de départ : `fd40de1`

Les pages des propriétaires et des professionnels deviennent deux pages en photos, en français et en anglais. Gabriel a validé les deux ouvertures et la direction des pages.

## Aller jusqu'au bout

Demande de Gabriel : **enchaîner les quatre étapes sans s'arrêter, mise en ligne comprise.** Claude relit après. C'est une exception, pour cette tâche, à toute règle d'attente avant de modifier, pousser ou déployer.

- Un doute sans danger : prendre la solution la plus simple, la noter dans le rapport, continuer.
- S'arrêter si un contrôle de l'étape 3 échoue encore après correction. Ne rien mettre en ligne et dire ce qui bloque.
- La mise en ligne couvre **`www` seulement**. Ne toucher ni à Studio, ni à Pocket, ni au serveur.

## Ce qui est fourni

| Quoi | Où |
|---|---|
| Les quatre pages : textes exacts, ordre, mise en page | `docs/photo/reference/{indy,pro}-{fr,en}.html` |
| Leur rendu attendu, à 1 440 et 390 px | mêmes noms, `-1440.jpg` et `-390.jpg` |
| Images prêtes, en plusieurs largeurs | `static/assets/photo/<nom>-{640,1024,1600,2048}.webp` |

Le nombre à la fin de chaque image est sa largeur réelle en pixels. Toutes les largeurs n'existent pas pour toutes. Un nom avec `-en` est l'image de la page anglaise ; sans version `-en`, l'image sert aux deux langues.

Ces références sont des maquettes, pas du code à recopier : construire des composants Svelte propres.

## Règles

- Lire `CLAUDE.md`. Un commit par étape, `git add <fichiers>`, jamais `git add -A`.
- **Reprendre les textes au mot près**, mentions « Disponible », « En essai » et « Bientôt » comprises. Aucun prix, aucune promesse ajoutée.
- Tous les textes passent par `src/lib/i18n/locales/fr.json` et `en.json`, descriptions d'images comprises. Nouvelles clés : `photo.indy.*`, `photo.pro.*`, `photo.common.*`. Rien d'autre ne change dans les langues.
- Les anciennes clés `for.piano_owners.*` et `pro.*` restent. Lister dans le rapport celles qui ne servent plus.
- Aucune dépendance, aucune police ni ressource chargée depuis un autre site.
- Ne pas changer l'accueil, les formules, les prix ni les autres pages.

## Étape 1 · Les deux pages

| Page | Adresse, inchangée | Référence |
|---|---|---|
| Indy | `/for/piano-owners` | `indy-*` |
| Pro | `/for/technicians-workshops` | `pro-*` |

Le nouveau contenu **remplace** l'ancien. Les redirections existantes vers ces deux adresses continuent de marcher.

**Liens**

| Bouton | Destination |
|---|---|
| Commencer avec mon piano (deux fois) | `appHref('/get-started')` |
| Créer un compte Pro (deux fois) | `appHref('/professionals/register')` |
| Ouvrir Pocket | `pocketOrigin` |

**Mise en page**
- Garder la barre et le pied de page du site. L'en-tête et le logo en texte des références ne sont là que pour la maquette.
- La phrase sur les images, en bas des références, est **à garder** sur les deux pages, lisible, juste au-dessus du pied de page : « Images d'illustration, la plupart créées avec une IA. Écrans adaptés de PyTune. »
- Un seul `h1` par page : celui de l'ouverture. La barre affiche aujourd'hui le titre de la page dans un `h1` ; sur ces deux pages, ne pas l'afficher.
- Images : `srcset` et `sizes` justes, `width` et `height` pour éviter les sauts. Celle de l'ouverture est chargée en priorité, les autres en différé.
- Contrastes lisibles sur les photos, liens et boutons d'au moins 44 px, utilisables au clavier.

**Titres et descriptions pour les moteurs**, clés `seo.for-piano-owners` et `seo.for-technicians-workshops` : garder les titres. Remplacer la description de la page Pro, qui annonce au présent des demandes de clients encore à venir :
- FR : « Mesurez un piano, gardez la mémoire de chaque instrument et montrez votre travail à vos clients. »
- EN : « Measure a piano, keep a record of every instrument and show your clients the work you do. »

Ce commit contient aussi `docs/photo/` et `static/assets/photo/`. Ne pas garder d'image qui ne sert à rien.

Commit : `feat(www): pages Indy et Pro en photos`

## Étape 2 · Y accéder

Dans la barre, sur ordinateur et dans le menu du téléphone, ajouter avant « Formules » :

| Français | Anglais | Adresse |
|---|---|---|
| Indy | Indy | `/for/piano-owners` |
| Pro | Pro | `/for/technicians-workshops` |
| Formation | Training | `/for/schools` |

La page Formation actuelle ne change pas. Garder le lien vers Studio. À toutes les largeurs de 320 à 1 440 px, les liens ne passent ni sous le titre central ni sur deux lignes : si la place manque, passer au menu plus tôt.

Commit : `feat(www): accès Indy, Pro et Formation dans la barre`

## Étape 3 · Contrôles avant la mise en ligne

- [ ] `npm run check` : 0 erreur, 0 avertissement. `npm run build` réussi.
- [ ] Les deux pages dans les deux langues, à 320, 390, 820, 1 180 et 1 440 px : aucun débordement, aucune image manquante, aucun texte coupé. Comparer aux rendus fournis.
- [ ] Comparaison automatique : chaque texte des références se retrouve dans la page, et la page n'a pas d'autre texte que la barre et le pied de page.
- [ ] Aucun « € », aucune clé de traduction affichée, aucune erreur dans la console, aucun appel à un autre site.
- [ ] Changement de langue, adresse canonique, `hreflang` et plan du site inchangés. Anciennes redirections vérifiées.
- [ ] Tous les liens de la barre et des boutons mènent à une page qui répond.
- [ ] Poids de chaque page à 390 px avec un écran ×2, images comprises, après défilement complet : 1,5 Mo au plus.
- [ ] Les autres pages sont identiques, hors la barre : comparer l'accueil, les formules et `/for/schools`.
- [ ] `git status` propre, puis `cd ~/Documents/PYTUNE-PLATFORM && ./deploy.sh www --dry-run` : bonne révision, seule cible `www`.

## Étape 4 · Mettre en ligne

1. Noter la version en ligne : `https://www.pytune.com/_app/version.json`.
2. `./deploy.sh www`. Une seule cible, jamais `all`, `--changed` ni `--committed-only`. Le lanceur essaie l'image avant de basculer.
3. Le serveur demande le mot de passe sudo. **Gabriel le tape lui-même** dans le terminal. Ne jamais le demander dans la conversation, le lire ni l'écrire. Si le terminal ne permet pas d'attendre sa saisie, s'arrêter là et donner la commande exacte à lancer.
4. Contrôler en ligne : version changée, accueil, les deux pages en français et en anglais, images comprises, formules, une redirection.
5. En cas d'échec : `./deploy.sh www --rollback`, contrôler, et l'écrire.
6. `docs/photo/RAPPORT-CODEX-WWW-01.md`, une page : ce qui est en ligne, contrôles et résultats, écarts, clés devenues inutiles. Commit `docs(www): rapport WWW-01`, puis `git push origin main` dans ce dépôt seulement. Jamais de `--force`.

## Hors de cette tâche

Prix et formules, garantie de remboursement, nouvelle page Formation, page d'accueil, photos de la visite et du carnet d'entretien.
