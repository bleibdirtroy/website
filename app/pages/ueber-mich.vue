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
  <article v-if="doc" class="relative mx-auto max-w-4xl px-4 py-16 sm:px-6">
    <!-- Bleistift-Kritzelei als Deko -->
    <FacetShapes
      variant="scribble"
      class="absolute -right-4 top-32 hidden w-20 rotate-12 opacity-30 lg:block"
      aria-hidden="true"
    />

    <SectionHeading :title="doc.title" :description="doc.description" />

    <div data-reveal class="content-body mb-16 max-w-3xl">
      <ContentRenderer :value="doc" />
    </div>

    <div class="relative">
      <h2 class="mb-8 font-display text-2xl font-bold uppercase tracking-tight">
        {{ t('about.timelineTitle') }}
      </h2>
      <!-- Handgezeichnete Unterstreichung unter der Timeline-Überschrift -->
      <PencilUnderline
        variant="scribble"
        tone="cubist"
        class="doodle-decor absolute -top-1 left-0 w-48"
      />
      <PencilNote
        :text="t('about.timelinePencilNote')"
        tone="cubist"
        size="sm"
        rotate="right"
        class="absolute -top-2 right-0 hidden lg:inline-block"
      />
    </div>
    <Timeline :entries="doc.timeline || []" />
  </article>
</template>
