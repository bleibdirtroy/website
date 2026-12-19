<script setup lang="ts">
const { data: doc } = await useContentPage('hobbies')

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
  <div v-if="doc" class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <SectionHeading :title="doc.title" :description="doc.description" />

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <UCard v-for="item in doc.items || []" :key="item.name" data-reveal>
        <h2 class="text-xl font-semibold">{{ item.name }}</h2>
        <p class="mt-3 text-muted">{{ item.text }}</p>
      </UCard>
    </div>
  </div>
</template>
