<script setup lang="ts">
import { useDoughRecipeState } from '../../composables/useDoughRecipeState'

const {
  recipe,
  errors,
  result,
  targetLabel,
  sourdoughDisabled,
  updateTarget,
  updateIngredients,
  updateFermentation,
  updateYeast,
  updatePreferments,
  changeStyle,
  changeTemperatureUnit,
  changeFlourCount,
  changePreferment
} = useDoughRecipeState()
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1.55fr)_minmax(290px,0.85fr)] items-start gap-[20px] below-960:grid-cols-[minmax(0,1.25fr)_minmax(275px,0.85fr)] below-720:grid-cols-[minmax(0,1fr)] below-720:gap-[15px]">
    <div class="grid gap-[16px]">
      <DoughTargetSection
        :model-value="recipe.target"
        :style="recipe.style"
        :errors="errors"
        @update:model-value="updateTarget"
        @update:style="changeStyle"
      />
      <FlourMixSection
        :model-value="recipe.ingredients"
        :errors="errors"
        @update:model-value="updateIngredients"
        @flour-count-change="changeFlourCount"
      />
      <FermentationSection
        :model-value="recipe.fermentation"
        :yeast="recipe.yeast"
        :sourdough-disabled="sourdoughDisabled"
        :errors="errors"
        @update:model-value="updateFermentation"
        @update:yeast="updateYeast"
        @unit-change="changeTemperatureUnit"
      />
      <PrefermentsSection
        :model-value="recipe.preferments"
        :errors="errors"
        @update:model-value="updatePreferments"
        @toggle-preferment="changePreferment"
      />
    </div>
    <div class="sticky top-[94px] grid gap-[16px] below-720:static below-720:row-start-1">
      <RecipeResultsPanel
        :result="result"
        :errors="errors"
        :target-label="targetLabel"
        :yeast-type="recipe.yeast.type"
      />
      <RecipeShareControls :recipe="recipe" />
    </div>
  </div>
</template>
