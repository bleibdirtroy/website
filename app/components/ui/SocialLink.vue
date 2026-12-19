<script setup lang="ts">
defineProps<{
  name: string
  icon: string
  url: string
}>()
</script>

<template>
  <UButton
    :to="url"
    target="_blank"
    rel="noopener noreferrer"
    :icon="icon"
    :label="name"
    variant="outline"
  />
</template>
