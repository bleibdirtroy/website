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
  <header class="sticky top-0 z-40 border-b-2 border-ink bg-paper">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <AppLogo />

      <nav class="hidden items-center gap-1 lg:flex" :aria-label="t('navigation')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.name"
          :to="localePath({ name: item.name })"
          class="whitespace-nowrap px-3 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors hover:text-ochre"
          :class="isActive(item.name) ? 'text-ochre underline decoration-2 underline-offset-8' : 'text-default'"
        >
          {{ t(item.label) }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1">
        <LanguageSwitcher />
        <ColorModeToggle />
        <NormalModeButton />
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
    <nav v-if="open" class="border-t-2 border-ink bg-paper px-4 py-3 lg:hidden" :aria-label="t('navigation')">
      <NuxtLink
        v-for="item in navItems"
        :key="item.name"
        :to="localePath({ name: item.name })"
        class="block px-3 py-2 font-display text-base font-bold uppercase tracking-wide"
        :class="isActive(item.name) ? 'bg-paper-deep text-ochre' : 'text-default'"
      >
        {{ t(item.label) }}
      </NuxtLink>
    </nav>
  </header>
</template>
