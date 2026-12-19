<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/impressum', en: '/imprint' },
  },
})

const { data: doc } = await useContentPage('impressum')

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

useSeoMeta({
  title: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  description: () => doc.value?.description || '',
  ogTitle: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  ogDescription: () => doc.value?.description || '',
  robots: 'noindex',
})
</script>

<template>
  <article v-if="doc" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <SectionHeading :title="doc.title" :description="doc.description" as="h1" />
    <div class="content-body">
      <ContentRenderer :value="doc" />
    </div>
  </article>
</template>
