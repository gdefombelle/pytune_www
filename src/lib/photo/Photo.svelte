<script module lang="ts">
  // Height at 640px, largest supplied width, and whether the screen is localized.
  const assets = {
    'indy-fenetre': [425, 1600, true],
    'indy-generations': [640, 1600, true],
    'indy-diagnostic': [640, 2048, true],
    'indy-telephone': [640, 2048, true],
    'indy-airpods': [360, 2048, true],
    'indy-lecture': [640, 2048, false],
    'accordeur-profil': [435, 1600, false],
    'chevilles': [360, 1600, false],
    'accordeur-scene': [462, 2048, false],
    'accordeur-main-tablette': [640, 2048, true],
    'accordeur-ecoute': [717, 1024, true],
    'association-enfants': [640, 2048, true],
    'gospel-chorale': [640, 2048, true],
    'gospel-groupe': [360, 2048, true],
    'synagogue-piano': [578, 2048, true],
    'synagogue-choeur': [401, 1600, false],
    'synagogue-ecoute': [623, 1024, true],
    'conservatoire-couloir': [538, 2048, false],
    'conservatoire-pianos': [472, 2048, true],
    'conservatoire-lecon': [459, 1600, true],
    'formation-salle': [500, 2048, true],
    'formation-place': [606, 2048, true],
    'formation-geste': [523, 1600, true],
    'formation-ecran': [481, 2048, true],
    'formation-maison': [475, 2048, false]
  } as const;

  export type PhotoName = keyof typeof assets;
</script>

<script lang="ts">
  import { lang } from '$lib/i18n/langStore';

  let { name, alt, sizes = '100vw', priority = false, position = 'center', ratio }: {
    name: PhotoName;
    alt: string;
    sizes?: string;
    priority?: boolean;
    position?: string;
    ratio?: string;
  } = $props();

  const [height, max, localized] = $derived(assets[name]);
  const base = $derived('/assets/photo/' + name + (localized && $lang === 'en' ? '-en' : ''));
  const srcset = $derived([640, 1024, 1600, 2048].filter(w => w <= max)
    .map(w => `${base}-${w}.webp ${w}w`).join(', '));
</script>

<img src={base + '-640.webp'} {srcset} {sizes} {alt} width="640" {height}
  style:object-position={position} style:aspect-ratio={ratio}
  loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : 'auto'} />

<style>
  img { display: block; width: 100%; height: auto; object-fit: cover; }
</style>
