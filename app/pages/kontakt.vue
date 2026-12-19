<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: { de: '/kontakt', en: '/contact' },
  },
})

const { t } = useI18n()
const appConfig = useAppConfig()

const { data: doc } = await useContentPage('kontakt')

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

useSeoMeta({
  title: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  description: () => doc.value?.description || '',
  ogTitle: () => (doc.value?.title ? `${doc.value.title} — Adrian Germeck` : 'Adrian Germeck'),
  ogDescription: () => doc.value?.description || '',
})

interface Social {
  name: string
  icon: string
  url: string
}

const socials = computed<Social[]>(() => {
  const list = (appConfig as { socials?: Social[] }).socials || []
  return list.filter(social => social.url)
})
</script>

<template>
  <div v-if="doc" class="relative mx-auto max-w-2xl px-4 py-16 sm:px-6">
    <!-- Bleistift-Kritzelei als Deko -->
    <FacetShapes
      variant="scribble"
      class="absolute -left-8 top-40 hidden w-24 -rotate-6 opacity-30 lg:block"
      aria-hidden="true"
    />
    <DoodleStar
      variant="sparkle"
      tone="ochre"
      class="absolute -right-4 top-24 hidden h-8 w-8 rotate-12 lg:block"
    />

    <SectionHeading :title="doc.title" :description="doc.description" />

    <div data-reveal class="content-body">
      <ContentRenderer :value="doc" />
    </div>

    <div data-reveal class="relative mt-8">
      <MailButton :label="t('contact.emailButton')" size="lg" />
      <p class="mt-3 text-sm text-muted">{{ t('contact.emailHint') }}</p>
      <!-- Bleistift-Notiz beim Mail-Button -->
      <PencilNote
        :text="t('contact.pencilNote')"
        tone="terracotta"
        size="sm"
        rotate="left"
        class="absolute -right-4 -top-8 hidden lg:inline-block"
      />
      <DoodleArrow
        variant="curved"
        tone="terracotta"
        class="absolute -right-2 -top-4 hidden h-8 w-12 rotate-45 lg:block"
      />
    </div>

    <div v-if="socials.length" class="mt-10">
      <h2 class="mb-4 text-xl font-semibold">{{ t('contact.socialTitle') }}</h2>
      <div class="flex flex-wrap gap-3">
        <SocialLink v-for="social in socials" :key="social.name" v-bind="social" />
      </div>
    </div>
  </div>
</template>
