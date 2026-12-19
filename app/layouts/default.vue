<script setup lang="ts">
const { active: normalMode } = useNormalMode()
</script>

<template>
  <div
    class="cubist-canvas flex min-h-screen flex-col text-default"
    :class="{ 'normal-mode': normalMode }"
  >
    <!-- Die Klasse 'normal-mode' steuert den Normalmodus (Cookie 'normal-mode',
         siehe useNormalMode.ts); Default ohne Klasse = kubistischer Art-Modus. -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-md focus:bg-elevated focus:px-4 focus:py-2"
    >
      {{ $t('skipToContent') }}
    </a>

    <AppHeader />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
