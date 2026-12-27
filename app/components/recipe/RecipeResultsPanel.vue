<script setup lang="ts">
import type { DoughRecipeInput, DoughRecipeResult } from '../../domain/dough-recipe/types'
import type { DoughRecipeFieldErrors } from '../../domain/dough-recipe/validation'
import { DOUGH_WARNING_LABELS, formatMass, formatSaltMass, formatYeastMass } from '../../utils/format-results'

defineProps<{
  result: DoughRecipeResult | null
  errors: DoughRecipeFieldErrors
  targetLabel: string
  yeastType: DoughRecipeInput['yeast']['type']
}>()
</script>

<template>
  <section
    class="sticky top-[94px] overflow-hidden rounded-[15px] border border-line bg-paper shadow-card below-720:static below-720:row-start-1"
    aria-labelledby="results-heading"
    aria-live="polite"
  >
    <header class="bg-panel px-[22px] pb-[18px] pt-[22px] text-panel-ink below-420:px-[17px]">
      <p class="eyebrow m-0 mb-[9px] font-mono text-[10px] uppercase tracking-[0.13em] text-panel-eyebrow">Your formula</p>
      <h2 id="results-heading" class="m-0 font-serif text-[25px] font-medium">Dough recipe</h2>
      <div class="mt-[17px] flex items-baseline justify-between gap-[15px] border-t border-panel-line pt-[15px]">
        <span class="text-[12px] text-panel-muted">{{ result ? 'Target dough mass' : 'Recipe status' }}</span>
        <strong class="font-mono text-[25px] font-medium">{{ result ? formatMass(result.targetMassGrams) : 'Needs attention' }}</strong>
      </div>
      <p v-if="result" class="target-detail mb-0 mt-[8px] text-[11px] text-panel-muted">{{ targetLabel }}</p>
    </header>

    <div class="px-[22px] pb-[22px] pt-[19px] below-420:px-[17px]">
      <p v-if="!result" class="mb-[16px] mt-0 rounded-[8px] border border-error-border bg-error-surface px-[13px] py-[11px] text-[12px] text-error" role="alert">
        {{ Object.keys(errors).length }} {{ Object.keys(errors).length === 1 ? 'input needs' : 'inputs need' }} attention. Correct the highlighted fields to calculate this recipe.
      </p>
      <template v-else>
        <dl class="m-0 grid gap-0">
          <ResultRow label="Total dough" variant="summary" :value="formatMass(result.newDoughMassGrams)" />
          <ResultRow label="Total flour" variant="summary" :value="formatMass(result.totalFlourGrams)" />
          <ResultRow label="Main dough flour" value-aria-label="Main dough flour" :value="formatMass(result.mainDough.flourGrams)" />
          <ResultRow label="Water" :value="formatMass(result.mainDough.waterGrams)" />
          <ResultRow label="Salt" :value="formatSaltMass(result.mainDough.saltGrams)" />
          <ResultRow v-if="result.mainDough.fatGrams > 0" label="Fat" :value="formatMass(result.mainDough.fatGrams)" />
          <ResultRow
            :label="yeastType === 'LMS' || yeastType === 'LML' ? 'Sourdough starter' : 'Main dough yeast'"
            :value="formatYeastMass(result.mainDough.yeastGrams, result.preferments.poolish.flourGrams > 0 || result.preferments.biga.flourGrams > 0)"
          />
          <ResultRow v-if="result.oldDoughInMassGrams > 0" label="Old dough in" :value="formatMass(result.oldDoughInMassGrams)" />
          <ResultRow v-if="result.oldDoughOutMassGrams > 0" label="Old dough out" :value="formatMass(result.oldDoughOutMassGrams)" />
        </dl>

        <ResultSection v-if="result.flourMix.status !== 'single'" title="Main dough flour mix">
          <ResultRow
            v-for="(amount, index) in result.flourMix.flourGrams"
            :key="index"
            :label="`Flour ${index + 1}`"
            :value-aria-label="`Flour ${index + 1} amount`"
            :value="formatMass(amount)"
          />
        </ResultSection>

        <ResultSection
          v-if="result.preferments.autolysis.flourGrams || result.preferments.poolish.flourGrams || result.preferments.biga.flourGrams"
          title="Prepare separately"
        >
          <template v-if="result.preferments.autolysis.flourGrams">
            <ResultRow label="Autolysis flour" :value="formatMass(result.preferments.autolysis.flourGrams)" />
            <ResultRow label="Autolysis water" :value="formatMass(result.preferments.autolysis.waterGrams)" />
          </template>
          <template v-if="result.preferments.poolish.flourGrams">
            <ResultRow label="Poolish flour" :value="formatMass(result.preferments.poolish.flourGrams)" />
            <ResultRow label="Poolish water" :value="formatMass(result.preferments.poolish.waterGrams)" />
            <ResultRow label="Poolish yeast" :value="formatYeastMass(result.preferments.poolish.yeastGrams, true)" />
          </template>
          <template v-if="result.preferments.biga.flourGrams">
            <ResultRow label="Biga flour" :value="formatMass(result.preferments.biga.flourGrams)" />
            <ResultRow label="Biga water" :value="formatMass(result.preferments.biga.waterGrams)" />
            <ResultRow label="Biga yeast" :value="formatYeastMass(result.preferments.biga.yeastGrams, true)" />
          </template>
        </ResultSection>

        <ul v-if="result.warnings.length" class="mb-0 mt-[17px] grid list-none gap-[8px] p-0" aria-label="Recipe warnings">
          <li
            v-for="warning in result.warnings"
            :key="warning"
            class="rounded-r-[7px] border-l-[3px] border-warning-border bg-warning-surface px-[11px] py-[9px] text-[11px] leading-[1.45] text-warning"
          >{{ DOUGH_WARNING_LABELS[warning] }}</li>
        </ul>
      </template>
    </div>
  </section>
</template>
