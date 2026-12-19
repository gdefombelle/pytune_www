# PyTune Studio · Audit de la connexion Google

19 décembre 2026

## Suivi de la correction

L’accueil de `pytune.com` et les tarifs redirigent vers www. Les anciens liens de connexion, d’inscription, d’abonnement et d’identification redirigent vers Studio. Les neuf requêtes HTTPS de contrôle ont donné le résultat attendu.

**Client Google avant migration.** Avant la bascule, le départ de la connexion utilisait le client Web commençant par `930463242356-ei38`. Google a renvoyé vers son écran de connexion avec l’URI `https://oauth.pytune.com/oauth/google/callback`. Le compte Google Cloud utilisé pour l’inspection ne permettait pas de consulter ce projet.

**Nouveau client choisi.** Le propriétaire a créé `Web client 2` pour Studio dans le projet `pytune`, avec la même URI de rappel. La console Google confirme une audience externe et le statut de publication « In production ». Le fichier JSON du client est confidentiel et doit rester hors du dépôt.

La procédure de mise en service contrôle l’identifiant public du client, l’URI autorisée et l’ouverture de la page Google avant la modification de PyTune. Elle conserve sur le serveur une sauvegarde privée de l’ancienne paire et remplace ensemble `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET` dans `configurations`. Le nouveau processus OAuth recharge ces réglages. La procédure de retour arrière restaure les anciens réglages et les deux conteneurs. Elle conserve la table d’identités. Si une base de développement lit les mêmes réglages, vérifier le client OAuth de développement avant d’y tester Google.

**Correctif installé et déployé.** Les huit fichiers de Studio et du service OAuth ont été vérifiés. La première tentative sur le serveur s’est arrêtée pendant la comparaison des paramètres de démarrage Docker, avant toute modification des réglages Google et des conteneurs. Le script de reprise conserve les réglages effectifs du processus et vérifie les candidats avant la mise à jour des paramètres. Le serveur stocke la destination autorisée et le plan dans Redis, vérifie la transaction, la signature du jeton Google et le nonce, puis remet la session au navigateur par cookies HttpOnly. Aucun jeton ni courriel dans l’adresse de retour. La page de connexion vérifie la session auprès de l’API avant de reprendre le parcours.

**Règle de liaison adoptée.** Si un compte par mot de passe existe pour cette adresse, l’utilisateur confirme une seule fois son mot de passe PyTune. Le refus laisse le compte inchangé. La table `pytune_google_identities` associe l’identifiant stable Google à un seul identifiant PyTune. La colonne `oauth_provider` des comptes par mot de passe reste inchangée. Un compte révoqué, une adresse non vérifiée ou un autre fournisseur déjà déclaré empêchent la liaison.

Pour une première association sans mot de passe, le correctif reconnaît les adresses Gmail et celles dont Google atteste le domaine Workspace. Pour les autres adresses, une preuve supplémentaire est nécessaire. Le formulaire propose la voie par mot de passe ou le support pour un ancien compte uniquement Google.

### Contrôles effectués hors production

- Neuf tests FastAPI sur une base SQLite en mémoire, avec Redis, Google et les services de session simulés. L’association, la reconnexion, l’abandon et l’expiration sont couverts.
- Six scénarios de navigation simulés et huit contrôles de rendu sur le build de Studio. Compilation réussie. Les diagnostics Svelte restent identiques après normalisation des chemins et des numéros de ligne, avec 413 erreurs et 139 avertissements.
- Installation et restauration vérifiées dans des copies de travail temporaires. Déploiement et retour arrière simulés. Le test d’annulation ne nécessite aucun compte Google.

## Contrôles publics après déploiement

Le 19 décembre 2026, Studio a servi la version `1797689126656` et la vitrine la version `1797687650499`. Les 12 contrôles publics ont réussi. Le bouton Google est présent et les trois fichiers JavaScript vérifiés correspondent au build de Studio. L’identifiant complet du nouveau client correspond à celui de la console Google sur les cinq départs testés. Google renvoie vers son écran de connexion. Les retours après annulation simulée préservent la destination et le plan demandé. Les prévols CORS des routes de profil et de liaison autorisent Studio avec les cookies.

Le test de production s’est arrêté avant authentification. La confirmation finale nécessite une connexion Google réelle, une actualisation de la page, la reconnexion par les deux méthodes et la vérification des pianos associés.

---

## Audit initial avant la bascule du domaine nu

Les observations qui suivent décrivent la version précédente.

Le départ vers Google fonctionne. Pour quatre des cinq parcours testés, le service OAuth annonce un retour vers l’ancienne adresse de connexion. Sur cette page, le contrôle de session appelle une route qui répond 404. La bascule Nginx seule conserverait cette erreur sur Studio.

## État de la livraison

| Domaine | Version publique vérifiée | Rôle actuel |
|---|---|---|
| studio.pytune.com | 1797687658225 | Application |
| www.pytune.com | 1797687650499 | Site public, tarifs et liens directs vers Studio |
| pytune.com | 1797687658225 | Application pendant la transition |

Les deux images ont été construites sur le serveur à partir des fichiers compilés sur le Mac. Les anciens conteneurs ont été conservés. Les deux premières tentatives de contrôle interne de Studio ont échoué, dont une par expiration du délai. Les contrôles internes ont ensuite réussi avant le rechargement de Nginx. Les 11 contrôles publics ont réussi, dont la connexion, l’inscription, l’abonnement et la redirection des tarifs. Les sept API acceptent les requêtes OPTIONS de Studio après déploiement. Ces contrôles ne valident pas une session connectée.

Le déploiement concerne uniquement les deux fronts. La version OAuth en service est antérieure aux changements préparés sur le Mac. Les deux compilations ont réussi. Les diagnostics Svelte restent à leur niveau antérieur, avec 413 erreurs et 139 avertissements côté application et deux erreurs de typage sur les langues côté vitrine.

## Ce que le navigateur reçoit

J’ai demandé à PyTune les mêmes redirections que celles utilisées depuis les pages de connexion et d’inscription. Les cinq réponses HTTP 307 orientent le navigateur vers `accounts.google.com`. Le tableau reprend uniquement les destinations prévues par le service PyTune. Aucun compte n’a été utilisé et aucun code Google n’a été échangé.

| Départ | Retour prévu par la production | Résultat attendu après correction |
|---|---|---|
| Accueil, bouton Google | pytune.com/login | Studio, puis espace correspondant au type de compte |
| Page de connexion de Studio | pytune.com/login | Studio, puis espace du compte |
| Inscription | pytune.com/login | Studio, avec prise en compte du parcours d’inscription |
| /subscribe?plan=indy | pytune.com/login | Studio sur /subscribe?plan=indy |
| /piano-identify | pytune.com/piano-identify | Studio sur /piano-identify |

**Deux adresses ont des rôles différents.** Google reçoit `https://oauth.pytune.com/oauth/google/callback` pour remettre le résultat au service OAuth. Ce service choisit ensuite la page PyTune à afficher. Conserver cette URI de rappel côté Google si elle est bien enregistrée à l’identique. Je n’ai pas vérifié les réglages privés de Google Cloud.

## Corrections prioritaires

### 1. Rétablir la fin du parcours sur la page de connexion

Dans l’application, `src/routes/login/+page.svelte` appelle `fetch('/api/me')` dans le parcours par cookie et poursuit uniquement si la réponse est positive. Le fichier JavaScript servi en production correspond à celui du build audité.

| Appel sans session | Réponse observée |
|---|---|
| https://pytune.com/api/me | 404 |
| https://studio.pytune.com/api/me | 404 |
| https://oauth.pytune.com/oauth/users/me | 401, origine Studio et requêtes avec cookies autorisées |

Sur la page de connexion, j’ai exécuté le traitement de retour avec des réponses simulées. Avec 404, il reste sur /login. Avec 200, il repart vers l’accueil. Le layout possède aussi son propre contrôle de session. Il peut reconnaître un utilisateur sans que la page de connexion termine sa navigation.

Réutiliser `checkAuthStatus()` de `src/services/authService.ts`. Cette fonction appelle la bonne API et met à jour le profil. En cas de succès, nettoyer les paramètres OAuth et revenir à la page demandée ou à la racine de Studio. La racine sait choisir l’espace individuel, professionnel, école ou communauté. En cas d’échec, afficher une possibilité de réessayer et ne pas relancer automatiquement la connexion.

### 2. Renvoyer le navigateur directement vers Studio et conserver son intention

Le client `src/services/googleService.ts` transmet la page et le mode de départ. Le service local `pytune_oauth/app/routers/google_oauth.py` utilise désormais `oauth_return()` du paquet `pytune_configuration`. Cette fonction corrige le domaine pour les valeurs standard de `WEB_PROD_HOST_URL`. Elle ne garde que /login et /piano-identify et abandonne la requête. Le paramètre de mode envoyé par le client n’est pas utilisé dans la route locale.

Pour reprendre un abonnement, mémoriser côté serveur un chemin interne autorisé, son plan validé et le mode voulu, avec une durée de vie courte. Associer ces données à la transaction de connexion. Le retour doit passer par un point unique qui vérifie la session, y compris pour le parcours d’identification. Conserver les anciens liens Nginx comme mécanisme de transition.

### 3. Consolider la gestion de l’identité et de la session

Ces observations concernent le code local. La configuration privée de l’image active et les cookies après connexion n’ont pas été inspectés.

- Le service vérifie le jeton d’identité avec la bibliothèque Google et l’identifiant du client. L’état OAuth local transporte une destination encodée. Le lier à une valeur aléatoire à usage unique, à une session et à une échéance, puis valider et consommer cet état au retour.
- La recherche de compte actuelle repose sur le courriel. Utiliser l’identifiant Google stable `sub` associé au fournisseur. Définir une règle explicite de rattachement des comptes existants et vérifier les attributs de l’adresse avant une association.
- Le front de production utilise les cookies. Le code du callback prévoit aussi un mode qui ajoute des jetons à l’URL. Supprimer cette possibilité pour le Web et éviter d’y mettre l’adresse électronique. Utiliser les cookies HttpOnly de session et récupérer le profil auprès de l’API. Ne pas déduire le mode actif du seul endpoint de configuration, qui lit une clé différente de celle du callback.
- Traiter le refus de consentement et l’expiration de la transaction de façon compréhensible. Prévoir un délai maximal pour l’échange serveur avec Google.

## Validation avant la bascule

1. Vérifier en test les parcours avec session reconnue, session expirée et annulation. Ne consigner ni code, ni état de connexion, ni cookie.
2. Déployer séparément le correctif Studio et le service OAuth mis à jour. Rejouer les cinq départs. Toutes les destinations applicatives doivent appartenir à Studio.
3. Dans une fenêtre privée, valider avec un compte de test le retour depuis Google, l’arrivée dans le bon espace, l’affichage des pianos et la persistance après actualisation. Reprendre ensuite un abonnement Indy et un parcours d’identification. Vérifier le retour à l’écran de connexion après refus et la déconnexion.
4. Confirmer l’absence de requête vers /api/me et de données d’authentification dans l’adresse finale. Revalider les sept prévols CORS, puis seulement envisager la bascule du domaine nu vers la vitrine.

## Références techniques

- [Google OAuth 2.0 pour les applications Web](https://developers.google.com/identity/protocols/oauth2/web-server) — correspondance de l’URI autorisée.
- [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) — création et validation de l’état de connexion.
- [Vérification de l’identité Google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) — identité stable du compte.
- [RFC 9700, section 4.3.2](https://www.rfc-editor.org/rfc/rfc9700.html#section-4.3.2) — précautions sur les données présentes dans les URL.
