<script lang="ts">
  import { t } from '$lib/i18n/langStore';
  import { href } from '$lib/i18n/langStore';
</script>

<section class="legal-page">
  <h1>{$t('seo.legal.title')}</h1>
  <p>{$t('contacts.legal.body')}</p>
  <div class="links">
    <a href={$href('/privacy')}>{$t('seo.privacy.title')}</a>
    <a href={$href('/terms')}>{$t('seo.terms.title')}</a>
  </div>
</section>

<style>
  .legal-page { max-width: 760px; margin: 0 auto; padding: 8rem 1.5rem 5rem; color: #f4e8c2; }
  h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 400; margin-bottom: 1rem; }
  p { color: rgba(244, 232, 194, .78); line-height: 1.7; }
  .links { display: flex; flex-wrap: wrap; gap: .9rem; margin-top: 2rem; }
  a { color: #7ee6ff; text-decoration: underline; text-underline-offset: .2em; }
</style>
