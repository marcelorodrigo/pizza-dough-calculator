<script setup lang="ts">
import { computed } from 'vue'
import { calculateRoundTinMass } from '../../../domain/tin-dough-mass'
import type { TinDoughMassCalculatorState } from '../../../domain/calculator-inputs'
import { formatMass } from '../../../utils/format-results'

const props = defineProps<{
  errors: Record<string, string>
}>()
const model = defineModel<TinDoughMassCalculatorState['round']>({ required: true })

const roundResult = computed(() => Object.keys(props.errors).some(key => key.startsWith('round.'))
  ? undefined
  : calculateRoundTinMass(model.value))
const roundMass = computed(() => roundResult.value?.status === 'available'
  ? formatMass(roundResult.value.massGrams)
  : '–')

/** Updates one field of the round tin inputs. */
function updateRound<K extends keyof TinDoughMassCalculatorState['round']>(
  key: K,
  value: TinDoughMassCalculatorState['round'][K]
) {
  model.value = { ...model.value, [key]: value }
}
</script>

<template>
  <SectionCard
    heading-id="round-tin-heading"
    eyebrow="For a pizza pan"
    title="Round tin"
    step="02"
    variant="tool"
    copy="Use the tin diameter and adjust the result for your preferred dough thickness."
  >
    <FormGrid :columns="2">
      <NumberField id="round-diameter" label="Diameter" unit="cm" :model-value="model.diameterCm" :min="0" :max="100" :step="1" :error="errors['round.diameterCm']" @update:model-value="updateRound('diameterCm', $event)" />
      <NumberField id="round-adjustment" label="Adjustment" unit="%" :model-value="model.adjustmentPercent" :min="-20" :max="20" :step="5" :error="errors['round.adjustmentPercent']" @update:model-value="updateRound('adjustmentPercent', $event)" />
    </FormGrid>
    <OutputPanel>
      <OutputItem label="Suggested dough mass" ariaLabel="Round tin dough mass" :value="roundMass" />
    </OutputPanel>
  </SectionCard>
</template>
