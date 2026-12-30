import { redirect } from '@sveltejs/kit';
import { localeHref } from '$lib/i18n/languages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
  redirect(301, localeHref('/for/technicians-workshops', locals.language) + url.search);
};
