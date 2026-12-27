<script setup lang="ts">
withDefaults(defineProps<{
  columns?: 1 | 2
}>(), {
  columns: 1
})
</script>

<template>
  <div
    class="mt-[19px] grid rounded-[10px] border border-line-strong bg-surface-subtle"
    :class="columns === 2 ? 'grid-cols-2 divide-x divide-line-strong' : 'grid-cols-1'"
    aria-live="polite"
  >
    <slot />
  </div>
</template>
