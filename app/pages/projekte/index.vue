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
  <div class="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <!-- Bleistift-Kritzelei als Deko -->
    <FacetShapes
      variant="scribble"
      class="absolute -right-8 top-20 hidden w-32 rotate-12 opacity-40 lg:block"
      aria-hidden="true"
    />
    <FacetShapes
      variant="crosshatch"
      class="absolute -left-10 bottom-20 hidden w-28 -rotate-6 opacity-50 lg:block"
      aria-hidden="true"
    />
    <SectionHeading :title="t('nav.projects')" />
    <ProjectFilter v-model="activeTag" :tags="tags" />
    <ProjectGrid :projects="filtered" />
  </div>
</template>
