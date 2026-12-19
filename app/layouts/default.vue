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

    <!-- Skizzenbuch-Rand: handgezeichnete vertikale Linie mit Doodles,
         wie der Rand eines Skizzenblocks. Nur im Art-Modus, nur Desktop. -->
    <div class="doodle-decor pointer-events-none fixed left-6 top-0 z-30 hidden h-full w-8 lg:block" aria-hidden="true">
      <svg viewBox="0 0 32 800" preserveAspectRatio="none" class="h-full w-full">
        <!-- Handgezeichnete Margin-Linie (leicht gewellt) -->
        <path
          d="M16,0 Q14,100 17,200 T15,400 T17,600 T16,800"
          stroke="var(--color-ink)"
          stroke-width="1.5"
          fill="none"
          opacity="0.25"
          stroke-linecap="round"
        />
        <!-- Kleine Doodles am Rand: Sterne, Kreise, Kritzeleien -->
        <circle cx="16" cy="120" r="3" fill="none" stroke="var(--color-ochre)" stroke-width="1.5" opacity="0.5" />
        <path d="M12,250 L16,242 L20,250 L16,258 Z" fill="var(--color-terracotta)" opacity="0.4" />
        <path d="M13,380 Q16,375 19,380" stroke="var(--color-cubist)" stroke-width="1.5" fill="none" opacity="0.5" stroke-linecap="round" />
        <circle cx="16" cy="500" r="2" fill="var(--color-olive)" opacity="0.5" />
        <path d="M12,620 L20,620 M16,616 L16,624" stroke="var(--color-ochre)" stroke-width="1.5" opacity="0.4" stroke-linecap="round" />
        <path d="M13,720 Q16,715 19,720 Q16,725 13,720" fill="none" stroke="var(--color-terracotta)" stroke-width="1.5" opacity="0.4" />
      </svg>
    </div>

    <AppHeader />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
