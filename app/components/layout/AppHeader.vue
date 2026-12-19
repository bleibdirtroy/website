<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const open = ref(false)

const navItems = [
  { name: 'index', label: 'nav.home' },
  { name: 'ueber-mich', label: 'nav.about' },
  { name: 'projekte', label: 'nav.projects' },
  { name: 'faehigkeiten', label: 'nav.skills' },
  { name: 'erfolge', label: 'nav.achievements' },
  { name: 'hobbies', label: 'nav.hobbies' },
  { name: 'kontakt', label: 'nav.contact' },
] as const

function isActive(name: string) {
  const path = localePath({ name })
  return name === 'index' ? route.path === path : route.path.startsWith(path)
}

// Mobile-Panel bei Seitenwechsel schließen
watch(() => route.path, () => {
  open.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-default bg-default/80 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <AppLogo />

      <nav class="hidden items-center gap-1 lg:flex" :aria-label="t('navigation')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.name"
          :to="localePath({ name: item.name })"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary"
          :class="isActive(item.name) ? 'text-primary' : 'text-muted'"
        >
          {{ t(item.label) }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1">
        <LanguageSwitcher />
        <ColorModeToggle />
        <PartyButton />
        <UButton
          class="lg:hidden"
          :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
          variant="ghost"
          :aria-label="open ? t('close') : t('menu')"
          :aria-expanded="open"
          @click="open = !open"
        />
      </div>
    </div>

    <!-- Mobile Navigation (einfaches Disclosure-Panel, tastaturbedienung ueber Button) -->
    <nav v-if="open" class="border-t border-default px-4 py-3 lg:hidden" :aria-label="t('navigation')">
      <NuxtLink
        v-for="item in navItems"
        :key="item.name"
        :to="localePath({ name: item.name })"
        class="block rounded-md px-3 py-2 text-base font-medium"
        :class="isActive(item.name) ? 'bg-elevated text-primary' : 'text-default'"
      >
        {{ t(item.label) }}
      </NuxtLink>
    </nav>
  </header>
</template>
