import type { Handle } from '@sveltejs/kit';
import { activeLanguage, localeHref, pathLanguage, preferredLanguage } from '$lib/i18n/languages';

export const handle: Handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;
  const prefix = pathLanguage(pathname);
  const code = prefix ?? activeLanguage(event.cookies.get('lang'))
    ?? preferredLanguage(event.request.headers.get('accept-language'));
  event.locals.language = code;
  if (!prefix && event.route.id && !['/sw.js', '/favicon.ico'].includes(event.route.id)) {
    return new Response(null, {
      status: 307,
      headers: {
        location: localeHref(pathname, code) + search,
        vary: 'Accept-Language, Cookie',
        'cache-control': 'private, no-store'
      }
    });
  }
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', code)
  });
};
