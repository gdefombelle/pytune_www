<script lang="ts">
  import { t } from '$lib/i18n/langStore';
</script>

<div
  class="min-h-screen w-full bg-cover bg-center bg-no-repeat text-[#F1E8C7]"
  style="background-image: url('/assets/fond-5.webp');"
>
  <div class="backdrop-blur-[2px] bg-black/60 min-h-screen">

    <!-- ================= HERO ================= -->
    <section class="max-w-[1400px] mx-auto px-6 pt-20 pb-16 text-center">

      <div class="text-[11px] tracking-[0.35em] uppercase text-[#F4E8C2]/60 mb-4">
        {$t('about.label')}
      </div>

      <h1 class="text-4xl md:text-6xl font-light text-[#F4E8C2] mb-6">
        {$t('about.title')}
      </h1>

      <p class="text-lg md:text-xl text-[#F4E8C2]/80 max-w-[800px] mx-auto leading-relaxed">
        {$t('about.intro')}
      </p>

      <div class="h-px w-24 bg-[#a3ffb8]/50 mx-auto mt-8"></div>

    </section>

    <!-- ================= TEAM ================= -->
    <section class="max-w-[1200px] mx-auto px-6 pb-24">

      <h2 class="text-3xl md:text-4xl font-light text-center mb-16 text-[#F4E8C2]">
        {$t('about.team')}
      </h2>

      <!-- Gabriel -->
      <div class="mb-20">
        <div class="group flex flex-col md:flex-row gap-8 items-start
                    p-6 rounded-2xl
                    hover:bg-white/5 transition-all duration-500 max-w-[980px] mx-auto">

          <!-- RECTANGULAR PORTRAIT -->
          <div class="relative w-full md:w-[300px] h-[420px] flex-shrink-0 overflow-hidden rounded-xl
                      border border-[#a3ffb8]/30 bg-[#020509]">

            <img
              src="/assets/team/gabriel.webp"
              alt="Gabriel de Fombelle"
              loading="lazy"
              decoding="async"
              width="1024"
              height="1536"
              class="w-full h-full object-cover object-[center_22%] [image-rendering:auto]"
            />

          </div>

          <!-- TEXT -->
          <div class="pt-4 md:pt-8">
            <h3 class="text-3xl md:text-4xl font-medium text-[#F4E8C2]">
              Gabriel de Fombelle
            </h3>

            <p class="text-[#a3ffb8] text-sm mb-3 tracking-wide">
              {$t('about.founder')}
            </p>

            <p class="text-[#F4E8C2]/75 leading-relaxed max-w-[560px] text-[16px]">
              {$t('about.bio')}
            </p>
          </div>

        </div>
      </div>

      <!-- Children / team -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[980px] mx-auto">

        {#each [
          {
            name: "Dr Gregory Jevardat de Fombelle",
            role: $t('about.gregory.role'),
            text: $t('about.gregory.bio'),
            image: "/assets/team/gregory.webp"
          },
          {
            name: "Marie de Fombelle",
            role: $t('about.marie.role'),
            text: $t('about.marie.bio'),
            image: "/assets/team/marie.webp"
          },
          {
            name: "Charlotte de Fombelle",
            role: $t('about.charlotte.role'),
            text: $t('about.charlotte.bio'),
            image: "/assets/team/charlotte.webp"
          },
          {
            name: "Nicolas de Fombelle",
            role: $t('about.nicolas.role'),
            text: $t('about.nicolas.bio'),
            image: "/assets/team/nicolas.webp"
          }
        ] as person}

          <div class="group flex flex-col gap-5
                      p-5 rounded-2xl
                      hover:bg-white/5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-500 max-w-[420px]">

            <!-- RECTANGULAR PORTRAIT -->
            <div class="relative w-full max-w-[300px] aspect-[3/4] overflow-hidden rounded-xl
                        border border-[#a3ffb8]/25 bg-[#020509] mx-auto md:mx-0">

              {#if person.image}
                <img
                  src={person.image}
                  alt={person.name}
                  loading="lazy"
                  decoding="async"
                  width="1024"
                  height="1536"
                  class="w-full h-full object-cover object-[center_18%]"
                />
              {:else}
                <div class="w-full h-full bg-[#020509] flex items-center justify-center text-[#a3ffb8]/30 text-5xl">
                  👤
                </div>
              {/if}

              <div class="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent"></div>
            </div>

            <!-- TEXT -->
            <div>
              <h3 class="text-xl md:text-2xl font-medium text-[#F4E8C2] leading-tight">
                {person.name}
              </h3>

              <p class="text-[#a3ffb8] text-sm mb-3 tracking-wide">
                {person.role}
              </p>

              <p class="text-[#F4E8C2]/75 leading-relaxed max-w-[520px]">
                {@html person.text}
              </p>
            </div>

          </div>

        {/each}

      </div>
    </section>

    <!-- ================= CLOSING ================= -->
    <section class="max-w-[900px] mx-auto px-6 pb-24 text-center">

      <div class="rounded-3xl p-10
                  bg-[#020509]
                  border border-[#0f1d15]
                  shadow-[0_0_40px_rgba(0,0,0,0.8)]">

        <p class="text-lg md:text-xl text-[#F4E8C2]/85 leading-relaxed">
          {$t('about.direction')}
        </p>

        <p class="mt-6 text-[#a3ffb8] font-medium">
          {$t('about.long')}
        </p>

      </div>

    </section>

    <!-- ================= VISION ================= -->
    <section class="max-w-[1000px] mx-auto px-6 pb-28 text-center">

      <h2 class="text-3xl md:text-4xl font-light text-[#F4E8C2] mb-10">
        {$t('about.goals')}
      </h2>

      <div class="grid md:grid-cols-3 gap-6 text-left">

        <div class="p-6 rounded-2xl bg-[#020509] border border-[#0f1d15]">
          <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('for.piano_owners.tools.identify')}</h3>
          <p class="text-[#F4E8C2]/75 text-sm leading-relaxed">
            {$t('about.identifyBody')}
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-[#020509] border border-[#0f1d15]">
          <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('about.diagnose')}</h3>
          <p class="text-[#F4E8C2]/75 text-sm leading-relaxed">
            {$t('about.diagnoseBody')}
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-[#020509] border border-[#0f1d15]">
          <h3 class="text-[#a3ffb8] font-medium mb-2">{$t('about.tune')}</h3>
          <p class="text-[#F4E8C2]/75 text-sm leading-relaxed">
            {$t('about.tuneBody')}
          </p>
        </div>

      </div>

      <p class="mt-12 text-[#F4E8C2]/70 text-sm max-w-[700px] mx-auto leading-relaxed">
        {$t('about.summary')}
      </p>

    </section>

  </div>
</div>
