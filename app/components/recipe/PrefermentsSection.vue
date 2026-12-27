<script setup lang="ts">
import type { DoughRecipeInput, PrefermentType } from '../../domain/dough-recipe/types'
import type { DoughRecipeFieldErrors } from '../../domain/dough-recipe/validation'

const props = defineProps<{
  modelValue: DoughRecipeInput['preferments']
  errors: DoughRecipeFieldErrors
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DoughRecipeInput['preferments']]
  'toggle-preferment': [value: 'autolysis' | PrefermentType]
}>()

/** Emits the preferment state with one field replaced. */
function update<K extends keyof DoughRecipeInput['preferments']>(
  key: K,
  value: DoughRecipeInput['preferments'][K]
) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <SectionCard
    heading-id="preferments-heading"
    eyebrow="Mix ahead"
    title="Preferments"
    step="04"
    copy="Autolysis can be combined with either poolish or biga. Flour allocations use total recipe flour."
  >
    <div class="grid gap-[12px] py-[13px]">
      <ToggleFieldGroup
        :model-value="modelValue.autolysisEnabled"
        label="Autolysis"
        aria-label="Autolysis"
        @update:model-value="$emit('toggle-preferment', 'autolysis')"
      >
        <NumberField label="Autolysis flour" unit="%" :model-value="modelValue.autolysisFlourPercent" :min="20" :max="100" :step="1" :error="errors['preferments.autolysisFlourPercent']" @update:model-value="update('autolysisFlourPercent', $event)" />
        <NumberField label="Autolysis water (of flour)" unit="%" :model-value="modelValue.autolysisWaterPercent" :min="40" :max="100" :step="1" :error="errors['preferments.autolysisWaterPercent']" @update:model-value="update('autolysisWaterPercent', $event)" />
      </ToggleFieldGroup>
    </div>

    <div class="grid gap-[12px] border-t border-line-subtle py-[13px]">
      <ToggleFieldGroup
        :model-value="modelValue.poolishEnabled"
        label="Poolish"
        aria-label="Poolish"
        @update:model-value="$emit('toggle-preferment', 'poolish')"
      >
        <NumberField label="Poolish flour" unit="%" :model-value="modelValue.poolishFlourPercent" :min="10" :max="100" :step="1" :error="errors['preferments.poolishFlourPercent']" @update:model-value="update('poolishFlourPercent', $event)" />
        <NumberField label="Poolish fermentation time" unit="h" :model-value="modelValue.poolishHours" :min="1" :max="24" :step="1" :error="errors['preferments.poolishHours']" @update:model-value="update('poolishHours', $event)" />
      </ToggleFieldGroup>
    </div>

    <div class="grid gap-[12px] border-t border-line-subtle py-[13px]">
      <ToggleFieldGroup
        :model-value="modelValue.bigaEnabled"
        label="Biga"
        aria-label="Biga"
        @update:model-value="$emit('toggle-preferment', 'biga')"
      >
        <NumberField label="Biga flour" unit="%" :model-value="modelValue.bigaFlourPercent" :min="10" :max="100" :step="1" :error="errors['preferments.bigaFlourPercent']" @update:model-value="update('bigaFlourPercent', $event)" />
      </ToggleFieldGroup>
    </div>
  </SectionCard>
</template>
