<script lang="ts">
  import { lang, t } from '$lib/i18n/langStore';
</script>

<section class="legal-page">
  <h1>{$t('seo.privacy.title')}</h1>
  <p>{$t('contacts.legal.privacy')}</p>
  <a class="document-link" href="/documents/PyTune_Privacy_Policy_English.pdf" target="_blank" rel="noopener noreferrer">
    {$t('contacts.legal.openPrivacy')}
  </a>
  {#if $lang !== 'en'}<span> ({$t('contacts.legal.language')})</span>{/if}
</section>

<style>
  .legal-page { max-width: 760px; margin: 0 auto; padding: 8rem 1.5rem 5rem; color: #f4e8c2; }
  h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 400; margin-bottom: 1rem; }
  p { color: rgba(244, 232, 194, .78); line-height: 1.7; }
  .document-link { display: inline-block; margin-top: 2rem; color: #7ee6ff; text-decoration: underline; text-underline-offset: .2em; }
</style>
