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

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3 [&>*:nth-child(odd)]:rotate-[-1deg] [&>*:nth-child(even)]:rotate-[1deg]">
      <UCard
        v-for="(item, index) in doc.items || []"
        :key="item.name"
        data-reveal
        class="border-2 border-ink bg-paper shadow-hard-sm transition-shadow duration-200 hover:shadow-hard"
        :class="index % 3 === 1 ? 'crosshatch' : ''"
      >
        <h2 class="font-display text-xl font-bold uppercase tracking-tight">{{ item.name }}</h2>
        <p class="mt-3 text-muted">{{ item.text }}</p>
      </UCard>
    </div>
  </div>
</template>
