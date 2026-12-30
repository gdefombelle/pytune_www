import { writable, derived } from 'svelte/store';
import { languages, localeHref, type LangCode } from './languages';

export type { LangCode };
const dictionaries = import.meta.glob<Record<string, any>>('./locales/*.json', {
  import: 'default', eager: true
});
export const lang = writable<LangCode>('fr');
export const href = derived(lang, (code) => (path: string) => localeHref(path, code));
export const intl = derived(lang, (code) => languages.find((item) => item.code === code)!.intl);

export const t = derived(lang, (code) => {
  const dictionary = dictionaries[`./locales/${code}.json`];
  return (key: string, values?: Record<string, string | number>): any => {
    const text = key.split('.').reduce<any>((value, part) => value?.[part], dictionary) ?? key;
    if (!values || typeof text !== 'string') return text;
    return text.replace(/\{(\w+)\}/g, (original, name) => String(values[name] ?? original));
  };
});
