<script setup lang="ts">
import { computed } from 'vue'
import { calculateFlourStrengthBlend } from '../../../domain/flour-strength'
import type { FlourStrengthCalculatorState } from '../../../domain/calculator-inputs'
import { formatPercent } from '../../../utils/format-results'

const props = defineProps<{
  errors: Record<string, string>
}>()
const model = defineModel<FlourStrengthCalculatorState['blend']>({ required: true })

const blendResult = computed(() => Object.keys(props.errors).some(key => key.startsWith('blend.'))
  ? { status: 'unavailable' as const }
  : calculateFlourStrengthBlend(model.value))
const flour1ShareDisplay = computed(() => blendResult.value.status === 'available'
  ? blendShare(blendResult.value.flour1SharePercent)
  : '–')
const flour2ShareDisplay = computed(() => blendResult.value.status === 'available'
  ? blendShare(blendResult.value.flour2SharePercent)
  : '–')

/** Updates one field of the two-flour blend. */
function updateBlend<K extends keyof FlourStrengthCalculatorState['blend']>(
  key: K,
  value: FlourStrengthCalculatorState['blend'][K]
) {
  model.value = { ...model.value, [key]: value }
}

/** Formats a blend share percentage for display. */
function blendShare(value: number | undefined): string {
  return value === undefined ? '–' : formatPercent(Number(value.toFixed(0)))
}
</script>

<template>
  <SectionCard
    heading-id="blend-heading"
    eyebrow="Blend two flours"
    title="Reach a target W"
    step="01"
    variant="tool"
    copy="Find the proportions of two flours needed to hit your target strength."
  >
    <FormGrid :columns="3">
      <NumberField
        id="target-w"
        label="Target W" :model-value="model.targetW" :min="100" :max="500" :step="10"
        :error="errors['blend.targetW']"
        @update:model-value="updateBlend('targetW', $event)"
      />
      <NumberField
        id="flour-1-w"
        label="Flour 1 W" :model-value="model.flour1W" :min="100" :max="500" :step="10"
        :error="errors['blend.flour1W']"
        @update:model-value="updateBlend('flour1W', $event)"
      />
      <NumberField
        id="flour-2-w"
        label="Flour 2 W" :model-value="model.flour2W" :min="100" :max="500" :step="10"
        :error="errors['blend.flour2W']"
        @update:model-value="updateBlend('flour2W', $event)"
      />
    </FormGrid>
    <OutputPanel :columns="2">
      <OutputItem label="Flour 1 share" ariaLabel="Flour 1 share" :value="flour1ShareDisplay" />
      <OutputItem label="Flour 2 share" ariaLabel="Flour 2 share" :value="flour2ShareDisplay" />
    </OutputPanel>
  </SectionCard>
</template>
