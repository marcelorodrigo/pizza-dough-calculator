<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  columns?: 1 | 2 | 3 | 4
}>(), {
  columns: 2
})

const gridClass = computed(() => {
  if (props.columns === 1) return 'grid grid-cols-1 gap-[14px]'
  if (props.columns === 3) return 'grid grid-cols-3 gap-[14px] below-720:grid-cols-2 below-420:grid-cols-1'
  if (props.columns === 4) return 'grid grid-cols-4 gap-[14px] below-960:grid-cols-2 below-420:grid-cols-2'
  return 'grid grid-cols-2 gap-[14px] below-420:grid-cols-1'
})
</script>

<template>
  <div :class="gridClass">
    <slot />
  </div>
</template>
