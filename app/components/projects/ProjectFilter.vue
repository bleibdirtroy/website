<script setup lang="ts">
defineProps<{
  tags: string[]
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { t } = useI18n()
</script>

<template>
  <div class="mb-8 flex flex-wrap gap-2">
    <UButton
      :label="t('projects.filterAll')"
      :variant="modelValue === '' ? 'solid' : 'outline'"
      size="sm"
      class="border-2 border-ink"
      @click="emit('update:modelValue', '')"
    />
    <UButton
      v-for="tag in tags"
      :key="tag"
      :label="tag"
      :variant="modelValue === tag ? 'solid' : 'outline'"
      size="sm"
      class="border-2 border-ink"
      @click="emit('update:modelValue', tag)"
    />
  </div>
</template>
