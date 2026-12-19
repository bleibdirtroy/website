<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const appConfig = useAppConfig()

const year = new Date().getFullYear()

interface Social {
  name: string
  icon: string
  url: string
}

// Nur Eintraege mit gesetzter URL rendern. Leere URLs = TODO von Adrian (app.config.ts).
const socials = computed<Social[]>(() => {
  const list = (appConfig as { socials?: Social[] }).socials || []
  return list.filter(social => social.url)
})
</script>

<template>
  <footer class="relative border-t-2 border-ink bg-paper-deep">
    <div class="facet-strip" aria-hidden="true" />

    <!-- Bleistift-Signatur rechts unten, wie auf einem Kunstwerk -->
    <div class="doodle-decor pointer-events-none absolute -top-10 right-8 hidden lg:block" aria-hidden="true">
      <PencilNote
        :text="t('footer.signature')"
        tone="ink"
        size="lg"
        rotate="right"
        class="opacity-60"
      />
      <svg viewBox="0 0 120 20" class="mt-[-8px] h-4 w-32" aria-hidden="true">
        <path
          d="M2,10 Q20,4 40,10 T80,8 T118,10"
          stroke="var(--color-ink)"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
          opacity="0.4"
        />
      </svg>
    </div>

    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
      <p class="text-sm text-muted">
        © {{ year }} Adrian Germeck. {{ t('footer.rights') }}
      </p>

      <div class="flex items-center gap-4">
        <NuxtLink
          v-for="social in socials"
          :key="social.name"
          :to="social.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="social.name"
          class="text-muted transition-colors hover:text-ochre"
        >
          <UIcon :name="social.icon" class="h-5 w-5" />
        </NuxtLink>

        <NuxtLink :to="localePath({ name: 'impressum' })" class="font-display text-sm font-bold uppercase tracking-wide text-muted transition-colors hover:text-ochre">
          {{ t('footer.imprint') }}
        </NuxtLink>
        <NuxtLink :to="localePath({ name: 'datenschutz' })" class="font-display text-sm font-bold uppercase tracking-wide text-muted transition-colors hover:text-ochre">
          {{ t('footer.privacy') }}
        </NuxtLink>
      </div>
    </div>

    <!-- Kleine Doodle-Sterne im Footer -->
    <DoodleStar variant="asterisk" tone="ochre" class="doodle-decor absolute bottom-4 left-8 hidden h-5 w-5 -rotate-12 opacity-50 lg:block" />
    <DoodleStar variant="sparkle" tone="terracotta" class="doodle-decor absolute bottom-6 left-20 hidden h-4 w-4 rotate-12 opacity-40 lg:block" />
  </footer>
</template>
