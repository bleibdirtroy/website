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
  <div v-if="doc" class="mx-auto max-w-2xl px-4 py-16 sm:px-6">
    <SectionHeading :title="doc.title" :description="doc.description" as="h1" />

    <div data-reveal class="content-body">
      <ContentRenderer :value="doc" />
    </div>

    <div data-reveal class="mt-8">
      <MailButton :label="t('contact.emailButton')" size="lg" />
      <p class="mt-3 text-sm text-muted">{{ t('contact.emailHint') }}</p>
    </div>

    <div v-if="socials.length" class="mt-10">
      <h2 class="mb-4 text-xl font-semibold">{{ t('contact.socialTitle') }}</h2>
      <div class="flex flex-wrap gap-3">
        <SocialLink v-for="social in socials" :key="social.name" v-bind="social" />
      </div>
    </div>
  </div>
</template>
