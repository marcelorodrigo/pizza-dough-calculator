<script setup lang="ts">
defineProps<{
  label: string
  ariaLabel: string
  value?: string | number
}>()
</script>

<template>
  <div class="flex items-center justify-between gap-[12px] px-[15px] py-[13px] below-420:p-[11px]">
    <span class="text-[12px] text-ink-secondary">{{ label }}</span>
    <output
      class="font-mono text-[19px] font-medium text-olive"
      :aria-label="ariaLabel"
    ><slot>{{ value }}</slot></output>
  </div>
</template>
