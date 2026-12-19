<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath({ name: 'index' })"
    class="flex items-center gap-2 text-lg font-semibold tracking-tight"
  >
    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-inverted">AG</span>
    <span>Adrian Germeck</span>
  </NuxtLink>
</template>
