<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <UBadge variant="subtle" color="primary" size="lg">{{ label }}</UBadge>
</template>
