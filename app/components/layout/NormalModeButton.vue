<script setup lang="ts">
const { active, toggle } = useNormalMode()
const { t } = useI18n()

// Label, Icon und Stil zeigen den Modus, ZU dem der Klick wechselt:
// im Art-Modus ein ruhiger Normal-Button, im Normalmodus ein verspielter
// Art-Button (stilistischer Bruch, CSS am Ende von main.css).
const label = computed(() => (active.value ? t('toArtMode') : t('toNormalMode')))
const icon = computed(() => (active.value ? 'i-lucide-palette' : 'i-lucide-book-open'))
</script>

<template>
  <UButton
    :icon="icon"
    variant="ghost"
    color="neutral"
    size="sm"
    :aria-label="label"
    :aria-pressed="active"
    :title="label"
    :class="active ? 'mode-switch-to-art' : 'mode-switch-to-normal'"
    @click="toggle"
  >
    <span class="max-sm:hidden">{{ label }}</span>
  </UButton>
</template>
