<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: 'Adrian Germeck — M.Sc. Software Engineer',
  description: () => t('home.heroText'),
  ogTitle: 'Adrian Germeck — M.Sc. Software Engineer',
  ogDescription: () => t('home.heroText'),
})

// Strukturierte Daten (JSON-LD) fuer die Person
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': 'Adrian Germeck',
      'jobTitle': 'M.Sc. Software Engineer',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Fürstenfeldbruck',
        'addressCountry': 'DE',
      },
      'knowsAbout': ['Software Engineering', 'DevOps', 'CI/CD', 'Flutter', 'TypeScript', 'Self-Hosting'],
    }),
  }],
})
</script>

<template>
  <div>
    <HeroSection />
    <AboutTeaser />
    <FeaturedProjects />
    <ContactCta />
  </div>
</template>
