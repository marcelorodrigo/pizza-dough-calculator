<script setup lang="ts">
import type { ThemePreference } from '../../domain/theme'

defineProps<{
  modelValue: ThemePreference
}>()

const emit = defineEmits<{
  'update:modelValue': [value: ThemePreference]
}>()

const options = [
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
  { value: 'dark', label: 'Dark' }
] as const satisfies ReadonlyArray<{ value: ThemePreference; label: string }>
</script>

<template>
  <div
    class="inline-flex items-center gap-[2px] rounded-full border border-line bg-surface-subtle p-[2px]"
    role="group"
    aria-label="Color theme"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="inline-flex items-center gap-[5px] rounded-full px-[9px] py-[6px] text-[11px] font-semibold transition-colors duration-[.15s] below-720:px-[7px]"
      :class="modelValue === option.value ? 'bg-surface text-clay-dark shadow-sm' : 'text-muted hover:text-ink'"
      :aria-pressed="modelValue === option.value"
      :title="`Use ${option.label.toLowerCase()} theme`"
      @click="emit('update:modelValue', option.value)"
    >
      <ThemeIcon :name="option.value" />
      <span class="below-720:sr-only">{{ option.label }}</span>
    </button>
  </div>
</template>
