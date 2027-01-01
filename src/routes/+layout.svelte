<script lang="ts">
  import '../app.css';
  import { page } from '$app/stores';

  import TopBar from '$lib/TopBar.svelte';
  import Footer from '$lib/Footer.svelte';
  import { publicPageKey } from '$lib/navigation/publicRoutes';

  import { lang, t, intl } from '$lib/i18n/langStore';
  import { languages, localeHref, saveLanguage, withoutLanguage } from '$lib/i18n/languages';
  import { browser } from '$app/environment';
  import type { LayoutData } from './$types';

  export let data: LayoutData;
  // Set synchronously before rendering the slot, including on each server request.
  $: {
    lang.set(data.language);
    if (browser) {
      document.documentElement.lang = data.language;
      saveLanguage(data.language);
    }
  }
  const origin = 'https://www.pytune.com';
  $: path = withoutLanguage($page.url.pathname);
  $: key = publicPageKey(path);
  $: title = path === '/' ? $t('seo.home.document') : $t(key + '.title') + ' · PyTune';
  $: description = $t(key + '.description');
  $: canonical = origin + localeHref(path, data.language);

  // ✅ routes où l’on affiche le footer compact
  const COMPACT_FOOTER_ROUTES = [
    '/',
    '/discover',
    '/apps',
    '/for/piano-owners',
    '/for/technicians-workshops',
    '/for/churches-community',
    '/for/schools',
    '/for/investors',
    '/for/restorer-sellers',
    '/how-it-works',
    '/plan-faith',
    '/plan-pro',
    '/plan-indy',
    '/plan-enterprise',
    '/plans',
    '/contacts/investor',
    '/contacts/enterprise',
    '/about',
  ];

  // ✅ affichage du footer
  $: showFooter = path !== '/';

  // ✅ version compacte du footer sur certaines routes
  $: useCompactFooter = COMPACT_FOOTER_ROUTES.some((route) =>
    path === route || path.startsWith(`${route}/`)
  );

</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  {#each languages as language}
    <link rel="alternate" hreflang={language.code} href={origin + localeHref(path, language.code)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={origin + path} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:locale" content={$intl.replace('-', '_')} />
  <meta name="robots" content="index, follow" />
</svelte:head>

<TopBar />

<main class="page-container">
  <slot />
</main>

{#if showFooter}
  <div class="footer-wrapper">
    <Footer compact={useCompactFooter} />
  </div>
{/if}

<style>
  :global(html),
  :global(body) {
    background-color: #111 !important;
    color: #e5e5e5 !important;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    margin: 0;
    padding: 0;
    font-size: 16px;
  }

  :global(body) {
    max-width: 100vw !important;
    overflow-x: hidden !important;
    transform: none !important;
    zoom: 1 !important;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #111 !important;
  }

  main.page-container {
    flex: 1;
    padding-top: 44px;
    background-color: #111;
    margin-bottom: 0;
  }

  .footer-wrapper {
    background-color: #111;
    margin: 0;
    padding: 0;
  }

  .footer-wrapper :global(footer) {
    margin: 0 !important;
    border-radius: 0 !important;
  }
</style>
