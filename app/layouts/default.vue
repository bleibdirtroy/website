<template>
  <div class="cubist-canvas flex min-h-screen flex-col text-default">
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

    <PartyOverlay />
  </div>
</template>
