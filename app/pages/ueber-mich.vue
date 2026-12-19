<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/ueber-mich', en: '/about' },
  },
})

const { t } = useI18n()

const { data: doc } = await useContentPage('ueber-mich')

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

useSeoMeta({
  title: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  description: () => doc.value?.description || '',
  ogTitle: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  ogDescription: () => doc.value?.description || '',
})
</script>

<template>
  <article v-if="doc" class="mx-auto max-w-4xl px-4 py-16 sm:px-6">
    <SectionHeading :title="doc.title" :description="doc.description" as="h1" />

    <div data-reveal class="content-body mb-16 max-w-3xl">
      <ContentRenderer :value="doc" />
    </div>

    <h2 class="mb-8 text-2xl font-bold">{{ t('about.timelineTitle') }}</h2>
    <Timeline :entries="doc.timeline || []" />
  </article>
</template>
