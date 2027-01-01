<script lang="ts">
  import { onMount } from 'svelte';
  import { href, intl, t } from '$lib/i18n/langStore';
  import { Dial, type Reading } from './dial';

  let section: HTMLElement;
  let text: HTMLElement;
  let canvas: HTMLCanvasElement;
  let dial: Dial | undefined;
  let ready = $state(false);
  let sound = $state(false);
  let reading = $state<Reading>({ cents: 0, hertz: 440, inTune: true });
  let grip: { x: number; cents: number } | null = null;

  const format = (value: number, digits: number) =>
    value.toLocaleString($intl, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const cents = $derived(
    (reading.cents > 0 ? '+' : reading.cents < 0 ? '−' : '') + format(Math.abs(reading.cents), 1)
  );

  onMount(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    dial = new Dial(canvas, text, still, (next) => (reading = next), (shown) => (ready = shown));
    dial.start().catch(() => (ready = false));
    return () => dial?.stop();
  });

  function listen() {
    sound = !sound;
    dial?.listen(sound);
  }
  function grab(event: PointerEvent) {
    if (!dial || !ready || (event.target as Element).closest('a, button')) return;
    grip = { x: event.clientX, cents: dial.cents };
    section.setPointerCapture(event.pointerId);
    dial.turn(grip.cents);
  }
  function turn(event: PointerEvent) {
    if (grip) dial?.turn(grip.cents + ((event.clientX - grip.x) / section.clientWidth) * 36);
  }
  function release() {
    if (grip) dial?.turn(null);
    grip = null;
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<section class="dial" class:ready bind:this={section}
  onpointerdown={grab} onpointermove={turn} onpointerup={release} onpointercancel={release}>
  <picture>
    <source media="(max-aspect-ratio: 95/100)" srcset="/assets/dial/attente-haut.webp" />
    <img src="/assets/dial/attente-large.webp" alt={$t('landing.dial.alt')} fetchpriority="high" draggable="false" />
  </picture>
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
  <div class="text" bind:this={text}>
    <p class="title">{$t('landing.dial.title')}</p>
    <div class="actions">
      <a href={$href('/discover')}>{$t('landing.hero.cta_primary')}</a>
      {#if ready}
        <button type="button" aria-pressed={sound} onclick={listen}>
          {$t(sound ? 'landing.dial.mute' : 'landing.dial.listen')}
        </button>
      {/if}
    </div>
  </div>
  <p class="reading" class:tuned={reading.inTune} aria-hidden="true">
    <strong>{cents} {$t('landing.dial.unit')}</strong>
    <span>{$t('landing.dial.note')} · {format(reading.hertz, 2)} Hz</span>
  </p>
</section>

<style>
  .dial {
    --edge: clamp(20px, 5vw, 80px);
    position: relative;
    height: calc(100svh - 44px);
    min-height: 540px;
    overflow: hidden;
    background: #020403;
    color: #f8f4e6;
    user-select: none;
    -webkit-user-select: none;
    touch-action: pan-y;
  }
  .ready { cursor: ew-resize; }
  img, canvas { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; }
  img { object-fit: cover; }
  canvas { opacity: 0; transition: opacity .6s; }
  .ready canvas { opacity: 1; }
  .text { position: absolute; left: var(--edge); bottom: clamp(32px, 6vh, 72px); max-width: calc(100% - 2 * var(--edge)); }
  .title {
    margin: 0 0 26px;
    font-size: clamp(42px, min(5.2vw, 9vh), 80px);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -.035em;
    max-width: 8.5em;
    text-wrap: balance;
  }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; }
  a, button {
    display: inline-flex;
    align-items: center;
    min-height: 52px;
    padding: 0 28px;
    border: 0;
    border-radius: 30px;
    font-size: 17px;
    font-weight: 600;
    cursor: pointer;
  }
  a { color: #06251a; background: #8ff0cb; }
  a:hover { background: #c9ffe8; }
  button { color: #f4f1e6; background: rgb(0 0 0 / 45%); border: 1px solid #7c8a82; font-weight: 500; }
  button:hover { background: #1b211e; }
  a:focus-visible, button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  .reading {
    position: absolute;
    right: var(--edge);
    bottom: clamp(32px, 6vh, 72px);
    margin: 0;
    text-align: right;
    font-size: 17px;
    font-variant-numeric: tabular-nums;
    color: #d8dcd4;
    pointer-events: none;
  }
  strong { display: block; font-size: clamp(34px, 3.6vw, 54px); font-weight: 400; line-height: 1.1; letter-spacing: -.02em; transition: color .5s; }
  .tuned strong { color: #8ff0cb; }
  @media (max-width: 760px) {
    .text { bottom: 84px; }
    .title { margin-bottom: 20px; }
    a, button { min-height: 48px; padding: 0 20px; }
    .reading { left: var(--edge); bottom: 24px; display: flex; align-items: baseline; gap: 12px; text-align: left; }
    strong { font-size: 26px; }
  }
  @media (max-height: 500px) and (min-aspect-ratio: 1/1) {
    .dial { min-height: 300px; }
    .text, .reading { bottom: 20px; }
    .reading { left: auto; display: block; text-align: right; }
    .title { margin-bottom: 14px; font-size: 34px; max-width: none; }
    a, button { min-height: 44px; }
    strong { font-size: 28px; }
  }
</style>
