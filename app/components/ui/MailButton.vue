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
    class="inline-flex items-center gap-2 border-2 border-ink bg-ink font-display font-bold uppercase tracking-wider text-paper shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
    :class="size === 'lg' ? 'px-6 py-3 text-base' : 'px-4 py-2 text-sm'"
  >
    <UIcon name="i-lucide-mail" class="h-4 w-4" />
    {{ label }}
  </a>
</template>
