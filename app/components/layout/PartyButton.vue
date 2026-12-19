<script setup lang="ts">
const { active, toggle } = usePartyMode()
const { t } = useI18n()
</script>

<template>
  <UButton
    icon="i-lucide-party-popper"
    :variant="active ? 'solid' : 'ghost'"
    :color="active ? 'primary' : 'neutral'"
    size="sm"
    :aria-label="t('party')"
    :aria-pressed="active"
    :title="t('party')"
    @click="toggle"
  />
</template>
