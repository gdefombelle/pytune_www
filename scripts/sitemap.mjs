import { existsSync, readFileSync, writeFileSync } from 'node:fs';

// Le déploiement n'envoie pas docs/ : on garde alors le plan du site déjà commité.
if (!existsSync('docs/i18n/routes.txt') && existsSync('static/sitemap.xml')) {
  console.log('docs/ absent, static/sitemap.xml commité conservé');
  process.exit(0);
}

const languages = JSON.parse(readFileSync('src/lib/i18n/languages.json', 'utf8'));
const paths = readFileSync('docs/i18n/routes.txt', 'utf8').trim().split(/\r?\n/).filter(path => path.startsWith('/'));
const origin = 'https://www.pytune.com';
const urls = paths.flatMap(path => {
  const versions = languages.map(({ code }) => [code, origin + '/' + code + (path === '/' ? '' : path)]);
  const links = [...versions, ['x-default', origin + path]].map(([code, url]) =>
    `    <xhtml:link rel="alternate" hreflang="${code}" href="${url}" />`).join('\n');
  return versions.map(([, url]) => `  <url>\n    <loc>${url}</loc>\n${links}\n  </url>`);
});
writeFileSync('static/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
