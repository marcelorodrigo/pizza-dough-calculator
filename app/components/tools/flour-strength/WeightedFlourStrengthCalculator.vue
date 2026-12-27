<script setup lang="ts">
import { computed } from 'vue'
import { calculateWeightedFlourStrength } from '../../../domain/flour-strength'
import type { FlourStrengthCalculatorState } from '../../../domain/calculator-inputs'

const props = defineProps<{
  errors: Record<string, string>
}>()
const model = defineModel<FlourStrengthCalculatorState['weighted']>({ required: true })

const weightedResult = computed(() => Object.keys(props.errors).some(key => key.startsWith('weighted.'))
  ? { status: 'unavailable' as const }
  : calculateWeightedFlourStrength(model.value))
const weightedDisplay = computed(() => weightedResult.value.status === 'available'
  ? Number(weightedResult.value.strengthW.toFixed(0)).toString()
  : '–')

/** Updates one entry of the weighted-strength inputs. */
function updateWeighted<K extends 'sharesPercent' | 'strengthsW'>(
  key: K,
  index: number,
  value: number
) {
  const values = [...model.value[key]] as [number, number, number, number]
  values[index] = value
  model.value = { ...model.value, [key]: values }
}
</script>

<template>
  <SectionCard
    heading-id="weighted-heading"
    eyebrow="Already have a blend?"
    title="Calculate its W"
    step="02"
    variant="tool"
    copy="Enter each flour’s percentage. Shares must add up to exactly 100%."
  >
    <FormGrid :columns="4">
      <div v-for="index in 4" :key="index" class="grid content-start gap-[12px] rounded-[10px] border border-line-subtle bg-surface-subtle p-[12px]">
        <h3 class="m-0 font-mono text-[10px] font-normal uppercase text-muted">Flour {{ index }}</h3>
        <NumberField
          :label="`Flour ${index} share`"
          :id="`flour-${index}-share`"
          :model-value="model.sharesPercent[index - 1]!"
          :min="0" :max="100" :step="10" unit="%"
          :error="errors[`weighted.shares.${index}`]"
          @update:model-value="updateWeighted('sharesPercent', index - 1, $event)"
        />
        <NumberField
          :label="`Flour ${index} W`"
          :id="`flour-${index}-strength`"
          :model-value="model.strengthsW[index - 1]!"
          :min="100" :max="500" :step="10"
          :error="errors[`weighted.strengths.${index}`]"
          @update:model-value="updateWeighted('strengthsW', index - 1, $event)"
        />
      </div>
    </FormGrid>
    <OutputPanel>
      <OutputItem label="Weighted flour strength" ariaLabel="Weighted flour strength" :value="weightedDisplay" />
    </OutputPanel>
  </SectionCard>
</template>
