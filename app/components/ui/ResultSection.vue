<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <h3 class="mb-[5px] mt-[19px] flex items-center gap-[8px] font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-muted before:h-[1px] before:w-[13px] before:bg-clay-border before:content-['']">{{ title }}</h3>
  <dl class="m-0 grid gap-0">
    <slot />
  </dl>
</template>
