<script lang="ts">
  import { href } from '$lib/i18n/langStore';
  import { t } from '$lib/i18n/langStore';
  import { appHref } from '$lib/navigation/origins';
  import Photo, { type PhotoName } from '$lib/photo/Photo.svelte';

  const community: { key: string; path: string; photo: PhotoName; alt: string }[] = [
    { key: 'church', path: '/for/churches-community#church', photo: 'gospel-chorale', alt: 'photo.community.church.alt' },
    { key: 'synagogue', path: '/for/churches-community#synagogue', photo: 'synagogue-piano', alt: 'photo.community.synagogue.alt' },
    { key: 'conservatory', path: '/for/schools#conservatory', photo: 'conservatoire-pianos', alt: 'photo.training.fleet.alt' },
    { key: 'training', path: '/for/schools', photo: 'formation-salle', alt: 'photo.training.hero.alt' }
  ];
</script>

<div
  class="min-h-screen w-full bg-cover bg-center bg-no-repeat text-[#F1E8C7]"
  style="background-image: url('/assets/fond-5.webp');"
>
  <!-- HERO -->
  <section
    class="max-w-[1500px] mx-auto pt-12 md:pt-20 pb-20 px-6
           flex flex-col md:flex-row items-center gap-12"
  >
    <div class="relative flex justify-center w-full md:w-1/2">
      <div
        class="absolute inset-0 blur-3xl opacity-40
               bg-[radial-gradient(circle,rgba(255,215,130,0.32),transparent_70%)]"
      ></div>

      <picture>
        <source srcset="/assets/logo-dog-BEST-FRIEND-GOLD.avif" type="image/avif" />
        <img
          src="/assets/logo-dog-BEST-FRIEND-GOLD.webp"
          width="841"
          height="858"
          fetchpriority="high"
          decoding="async"
          alt="PyTune"
          class="w-[380px] md:w-[440px] lg:w-[500px] drop-shadow-xl select-none"
        />
      </picture>
    </div>

    <div class="w-full md:w-1/2 text-center md:text-left space-y-6">
      <div class="text-xs tracking-[0.35em] uppercase text-[#F4E8C2]/70">
        PYTUNE ™ · {$t('discover.hero.baseline')}
      </div>

      <h1 class="text-3xl md:text-5xl font-semibold leading-tight text-[#F4E8C2]">
        {$t('discover.hero.title')}
      </h1>

      <p class="text-lg md:text-xl text-[#F4E8C2]/85 font-light max-w-[600px]">
        {$t('discover.hero.subtitle')}
      </p>
    </div>
  </section>

  <!-- AIGUILLAGE -->
  <section class="max-w-[1300px] mx-auto px-6 pb-20 text-center">
    <h2 class="text-3xl md:text-4xl font-light tracking-wide mb-4 text-[#F4E8C2]">
      {$t('discover.routing.title')}
    </h2>

    <p class="text-[#F4E8C2]/70 max-w-[700px] mx-auto mb-12 text-[15px] leading-relaxed">
      {$t('discover.routing.intro')}
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <a
        href={$href('/for/piano-owners')}
        class="group h-full flex flex-col overflow-hidden rounded-3xl bg-[#020509]
               border border-[#0f1d15]
               hover:border-[#2dc34a]/70
               hover:shadow-[0_0_50px_rgba(45,195,74,0.25)]
               transition-all duration-500 text-left"
      >
        <div class="thumb indy">
          <Photo name="indy-fenetre" alt={$t('photo.indy.hero.alt')}
            sizes="(max-width: 767px) 160vw, 1000px" />
          <span class="audience text-[#a3ffb8]">Indy</span>
        </div>

        <div class="flex flex-col grow p-8">
          <h3 class="text-2xl text-[#a3ffb8] mb-4 font-medium">
            {$t('discover.routing.card1.title')}
          </h3>

          <p class="text-[#F4E8C2]/80 mb-6 leading-relaxed text-[15px]">
            {#each $t('discover.routing.card1.lines') as line}
              {line}<br />
            {/each}
          </p>

          <div class="mt-auto uppercase text-[12px] tracking-[0.2em] text-[#2dc34a]">
            {$t('discover.routing.card1.cta')} →
          </div>
        </div>
      </a>

      <a
        href={$href('/for/technicians-workshops')}
        class="group h-full flex flex-col overflow-hidden rounded-3xl bg-[#020509]
               border border-[#1a3040]
               hover:border-[#1fb6ff]/70
               hover:shadow-[0_0_60px_rgba(31,182,255,0.3)]
               transition-all duration-500 text-left"
      >
        <div class="thumb pro">
          <Photo name="accordeur-scene" alt={$t('photo.pro.hero.alt')}
            sizes="(max-width: 767px) 160vw, 1000px" />
          <span class="audience text-[#5fd4ff]">Pro</span>
        </div>

        <div class="flex flex-col grow p-8">
          <h3 class="text-2xl text-[#5fd4ff] mb-4 font-medium">
            {$t('discover.routing.card2.title')}
          </h3>

          <p class="text-[#F4E8C2]/80 mb-6 leading-relaxed text-[15px]">
            {#each $t('discover.routing.card2.lines') as line}
              {line}<br />
            {/each}
          </p>

          <div class="mt-auto uppercase text-[12px] tracking-[0.2em] text-[#1fb6ff]">
            {$t('discover.routing.card2.cta')} →
          </div>
        </div>
      </a>
    </div>
  </section>

  <!-- COMMUNAUTÉ -->
  <section class="max-w-[1300px] mx-auto px-6 pb-20 text-center">
    <h2 class="text-3xl md:text-4xl font-light tracking-wide mb-4 text-[#F4E8C2]">
      {$t('discover.routing.community.title')}
    </h2>
    <p class="text-[#F4E8C2]/70 mb-12 text-[15px]">{$t('discover.routing.community.intro')}</p>

    <a
      href={$href('/for/churches-community')}
      class="association mb-8 block relative overflow-hidden rounded-3xl bg-[#020509] text-left
             border border-[#2a2416] hover:border-[#ffd87a]/60
             hover:shadow-[0_0_50px_rgba(255,216,122,0.2)] transition-all duration-500"
    >
      <div class="thumb wide">
        <Photo name="association-enfants" alt={$t('photo.community.hero.alt')}
          sizes="(max-width: 767px) 100vw, 860px" />
      </div>
      <div class="words px-8 pb-8 pt-5">
        <h3 class="text-3xl md:text-4xl text-[#ffd87a] mb-3 font-semibold">
          {$t('discover.routing.community.cards.association.title')}
        </h3>
        <p class="text-[#F4E8C2]/80 text-[15px] md:text-[17px]">
          {$t('discover.routing.community.cards.association.text')} <span class="text-[#ffd87a]">→</span>
        </p>
        <p class="mt-3 text-[#a3ffb8] text-[17px] font-semibold">{$t('discover.routing.community.free')}</p>
      </div>
    </a>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {#each community as card}
        <a
          href={$href(card.path)}
          class="group h-full flex flex-col overflow-hidden rounded-3xl bg-[#020509] text-left
                 border border-[#2a2416] hover:border-[#ffd87a]/60
                 hover:shadow-[0_0_50px_rgba(255,216,122,0.2)] transition-all duration-500"
        >
          <div class="thumb {card.key}">
            <Photo name={card.photo} alt={$t(card.alt)}
              sizes="(max-width: 639px) 120vw, 780px" />
          </div>
          <div class="px-8 pb-8 pt-5">
            <h3 class="text-3xl text-[#ffd87a] mb-3 font-semibold">
              {$t(`discover.routing.community.cards.${card.key}.title`)}
            </h3>
            <p class="text-[#F4E8C2]/80 text-[15px]">
              {$t(`discover.routing.community.cards.${card.key}.text`)} <span class="text-[#ffd87a]">→</span>
            </p>
            {#if card.key === 'church' || card.key === 'synagogue'}
              <p class="mt-3 text-[#a3ffb8] text-[17px] font-semibold">{$t('discover.routing.community.free')}</p>
            {/if}
          </div>
        </a>
      {/each}
    </div>
  </section>

  <!-- PREUVE -->
  <section class="max-w-[1100px] mx-auto px-6 pb-20">
    <h2 class="text-2xl md:text-3xl font-light text-center text-[#F4E8C2] mb-10">
      {$t('discover.proof.title')}
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('discover.proof.point1.title')}</h3>
        <p class="text-[#F4E8C2]/75 text-[15px] leading-relaxed">{$t('discover.proof.point1.body')}</p>
      </div>
      <div>
        <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('discover.proof.point2.title')}</h3>
        <p class="text-[#F4E8C2]/75 text-[15px] leading-relaxed">{$t('discover.proof.point2.body')}</p>
      </div>
      <div>
        <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('discover.proof.point3.title')}</h3>
        <p class="text-[#F4E8C2]/75 text-[15px] leading-relaxed">{$t('discover.proof.point3.body')}</p>
      </div>
      <div>
        <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('discover.proof.point4.title')}</h3>
        <p class="text-[#F4E8C2]/75 text-[15px] leading-relaxed">{$t('discover.proof.point4.body')}</p>
      </div>
    </div>
  </section>

  <!-- CTA FINAL -->
  <section class="max-w-[800px] mx-auto px-6 pb-24 text-center">
    <p class="text-lg text-[#F4E8C2]/85 mb-6">
      {$t('discover.final.text')}
    </p>

    <a
      href={appHref('/piano-identify')}
      target="_blank"
      rel="noopener noreferrer"
      class="inline-block px-10 py-4 rounded-full
             bg-[#2dc34a]/15 border border-[#2dc34a]
             text-[#a3ffb8] text-lg font-medium
             hover:bg-[#2dc34a]/25
             hover:shadow-[0_0_30px_#2dc34aAA]
             transition"
    >
      {$t('discover.final.cta')} →
    </a>
  </section>
</div>

<style>
  /* Les photos sont larges : on resserre sur le pianiste et sur l'accordeur. */
  .thumb { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #000; }
  .thumb :global(img) {
    height: 100%;
    object-position: var(--at, center) !important;
    transform: scale(var(--zoom));
    transform-origin: var(--focus);
    transition: transform 0.7s ease;
  }
  .indy { --zoom: 1.5; --focus: 78% 70%; }
  .pro { --zoom: 1.6; --focus: 52% 62%; }
  /* Communauté : photo presque entière, pour garder les écrans en couleur. */
  .church, .synagogue, .conservatory, .training { --zoom: 1; --focus: center; aspect-ratio: 4 / 3; }
  .church { --at: 50% 88%; }
  .synagogue { --at: 50% 70%; }
  /* Association : photo à droite, textes à gauche, fondus l'un dans l'autre. */
  .wide { --zoom: 1; --focus: 70% 60%; --at: 50% 60%; aspect-ratio: 1; }
  @media (min-width: 768px) {
    .wide { width: 68%; margin-left: auto; aspect-ratio: 17 / 10; }
    .words { position: absolute; inset: 0 62% 0 0; display: flex; flex-direction: column; justify-content: center; }
  }
  .thumb::after {
    content: '';
    position: absolute;
    inset: 50% 0 0;
    background: linear-gradient(transparent, #020509);
  }
  .church::after, .synagogue::after, .conservatory::after, .training::after { inset: 92% 0 0; }
  .wide::after { inset: 92% 0 0; }
  @media (min-width: 768px) {
    .wide::after { inset: 0 60% 0 0; background: linear-gradient(90deg, #020509, transparent); }
  }
  .audience {
    position: absolute;
    z-index: 1;
    left: 2rem;
    bottom: 0.25rem;
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    font-weight: 600;
    line-height: 1.1;
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    :global(a:hover) > .thumb :global(img) { transform: scale(calc(var(--zoom) * 1.04)); }
  }
</style>
