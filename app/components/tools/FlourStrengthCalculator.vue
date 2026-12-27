<script setup lang="ts">
import { computed } from 'vue'
import type { FlourStrengthCalculatorState } from '../../domain/calculator-inputs'
import { validateFlourStrengthInput } from '../../domain/secondary-validation'

const model = defineModel<FlourStrengthCalculatorState>({ required: true })
const errors = computed(() => validateFlourStrengthInput(model.value))

/** Replaces the two-flour blend slice. */
function updateBlend(blend: FlourStrengthCalculatorState['blend']) {
  model.value = { ...model.value, blend }
}

/** Replaces the weighted-strength slice. */
function updateWeighted(weighted: FlourStrengthCalculatorState['weighted']) {
  model.value = { ...model.value, weighted }
}
</script>

<template>
  <div class="grid grid-cols-2 items-start gap-[16px] below-720:grid-cols-1">
    <FlourBlendCalculator
      :model-value="model.blend"
      :errors="errors"
      @update:model-value="updateBlend"
    />
    <WeightedFlourStrengthCalculator
      :model-value="model.weighted"
      :errors="errors"
      @update:model-value="updateWeighted"
    />
  </div>
</template>
