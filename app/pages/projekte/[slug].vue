<script setup lang="ts">
// Kein definePageMeta(i18n.paths) hier: Custom Paths auf dynamischen Routen werden
// von @nuxtjs/i18n v10 + vue-router 5 nicht korrekt aufgeloest (Param wird escaped).
// Projekt-Details nutzen daher die Standard-Pfade: /projekte/:slug (DE) und
// /en/projekte/:slug (EN).
const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()

const slug = route.params.slug as string

const { data: doc } = await useContentProject(slug)

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

useSeoMeta({
  title: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  description: () => doc.value?.description || '',
  ogTitle: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  ogDescription: () => doc.value?.description || '',
})
</script>

<template>
  <article v-if="doc" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <UButton
      :to="localePath({ name: 'projekte' })"
      :label="t('projects.backToOverview')"
      variant="ghost"
      icon="i-lucide-arrow-left"
      class="mb-8"
    />

    <h1 class="font-display text-4xl font-bold uppercase leading-none tracking-tight [text-shadow:3px_3px_0_var(--color-ochre)]">{{ doc.title }}</h1>
    <p class="mt-3 text-lg text-muted">{{ doc.description }}</p>
    <TagList v-if="doc.tags?.length" :tags="doc.tags" class="mt-4" />

    <img
      v-if="doc.image"
      :src="doc.image"
      :alt="doc.title"
      class="mt-8 border-2 border-ink shadow-hard"
      loading="lazy"
    >

    <div class="content-body mt-10">
      <ContentRenderer :value="doc" />
    </div>

    <div v-if="doc.repo || doc.demo" class="mt-10 flex flex-wrap gap-3">
      <UButton
        v-if="doc.repo"
        :to="doc.repo"
        target="_blank"
        rel="noopener noreferrer"
        :label="t('projects.repository')"
        icon="i-lucide-github"
        variant="outline"
        class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
      />
      <UButton
        v-if="doc.demo"
        :to="doc.demo"
        target="_blank"
        rel="noopener noreferrer"
        :label="t('projects.demo')"
        icon="i-lucide-external-link"
        variant="outline"
        class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
      />
    </div>
  </article>
</template>
