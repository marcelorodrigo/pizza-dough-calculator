<script setup lang="ts">
import { createPageHead } from '../utils/seo'

useHead(createPageHead('/'))
</script>

<template>
  <PageHeader
    eyebrow="Your next bake, well measured"
    title="A better dough starts with a plan."
    description="Build a pizza dough recipe around your target, fermentation, and flour. Your calculations stay on this device."
    badge="Recipe workspace"
  >
    <template #title>A better dough<br>starts with a plan.</template>
  </PageHeader>
  <DoughRecipeWorkspace />
  <ToolNotes path="/" />
  <CalculatorNavigation />
</template>
