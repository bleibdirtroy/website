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
  <footer class="border-t-2 border-ink bg-paper-deep">
    <div class="facet-strip" aria-hidden="true" />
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
  </footer>
</template>
