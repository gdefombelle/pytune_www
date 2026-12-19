# Dans le bloc HTTPS du domaine nu. Le bloc www conserve son proxy existant.

# Liens qui ouvraient l'application à la racine.
if ($request_uri ~* "^/[?](?:[^&]*&)*(?:pwa_installed|externalOauthProvider|access_token|refresh_token|redirect_uri)=") {
    return 307 https://studio.pytune.com$request_uri;
}

# Retirer l'ancien service worker sans effacer les données du navigateur.
location = /sw.js {
    default_type application/javascript;
    add_header Cache-Control "no-store";
    return 200 'self.addEventListener("install", e => e.waitUntil(self.skipWaiting())); self.addEventListener("activate", e => e.waitUntil(self.registration.unregister()));';
}

location ~ ^/dashboard(?:-pro)?/?$ {
    return 307 https://studio.pytune.com/studio$is_args$args;
}
location ~ ^/register/?$ {
    return 307 https://studio.pytune.com/signup$is_args$args;
}
location ~ ^/profile/?$ {
    return 307 https://studio.pytune.com/user$is_args$args;
}
# Certains anciens courriels contiennent un slug après l'UUID.
location ~ "^/listings/([a-fA-F0-9-]{36})/[^/]+/?$" {
    return 307 https://studio.pytune.com/listings/$1$is_args$args;
}

# Seuls les anciens chemins applicatifs rejoignent Studio.
location ~ ^/(?:api/backend-health|beta-access|cognitive|diag|email-invalid|get-started|identifications|identify-pro|listings|login|my-piano|operations|piano-identify|pianos|pro|pro-access|professionals|pytuner|reset-password|shared-identifications|shared-pianos|signup|studio|studio-community|studio-indy|studio-schools|subscribe|team|tutorials|user|verify-email|welcome|welcome-pro)(?:/|$) {
    return 307 https://studio.pytune.com$request_uri;
}
location / {
    return 307 https://www.pytune.com$request_uri;
}
