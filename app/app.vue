<script setup lang="ts">
// hreflang/og:locale-SEO-Attribute aus @nuxtjs/i18n
const head = useLocaleHead({
  addDirAttribute: true,
  identifierAttribute: 'id',
  addSeoAttributes: true,
})

useHead(() => ({
  htmlAttrs: { ...head.value.htmlAttrs },
  link: [...(head.value.link || [])],
  meta: [...(head.value.meta || [])],
}))

// Globale Open-Graph-/Twitter-Defaults (Seiten ueberschreiben titel/description)
useSeoMeta({
  ogSiteName: 'Adrian Germeck',
  ogType: 'website',
  ogImage: '/images/og-default.webp',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
