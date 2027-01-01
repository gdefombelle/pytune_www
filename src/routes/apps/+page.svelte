<script lang="ts">
  import { lang, t } from '$lib/i18n/langStore';
  import type fr from '$lib/i18n/locales/fr.json';
  import { appHref } from '$lib/navigation/origins';
  import { tools } from '$lib/navigation/tools';

  type Copy = {
    name: string;
    what: string;
    text: string;
    places: Record<string, string>;
    alt?: string;
    link?: string;
    questions?: string[];
  };
  const apps: typeof fr.toolbox = $derived($t('toolbox'));
  const copy = $derived(apps.tools as Record<string, Copy>);
  const shot = (name: string) => `/assets/apps/${name}-${$lang === 'fr' ? 'fr' : 'en'}.webp`;
</script>

<article>
  <header>
    <h1>{apps.title}</h1>
    <p>{apps.lead}</p>
    <ul class="index">
      {#each tools as tool}
        <li><a href={'#' + tool.id}><strong>{copy[tool.id].name}</strong><span>{copy[tool.id].what}</span></a></li>
      {/each}
    </ul>
  </header>

  {#each tools as tool, i}
    {@const item = copy[tool.id]}
    <section id={tool.id} class:reverse={i % 2 === 1}>
      <div class="visual {tool.id}">
        {#if tool.id === 'studio'}
          <div class="laptop"><img src={shot('studio')} alt={item.alt} width="1366" height="854" /></div>
        {:else if tool.id === 'pocket'}
          <img class="phone back" src={shot('pocket-piano')} alt="" width="640" height="1340" loading="lazy" />
          <img class="phone" src={shot('pocket-diag')} alt={item.alt} width="640" height="1387" loading="lazy" />
        {:else if tool.id === 'tuner'}
          <img class="phone" src={shot('tuner')} alt={item.alt} width="1600" height="738" loading="lazy" />
        {:else if tool.id === 'watch'}
          <img src={shot('watch')} alt={item.alt} width="1600" height="846" loading="lazy" />
        {:else}
          {#each item.questions ?? [] as question}<p>{question}</p>{/each}
        {/if}
      </div>

      <div class="copy">
        <h2>{item.name}</h2>
        <h3>{item.what}</h3>
        <p>{item.text}</p>
        <dl>
          {#each tool.places as [place, status]}
            <div><dt>{item.places[place]}</dt><dd class={status}>{$t('photo.common.' + status)}</dd></div>
          {/each}
        </dl>
        {#if tool.link}<a class="button" href={tool.link}>{item.link}</a>{/if}
      </div>
    </section>
  {/each}

  <footer>
    <h2>{apps.closing.title}</h2>
    <p>{apps.closing.text}</p>
    <a class="button" href={appHref('/get-started')}>{apps.closing.link}</a>
  </footer>
</article>

<style>
  article {
    --edge: 64px;
    display: flex;
    flex-direction: column;
    gap: clamp(72px, 9vw, 128px);
    padding: clamp(56px, 7vw, 104px) 0 clamp(80px, 9vw, 128px);
    background: #060606;
    color: #f2f0ea;
    font-family: Inter, 'Helvetica Neue', Arial, sans-serif;
    line-height: normal;
  }
  header, footer, section { padding-inline: var(--edge); width: 100%; max-width: 1560px; margin-inline: auto; }
  h1, h2, h3 { font-weight: 600; text-wrap: balance; }
  h1 { font-size: clamp(42px, 6vw, 88px); letter-spacing: -.04em; line-height: 1; }
  h2 { font-size: clamp(36px, 4.4vw, 60px); letter-spacing: -.03em; line-height: 1.04; }
  h3 { font-size: clamp(20px, 1.9vw, 25px); line-height: 1.25; color: #8ff0cb; }
  p { color: #bdbab2; font-size: 19px; line-height: 1.55; max-width: 32em; text-wrap: pretty; }
  header > p { margin-top: 22px; font-size: clamp(19px, 1.6vw, 22px); color: #dcd9d0; }

  .index { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; margin-top: clamp(40px, 5vw, 68px); }
  .index a { display: flex; flex-direction: column; gap: 6px; height: 100%; min-height: 44px; padding-top: 16px; border-top: 1px solid #4a4943; }
  .index a:hover { border-color: #8ff0cb; }
  .index strong { font-size: 21px; font-weight: 600; }
  .index span { font-size: 16px; line-height: 1.4; color: #bdbab2; }

  section {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: center;
    gap: clamp(32px, 5vw, 80px);
    scroll-margin-top: 72px;
  }
  .reverse { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
  .reverse .copy { order: -1; }
  .copy { display: flex; flex-direction: column; align-items: start; gap: 18px; }

  .visual {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 4 / 3;
    padding: 6%;
    border-radius: 28px;
    overflow: hidden;
    background: radial-gradient(ellipse at 50% 25%, #1b3029, #0b100e 72%);
  }
  .visual img { display: block; width: 100%; height: auto; }
  .laptop { width: 100%; padding: 1.4%; border-radius: 16px; background: #23282a; box-shadow: 0 30px 60px rgb(0 0 0 / 55%); }
  .laptop img { border-radius: 8px; }
  .visual .phone { border: 7px solid #24292b; border-radius: 34px; background: #24292b; box-shadow: 0 26px 60px rgb(0 0 0 / 60%); }
  .pocket { align-items: start; gap: 6%; background: radial-gradient(ellipse at 50% 25%, #17304a, #0a0f15 72%); }
  .pocket .phone { width: 40%; }
  .pocket .back { margin-top: 9%; }
  .tuner { background: radial-gradient(ellipse at 50% 30%, #244a2d, #0a100b 72%); }
  .watch { padding: 2%; background: radial-gradient(ellipse at 50% 30%, #40351d, #100e09 72%); }
  .ai { flex-direction: column; align-items: start; gap: 18px; padding: 8%; background: radial-gradient(ellipse at 40% 25%, #2a2b52, #0d0d16 72%); }
  .ai p { padding: 16px 24px; border-radius: 26px 26px 26px 6px; background: rgb(255 255 255 / 9%); color: #f2f0ea; font-size: clamp(18px, 1.9vw, 27px); line-height: 1.35; }
  .ai p:nth-child(2) { margin-left: 12%; }
  .ai p:nth-child(3) { margin-left: 24%; }

  dl { width: 100%; max-width: 440px; margin-top: 6px; border-top: 1px solid #35342f; }
  dl div { display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 1px solid #35342f; font-size: 17px; }
  dd { font-weight: 600; white-space: nowrap; color: #8ff0cb; }
  .soon { color: #c9d6ff; }
  .testing { color: #ffd58a; }

  .button {
    display: inline-flex;
    align-items: center;
    min-height: 52px;
    margin-top: 8px;
    padding: 8px 26px;
    border-radius: 30px;
    font-size: 17px;
    font-weight: 600;
    color: #06251a;
    background: #8ff0cb;
  }
  .button:hover { background: #c9ffe8; }
  a:focus-visible { outline: 3px solid white; outline-offset: 4px; }
  footer { display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center; }

  @media (max-width: 860px) {
    article { --edge: 20px; }
    .index { grid-template-columns: minmax(0, 1fr); gap: 0; }
    .index a { flex-direction: row; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 14px; padding: 13px 0; }
    section, .reverse { grid-template-columns: minmax(0, 1fr); }
    .reverse .copy { order: initial; }
    .visual { border-radius: 20px; }
    .visual .phone { border-width: 5px; border-radius: 24px; }
  }
</style>
