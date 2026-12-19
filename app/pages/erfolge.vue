<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/erfolge', en: '/achievements' },
  },
})

const { data: doc } = await useContentPage('erfolge')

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
  <div v-if="doc" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <SectionHeading :title="doc.title" :description="doc.description" as="h1" />

    <ol class="space-y-6 [&>*:nth-child(odd)]:rotate-[-0.5deg] [&>*:nth-child(even)]:rotate-[0.5deg]">
      <li
        v-for="item in doc.items || []"
        :key="item.title"
        data-reveal
        class="border-2 border-ink bg-paper p-6 shadow-hard-sm transition-shadow duration-200 hover:shadow-hard"
      >
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="font-display text-xl font-bold uppercase tracking-tight">{{ item.title }}</h2>
          <span class="shrink-0 -rotate-2 border-2 border-ink bg-ochre px-2 py-0.5 font-display text-xs font-bold text-on-accent">{{ item.date }}</span>
        </div>
        <p class="mt-2 text-muted">{{ item.text }}</p>
      </li>
    </ol>
  </div>
</template>
