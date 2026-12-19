<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
    <div class="flex flex-col items-center gap-10 md:flex-row">
      <div class="flex-1 text-center md:text-left">
        <p class="text-sm font-semibold uppercase tracking-widest text-primary">{{ t('home.heroKicker') }}</p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{{ t('home.heroTitle') }}</h1>
        <p class="mx-auto mt-5 max-w-xl text-lg text-muted md:mx-0">{{ t('home.heroText') }}</p>
        <div class="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <UButton
            :to="localePath({ name: 'projekte' })"
            :label="t('home.heroCtaProjects')"
            size="lg"
            icon="i-lucide-folder-kanban"
          />
          <UButton
            :to="localePath({ name: 'kontakt' })"
            :label="t('home.heroCtaContact')"
            size="lg"
            variant="outline"
            icon="i-lucide-mail"
          />
        </div>
      </div>

      <div class="shrink-0">
        <picture>
          <source srcset="/images/me/outside-square.webp" type="image/webp">
          <img
            src="/images/me/outside-square.jpg"
            alt="Adrian Germeck"
            class="h-56 w-56 rounded-2xl object-cover shadow-xl sm:h-72 sm:w-72"
            width="288"
            height="288"
          >
        </picture>
      </div>
    </div>
  </section>
</template>
