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
  <UCard class="h-full transition-shadow hover:shadow-lg" :ui="{ body: 'h-full' }">
    <NuxtLink
      :to="localePath({ name: 'projekte-slug', params: { slug: project.slug } })"
      class="flex h-full flex-col gap-3"
    >
      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.title"
        class="aspect-video w-full rounded-md object-cover"
        loading="lazy"
      >
      <div v-else class="flex aspect-video items-center justify-center rounded-md bg-elevated">
        <UIcon name="i-lucide-folder-code" class="h-10 w-10 text-primary" />
      </div>

      <div class="flex items-start justify-between gap-2">
        <h3 class="text-xl font-semibold">{{ project.title }}</h3>
        <span v-if="year" class="shrink-0 text-sm text-muted">{{ year }}</span>
      </div>

      <p class="flex-1 text-sm text-muted">{{ project.description }}</p>

      <TagList v-if="project.tags?.length" :tags="project.tags" />
    </NuxtLink>
  </UCard>
</template>
