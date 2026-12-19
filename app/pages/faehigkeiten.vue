<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/faehigkeiten', en: '/skills' },
  },
})

const { data: doc } = await useContentPage('faehigkeiten')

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

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>*:nth-child(odd)]:rotate-[-0.5deg] [&>*:nth-child(even)]:rotate-[0.5deg]">
      <UCard
        v-for="(category, index) in doc.categories || []"
        :key="category.name"
        data-reveal
        class="border-2 border-ink bg-paper shadow-hard-sm transition-shadow duration-200 hover:shadow-hard"
        :class="index % 3 === 2 ? 'crosshatch' : ''"
      >
        <h2 class="font-display text-lg font-bold uppercase tracking-tight">{{ category.name }}</h2>
        <div class="mt-4 flex flex-wrap gap-2">
          <SkillBadge v-for="skill in category.skills" :key="skill" :label="skill" />
        </div>
      </UCard>
    </div>

    <div data-reveal class="content-body mt-12 max-w-3xl">
      <ContentRenderer :value="doc" />
    </div>
  </div>
</template>
