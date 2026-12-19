<script setup lang="ts">
import type { Project } from '~/composables/useSiteContent'

const props = defineProps<{
  project: Project
}>()

const localePath = useLocalePath()

const year = computed(() => {
  return props.project.date ? new Date(props.project.date).getFullYear() : ''
})
</script>

<template>
  <article class="relative flex h-full flex-col border-2 border-ink bg-paper shadow-hard transition-all duration-200 hover:scale-[1.02] hover:shadow-hard-lg">
    <!-- Echige Facette in der Karten-Ecke -->
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      class="pointer-events-none absolute right-0 top-0 z-10 h-10 w-10"
    >
      <polygon points="40,0 40,40 0,0" fill="var(--color-ochre)" stroke="var(--color-ink)" stroke-width="2" />
    </svg>
    <NuxtLink
      :to="localePath({ name: 'projekte-slug', params: { slug: project.slug } })"
      class="flex h-full flex-col"
    >
      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.title"
        class="aspect-video w-full border-b-2 border-ink object-cover"
        loading="lazy"
      >
      <div
        v-else
        class="relative flex aspect-video items-center justify-center overflow-hidden border-b-2 border-ink bg-paper-deep"
      >
        <FacetShapes variant="shard" class="h-24 w-24 rotate-6 opacity-90" />
      </div>

      <div class="flex flex-1 flex-col gap-3 p-5">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-display text-xl font-bold uppercase leading-tight tracking-tight">
            {{ project.title }}
          </h3>
          <span
            v-if="year"
            class="shrink-0 -rotate-2 border-2 border-ink bg-terracotta px-2 py-0.5 font-display text-xs font-bold text-on-accent"
          >{{ year }}</span>
        </div>

        <p class="flex-1 text-sm text-muted">{{ project.description }}</p>

        <TagList v-if="project.tags?.length" :tags="project.tags" />
      </div>
    </NuxtLink>
  </article>
</template>
