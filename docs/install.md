# Déploiement de PyTune avec Studio

Le dossier local de l’application reste `Documents/web/pytune.com`. Le site public et l’application sont deux projets SvelteKit distincts. Chaque image doit être construite depuis son propre dépôt.

| Hôte HTTPS | Destination | Rôle |
|---|---|---|
| `www.pytune.com` | `pytune_www:3000` | Site public, tarifs et contacts |
| `studio.pytune.com` | `pytune_web:3000` | Comptes, pianos, diagnostic et abonnements |
| `pytune.com` | HTTP 307 vers `www.pytune.com` | Accueil et pages publiques sur www, anciens liens applicatifs vers Studio |

Le bouton Studio ouvre la racine de l’application. Après connexion, celle-ci choisit le studio du propriétaire, du professionnel, de l’école ou de la communauté. Les liens vers `/plans` aboutissent à `https://www.pytune.com/plans`. Le paiement et la souscription passent par `/subscribe` sur Studio.

## Préparation

1. Sauvegarder la configuration Nginx active, les paramètres d’origine des services et les références des images en service. Identifier le montage réellement utilisé par `pytune-nginx`. Conserver les certificats adaptés à chaque nom et les règles de renouvellement ACME.
2. Ajouter `https://studio.pytune.com` à `ALLOWED_CORS_ORIGINS` dans les configurations des services concernés. Conserver les origines encore utilisées. Les services chargent leurs réglages au démarrage. Contrôler une requête OPTIONS avec l’origine Studio, la méthode utilisée et l’en-tête `X-User-Lang`. La réponse doit autoriser précisément cette origine et les requêtes avec cookies.
3. Préparer les retours du backend vers Studio. Vérifier `WEB_PROD_HOST_URL`, les liens applicatifs issus de `PUBLIC_BASE_URL` et les adresses actuellement écrites en dur dans `google_oauth.py`, `facebook_oauth.py`, `oauth_service.py` et les deux routeurs Marketplace. Conserver les callbacks des fournisseurs sur le service OAuth. Les liens de validation et de réinitialisation doivent revenir sur Studio. Vérifier également `SERVICE_WEB_URL` pour la supervision.
4. Le site utilise `VITE_APP_ORIGIN` au moment du build, par défaut `https://studio.pytune.com`. L’application utilise `VITE_PUBLIC_SITE_ORIGIN`, par défaut `https://www.pytune.com`. En développement, www écoute sur 5173 et Studio sur 5174. Pour le serveur Node de l’application, définir `ORIGIN=https://studio.pytune.com`. Conserver les paramètres de production existants, notamment `BETA_ACCESS_CODE` si l’accès bêta est actif.

## Procédure Nginx

Le script [nginx_studio_v2.py](studio/nginx_studio_v2.py) est autonome. La version de bascule redirige les pages publiques du domaine nu vers www. Sur le serveur, elle porte le nom `nginx_studio_www.py`.

Sur le serveur, `/home/gabriel/nginx/conf/default.conf` est monté dans `pytune-nginx` sous `/etc/nginx/conf.d/default.conf`. Le script compare le fichier hôte et celui du conteneur. Pour consulter manuellement le fichier depuis le serveur, utiliser `sudo nano /home/gabriel/nginx/conf/default.conf`. Éviter les modifications à la main pendant la migration.

### 1. Prévisualiser le résultat final

Depuis le Mac, transférer la nouvelle version et afficher les changements. `prepare` reste en lecture seule pour Nginx. Il contrôle le montage, la configuration en service et le certificat des trois domaines. Un avertissement de doublon sur www peut encore apparaître sur la configuration initiale.

```bash
cd ~/Documents/web/www.pytune.com/docs/studio &&
scp nginx_studio_v2.py gabriel@10.10.10.1:nginx_studio_www.py &&
ssh -t gabriel@10.10.10.1 'sudo python3 -I /home/gabriel/nginx_studio_www.py prepare'
```

Le script conserve les réglages existants du microphone et des délais. Les deux fichiers [pytune.com.locations.inc](studio/pytune.com.locations.inc) et [studio.pytune.com.locations.inc](studio/studio.pytune.com.locations.inc) illustrent les règles ajoutées. Le script les contient déjà. Ne pas les charger en plus.

### 2. Ouvrir Studio et valider les API

Le mode `stage` ouvre Studio, retire le doublon www et laisse temporairement l’application sur le domaine nu le temps de valider les API. Il confie les requêtes OPTIONS de l’AI Router à FastAPI. Pour chaque phase, retirer `--apply` pour voir son diff sans écrire.

```bash
ssh -t gabriel@10.10.10.1 'sudo python3 -I /home/gabriel/nginx_studio_www.py stage --apply'
```

Déployer les images corrigées des API et de l’application. Tester sur Studio la connexion classique, Google et Facebook, les liens envoyés par mail, le microphone, le diagnostic, le partage et la souscription. Vérifier les sept prévols CORS et les réponses HTTPS avant de publier le site public avec ses nouveaux liens.

```bash
ssh -t gabriel@10.10.10.1 'sudo python3 -I /home/gabriel/nginx_studio_www.py check'
```

### 3. Rediriger le domaine nu vers www

Une fois les parcours validés, exécuter la bascule. Le script contrôle à nouveau les sept API avant de modifier le fichier. Chaque nom possède un bloc HTTPS distinct. Sur le domaine nu, la règle par défaut renvoie vers `https://www.pytune.com$request_uri` avec le statut 307. Les anciens liens de l’application rejoignent Studio par des redirections 307 qui gardent les paramètres.

```bash
ssh -t gabriel@10.10.10.1 'sudo python3 -I /home/gabriel/nginx_studio_www.py switch --apply'
```

Chaque application crée une sauvegarde horodatée à côté du fichier, conserve son inode, vérifie les octets visibles dans Docker, lance `nginx -t`, recharge Nginx et contrôle le routage HTTPS. Si un contrôle échoue après écriture, le script tente de restaurer la configuration précédente. Pour annuler manuellement, employer sur le serveur la commande `rollback` affichée avec la sauvegarde correspondante. Le retour arrière Nginx laisse les images Docker inchangées.

Le changement d’origine implique un nouvel enregistrement de la PWA. La règle `/sw.js` du domaine nu retire l’ancien service worker lors de sa prochaine mise à jour. Les données locales du navigateur ne sont pas transférées. Prévoir une nouvelle connexion ou une réinstallation de la PWA si nécessaire.

## Vérification après bascule

| Requête HTTPS | Résultat attendu |
|---|---|
| `pytune.com/` | HTTP 307 vers `https://www.pytune.com/` |
| `www.pytune.com/` | Vitrine avec HTTP 200 |
| `pytune.com/plans?tab=pros` | HTTP 307 vers `https://www.pytune.com/plans?tab=pros` |
| `pytune.com/shared-pianos/exemple` | `https://studio.pytune.com/shared-pianos/exemple` |
| `pytune.com/subscribe?plan=indy` | `https://studio.pytune.com/subscribe?plan=indy` |
| `pytune.com/?pwa_installed=true` | `https://studio.pytune.com/?pwa_installed=true` |
| `studio.pytune.com/plans` | `https://www.pytune.com/plans` |
| `studio.pytune.com/` | Accueil de l’application, sans boucle de redirection |

En cas d’échec, rétablir les règles et images précédentes, tester puis recharger Nginx. Garder www, Studio et le domaine nu dans les origines autorisées pendant le retour arrière. Ne retirer l’ancienne origine qu’après vérification des liens en circulation.


## Connexion Google de Studio

Créer un client de type **Web application** dans un projet administré par le propriétaire. Vérifier que l’audience accepte les utilisateurs externes avant la mise en service. L’URI de redirection enregistrée dans le client Google Web reste `https://oauth.pytune.com/oauth/google/callback`. Le serveur OAuth renvoie ensuite le navigateur vers `https://studio.pytune.com/login`. La page interroge `/oauth/users/me` sur le service OAuth avec les cookies de session. Voir [le suivi de la correction](studio/AUDIT-GOOGLE.md).

Avant d’activer le nouveau routeur, appliquer une fois la migration `src/services/pytune_oauth/migrations/20261219_google_identities.sql` dans la base utilisée par OAuth. Ce préalable vaut aussi pour une base de développement distincte. La procédure de déploiement Google inclut cette étape pour la production. Le rôle du service doit pouvoir lire la table et y insérer des lignes. Redis conserve la transaction pendant dix minutes et la demande de liaison pendant cinq minutes.

Pour valider le parcours, utiliser un compte de test dans une fenêtre privée. Après une première association par mot de passe, vérifier le même compte et les mêmes pianos par les deux modes de connexion. En cas de retour arrière des conteneurs, conserver la table de liaison et les données déjà créées.
