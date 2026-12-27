<script setup lang="ts">
import type { DoughRecipeInput, DoughStyleId } from '../../domain/dough-recipe/types'
import type { DoughRecipeFieldErrors } from '../../domain/dough-recipe/validation'

const styleOptions = [
  { value: 'neapolitan', label: 'Neapolitan' },
  { value: 'pan-pizza', label: 'Pan Pizza' }
] as const satisfies ReadonlyArray<{ value: DoughStyleId; label: string }>

const oldDoughStrengthOptions = [
  { value: 'low', label: 'Low' },
  { value: 'high', label: 'High' }
] as const

const props = defineProps<{
  modelValue: DoughRecipeInput['target']
  style: DoughStyleId
  errors: DoughRecipeFieldErrors
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DoughRecipeInput['target']]
  'update:style': [value: DoughStyleId]
}>()

/** Emits the target state with one field replaced. */
function update<K extends keyof DoughRecipeInput['target']>(
  key: K,
  value: DoughRecipeInput['target'][K]
) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <SectionCard heading-id="target-heading" eyebrow="Start with the bake" title="Dough target" step="01">
    <FormGrid :columns="2">
      <SelectField
        label="Dough style"
        :options="styleOptions"
        :model-value="style"
        @update:model-value="$emit('update:style', $event as DoughStyleId)"
      />
      <NumberField
        label="Wastage" unit="%" :model-value="modelValue.wastagePercent" :min="0" :max="5" :step="1"
        :error="errors['target.wastagePercent']" @update:model-value="update('wastagePercent', $event)"
      />
    </FormGrid>

    <div class="mt-[14px] grid grid-cols-2 gap-[12px] below-420:grid-cols-1">
      <NumberField label="Ball count" :model-value="modelValue.firstBallCount" :min="1" :max="200" :step="1" :error="errors['target.firstBallCount']" @update:model-value="update('firstBallCount', $event)" />
      <NumberField label="Ball weight" unit="g" :model-value="modelValue.firstBallWeightGrams" :min="10" :max="1500" :step="5" :error="errors['target.firstBallWeightGrams']" @update:model-value="update('firstBallWeightGrams', $event)" />
    </div>

    <ToggleFieldGroup
      :model-value="modelValue.secondGroupEnabled"
      label="Add a second ball size"
      :field-gap="12"
      class="mt-[16px] mb-[16px]"
      @update:model-value="update('secondGroupEnabled', $event)"
    >
      <NumberField label="Second ball count" :model-value="modelValue.secondBallCount" :min="1" :max="200" :step="1" :error="errors['target.secondBallCount']" @update:model-value="update('secondBallCount', $event)" />
      <NumberField label="Second ball weight" unit="g" :model-value="modelValue.secondBallWeightGrams" :min="10" :max="1500" :step="5" :error="errors['target.secondBallWeightGrams']" @update:model-value="update('secondBallWeightGrams', $event)" />
    </ToggleFieldGroup>

    <hr class="my-[18px] border-t border-line-subtle">
    <div class="grid grid-cols-2 gap-[14px] below-420:grid-cols-1">
      <NumberField label="Old dough out" unit="g" :model-value="modelValue.oldDoughOutGrams" :min="0" :max="500" :step="10" :error="errors['target.oldDoughOutGrams']" @update:model-value="update('oldDoughOutGrams', $event)" />
      <ToggleFieldGroup
        :model-value="modelValue.oldDoughInEnabled"
        label="Include old dough in"
        :field-gap="12"
        @update:model-value="update('oldDoughInEnabled', $event)"
      >
        <NumberField label="Old dough in" unit="%" :model-value="modelValue.oldDoughInPercent" :min="0" :max="20" :step="1" :error="errors['target.oldDoughInPercent']" @update:model-value="update('oldDoughInPercent', $event)" />
        <SelectField
          label="Old dough strength"
          :options="oldDoughStrengthOptions"
          :model-value="modelValue.oldDoughStrength"
          @update:model-value="update('oldDoughStrength', $event as DoughRecipeInput['target']['oldDoughStrength'])"
        />
      </ToggleFieldGroup>
    </div>
  </SectionCard>
</template>
