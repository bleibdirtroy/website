<script setup lang="ts">
// Washi-Tape-Streifen: halbtransparenter Klebestreifen, der Elemente
// "auf dem Papier festklebt". Leicht gedreht, mit Fransen an den Enden.
// Rein dekorativ (aria-hidden).
const {
  tone = 'ochre',
  rotate = 'left',
  position = 'top-center',
} = defineProps<{
  tone?: 'ochre' | 'terracotta' | 'cubist' | 'olive' | 'paper'
  rotate?: 'left' | 'right' | 'none'
  position?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right'
}>()

const toneClass = computed(() => {
  const map: Record<string, string> = {
    ochre: 'bg-ochre/70',
    terracotta: 'bg-terracotta/70',
    cubist: 'bg-cubist/70',
    olive: 'bg-olive/70',
    paper: 'bg-paper-deep/80',
  }
  return map[tone] || 'bg-ochre/70'
})

const rotateClass = computed(() => {
  if (rotate === 'left') return '-rotate-6'
  if (rotate === 'right') return 'rotate-6'
  return ''
})

const positionClass = computed(() => {
  const map: Record<string, string> = {
    'top-left': '-top-3 -left-4',
    'top-right': '-top-3 -right-4',
    'top-center': '-top-3 left-1/2 -translate-x-1/2',
    'bottom-left': '-bottom-3 -left-4',
    'bottom-right': '-bottom-3 -right-4',
  }
  return map[position] || '-top-3 left-1/2 -translate-x-1/2'
})
</script>

<template>
  <div
    class="doodle-decor pointer-events-none absolute z-10 h-7 w-24"
    :class="[positionClass, rotateClass]"
    aria-hidden="true"
  >
    <div
      class="h-full w-full"
      :class="toneClass"
      style="clip-path: polygon(0% 15%, 3% 0%, 97% 5%, 100% 20%, 98% 85%, 100% 100%, 3% 95%, 0% 80%);"
    />
  </div>
</template>
