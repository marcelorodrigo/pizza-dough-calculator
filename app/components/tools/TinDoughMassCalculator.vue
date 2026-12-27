<script setup lang="ts">
import { computed } from 'vue'
import type { TinDoughMassCalculatorState } from '../../domain/calculator-inputs'
import { validateTinDoughMassInput } from '../../domain/secondary-validation'

const model = defineModel<TinDoughMassCalculatorState>({ required: true })
const errors = computed(() => validateTinDoughMassInput(model.value))

/** Replaces the rectangular tin slice. */
function updateRectangular(rectangular: TinDoughMassCalculatorState['rectangular']) {
  model.value = { ...model.value, rectangular }
}

/** Replaces the round tin slice. */
function updateRound(round: TinDoughMassCalculatorState['round']) {
  model.value = { ...model.value, round }
}
</script>

<template>
  <div class="grid grid-cols-2 items-start gap-[16px] below-720:grid-cols-1">
    <RectangularTinCalculator
      :model-value="model.rectangular"
      :errors="errors"
      @update:model-value="updateRectangular"
    />
    <RoundTinCalculator
      :model-value="model.round"
      :errors="errors"
      @update:model-value="updateRound"
    />
  </div>
</template>
