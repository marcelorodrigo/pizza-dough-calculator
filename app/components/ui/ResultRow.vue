<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  value?: string | number
  valueAriaLabel?: string
  variant?: 'summary' | 'detail'
}>(), {
  variant: 'detail'
})
</script>

<template>
  <div class="flex items-baseline justify-between gap-[12px] border-b border-line-subtle py-[11px]">
    <dt :class="variant === 'summary' ? 'text-[10px] uppercase tracking-[0.09em] text-muted' : 'text-[12px] text-ink-secondary'">{{ label }}</dt>
    <dd
      :class="variant === 'summary' ? 'm-0 font-mono text-[11px] text-clay-dark' : 'm-0 font-mono text-[14px] text-ink'"
      :aria-label="valueAriaLabel"
    ><slot>{{ value }}</slot></dd>
  </div>
</template>
