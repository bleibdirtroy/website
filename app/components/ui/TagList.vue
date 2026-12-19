<script setup lang="ts">
defineProps<{
  tags: string[]
}>()
</script>

<template>
  <ul class="flex flex-wrap gap-2">
    <li v-for="tag in tags" :key="tag">
      <UBadge
        variant="outline"
        color="neutral"
        class="border-ink text-default"
      >
        {{ tag }}
      </UBadge>
    </li>
  </ul>
</template>
