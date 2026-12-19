<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: () => (is404.value ? t('error.title404') : t('error.titleGeneric')),
})

function goHome() {
  clearError({ redirect: localePath({ name: 'index' }) })
}
</script>

<template>
  <UApp>
    <div class="flex min-h-screen flex-col items-center justify-center gap-6 bg-default px-4 text-center text-default">
      <p class="text-7xl font-bold text-primary">{{ error.statusCode }}</p>
      <h1 class="text-2xl font-semibold">
        {{ is404 ? t('error.title404') : t('error.titleGeneric') }}
      </h1>
      <p class="max-w-md text-muted">
        {{ is404 ? t('error.text404') : t('error.textGeneric') }}
      </p>
      <UButton :label="t('error.backHome')" icon="i-lucide-home" @click="goHome" />
    </div>
  </UApp>
</template>
