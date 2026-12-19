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
    <SectionHeading :title="doc.title" :description="doc.description" />

    <ol class="space-y-6">
      <li
        v-for="item in doc.items || []"
        :key="item.title"
        data-reveal
        class="rounded-xl border border-default bg-elevated/50 p-6"
      >
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="text-xl font-semibold">{{ item.title }}</h2>
          <span class="shrink-0 text-sm font-medium text-primary">{{ item.date }}</span>
        </div>
        <p class="mt-2 text-muted">{{ item.text }}</p>
      </li>
    </ol>
  </div>
</template>
