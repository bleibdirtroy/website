<script setup lang="ts">
const { active } = usePartyMode()

const icons = [
  'i-lucide-party-popper',
  'i-lucide-music',
  'i-lucide-sparkles',
  'i-lucide-star',
  'i-lucide-disc-3',
  'i-lucide-radio',
]
</script>

<template>
  <!-- Schwebende, rotierende Icons als Konfetti-Ersatz (nur bei Party-Modus) -->
  <div v-if="active" class="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
    <UIcon
      v-for="(icon, index) in icons"
      :key="icon"
      :name="icon"
      class="party-float absolute top-full h-10 w-10 text-primary"
      :style="{
        left: `${8 + index * 16}%`,
        animationDelay: `${index * 0.5}s`,
        animationDuration: `${3.5 + (index % 3)}s`,
      }"
    />
  </div>
</template>
