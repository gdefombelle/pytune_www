# PyTune — Point de reprise pour Claude

19 décembre 2026 · État après le déploiement de Studio et du nouveau client Google

**Studio est en ligne sur [studio.pytune.com](https://studio.pytune.com).** Le service OAuth utilise bien le nouveau client Google. Les tests publics ont vérifié le départ vers Google et le retour après annulation. La connexion réelle et la conservation des données du compte restent à valider.

## 1. Ménage du dépôt applicatif

- Travail sur `main` dans `~/Documents/web/pytune.com`. Le dossier garde son nom. Les six commits ont été intégrés localement, sans push. La branche locale a six commits d’avance sur `origin/main`.
- `3b77d30` enregistre l’état de Gabriel avant intervention. Pour relire le ménage seul, utiliser `git diff 3b77d30..4148426` dans ce dépôt.
- `5f512ab` supprime les 22 dossiers de routes demandés. `c48d1b0` répare les liens, y compris les trois redirections supplémentaires approuvées vers `/pro-access` dans `identifications/[sessionId]`, `operations` et `pro`.
- `12c2f34` retire 77 fichiers orphelins. `d22cfaf` retire `essentia.js` du front et sa dépendance transitive `node-wav`. `4148426` contient le rapport dans `docs/menage/RAPPORT-CODEX-01.md`.
- Les six builds ont réussi. Le contrôle Svelte reste en échec, passant de 690 erreurs et 195 avertissements à 413 erreurs et 139 avertissements. Aucun fichier restauré. Les neuf fichiers signalés à la seconde passe sont protégés et ont été conservés.
- LiveSync est inchangé. Les routes `/studio-schools`, `/studio-community` et `/cognitive` sont conservées.

## 2. Séparation de la vitrine et de Studio

| Adresse | Comportement en production |
|---|---|
| `pytune.com/` et pages publiques | Redirection HTTP 307 vers `www.pytune.com`, chemin et paramètres conservés |
| `www.pytune.com` | Vitrine et tarifs, conteneur `pytune_www`, version `1797687650499` |
| `studio.pytune.com` | Application, conteneur `pytune_web`, version `1797689126656` |
| Anciens liens applicatifs du domaine nu | Redirection vers Studio, notamment connexion, inscription, partage et abonnement |
| `studio.pytune.com/plans` | Redirection vers `www.pytune.com/plans` |

- Nginx utilise trois hôtes HTTPS distincts. Le certificat couvre les trois noms. Le doublon sur www a été supprimé. La règle `/sw.js` du domaine nu prévoit le retrait de l’ancien service worker.
- Le bouton Studio de la vitrine ouvre la racine de l’application, qui choisit l’espace selon le type de compte. Mise à jour des origines, de la PWA et des URL des annonces. En développement, www utilise le port 5173 et Studio le port 5174.
- Les sept API ont été redémarrées après ajout de Studio à `ALLOWED_CORS_ORIGINS` dans PostgreSQL. FastAPI traite désormais les prévols CORS de l’AI Router.
- Les images de Studio et d’OAuth portent le tag `google-1797689126656`. Les anciens conteneurs sont conservés. Le dernier déploiement a laissé la vitrine et le fichier de configuration Nginx inchangés.

## 3. Connexion Google en production

- Gabriel a créé `Web client 2` dans le projet Google Cloud `pytune`, avec une audience **External** et le statut **In production**. La nouvelle paire de paramètres `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET` a été installée dans `configurations`. Conserver le JSON hors Git.
- L’URI de rappel reste `https://oauth.pytune.com/oauth/google/callback`. Le backend renvoie ensuite vers `https://studio.pytune.com/login`. Studio vérifie la session auprès de `/oauth/users/me` au lieu de l’ancien `/api/me` qui renvoyait 404.
- La transaction Google utilise Redis, un état à usage unique lié au navigateur, un nonce et PKCE S256. La session web passe par des cookies HttpOnly. Les destinations et les offres autorisées sont conservées. Les jetons et l’adresse courriel sont absents de l’URL de retour.
- Pour un compte existant par mot de passe, Gabriel a retenu une confirmation unique du mot de passe PyTune avant la liaison. Les deux modes de connexion doivent ensuite retrouver le même compte. La table `pytune_google_identities` associe l’identifiant Google stable à un seul utilisateur PyTune. Le refus laisse le compte inchangé.
- Pour une première association sans mot de passe, le correctif accepte Gmail et les domaines Workspace attestés par Google. Revoir les anciens comptes Google utilisant une autre adresse, qui peuvent nécessiter une vérification supplémentaire.

## 4. Vérifications après déploiement

- **12 contrôles publics sur 12 réussis.** La page de connexion contient le bouton Google. Les trois fichiers JavaScript contrôlés sont identiques au build. Google présente son écran de connexion. Les prévols CORS de `/oauth/users/me` et `/oauth/google/link` réussissent.
- Les cinq parcours testés sont la connexion, l’inscription, Indy, Pro et l’identification de piano. Chacun transmet l’identifiant complet du nouveau client et la bonne URI de rappel. L’annulation simulée renvoie un HTTP 303 vers Studio en conservant la destination.
- **7 prévols CORS sur 7 réussis** depuis l’origine Studio pour OAuth, User, Piano, Diagnosis, AI Router, Stream et Marketplace.
- Neuf tests backend avec une base en mémoire et six scénarios simulés côté Studio réussissent. Huit pages ont aussi été contrôlées sur le build. Le dernier build de Studio conserve les diagnostics Svelte du ménage. La vitrine compilait avec deux erreurs de typage au contrôle.
- Les avertissements SQLite des tests et Docker sur la valeur par défaut de `ARG BASE` restent à traiter. Ils n’ont pas bloqué la livraison.

## 5. Backend local et revue à poursuivre

- Dans `~/Documents/PYTUNE-PLATFORM`, le premier lot de 29 fichiers a préparé les origines, Facebook, les courriels, les liens Marketplace, Health et les modèles de navigation vers `/user`. Cinq tests ont réussi. Seul le correctif ciblé OAuth Google a ensuite été livré côté backend. Le redémarrage des autres API n’a pas publié toutes les modifications locales.
- Le lanceur `scripts/run_services.py` pilote les 13 `run.py` sur les ports 8000 à 8012. Les 13 lanceurs et ports ont été vérifiés avec `--check`. Le contrôle a signalé un `DB_HOST` distant. Vérifier la base cible avant tout essai en écriture. Les infrastructures et les workers Celery restent séparés.
- Les modifications Studio, vitrine et backend postérieures au ménage restent à relire et à committer dans leurs dépôts respectifs. Aucun push effectué. Examiner aussi les fichiers non suivis, en particulier le service Google, la migration SQL, les tests et la documentation. Les scripts temporaires de déploiement restent à pérenniser.

### Priorités de validation

1. Dans une fenêtre privée, effectuer une vraie connexion Google avec un compte de test, vérifier le bon espace, les pianos, l’abonnement et la persistance après actualisation.
2. Sur un compte par mot de passe, confirmer la liaison une fois. Vérifier la reconnexion par chacune des deux méthodes, sans doublon. Contrôler aussi le refus et la déconnexion.
3. Vérifier les retours réussis depuis Indy, Pro et l’identification. Contrôler les anciens liens de partage et l’installation de la PWA sur la nouvelle origine.
4. Relire séparément les changements locaux du backend avant de programmer leur déploiement.

Voir aussi [l’audit Google](AUDIT-GOOGLE.md) et [la procédure Nginx](../install.md).
