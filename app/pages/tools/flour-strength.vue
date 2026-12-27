<script setup lang="ts">
import { createDefaultFlourStrengthState } from '../../domain/calculator-inputs'
import { isFlourStrengthCalculatorState } from '../../domain/calculator-persistence'
import { usePersistedCalculatorState } from '../../composables/usePersistedCalculatorState'
import { createPageHead } from '../../utils/seo'

const calculator = usePersistedCalculatorState(
  'flour-strength',
  createDefaultFlourStrengthState,
  isFlourStrengthCalculatorState
)

useHead(createPageHead('/tools/flour-strength'))
</script>

<template>
  <PageHeader
    eyebrow="Strength in balance"
    title="Flour strength"
    description="Blend flours to reach a target W value, or calculate the strength of a flour mix you already have."
    badge="Baker’s tool"
  />
  <FlourStrengthCalculator v-model="calculator" />
  <ToolNotes path="/tools/flour-strength" />
  <CalculatorNavigation />
</template>
