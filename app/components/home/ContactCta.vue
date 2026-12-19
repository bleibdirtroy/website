<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
    <div
      data-reveal
      class="torn-top torn-bottom paper-texture relative -rotate-2 border-2 border-ink bg-terracotta px-6 py-12 text-center shadow-hard-lg transition-transform duration-300 hover:rotate-0 sm:px-12"
    >
      <FacetShapes
        variant="shard"
        class="absolute -left-6 -top-6 w-28 -rotate-12 opacity-80"
        aria-hidden="true"
      />
      <FacetShapes
        class="absolute -bottom-10 -right-10 w-40 rotate-12 opacity-80"
        aria-hidden="true"
      />

      <h2 class="relative font-display text-3xl font-bold uppercase tracking-tight text-on-accent [text-shadow:3px_3px_0_var(--color-ink)] sm:text-4xl">
        {{ t('home.ctaTitle') }}
      </h2>
      <p class="relative mx-auto mt-3 max-w-xl text-on-accent/90">
        {{ t('home.ctaText') }}
      </p>
      <div class="relative mt-6 inline-block">
        <MailButton :label="t('home.ctaButton')" size="lg" />
        <!-- Bleistift-Pfeil, der von unten auf den Button zeigt -->
        <DoodleArrow
          variant="hook"
          tone="paper"
          class="absolute -bottom-12 -right-14 hidden h-10 w-14 -scale-y-100 lg:block"
        />
        <PencilNote
          :text="t('home.ctaPencilNote')"
          tone="on-accent"
          size="sm"
          rotate="right"
          class="absolute -bottom-16 -right-24 hidden whitespace-nowrap lg:inline-block"
        />
      </div>
    </div>
  </section>
</template>
