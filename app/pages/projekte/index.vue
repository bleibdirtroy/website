<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/projekte', en: '/projects' },
  },
})

const { t } = useI18n()

const { data: projects } = await useContentProjects()

const activeTag = ref('')

const tags = computed(() => {
  const all = (projects.value || []).flatMap(project => project.tags || [])
  return [...new Set(all)].sort()
})

const filtered = computed(() => {
  const list = projects.value || []
  return activeTag.value
    ? list.filter(project => project.tags?.includes(activeTag.value))
    : list
})

useSeoMeta({
  title: () => `${t('nav.projects')} — Adrian Germeck`,
  description: () => t('projects.pageDescription'),
  ogTitle: () => `${t('nav.projects')} — Adrian Germeck`,
  ogDescription: () => t('projects.pageDescription'),
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <SectionHeading :title="t('nav.projects')" as="h1" />
    <ProjectFilter v-model="activeTag" :tags="tags" />
    <ProjectGrid :projects="filtered" />
  </div>
</template>
