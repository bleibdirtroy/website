<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div class="mb-10 max-w-2xl">
    <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ title }}</h1>
    <p v-if="description" class="mt-3 text-lg text-muted">{{ description }}</p>
  </div>
</template>
