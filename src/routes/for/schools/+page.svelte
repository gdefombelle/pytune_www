<script lang="ts">
  import { href } from '$lib/i18n/langStore';
  import { t } from '$lib/i18n/langStore';
</script>

<div
  class="min-h-screen w-full bg-cover bg-center bg-no-repeat text-[#F1E8C7]"
  style="background-image: url('/assets/fond-5.webp');"
>
  <!-- ================= HERO ================= -->
  <section class="max-w-[1400px] mx-auto pt-24 md:pt-32 pb-14 px-6 text-center">
    <p class="text-xs tracking-[0.35em] uppercase text-[#ffd87a]/70 mb-6">
      {$t('schools.label')}
    </p>

    <h1 class="text-3xl md:text-5xl font-semibold text-[#F4E8C2] leading-tight mb-6">
      {$t('schools.title')}
    </h1>

    <p class="text-lg md:text-xl text-[#F4E8C2]/80 font-light max-w-[900px] mx-auto">
      {$t('schools.intro')}
    </p>

    <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
      <a
        href={$href('/plans?tab=pros')}
        class="rounded-full px-5 py-2 bg-[#ffd87a] text-black font-semibold
               hover:opacity-90 transition"
      >
        {$t('schools.plans')}
      </a>
      <button
        type="button"
        class="rounded-full px-5 py-2 border border-[#ffd87a]/40 text-[#F4E8C2]
               hover:border-[#ffd87a]/70 hover:bg-black/20 transition cursor-default"
      >
        {$t('schools.dashboard')}
      </button>
    </div>
  </section>

  <!-- ================= VALUE PROPS ================= -->
  <section class="max-w-[1300px] mx-auto px-6 pb-24">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
      <div class="rounded-3xl p-10 bg-[#020509] border border-[#1a3040]
                  hover:border-[#ffd87a]/60 hover:shadow-[0_0_60px_rgba(255,216,122,0.22)]
                  transition-all duration-500">
        <h3 class="text-2xl text-[#ffd87a] mb-4 font-medium">{$t('schools.fleet')}</h3>
        <p class="text-[#F4E8C2]/80 leading-relaxed">
          {$t('schools.fleetText')}
        </p>
      </div>

      <div class="rounded-3xl p-10 bg-[#020509] border border-[#1a3040]
                  hover:border-[#ffd87a]/60 hover:shadow-[0_0_60px_rgba(255,216,122,0.22)]
                  transition-all duration-500">
        <h3 class="text-2xl text-[#ffd87a] mb-4 font-medium">{$t('schools.reminders')}</h3>
        <p class="text-[#F4E8C2]/80 leading-relaxed">
          {$t('schools.reminderText')}
        </p>
      </div>

      <div class="rounded-3xl p-10 bg-[#020509] border border-[#1a3040]
                  hover:border-[#ffd87a]/60 hover:shadow-[0_0_60px_rgba(255,216,122,0.22)]
                  transition-all duration-500">
        <h3 class="text-2xl text-[#ffd87a] mb-4 font-medium">{$t('schools.reports')}</h3>
        <p class="text-[#F4E8C2]/80 leading-relaxed">
          {$t('schools.reportText')}
        </p>
      </div>
    </div>
  </section>

  <!-- ================= HOW IT WORKS ================= -->
 <section class="max-w-[1100px] mx-auto px-6 pt-10 pb-20">
    <div class="rounded-3xl p-10 bg-black/30 border border-[#1a3040]">
      <div class="text-xs tracking-[0.25em] uppercase text-[#ffd87a]/70 mb-3">
        {$t('how.header.title')}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="text-[#F4E8C2] font-semibold mb-2">{$t('schools.register')}</div>
          <div class="text-[#F4E8C2]/75 leading-relaxed">
            {$t('schools.registerText')}
          </div>
        </div>

        <div>
          <div class="text-[#F4E8C2] font-semibold mb-2">{$t('schools.history')}</div>
          <div class="text-[#F4E8C2]/75 leading-relaxed">
            {$t('schools.historyText')}
          </div>
        </div>

        <div>
          <div class="text-[#F4E8C2] font-semibold mb-2">{$t('schools.quality')}</div>
          <div class="text-[#F4E8C2]/75 leading-relaxed">
            {$t('schools.qualityText')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= LIVESYNC ================= -->
  <section class="max-w-[1100px] mx-auto px-6 pb-24">
    <div class="text-center mb-12">
      <h2 class="text-2xl md:text-3xl font-light text-[#F4E8C2] mb-4">
        {$t('schools.livesync.title')}
      </h2>
      <p class="text-[#F4E8C2]/80 text-[15px] leading-relaxed max-w-[760px] mx-auto mb-4">
        {$t('schools.livesync.subtitle')}
      </p>
      <p class="text-[#F4E8C2]/70 text-[15px] leading-relaxed max-w-[760px] mx-auto">
        {$t('schools.livesync.body')}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
      <div class="relative overflow-hidden rounded-3xl p-7 bg-black/40 border border-white/15 backdrop-blur-xl">
        <h3 class="text-lg font-medium text-[#ffd87a] mb-2">{$t('schools.livesync.case1.title')}</h3>
        <p class="text-[#F4E8C2]/80 text-[15px] leading-relaxed">{$t('schools.livesync.case1.body')}</p>
      </div>
      <div class="relative overflow-hidden rounded-3xl p-7 bg-black/40 border border-white/15 backdrop-blur-xl">
        <h3 class="text-lg font-medium text-[#ffd87a] mb-2">{$t('schools.livesync.case2.title')}</h3>
        <p class="text-[#F4E8C2]/80 text-[15px] leading-relaxed">{$t('schools.livesync.case2.body')}</p>
      </div>
    </div>
  </section>

  <!-- ================= CTA ================= -->
  <section class="max-w-[1100px] mx-auto px-6 pb-24">
    <div class="rounded-3xl p-10 bg-[#020509] border border-[#1a3040]
                hover:border-[#ffd87a]/60 hover:shadow-[0_0_60px_rgba(255,216,122,0.18)]
                transition-all duration-500 text-center">
      <h2 class="text-2xl md:text-3xl font-semibold text-[#F4E8C2] mb-4">
        {$t('schools.ready')}
      </h2>
      <p class="text-[#F4E8C2]/80 max-w-[850px] mx-auto leading-relaxed mb-8">
        {$t('schools.readyText')}
      </p>

      <div class="flex flex-wrap items-center justify-center gap-3">
        <a
          href={$href('/plans?tab=pros')}
          class="rounded-full px-5 py-2 bg-[#ffd87a] text-black font-semibold hover:opacity-90 transition"
        >
          {$t('schools.contact')}
        </a>
        <button
          type="button"
          class="rounded-full px-5 py-2 border border-[#ffd87a]/40 text-[#F4E8C2]
                 hover:border-[#ffd87a]/70 hover:bg-black/20 transition cursor-default"
        >
          {$t('schools.explore')}
        </button>
      </div>
    </div>
  </section>
</div>
