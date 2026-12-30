import type { Reroute } from '@sveltejs/kit';
import { withoutLanguage } from '$lib/i18n/languages';

export const reroute: Reroute = ({ url }) => withoutLanguage(url.pathname);
