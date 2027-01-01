<script lang="ts">
  import { href } from '$lib/i18n/langStore';
  import { languages, localeHref, saveLanguage, withoutLanguage } from '$lib/i18n/languages';
  import { scale } from 'svelte/transition';
  import { onMount, onDestroy } from 'svelte';
  import { page } from '$app/stores';
  import { lang, t } from '$lib/i18n/langStore';
  import { browser } from '$app/environment';
  import { appHref } from '$lib/navigation/origins';
  import { publicPageKey } from '$lib/navigation/publicRoutes';
  import { tools } from '$lib/navigation/tools';

  $: path = withoutLanguage($page.url.pathname);
  $: photoPage = ['/for/piano-owners', '/for/technicians-workshops', '/for/churches-community', '/for/schools', '/apps'].includes(path);

  const audiences = [
    { path: '/for/piano-owners', label: 'photo.common.indy' },
    { path: '/for/technicians-workshops', label: 'photo.common.pro' },
    { path: '/for/churches-community', label: 'navbar.association' }
  ];

  const accountHref = appHref('/user');

  let showLangMenu = false;
  let langContainerEl: HTMLElement | null = null;

  let showApps = false;
  let appsEl: HTMLElement | null = null;

  let showMobileMenu = false;
  let mobileMenuEl: HTMLElement | null = null;

  const isActive = (path: string) =>
    withoutLanguage($page.url.pathname) === path || withoutLanguage($page.url.pathname).startsWith(path + '/');

  // Handlers defined once (no document usage here)
  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as Node;

    if (langContainerEl && !langContainerEl.contains(target)) {
      showLangMenu = false;
    }
    if (appsEl && !appsEl.contains(target)) {
      showApps = false;
    }
    if (mobileMenuEl && !mobileMenuEl.contains(target)) {
      showMobileMenu = false;
    }
  };

  const handleEsc = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      showLangMenu = false;
      showApps = false;
      showMobileMenu = false;
    }
  };

  onMount(() => {
    if (!browser) return;
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
  });
  
  onDestroy(() => {
    if (browser) {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    }
  });

  function toggleLangMenu(e?: MouseEvent | KeyboardEvent) {
    e?.stopPropagation();
    showLangMenu = !showLangMenu;
  }
  function onLangKeydown(e: KeyboardEvent) {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleLangMenu(e);
    }
    else if (e.key === 'Escape') showLangMenu = false;
  }

  function toggleMobileMenu(e?: MouseEvent | KeyboardEvent) {
    e?.stopPropagation();
    showMobileMenu = !showMobileMenu;
  }

</script>

<nav class="navbar" class:photo={photoPage}>
  <!-- LEFT -->
  <div class="nav-left">
    <a
      href={$href('/')}
      class="nav-link nav-main hide-sm"
      class:active={isActive('/')}
    >
      {$t('navbar.home')}
    </a>
    {#each audiences as link}
      <a href={$href(link.path)} class="nav-link nav-secondary hide-sm"
        class:active={path === link.path} aria-current={path === link.path ? 'page' : undefined}>
        {$t(link.label)}
      </a>
    {/each}
    <div class="apps hide-sm" bind:this={appsEl}>
      <button type="button" class="nav-link" class:active={path === '/apps'} aria-expanded={showApps} aria-controls="apps-menu"
        on:click={() => (showApps = !showApps)}>
        {$t('navbar.apps')}
        <svg class="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>
      </button>
      {#if showApps}
        <div class="apps-menu" id="apps-menu" transition:scale|local={{ duration: 150, start: 0.97, opacity: 0 }}>
          {#each tools as tool}
            <a href={$href('/apps') + '#' + tool.id} on:click={() => (showApps = false)}>
              <strong>{$t(`toolbox.tools.${tool.id}.name`)}</strong>
              <em class={tool.status}>{$t('photo.common.' + tool.status)}</em>
              <span>{$t(`toolbox.tools.${tool.id}.what`)}</span>
            </a>
          {/each}
          <a class="all" href={$href('/apps')} on:click={() => (showApps = false)}>{$t('toolbox.all')} →</a>
        </div>
      {/if}
    </div>

    <!-- Mobile hamburger -->
    <button
      class="hamburger-btn show-sm"
      on:click|stopPropagation={toggleMobileMenu}
      aria-label={$t('navbar.menu')}
      aria-expanded={showMobileMenu}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    {#if showMobileMenu}
      <div
        bind:this={mobileMenuEl}
        class="mobile-menu"
        transition:scale|local={{ duration: 150, start: 0.9, opacity: 0.9 }}
      >
        <a href={$href('/')} class="mobile-item" on:click={() => (showMobileMenu = false)}>
          {$t('navbar.mobileHome')}
        </a>

        {#each audiences as link}
          <a href={$href(link.path)} class="mobile-item" aria-current={path === link.path ? 'page' : undefined}
            on:click={() => (showMobileMenu = false)}>
            {$t(link.label)}
          </a>
        {/each}

        <a href={$href('/apps')} class="mobile-item" aria-current={path === '/apps' ? 'page' : undefined}
          on:click={() => (showMobileMenu = false)}>
          {$t('navbar.apps')}
        </a>

        <a href={$href('/plans')} class="mobile-item" on:click={() => (showMobileMenu = false)}>
          {$t('navbar.pricing')}
        </a>
      </div>
    {/if}

  </div>

  <!-- CENTER -->
  {#if !photoPage}
    <div class="nav-center">
      <h1 class="welcome">{$t(publicPageKey(path) + '.title')}</h1>
    </div>
  {/if}

  <!-- RIGHT -->
  <div class="nav-right">
    <a href={$href('/plans')} class="nav-link nav-secondary hide-sm" class:active={isActive('/plans')}>
      {$t('navbar.pricing')}
    </a>

    <a
      href={accountHref}
      class="user-link"
      aria-label={$t('navbar.login')}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg class="user-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" />
      </svg>
      <span class="user-firstname hide-xs">{$t('navbar.login')}</span>
    </a>


    <div
      bind:this={langContainerEl}
      class="lang-container"
      role="button"
      tabindex="0"
      aria-haspopup="menu"
      aria-expanded={showLangMenu}
      aria-label={$t('navbar.change_language')}
      on:click={toggleLangMenu}
      on:keydown={onLangKeydown}
    >
      <span class="globe-wrap" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
        </svg>
      </span>

      {#if showLangMenu}
        <div
          class="lang-menu"
          role="menu"
          transition:scale|local={{ duration: 150, start: 0.9, opacity: 0.9 }}
        >
          {#each languages as { code, name, flag }}
            <a
              class="flag-btn"
              role="menuitem"
              hreflang={code}
              lang={code}
              href={localeHref(withoutLanguage($page.url.pathname), code) + $page.url.search + $page.url.hash}
              aria-label={name}
              on:click|stopPropagation={() => {
                saveLanguage(code, true);
                showLangMenu = false;
              }}
              style="opacity: {$lang === code ? 1 : 0.5};"
            >{flag}</a>
          {/each}
        </div>
      {/if}

    </div>
  </div>
</nav>

<style>
  .hide-sm {
    display: inline-flex;
  }
  .navbar {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    padding: 0 18px;
    background: rgba(0, 0, 0, 0.92);
    color: white;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 44px;
    z-index: 1000;
    border-bottom: 1px solid #3fcf8e;
    box-sizing: border-box;
  }

  .navbar.photo { grid-template-columns: minmax(0, 1fr) 0 auto; }

  .nav-left {
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
    min-width: 0;
  }

  .nav-center {
    grid-column: 2;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .nav-right {
    grid-column: 3;
    display: flex;
    align-items: center;
    gap: 10px;
    justify-content: flex-end;
    min-width: 0;
  }

  .nav-link {
    color: #9ca3af;
    text-decoration: none;
    font-size: 0.9rem;
    padding: 2px 6px;
    border-radius: 4px;
    transition: color 0.18s ease, background 0.18s ease;
    white-space: nowrap;
  }

  .nav-link:hover {
    color: #f9fafb;
    background: rgba(63, 207, 142, 0.08);
  }

  .nav-link.active {
    color: #3fcf8e;
    font-weight: 600;
    background: rgba(63, 207, 142, 0.18);
  }

  /* APPS */
  .apps button { display: inline-flex; gap: 5px; background: none; border: 0; font: inherit; font-size: 0.9rem; cursor: pointer; }
  .apps button.active, .apps button[aria-expanded='true'] { color: #3fcf8e; }
  .apps button.active { background: rgba(63, 207, 142, 0.18); }
  .chevron { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform 0.18s ease; }
  [aria-expanded='true'] .chevron { transform: rotate(180deg); }
  .apps { position: relative; }
  .apps-menu {
    position: absolute;
    top: 44px;
    left: -10px;
    width: 340px;
    padding: 8px;
    background: rgba(6, 8, 8, 0.98);
    border: 1px solid #24463a;
    border-top: 0;
    border-radius: 0 0 14px 14px;
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.7);
    transform-origin: top left;
  }
  .apps-menu a {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: baseline;
    gap: 1px 12px;
    padding: 9px 12px;
    border-radius: 9px;
    color: #f2f0ea;
    text-decoration: none;
  }
  .apps-menu a:hover { background: rgba(63, 207, 142, 0.12); }
  .apps-menu strong { font-size: 0.98rem; font-weight: 600; }
  .apps-menu span { grid-column: 1 / -1; color: #aeb4b1; font-size: 0.84rem; }
  .apps-menu em { font-size: 0.76rem; font-style: normal; color: #8ff0cb; }
  .apps-menu em.soon { color: #c9d6ff; }
  .apps-menu em.testing { color: #ffd58a; }
  .apps-menu .all { margin-top: 4px; color: #8ff0cb; font-size: 0.9rem; font-weight: 600; }

  .welcome {
    color: var(--pytune-gold);
    font-size: 1.05rem;
    font-weight: 500;
    margin: 0;
    letter-spacing: 0.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* USER */
  .user-link {
    position: relative;
    display: flex;
    align-items: center;
    text-decoration: none;
    padding: 2px 6px;
    border-radius: 999px;
    gap: 4px;
    transition: background 0.18s ease, border-color 0.18s ease;
    flex-shrink: 0;
    color: var(--pytune-blue);
  }

  .user-link::before {
    content: '';
    position: absolute;
    inset: 9px 0;
    z-index: -1;
    border-radius: 999px;
    background: rgba(15, 23, 42, .85);
    border: 1px solid var(--pytune-blue);
  }

  .user-link:hover::before {
    background: rgba(15, 23, 42, 1);
  }

  .user-icon {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2;
  }

  .user-firstname {
    color: #9ad8ff;
    font-weight: 600;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  /* LANG */
  .lang-container {
    position: relative;
    display: flex;
    align-items: center;
    color: var(--pytune-blue);
    cursor: pointer;
    flex-shrink: 0;
  }

  .lang-container:hover {
    color: #f5cc66;
  }

  .globe-wrap :global(svg) {
    width: 18px;
    height: 18px;
    display: block;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2;
  }

  .lang-menu {
    position: absolute;
    right: 0;
    top: 44px;
    background: rgba(0, 0, 0, 0.95);
    border: 1px solid rgba(31, 182, 255, 0.55);
    border-radius: 6px;
    padding: 6px 8px;
    display: flex;
    gap: 6px;
     box-shadow: 0 0 10px rgba(31, 182, 255, 0.35);
    z-index: 1500;
  }

  .flag-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    line-height: 1;
    padding: 2px;
    transition: transform 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
    color: var(--pytune-blue);
  }

  .flag-btn:hover {
    transform: scale(1.2);
    filter: drop-shadow(0 0 4px var(--pytune-blue));
  }

  /* HAMBURGER + MOBILE MENU */

  .hamburger-btn {
    display: none;
    background: none;
    border: none;
    padding: 2px 4px;
    cursor: pointer;
    color: #e5e7eb;
    flex-shrink: 0;
  }

  .hamburger-btn :global(svg) {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-width: 2;
  }

  .mobile-menu {
    max-height: calc(100dvh - 44px);
    overflow-y: auto;
    position: fixed;
    top: 44px;
    left: 0;
    right: 0;
    background: rgba(10, 10, 10, 0.98);
    border-bottom: 1px solid #3fcf8e;
    display: flex;
    flex-direction: column;
    padding: 8px 16px 10px;
    gap: 6px;
    z-index: 999; /* sous la topbar mais au-dessus du reste */
  }

  .mobile-item {
    flex: none;
    display: flex;
    align-items: center;
    color: #e5e7eb;
    text-decoration: none;
    font-size: 0.95rem;
    padding: 6px 8px;
    border-radius: 6px;
    background: rgba(31, 41, 55, 0.9);
  }

  .mobile-item:hover {
    background: rgba(34, 197, 94, 0.2);
    color: #f9fafb;
  }

  .show-sm { display: none; }

  .nav-link, .hamburger-btn, .mobile-item, .user-link, .lang-container, .flag-btn {
    min-height: 44px;
    min-width: 44px;
  }
  .nav-link, .user-link, .lang-container, .flag-btn {
    align-items: center;
    justify-content: center;
  }
  .flag-btn { display: flex; }
  .navbar :focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
  .mobile-item[aria-current] { color: #3fcf8e; }

  /* Reserve equal space on both sides of the title. The photo
     pages have no title in the bar and can keep their links longer. */
  @media (max-width: 1139px) {
    .navbar:not(.photo) .hide-sm { display: none; }
    .navbar:not(.photo) .show-sm { display: inline-flex; align-items: center; justify-content: center; }
  }
  @media (max-width: 740px) {
    .navbar { padding-inline: 8px; }
    .nav-right { gap: 0; }
    .user-link::before { inset-inline: 5px; }
    .navbar .hide-sm, .hide-xs { display: none; }
    .navbar .show-sm { display: inline-flex; align-items: center; justify-content: center; }
    .welcome { font-size: .9rem; }
    .nav-center { max-width: calc(100vw - 200px); }
  }
</style>
