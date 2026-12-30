import languages from './languages.json';
export { languages };
export type LangCode = (typeof languages)[number]['code'];

export function activeLanguage(code?: string | null) {
  return languages.find((entry) => entry.code === code)?.code;
}

export function preferredLanguage(header: string | null) {
  const preferred = (header || '*').split(',').map((item) => {
    const [tag, q = '1'] = item.trim().toLowerCase().split(/\s*;\s*q=/);
    return { code: tag.split(/[-_]/)[0], weight: Number(q) };
  }).filter(({ weight }) => weight > 0 && weight <= 1).sort((a, b) => b.weight - a.weight);
  for (const { code } of preferred) {
    if (code === '*') return 'fr';
    if (activeLanguage(code)) return code;
  }
  return 'en';
}

export function pathLanguage(path: string) {
  return activeLanguage(path.split('/')[1]);
}

export function withoutLanguage(path: string) {
  const code = pathLanguage(path);
  return code ? path.slice(code.length + 1) || '/' : path;
}

export function localeHref(path: string, code: LangCode) {
  return '/' + code + (path === '/' ? '' : path);
}

export function saveLanguage(code: LangCode, explicit = false) {
  if (typeof document === 'undefined') return;
  if (!explicit && document.cookie.split(';').some((item) => item.trim().startsWith('lang='))) return;
  const domain = /(^|\.)pytune\.com$/i.test(location.hostname) ? '; Domain=.pytune.com' : '';
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `lang=${code}; Max-Age=31536000; Path=/; SameSite=Lax${domain}${secure}`;
}
