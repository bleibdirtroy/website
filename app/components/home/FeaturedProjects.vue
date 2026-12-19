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
  <section class="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6">
    <!-- Erster Konfetti-Kreis kollidiert hier mit der Ueberschrift (top-left),
         daher in dieser Sektion ausgeblendet -->
    <GeoConfetti class="[&>svg:first-child]:hidden" />
    <FacetShapes
      class="absolute -right-16 -top-10 hidden w-52 rotate-12 opacity-50 lg:block"
      aria-hidden="true"
    />

    <div data-reveal class="relative">
      <SectionHeading :title="t('home.featuredTitle')" :description="t('home.featuredText')" />
    </div>

    <ProjectGrid :projects="featured" class="relative" />

    <div class="relative mt-10 text-center">
      <UButton
        :to="localePath({ name: 'projekte' })"
        :label="t('home.featuredCta')"
        variant="outline"
        icon="i-lucide-arrow-right"
        trailing
        class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
      />
    </div>
  </section>
</template>
