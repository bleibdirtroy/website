<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const { data: projects } = await useContentProjects()

const featured = computed(() => {
  const list = projects.value || []
  const flagged = list.filter(project => project.featured)
  return (flagged.length ? flagged : list).slice(0, 3)
})
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <div data-reveal>
      <SectionHeading :title="t('home.featuredTitle')" :description="t('home.featuredText')" />
    </div>

    <ProjectGrid :projects="featured" />

    <div class="mt-8 text-center">
      <UButton
        :to="localePath({ name: 'projekte' })"
        :label="t('home.featuredCta')"
        variant="outline"
        icon="i-lucide-arrow-right"
        trailing
      />
    </div>
  </section>
</template>
