<script setup lang="ts">
import { computed } from 'vue'
import { calculateRectangularTinMass } from '../../../domain/tin-dough-mass'
import type { TinDoughMassCalculatorState } from '../../../domain/calculator-inputs'
import { formatMass } from '../../../utils/format-results'

const props = defineProps<{
  errors: Record<string, string>
}>()
const model = defineModel<TinDoughMassCalculatorState['rectangular']>({ required: true })

const rectangularResult = computed(() => Object.keys(props.errors).some(key => key.startsWith('rectangular.'))
  ? undefined
  : calculateRectangularTinMass(model.value))
const rectangularMass = computed(() => rectangularResult.value?.status === 'available'
  ? formatMass(rectangularResult.value.massGrams)
  : '–')

/** Updates one field of the rectangular tin inputs. */
function updateRectangular<K extends keyof TinDoughMassCalculatorState['rectangular']>(
  key: K,
  value: TinDoughMassCalculatorState['rectangular'][K]
) {
  model.value = { ...model.value, [key]: value }
}
</script>

<template>
  <SectionCard
    heading-id="rectangular-tin-heading"
    eyebrow="For a sheet pan"
    title="Rectangular tin"
    step="01"
    variant="tool"
    copy="Estimate dough from the inside dimensions of your tin."
  >
    <FormGrid :columns="3">
      <NumberField id="rectangular-side-1" label="Side 1" unit="cm" :model-value="model.side1Cm" :min="0" :max="100" :step="1" :error="errors['rectangular.side1Cm']" @update:model-value="updateRectangular('side1Cm', $event)" />
      <NumberField id="rectangular-side-2" label="Side 2" unit="cm" :model-value="model.side2Cm" :min="0" :max="100" :step="1" :error="errors['rectangular.side2Cm']" @update:model-value="updateRectangular('side2Cm', $event)" />
      <NumberField id="rectangular-adjustment" label="Adjustment" unit="%" :model-value="model.adjustmentPercent" :min="-20" :max="20" :step="5" :error="errors['rectangular.adjustmentPercent']" @update:model-value="updateRectangular('adjustmentPercent', $event)" />
    </FormGrid>
    <OutputPanel>
      <OutputItem label="Suggested dough mass" ariaLabel="Rectangular tin dough mass" :value="rectangularMass" />
    </OutputPanel>
  </SectionCard>
</template>
