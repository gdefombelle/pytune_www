import type { LayoutLoad } from './$types';
import { pathLanguage } from '$lib/i18n/languages';

export const load: LayoutLoad = ({ url, data }) => ({
  language: pathLanguage(url.pathname) ?? data.language
});
