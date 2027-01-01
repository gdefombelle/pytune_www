<script lang="ts">
  import { href, t } from '$lib/i18n/langStore';
  import type fr from '$lib/i18n/locales/fr.json';
  import { appHref, pocketOrigin } from '$lib/navigation/origins';
  import Photo, { type PhotoName } from './Photo.svelte';

  type Audience = 'indy' | 'pro' | 'community' | 'training';
  type Status = 'available' | 'soon' | 'testing';
  type Copy = { title: string; text: string };
  type Feature = Copy & { alt: string; portrait?: string };
  let { audience }: { audience: Audience } = $props();
  const photo: typeof fr.photo = $derived($t('photo'));
  const content = $derived(photo[audience]);
  const indy = $derived(audience === 'indy');
  const signup = $derived(indy ? appHref('/get-started')
    : audience === 'pro' ? appHref('/professionals/register') : $href('/contacts/community'));
  const openings: Record<Audience, [PhotoName, string]> = {
    indy: ['indy-fenetre', '72% 50%'],
    pro: ['accordeur-scene', '50% 62%'],
    community: ['association-enfants', '50% 50%'],
    training: ['formation-salle', 'center']
  };
  const opening = $derived(openings[audience]);
</script>

{#snippet status(label: Status)}
  <span class="status {label}">{photo.common[label]}</span>
{/snippet}

{#snippet split(copy: Feature, name: PhotoName, ratio: string, position = 'center', label?: Status, reverse = false)}
  <div class="split" class:reverse>
    <Photo {name} alt={copy.alt} {ratio} {position} sizes="(max-width: 860px) 100vw, 58.333vw" />
    <div class="copy inset">
      <h2>{copy.title}</h2>
      <p>{copy.text}</p>
      {#if copy.portrait}<p>{copy.portrait}</p>{/if}
      {#if label}{@render status(label)}{/if}
    </div>
  </div>
{/snippet}

{#snippet wide(copy: Feature, name: PhotoName, ratio: string, label?: Status, position = 'center')}
  <section class="wide" class:monochrome={name === 'chevilles'}>
    <Photo {name} alt={copy.alt} {ratio} {position} />
    <div class="columns inset">
      <h2>{copy.title}</h2>
      <div class="caption">
        <p>{copy.text}</p>
        {#if label}{@render status(label)}{/if}
      </div>
    </div>
  </section>
{/snippet}

{#snippet details(items: Copy[], ordered: boolean, labelled = true)}
  <svelte:element this={ordered ? 'ol' : 'ul'} class="details inset">
    {#each items as item, i}
      <li>
        <h3>{item.title}</h3>
        <span>{item.text}</span>
        {#if labelled}{@render status(i === 0 ? 'available' : 'soon')}{/if}
      </li>
    {/each}
  </svelte:element>
{/snippet}

{#snippet action()}
  <a href={signup}>{content.action}</a>
{/snippet}

<article class="photo-page">
  <section class="opening" class:beside={audience === 'training'}>
    <Photo name={opening[0]} alt={content.hero.alt} position={opening[1]} priority
      sizes={audience === 'training' ? '(max-width: 860px) 100vw, 62vw' : '100vw'} />
    <div class="intro inset">
      <h1>{content.hero.title}</h1>
      <p>{content.hero.text}</p>
      <div class="actions">
        {@render action()}
        {#if indy}
          <span>{photo.indy.free}</span>
        {:else if audience === 'pro'}
          <a class="pocket" href={pocketOrigin}>{photo.pro.pocket}</a>
        {:else}
          <span class:free={audience === 'community'}>{photo[audience === 'training' ? 'training' : 'community'].note}</span>
        {/if}
      </div>
    </div>
  </section>

  {#if indy}
    {@const owner = photo.indy}
    <section>{@render split(owner.story, 'indy-generations', '1')}</section>
    <section class="wide inset">
      <div class="columns">
        <h2>{owner.diagnostic.title}</h2>
        <p>{owner.diagnostic.text}</p>
      </div>
      <div class="pair">
        <Photo name="indy-diagnostic" alt={owner.diagnostic.playingAlt} position="50% 62%"
          sizes="(max-width: 860px) calc(100vw - 40px), calc(60vw - 96px)" />
        <Photo name="indy-telephone" alt={owner.diagnostic.phoneAlt} position="50% 44%"
          sizes="(max-width: 860px) calc(100vw - 40px), calc(40vw - 64px)" />
      </div>
      <div class="columns"><p class="report">{owner.diagnostic.report}</p></div>
    </section>
    {@render wide(owner.airpods, 'indy-airpods', '16/9', 'available')}
    <section>{@render split(owner.questions, 'indy-lecture', '6/5', '50% 40%', undefined, true)}</section>
    <section>{@render split(owner.expert, 'accordeur-profil', '6/5', '88% 20%', 'soon')}</section>
    {@render wide(owner.tuning, 'chevilles', '21/9', 'soon')}
  {:else if audience === 'community'}
    {@const place = photo.community}
    <section class="centered gift inset">
      <h2>{place.free.title}</h2>
      <p>{place.free.text}</p>
      {@render action()}
    </section>
    <section id="church">{@render split(place.church, 'gospel-chorale', '1')}</section>
    {@render wide(place.band, 'gospel-groupe', '16/9')}
    <section id="synagogue">{@render split(place.synagogue, 'synagogue-piano', '5/4', '50% 60%', undefined, true)}</section>
    <section>{@render split(place.choir, 'synagogue-choeur', '4/3', '35% 50%')}</section>
    <section class="grouped">
      {@render split(place.listen, 'synagogue-ecoute', '1', 'center', undefined, true)}
      {@render details(place.steps, true, false)}
    </section>
    <section class="centered inset">
      <h2>{place.more.title}</h2>
      <p>{place.more.text}</p>
      <a class="pocket" href={$href('/for/schools')}>{place.more.link}</a>
    </section>
  {:else if audience === 'training'}
    {@const school = photo.training}
    <section>{@render split(school.seat, 'formation-place', '1')}</section>
    {@render wide(school.gesture, 'formation-geste', '3/2', undefined, '50% 40%')}
    <section>{@render split(school.home, 'formation-maison', '4/3', '45% 50%', undefined, true)}</section>
    <section class="grouped">
      {@render split(school.screen, 'formation-ecran', '4/3')}
      {@render details(school.steps, true, false)}
    </section>
    <div id="conservatory">{@render wide(school.corridor, 'conservatoire-couloir', '16/10', undefined, '50% 70%')}</div>
    <section>{@render split(school.fleet, 'conservatoire-pianos', '4/3')}</section>
    <section>{@render split(school.lesson, 'conservatoire-lecon', '4/3', '60% 50%', undefined, true)}</section>
  {:else}
    {@const pro = photo.pro}
    <section class="grouped">
      {@render split(pro.clients, 'indy-lecture', '4/3', '50% 40%', 'soon')}
      {@render details(pro.clients.steps, true)}
    </section>
    <section class="centered inset">
      <h2>{pro.value.title}</h2>
      <p>{pro.value.text}</p>
    </section>
    <section class="grouped">
      {@render split(pro.visits, 'indy-telephone', '4/3', '50% 44%', undefined, true)}
      {@render details(pro.visits.steps, false)}
    </section>
    <section>{@render split(pro.history, 'indy-generations', '4/3', 'center', 'soon')}</section>
    {@render wide(pro.measure, 'accordeur-profil', '2/1', 'available', '50% 16%')}
    {@render wide(pro.tuning, 'accordeur-main-tablette', '4/3', 'soon', '50% 12%')}
    <section>{@render split(pro.watch, 'accordeur-ecoute', '1', '50% 70%', 'testing')}</section>
  {/if}

  <section class="centered closing inset">
    <h2>{content.closing.title}</h2>
    <p>{content.closing.text}</p>
    {@render action()}
  </section>
</article>
<p class="credit inset">{photo.common.credit}</p>

<style>
  article, .credit {
    --edge: 64px;
    background: #060606;
    color: #f2f0ea;
    font-family: Inter, 'Helvetica Neue', Arial, sans-serif;
    line-height: normal;
    overflow-wrap: anywhere;
  }
  article, .intro, .copy, .caption, .centered, .grouped, .wide, li {
    display: flex;
    flex-direction: column;
  }
  article { gap: clamp(72px, 9vw, 136px); }
  .inset { padding-inline: var(--edge); }
  h1, h2, h3 { font-weight: 600; }
  h1, h2 { text-wrap: balance; }
  h1 { font-size: clamp(42px, 5vw, 72px); letter-spacing: -.035em; line-height: 1.02; }
  h2 { font-size: clamp(32px, 3.6vw, 52px); letter-spacing: -.025em; line-height: 1.06; }
  h3 { font-size: 23px; line-height: 1.2; }
  p { color: #bdbab2; font-size: 19px; line-height: 1.55; max-width: 34em; text-wrap: pretty; }
  .opening { position: relative; display: flex; align-items: end; min-height: 810px; }
  .opening > :global(img) { position: absolute; inset: 0; height: 100%; }
  .opening::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgb(6 6 6 / 82%), rgb(6 6 6 / 60%) 32%, transparent 48%);
  }
  .beside { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 5fr); align-items: center; min-height: 0; }
  .beside::after { display: none; }
  .beside > :global(img) { position: static; order: 1; height: auto; }
  .beside .intro { width: auto; padding-right: 48px; }
  [id] { scroll-margin-top: 72px; }
  .intro { position: relative; z-index: 1; width: min(41%, 560px); padding-block: 40px 72px; gap: 24px; }
  .intro p { color: #dcd9d0; font-size: 20px; line-height: 1.5; }
  .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px 18px; color: #dcd9d0; }
  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 52px;
    padding: 8px clamp(14px, 50vw - 145px, 26px);
    border-radius: 30px;
    font-size: 17px;
    font-weight: 600;
    text-align: center;
    color: #06251a;
    background: #8ff0cb;
  }
  a:hover { background: #c9ffe8; }
  a:focus-visible { outline: 3px solid white; outline-offset: 4px; }
  .pocket { color: #f2f0ea; background: rgb(6 6 6 / 60%); border: 1px solid #7b7972; }
  .pocket:hover { background: #222; }
  .split { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: end; }
  .reverse { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
  .reverse .copy { order: -1; }
  .copy { align-items: start; gap: 20px; padding-top: 32px; }
  .wide { gap: 40px; }
  .pair { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 32px; }
  .pair :global(img) { height: 640px; }
  .columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 56px; }
  .report { grid-column: 2; }
  .caption { gap: 14px; }
  .monochrome :global(img) { filter: grayscale(1) contrast(1.15) brightness(.6); }
  .status { font-size: 15px; font-weight: 500; color: #8ff0cb; }
  .soon { color: #c9d6ff; }
  .testing { color: #ffd58a; }
  .grouped { gap: 64px; }
  .details { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 32px; }
  li { gap: 10px; padding-top: 20px; border-top: 1px solid #4a4943; }
  li > span:first-of-type { font-size: 17px; line-height: 1.5; color: #bdbab2; }
  .centered { align-items: center; gap: 22px; text-align: center; }
  .centered h2 { max-width: 17em; font-size: clamp(36px, 4.6vw, 64px); letter-spacing: -.03em; }
  .free { color: #8ff0cb; font-size: 19px; font-weight: 600; line-height: 1.4; }
  .gift h2 { color: #8ff0cb; }
  .closing { padding-block: 120px 128px; }
  .closing h2 { font-size: clamp(38px, 5vw, 68px); line-height: 1.04; }
  .credit {
    padding-block: 28px 36px;
    border-top: 1px solid #2c2b28;
    max-width: none;
    color: #bdbab2;
    font-size: 15px;
    text-align: right;
  }
  @media (max-width: 860px) {
    article, .credit { --edge: 20px; }
    .opening { display: block; min-height: 0; }
    .opening.beside > :global(img) { aspect-ratio: auto; }
    .beside .intro { padding-right: var(--edge); }
    .opening::after { display: none; }
    .opening > :global(img), .pair :global(img) { position: static; height: auto; aspect-ratio: 1; }
    .intro { width: auto; }
    .split, .pair, .columns, .details { grid-template-columns: minmax(0, 1fr); }
    .reverse .copy { order: initial; }
    .report { grid-column: auto; }
  }
  :global(main:has(> .photo-page) + .footer-wrapper .links a) {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
</style>
