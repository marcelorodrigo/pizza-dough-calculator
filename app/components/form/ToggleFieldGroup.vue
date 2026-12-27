<script setup lang="ts">
defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  label: string
  ariaLabel?: string
  fieldColumns?: 1 | 2 | 3 | 4
  fieldGap?: 12 | 14
}>(), {
  fieldColumns: 2,
  fieldGap: 14
})
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <div v-if="$slots.actions" :class="['flex flex-wrap gap-x-[20px] gap-y-[12px]', $attrs.class]">
    <CheckboxField
      :label="label"
      :aria-label="ariaLabel"
      :model-value="model"
      @update:model-value="model = $event"
    />
    <slot name="actions" />
  </div>
  <CheckboxField
    v-else
    :class="$attrs.class"
    :label="label"
    :aria-label="ariaLabel"
    :model-value="model"
    @update:model-value="model = $event"
  />
  <FormGrid v-if="model" :columns="fieldColumns" :gap="fieldGap" class="col-span-full">
    <slot />
  </FormGrid>
</template>
