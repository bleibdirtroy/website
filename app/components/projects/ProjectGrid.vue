<script setup lang="ts">
import type { Project } from '~/composables/useSiteContent'

defineProps<{
  projects: Project[]
}>()
</script>

<template>
  <!-- Leichte abwechselnde Schieflage der Karten (Kollagen-Optik);
       Hover richtet sie auf. rotate nutzt die eigene CSS-Property und
       kollidiert nicht mit der data-reveal-Animation (translate). -->
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>*:nth-child(odd)]:rotate-[-1deg] [&>*:nth-child(even)]:rotate-[1deg] [&>*]:transition-transform [&>*]:duration-200 [&>*:hover]:rotate-0">
    <ProjectCard v-for="project in projects" :key="project.slug" :project="project" data-reveal />
  </div>
</template>
