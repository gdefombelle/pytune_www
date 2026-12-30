<script lang="ts">
  import { t } from '$lib/i18n/langStore';
  import { href } from '$lib/i18n/langStore';
  import PlanCard from '$lib/Plans/PlanCard.svelte';
</script>

<div
  class="fh-root min-h-screen w-full bg-cover bg-center bg-no-repeat text-[#F1E8C7]"
  style="background-image: url('/assets/fond-5.webp');"
>
  <div class="fh-overlay">
    <main class="fh-page">
      <!-- HERO -->
      <header class="hero">
        <p class="eyebrow">PYTUNE · FAITH &amp; HARMONY</p>
        <h1 class="title">{$t('faithPage.edition')}</h1>
        <p class="tagline">
          {$t('faithPage.intro')}
        </p>
      </header>

      <!-- PLAN CARD -->
      <section class="plans">
        <PlanCard
          variant="pricing"
          title="Faith & Harmony"
          price={$t('plans.community.price')}

          badge={{
            label: $t('plans.community.strip'),
            pill: $t('faithPage.pill'),
            accent: 'emerald'
          }}

          persona={$t('faithPage.persona')}
          tagline={$t('faithPage.tagline')}

          features={[
            $t('plans.community.pianos'),
            $t('plans.community.pro'),
            $t('faithPage.directors'),
            $t('faithPage.support'),
            $t('faithPage.privacy')
          ]}

          cta={{
            label: $t('faithPage.request'),
            href: $href('/contacts/community'),
            primary: true
          }}
        />
      </section>

      <!-- VALUES -->
      <section class="values">
        <div class="values-inner">
          <h2>{$t('faithPage.care')}</h2>
          <p>
            {$t('faithPage.careBody')}
          </p>
        </div>
      </section>

      <!-- FEATURES -->
      <section class="features">
        <div class="features-inner">
          <h2>{$t('faithPage.benefits')}</h2>
          <div class="grid">
            <div class="item">
              <h3>{$t('faithPage.access')}</h3>
              <p>
                {$t('faithPage.accessBody')}
              </p>
            </div>
            <div class="item">
              <h3>{$t('faithPage.team')}</h3>
              <p>
                {$t('faithPage.teamBody')}
              </p>
            </div>
            <div class="item">
              <h3>{$t('faithPage.guidance')}</h3>
              <p>
                {$t('faithPage.guidanceBody')}
              </p>
            </div>
            <div class="item">
              <h3>{$t('faithPage.data')}</h3>
              <p>
                {$t('faithPage.dataBody')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="fh-cta">
        <div class="fh-cta-inner">
          <h2>{$t('faithPage.join')}</h2>
          <p>{$t('faithPage.joinBody')}</p>
          <a href={$href('/contacts/community')} class="cta-main">
            {$t('faithPage.cta')}
          </a>
        </div>
      </section>
    </main>
  </div>
</div>

<style>
  .fh-root {
    position: relative;
  }

  .fh-overlay {
    min-height: 100vh;
    background: radial-gradient(circle at top, rgba(0, 0, 0, 0.35), #020509 70%);
    backdrop-filter: blur(4px);
  }

  .fh-page {
    max-width: 1100px;
    margin: 0 auto;
    padding: 4.5rem 1.5rem 3.5rem;
  }

  /* HERO */

  .hero {
    text-align: center;
    margin-bottom: 2.6rem;
  }

  .eyebrow {
    font-size: 0.75rem;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: #aaf0c1;
    margin-bottom: 0.3rem;
  }

  .title {
    font-size: 2.4rem;
    font-weight: 600;
    color: #aaf0c1;
    text-shadow: 0 0 14px rgba(170, 240, 193, 0.5);
    margin-bottom: 0.4rem;
  }

  .tagline {
    color: #ffd700;
    font-size: 1.05rem;
    max-width: 620px;
    margin: 0 auto;
  }

  /* PLAN */

  .plans {
    display: flex;
    justify-content: center;
    margin-top: 2.1rem;
    margin-bottom: 2.8rem;
  }

  /* VALUES */

  .values {
    margin-bottom: 3rem;
  }

  .values-inner {
    border-radius: 1.6rem;
    background: #020509;
    border: 1px solid rgba(170, 240, 193, 0.6);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85);
    padding: 1.9rem 1.6rem 2.1rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .values-inner h2 {
    color: #aaf0c1;
    margin-bottom: 0.9rem;
    text-align: center;
  }

  .values-inner p {
    color: #f4f4dd;
    line-height: 1.7;
    max-width: 720px;
    margin: 0 auto;
    text-align: center;
  }

  /* FEATURES */

  .features {
    margin-bottom: 3.2rem;
  }

  .features-inner {
    border-radius: 1.6rem;
    background: #05070a;
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 2rem 1.7rem 2.3rem;
    max-width: 950px;
    margin: 0 auto;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85);
  }

  .features-inner h2 {
    color: #ffd700;
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.4rem;
  }

  .item {
    background: #070913;
    border-radius: 1rem;
    padding: 1rem 1.2rem;
    border: 1px solid rgba(170, 240, 193, 0.28);
  }

  .item h3 {
    color: #aaf0c1;
    margin-bottom: 0.45rem;
  }

  .item p {
    font-size: 0.94rem;
    color: #f4f4dd;
  }

  /* CTA */

  .fh-cta {
    margin-top: 3rem;
  }

  .fh-cta-inner {
    border-radius: 1.4rem;
    background: radial-gradient(circle at top, #111 0%, #02070a 70%);
    border: 1px solid rgba(170, 240, 193, 0.8);
    box-shadow: 0 0 22px rgba(170, 240, 193, 0.9);
    padding: 1.8rem 1.6rem 2rem;
    text-align: center;
  }

  .fh-cta-inner h2 {
    color: #aaf0c1;
    margin-bottom: 0.4rem;
  }

  .fh-cta-inner p {
    color: #f4f4dd;
    margin-bottom: 1.1rem;
  }

  .cta-main {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem 1.7rem;
    border-radius: 999px;
    background: #aaf0c1;
    color: #020409;
    font-weight: 700;
    font-size: 0.95rem;
    text-decoration: none;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border: 1px solid #aaf0c1;
    box-shadow: 0 0 18px rgba(170, 240, 193, 0.9);
    transition: all 0.2s ease;
  }

  .cta-main:hover {
    background: #8cdba6;
    box-shadow: 0 0 24px rgba(170, 240, 193, 1);
  }

  @media (max-width: 768px) {
    .fh-page {
      padding-top: 4rem;
    }
    .title {
      font-size: 2.1rem;
    }
  }
</style>
