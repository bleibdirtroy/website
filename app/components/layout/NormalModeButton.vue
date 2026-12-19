<script setup lang="ts">
const { active, toggle } = useNormalMode()
const { t } = useI18n()

// Label und Icon zeigen den Modus, zu dem der Klick wechselt.
const label = computed(() => (active.value ? t('toArtMode') : t('toNormalMode')))
const icon = computed(() => (active.value ? 'i-lucide-palette' : 'i-lucide-book-open'))
</script>

<template>
  <UButton
    :icon="icon"
    :variant="active ? 'solid' : 'ghost'"
    :color="active ? 'primary' : 'neutral'"
    size="sm"
    :aria-label="label"
    :aria-pressed="active"
    :title="label"
    class="border-2 border-ink"
    @click="toggle"
  >
    <span class="max-sm:hidden">{{ label }}</span>
  </UButton>
</template>
