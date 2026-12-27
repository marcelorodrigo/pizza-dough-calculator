<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  ariaLabel?: string
  fieldColumns?: 1 | 2 | 3 | 4
}>(), {
  fieldColumns: 2
})
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <div>
    <div class="flex flex-wrap gap-x-[20px] gap-y-[12px]">
      <CheckboxField
        :label="label"
        :aria-label="ariaLabel"
        :model-value="model"
        @update:model-value="model = $event"
      />
      <slot name="actions" />
    </div>
    <FormGrid v-if="model" :columns="fieldColumns" class="mt-[14px]">
      <slot />
    </FormGrid>
  </div>
</template>
