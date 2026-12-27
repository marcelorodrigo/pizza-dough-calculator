<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  columns?: 1 | 2 | 3 | 4
  gap?: 12 | 14
}>(), {
  columns: 2,
  gap: 14
})

const gridClass = computed(() => {
  const gap = props.gap === 12 ? 'gap-[12px]' : 'gap-[14px]'
  if (props.columns === 1) return `grid grid-cols-1 ${gap}`
  if (props.columns === 3) return `grid grid-cols-3 ${gap} below-720:grid-cols-2 below-420:grid-cols-1`
  if (props.columns === 4) return `grid grid-cols-4 ${gap} below-960:grid-cols-2 below-420:grid-cols-2`
  return `grid grid-cols-2 ${gap} below-420:grid-cols-1`
})
</script>

<template>
  <div :class="gridClass">
    <slot />
  </div>
</template>
