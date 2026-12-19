<script setup lang="ts">
// Handschriftliche Bleistift-Notiz (Caveat-Font) mit optionaler Drehung.
// Fuer Annotationen, Randnotizen, kleine Kommentare im kubistischen Design.
// Rein dekorativ oder als dezenter Hinweis — aria-hidden wenn nur Deko.
const {
  text,
  rotate = 'left',
  tone = 'ink',
  size = 'md',
  ariaHidden = true,
} = defineProps<{
  text: string
  rotate?: 'left' | 'right' | 'none'
  tone?: 'ink' | 'ochre' | 'terracotta' | 'cubist' | 'olive' | 'muted' | 'paper' | 'on-accent'
  size?: 'sm' | 'md' | 'lg'
  ariaHidden?: boolean
}>()

const rotateClass = computed(() => {
  if (rotate === 'left') return '-rotate-3'
  if (rotate === 'right') return 'rotate-2'
  return ''
})

const toneClass = computed(() => {
  const map: Record<string, string> = {
    ink: 'text-ink',
    ochre: 'text-ochre',
    terracotta: 'text-terracotta',
    cubist: 'text-cubist',
    olive: 'text-olive',
    muted: 'text-muted',
    paper: 'text-paper',
    'on-accent': 'text-on-accent',
  }
  return map[tone] || 'text-ink'
})

const sizeClass = computed(() => {
  const map: Record<string, string> = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
  }
  return map[size] || 'text-2xl'
})
</script>

<template>
  <span
    class="doodle-decor pointer-events-none inline-block font-pencil font-medium leading-tight"
    :class="[rotateClass, toneClass, sizeClass]"
    :aria-hidden="ariaHidden ? 'true' : undefined"
  >{{ text }}</span>
</template>
