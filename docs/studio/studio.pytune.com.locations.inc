# Dans le bloc HTTPS de studio.pytune.com, avant le location / existant.
# Conserver son proxy vers pytune_web, ses délais, ses buffers et l'autorisation du microphone.
location ~ ^/(?:about|contacts|discover|for|how-it-works|legal|plan-(?:enterprise|faith|indy|pro)|plans|privacy|terms)(?:/|$) {
    return 307 https://www.pytune.com$request_uri;
}
