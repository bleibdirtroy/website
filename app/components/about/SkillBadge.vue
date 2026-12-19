<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <UBadge variant="outline" color="neutral" size="lg" class="border-ink text-default">
    {{ label }}
  </UBadge>
</template>
