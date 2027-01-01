// Avec le build en cours d’exécution, depuis la racine du dépôt.
// node docs/photo/controle-www-01.mjs http://127.0.0.1:3000
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:3000');
const site = 'https://www.pytune.com';
const pages = { indy: '/for/piano-owners', pro: '/for/technicians-workshops' };
const assets = new Set();

async function html(path) {
  const response = await fetch(new URL(path, origin), { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  return response.text();
}

function texts(source) {
  return source.replace(/<!--[\s\S]*?-->/g, '').split(/<[^>]+>/)
    .map(text => text.trim().replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"'))
    .filter(Boolean);
}

function main(source) {
  return source.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
}

function images(source) {
  return Array.from(source.matchAll(/<img\b[^>]+>/g), match => match[0]);
}

const sitemap = await html('/sitemap.xml');
for (const language of ['fr', 'en']) {
  for (const [name, path] of Object.entries(pages)) {
    const localized = '/' + language + path;
    const source = await html(localized);
    const reference = await readFile(new URL(`./reference/${name}-${language}.html`, import.meta.url), 'utf8');
    const credit = texts(reference.match(/<footer\b[^>]*>([\s\S]+?)<\/footer>/)[1]).at(-1);
    assert.deepEqual(texts(main(source)), [...texts(main(reference)), credit], localized);
    assert.equal(source.match(/<h1\b/g)?.length, 1);
    assert.doesNotMatch(main(source), /€|\bphoto\.(common|indy|pro)\./);
    assert.ok(source.includes(`rel="canonical" href="${site}${localized}"`));
    assert.ok(sitemap.includes(`<loc>${site}${localized}</loc>`));
    for (const lang of ['fr', 'en', 'x-default']) {
      const prefix = lang === 'x-default' ? '' : '/' + lang;
      assert.ok(source.includes(`hreflang="${lang}" href="${site}${prefix}${path}"`));
    }

    const expected = images(main(reference));
    const actual = images(main(source));
    assert.equal(actual.length, expected.length);
    for (const [i, image] of actual.entries()) {
      const alt = expected[i].match(/alt="([^"]+)"/)[1];
      assert.ok(image.includes(`alt="${alt}"`), alt);
      assert.match(image, /width="\d+" height="\d+"/);
      assert.match(image, i === 0 ? /loading="eager" fetchpriority="high"/ : /loading="lazy"/);
      const stem = expected[i].match(/\/photo\/(.+?)-\d+\.webp/)[1];
      for (const candidate of image.match(/srcset="([^"]+)"/)[1].split(', ')) {
        const [url, width] = candidate.split(' ');
        assert.equal(url, `/assets/photo/${stem}-${parseInt(width)}.webp`);
        assets.add(url.split('/').pop());
      }
    }
    console.log(localized, 'OK');
  }

  for (const [old, target] of [['/discover/for/indy', pages.indy], ['/discover/for/pro', pages.pro],
    ['/for/technicians', pages.pro]]) {
    const url = new URL('/' + language + old + '?ref=test', origin);
    const response = await fetch(url, { redirect: 'manual' });
    assert.equal(response.status, 301, url.href);
    const location = new URL(response.headers.get('location'), url);
    assert.equal(location.pathname + location.search, '/' + language + target + url.search);
  }
}
const files = (await readdir('static/assets/photo')).filter(file => /^(indy|accordeur|chevilles)\b.*\.webp$/.test(file));
assert.deepEqual(assets, new Set(files));
console.log(assets.size, 'images référencées, redirections vérifiées');
