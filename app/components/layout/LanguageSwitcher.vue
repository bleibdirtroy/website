<script setup lang="ts">
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const otherLocale = computed<'de' | 'en'>(() => (locale.value === 'de' ? 'en' : 'de'))
const label = computed(() => (otherLocale.value === 'de' ? 'DE' : 'EN'))

// Dasselbe Cookie wie detectBrowserLanguage (cookieKey in nuxt.config.ts).
const localeCookie = useCookie<'de' | 'en'>('i18n_locale')

// Cookie synchron setzen, dann navigiert der normale Link (volle Seitenladung).
// Ohne Cookie wuerde detectBrowserLanguage auf "/" anhand der Browser-Sprache
// wieder auf Englisch umleiten. Bewusst kein .prevent: Der Link muss auch
// ohne funktionierendes Client-JS navigieren.
function onClick() {
  localeCookie.value = otherLocale.value
}
</script>

<template>
  <a
    :href="switchLocalePath(otherLocale)"
    class="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-1 font-display text-sm font-bold uppercase tracking-wide shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
    :aria-label="t('language')"
    @click="onClick"
  >
    <UIcon name="i-lucide-languages" class="h-4 w-4" />
    {{ label }}
  </a>
</template>
