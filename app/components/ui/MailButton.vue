<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  size?: 'md' | 'lg'
}>(), {
  size: 'md',
})
</script>

<template>
  <!-- Bewusst natives <a>: Die Server-Route /mail loest die Adresse erst beim
       Klick auf (mailto-Redirect). Ein NuxtLink wuerde clientseitig routen. -->
  <a
    href="/mail"
    class="inline-flex items-center gap-2 rounded-md bg-primary font-medium text-inverted transition-opacity hover:opacity-90"
    :class="size === 'lg' ? 'px-5 py-2.5 text-base' : 'px-4 py-2 text-sm'"
  >
    <UIcon name="i-lucide-mail" class="h-4 w-4" />
    {{ label }}
  </a>
</template>
