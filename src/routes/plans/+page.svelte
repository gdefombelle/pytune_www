<script lang="ts">
  import { href } from '$lib/i18n/langStore';
  import ComparePlansModal from '$lib/Plans/ComparePlansModal.svelte';
  import { appHref } from '$lib/navigation/origins';
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { t } from '$lib/i18n/langStore';
  
  let showCompare = false;

  type PlansTab = 'owners' | 'pros' | 'community';
  let activeTab: PlansTab = 'owners';
  type ProsSubTab = 'technicians' | 'schools';
  let activeProsTab: ProsSubTab = 'technicians';

  $: {
    const tabParam = $page.url.searchParams.get('tab');
    if (tabParam === 'pros' || tabParam === 'owners' || tabParam === 'community') {
      activeTab = tabParam;
    }
  }

  function setTab(tab: PlansTab) {
    activeTab = tab;
    goto($href(`/plans?tab=${tab}`), {
      replaceState: true,
      noScroll: true,
      keepFocus: true
    });
  }

</script>

<div
  class="pricing-root min-h-screen w-full bg-cover bg-center bg-no-repeat text-[#F1E8C7]"
  style="background-image: url('/assets/fond-5.webp');"
>
  <div class="pricing-overlay">
    <section class="pricing-page">

      <!-- HERO -->
      <header class="hero">
        <p class="eyebrow">{$t('plans.header.eyebrow')}</p>
        <h1 class="title">{$t('plans.header.title')}</h1>
        <p class="subtitle">
          {$t('plans.header.subtitle')}
        </p>
      </header>

      <!-- TABS -->
    <nav class="tabs-wrap">
        <div class="tabs" role="tablist" aria-label={$t('plans.tabs.label')}>
            <button
            type="button"
            class="tab {activeTab === 'owners' ? 'is-active' : ''}"
            role="tab"
            on:click={() => setTab('owners')}
            >
            {$t('plans.tabs.indy')}
            </button>

            <button
            type="button"
            class="tab {activeTab === 'pros' ? 'is-active' : ''}"
            role="tab"
            on:click={() => setTab('pros')}
            >
            {$t('plans.tabs.pro')}
            </button>

            <button
            type="button"
            class="tab {activeTab === 'community' ? 'is-active' : ''}"
            role="tab"
            on:click={() => setTab('community')}
            >
            {$t('plans.tabs.community')}
            </button>
        </div>

        <p class="tabs-subtitle">
            {#if activeTab === 'owners'}
            {$t('plans.tabs.ownersIntro')}
            {:else if activeTab === 'pros'}
            {$t('plans.tabs.proIntro')}
            {:else}
            {$t('plans.tabs.communityIntro')}
            {/if}
        </p>
                {#if activeTab === 'pros'}
                  <div class="pros-subtabs">
                    <button
                      type="button"
                      class="pros-subtab {activeProsTab === 'technicians' ? 'is-active' : ''}"
                      on:click={() => (activeProsTab = 'technicians')}
                    >
                      {$t('plans.tabs.workshops')}
                    </button>

                    <button
                      type="button"
                      class="pros-subtab {activeProsTab === 'schools' ? 'is-active' : ''}"
                      on:click={() => (activeProsTab = 'schools')}
                    >
                      {$t('plans.tabs.schools')}
                    </button>
                  </div>

                  <p class="tabs-subtitle tabs-subtitle-pro">
                    {#if activeProsTab === 'technicians'}
                      {$t('plans.tabs.workshopsIntro')}
                    {:else}
                      {$t('plans.tabs.schoolsIntro')}
                    {/if}
                  </p>
                {/if}
    </nav>

      <!-- PLANS GRID -->
      <section class="plans-grid">
        {#if activeTab === 'owners'}
            <!-- FREE -->
            <article class="plan-card plan-free">
            <div class="card-glow"></div>

            <div class="card-inner">
                <div class="plan-top">
                <div class="plan-strip plan-strip-free">
                    <span class="strip-label">{$t('plans.indy.solo.strip')}</span>
                    <span class="strip-pill">🎁 {$t('plans.indy.solo.badge')}</span>
                </div>
                <h2 class="plan-name">{$t('plans.indy.solo.name')}</h2>
                <p class="plan-scale">{$t('plans.indy.solo.scale')}</p>
                <p class="plan-persona">
                    {$t('plans.indy.solo.persona')}
                </p>
                <p class="plan-price">{$t('plans.indy.solo.price')}</p>
                <p class="plan-tagline">
                    {$t('plans.indy.solo.tagline')}
                </p>
                </div>

                <ul class="features">
                <li>{$t('plans.indy.solo.feat1')}</li>
                <li>{$t('plans.indy.solo.feat2')}</li>
                <li>{$t('plans.indy.solo.feat3')}</li>
                <li>{$t('plans.indy.solo.feat4')}</li>
                <li>{$t('plans.indy.solo.feat5')}</li>
                </ul>

                <a
                    class="cta main-cta"
                    href={appHref('/get-started')}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {$t('plans.indy.solo.cta')}
                </a>
            </div>
            </article>

            <!-- INDY -->
            <article class="plan-card">
            <div class="card-glow"></div>

            <div class="card-inner">
                <div class="plan-top">
                <div class="plan-strip">
                    <span class="strip-label">{$t('plans.indy.multi.strip')}</span>
                </div>
                <h2 class="plan-name">🎶 {$t('plans.indy.multi.name')}</h2>
                <p class="plan-scale">{$t('plans.indy.multi.scale')}</p>
                <p class="plan-persona">
                    {$t('plans.indy.multi.persona')}
                </p>
                <p class="plan-price">{$t('plans.indy.multi.price')}</p>
                </div>

                <ul class="features">
                <li>{$t('plans.indy.multi.feat1')}</li>
                <li>{$t('plans.indy.multi.feat2')}</li>
                <li>{$t('plans.indy.multi.feat3')}</li>
                </ul>

                <a href={$href('/plan-indy')} class="cta">{$t('plans.indy.view')}</a>
            </div>
            </article>
        {/if}
                {#if activeTab === 'pros' && activeProsTab === 'technicians'}
                  <!-- PRO STARTER -->
                  <article class="plan-card plan-pro-starter">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip">
                          <span class="strip-label">{$t('plans.pro.starter.strip')}</span>
                          <span class="strip-pill">{$t('plans.pro.starter.badge')}</span>
                        </div>
                        <h2 class="plan-name">🧭 {$t('plans.pro.starter.name')}</h2>
                        <p class="plan-persona">
                          {$t('plans.pro.starter.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.pro.starter.price')}</p>
                        <p class="plan-tagline">
                          {$t('plans.pro.starter.tagline')}
                        </p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.pro.starter.feat1')}</li>
                        <li>{$t('plans.pro.starter.feat2')}</li>
                      </ul>

                      <a href={appHref('/subscribe?plan=pro_starter')} class="cta" target="_blank" rel="noopener noreferrer">
                        {$t('plans.pro.starter.cta')}
                      </a>
                    </div>
                  </article>

                  <!-- PRO -->
                  <article class="plan-card plan-pro">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip plan-strip-pro">
                          <span class="strip-label">{$t('plans.pro.main.strip')}</span>
                          <span class="strip-pill">{$t('plans.pro.main.badge')}</span>
                        </div>
                        <h2 class="plan-name">🎹 {$t('plans.pro.main.name')}</h2>
                        <p class="plan-persona">
                          {$t('plans.pro.main.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.pro.main.price')}</p>
                        <p class="plan-tagline">
                          {$t('plans.pro.main.tagline')}
                        </p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.pro.main.feat1')}</li>
                        <li>{$t('plans.pro.main.feat2')}</li>
                        <li>{$t('plans.pro.main.feat3')}</li>
                        <li>{$t('plans.pro.main.feat4')}</li>
                        <li>{$t('plans.pro.main.feat5')}</li>
                      </ul>

                      <a href={$href('/plan-pro')} class="cta main-cta">{$t('plans.pro.view')}</a>
                    </div>
                  </article>

                  <!-- ENTERPRISE -->
                  <article class="plan-card plan-enterprise">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip plan-strip-enterprise">
                          <span class="strip-label">{$t('plans.partners')}</span>
                          <span class="strip-pill">{$t('plans.pro.enterprise.networks')}</span>
                        </div>
                        <h2 class="plan-name">🏢 {$t('plans.pro.enterprise.name')}</h2>
                        <p class="plan-persona plan-persona-blue">
                          {$t('plans.pro.enterprise.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.pro.enterprise.price')}</p>
                        <p class="plan-tagline">
                          {$t('plans.pro.enterprise.tagline')}
                        </p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.pro.enterprise.feat1')}</li>
                        <li>{$t('plans.pro.enterprise.feat2')}</li>
                        <li>{$t('plans.pro.enterprise.feat3')}</li>
                        <li>{$t('plans.pro.enterprise.feat4')}</li>
                      </ul>

                      <a href={$href('/plan-enterprise')} class="cta">{$t('plans.pro.enterprise.view')}</a>
                    </div>
                  </article>
                {/if}

                {#if activeTab === 'pros' && activeProsTab === 'schools'}
                  <!-- SCHOOL / STUDIO -->
                  <article class="plan-card plan-schools">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip plan-strip-schools">
                          <span class="strip-label">{$t('plans.school.strip')}</span>
                          <span class="strip-pill">{$t('plans.school.access')}</span>
                        </div>
                        <h2 class="plan-name">🎼 Studio / School</h2>
                        <p class="plan-persona plan-persona-schools">
                          {$t('plans.school.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.school.price')}</p>
                        <p class="plan-tagline">
                          {$t('plans.school.tagline')}
                        </p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.school.workspace')}</li>
                        <li>{$t('plans.school.history')}</li>
                        <li>{$t('plans.school.diagnosis')}</li>
                        <li>{$t('plans.school.reports')}</li>
                        <li>{$t('plans.school.team')}</li>
                      </ul>

                      <a href={$href('/contacts/enterprise')} class="cta main-cta">{$t('plans.school.contact')}</a>
                    </div>
                  </article>

                  <!-- CONSERVATORY PLUS -->
                  <article class="plan-card plan-conservatory">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip plan-strip-conservatory">
                          <span class="strip-label">{$t('plans.conservatory.strip')}</span>
                          <span class="strip-pill">{$t('plans.conservatory.level')}</span>
                        </div>
                        <h2 class="plan-name">🎓 Conservatory+</h2>
                        <p class="plan-persona plan-persona-schools">
                          {$t('plans.conservatory.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.conservatory.price')}</p>
                        <p class="plan-tagline">
                          {$t('plans.conservatory.tagline')}
                        </p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.conservatory.included')}</li>
                        <li>{$t('plans.conservatory.sites')}</li>
                        <li>{$t('plans.conservatory.roles')}</li>
                        <li>{$t('plans.conservatory.support')}</li>
                        <li>{$t('plans.conservatory.export')}</li>
                      </ul>

                      <a href={$href('/contacts/enterprise')} class="cta">{$t('plans.conservatory.contact')}</a>
                    </div>
                  </article>

                  <!-- EDUCATION ENTERPRISE -->
                  <article class="plan-card plan-enterprise">
                    <div class="card-glow"></div>

                    <div class="card-inner">
                      <div class="plan-top">
                        <div class="plan-strip plan-strip-enterprise">
                          <span class="strip-label">{$t('plans.partners')}</span>
                        </div>
                        <h2 class="plan-name">🏢 Education Enterprise</h2>
                        <p class="plan-persona plan-persona-blue">
                          {$t('plans.education.persona')}
                        </p>
                        <p class="plan-price">{$t('plans.education.price')}</p>
                      </div>

                      <ul class="features">
                        <li>{$t('plans.education.dedicated')}</li>
                        <li>{$t('plans.education.organization')}</li>
                        <li>{$t('plans.education.integration')}</li>
                        <li>{$t('plans.education.branding')}</li>
                        <li>{$t('plans.education.support')}</li>
                      </ul>

                      <a href={$href('/contacts/enterprise')} class="cta">{$t('plans.education.contact')}</a>
                    </div>
                  </article>
                {/if}
        <!-- CHURCH & COMMUNITY (2e rangée, centré) -->
        {#if activeTab === 'community'}
            <article class="plan-card plan-faith">
            <div class="card-glow"></div>

            <div class="card-inner">
                <div class="plan-top">
                <div class="plan-strip plan-strip-faith">
                    <span class="strip-label">{$t('plans.community.strip')}</span>
                </div>
                <h2 class="plan-name">{$t('plans.community.name')}</h2>
                <p class="plan-persona plan-persona-faith">
                    {$t('plans.community.persona')}
                </p>
                <p class="plan-price">{$t('plans.community.price')}</p>
                <p class="plan-tagline">
                    {$t('plans.community.tagline')}
                </p>
                </div>

                <ul class="features">
                <li>{$t('plans.community.pianos')}</li>
                <li>{$t('plans.community.pro')}</li>
                <li>{$t('plans.community.access')}</li>
                <li>{$t('plans.community.privacy')}</li>
                <li>{$t('plans.community.brand')}</li>
                </ul>

                <a href={$href('/plan-faith')} class="cta faith-cta">{$t('plans.community.view')}</a>
            </div>
            </article>
        {/if}
        
      </section>

      <!-- COMPARE BUTTON -->
    {#if activeTab !== 'community'}
    <button class="compare-btn" on:click={() => (showCompare = true)}>
        {$t('plans.compare.cta')} →
    </button>
    {/if}

      <!-- HIGHLIGHT BAND -->
      <div class="highlight-band">
        <p>
          🎹 <strong>{$t('plans.footer.title')}</strong><br />
          {$t('plans.footer.body')}
        </p>
      </div>

      {#if showCompare}
        <ComparePlansModal on:close={() => (showCompare = false)} />
      {/if}
    </section>
  </div>
</div>

<style>
  .pricing-root {
    position: relative;
  }

  .pricing-overlay {
    min-height: 100vh;
    background: radial-gradient(circle at top, rgba(0, 0, 0, 0.3), #020508 70%);
    backdrop-filter: blur(4px);
  }

  .pricing-page {
    max-width: 1300px;
    margin: 0 auto;
    padding: 4.5rem 1.5rem 3rem;
  }

  /* HERO */
  .hero {
    text-align: center;
    margin-bottom: 2.8rem;
  }

  .eyebrow {
    font-size: 0.75rem;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: #5fd4ff;
    margin-bottom: 0.4rem;
  }

  .title {
    font-size: 2.5rem;
    font-weight: 600;
    color: #33cc66;
    text-shadow: 0 0 16px rgba(51, 204, 102, 0.45);
    margin-bottom: 0.5rem;
  }

  .subtitle {
    color: #f4e8c2cc;
    font-size: 1.1rem;
    max-width: 520px;
    margin: 0 auto;
  }
  .tabs-wrap {
  max-width: 980px;
  margin: 0 auto;
  margin-top: 1.3rem;
  text-align: center;
}

.tabs {
  justify-content: center;
}

.tabs-subtitle {
  margin-top: 0.8rem;
  color: #f4e8c2cc;
  font-size: 0.95rem;
}
  .pros-subtabs {
    margin-top: 1rem;
    display: inline-flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .pros-subtab {
    border: 1px solid rgba(95, 212, 255, 0.3);
    background: rgba(2, 9, 14, 0.88);
    color: #bfefff;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    cursor: pointer;
    font-size: 0.82rem;
    letter-spacing: 0.03em;
    transition: all 0.2s ease;
  }

  .pros-subtab:hover {
    border-color: rgba(95, 212, 255, 0.7);
    box-shadow: 0 0 14px rgba(95, 212, 255, 0.18);
  }

  .pros-subtab.is-active {
    border-color: #33cc66;
    color: #d8ffe5;
    background: rgba(10, 30, 18, 0.92);
    box-shadow: 0 0 16px rgba(51, 204, 102, 0.25);
  }

  .tabs-subtitle-pro {
    margin-top: 0.9rem;
  }

  /* GRID */
  .plans-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.6rem;
    align-items: stretch;
    margin-top: 2.5rem;
  }

  /* CARD BASE */
  .plan-card {
    position: relative;
    border-radius: 1.4rem;
    overflow: hidden;
    background: #020509;
    border: 1px solid #0c141b;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    display: flex;
  }

  .plan-card:hover {
    transform: translateY(-4px);
    border-color: #1fb6ff99;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.95);
  }

  .plan-card.plan-free:hover,
  .plan-card.plan-pro:hover {
    border-color: #2dc34a;
    box-shadow: 0 26px 70px rgba(0, 0, 0, 0.98);
  }

  .card-glow {
    pointer-events: none;
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      radial-gradient(circle at 20% 0%, rgba(31, 182, 255, 0.22), transparent 55%),
      radial-gradient(circle at 80% 120%, rgba(45, 195, 74, 0.18), transparent 55%);
    opacity: 0.8;
    mix-blend-mode: screen;
  }

  .card-inner {
    position: relative;
    z-index: 1;
    padding: 1.8rem 1.7rem 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  }

  .plan-top {
    margin-bottom: 0.4rem;
  }

  .plan-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.25rem 0.7rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #041421, #031019);
    border: 1px solid rgba(95, 212, 255, 0.65);
    margin-bottom: 0.9rem;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #8fe3ff;
  }

  .plan-strip-free {
    border-color: rgba(45, 195, 74, 0.9);
    box-shadow: 0 0 14px rgba(45, 195, 74, 0.55);
  }

  .plan-strip-pro {
    border-color: #ffd700aa;
    box-shadow: 0 0 16px rgba(255, 215, 0, 0.55);
  }

  .plan-strip-enterprise {
    border-color: #b26bffaa;
  }

  .plan-strip-faith {
    border-color: #aaf0c1dd;
  }

  .strip-label {
    font-weight: 500;
  }

  .strip-pill {
    padding: 0.18rem 0.65rem;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.6);
    border: 1px solid currentColor;
    font-size: 0.65rem;
  }

  .plan-name {
    font-size: 1.4rem;
    margin: 0 0 0.2rem;
    color: #f4e8c2;
  }

  .plan-scale {
    font-size: 0.8rem;
    color: #8fa3ad;
    letter-spacing: 0.02em;
    margin: 0 0 0.4rem;
  }

  .plan-persona {
    font-size: 0.88rem;
    font-style: italic;
    color: #ffd700cc;
    margin: 0 0 0.5rem;
  }

  .plan-persona-blue {
    color: #5fd4ff;
  }

  .plan-persona-faith {
    color: #aaf0c1;
  }

  .plan-price {
    font-size: 0.95rem;
    color: #2dc34a;
    margin-bottom: 0.2rem;
  }

  .plan-tagline {
    font-size: 0.82rem;
    color: #f4e8c2b3;
    margin: 0.1rem 0 0.4rem;
  }

  .features {
    list-style: none;
    padding: 0;
    margin: 0.4rem 0 0.8rem;
    font-size: 0.88rem;
    color: #e3e3e3;
  }

  .features li + li {
    margin-top: 0.25rem;
  }

  /* CTA */
  .cta {
    margin-top: auto;
    align-self: center;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.6rem 1.6rem;
    border-radius: 999px;
    border: 1px solid #1fb6ffcc;
    background: #020a12;
    color: #8fe3ff;
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: all 0.23s ease;
  }

  .cta:hover {
    background: rgba(31, 182, 255, 0.18);
    box-shadow: 0 0 18px rgba(31, 182, 255, 0.65);
  }

  .main-cta {
    border-color: #2dc34a;
    color: #c9ffd6;
    background: #020b05;
  }

  .main-cta:hover {
    background: rgba(45, 195, 74, 0.15);
    box-shadow: 0 0 20px rgba(45, 195, 74, 0.8);
  }

  .faith-cta {
    border-color: #aaf0c1;
    color: #0b1810;
    background: #aaf0c1;
  }

  .faith-cta:hover {
    background: #c0f4d0;
    box-shadow: 0 0 18px rgba(170, 240, 193, 0.7);
  }

  /* COMPARE BUTTON & HIGHLIGHT */
  .compare-btn {
    margin: 2.5rem auto 0;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: none;
    border-radius: 999px;
    border: 1px solid #33cc66;
    color: #33cc66;
    padding: 0.55rem 1.4rem;
    cursor: pointer;
    font-size: 0.92rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: all 0.2s ease;
  }

  .compare-btn:hover {
    background: rgba(51, 204, 102, 0.12);
    box-shadow: 0 0 16px rgba(51, 204, 102, 0.6);
  }

  .highlight-band {
    margin-top: 3rem;
    text-align: center;
    max-width: 760px;
    margin-left: auto;
    margin-right: auto;
    font-size: 1.02rem;
    color: #f4e8c2dd;
  }

  .highlight-band strong {
    color: #ffd700;
  }

  @media (max-width: 768px) {
    .pricing-page {
      padding-top: 4rem;
    }
    .plans-grid {
      grid-template-columns: 1fr;
    }
  }

  .plan-pro-starter {
  border-color: #1fb6ff55;
}
</style>
