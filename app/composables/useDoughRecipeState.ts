import { computed, onBeforeUnmount, onMounted } from 'vue'
import { calculateDoughRecipe } from '../domain/dough-recipe/calculateDoughRecipe'
import { createDefaultDoughRecipeInput } from '../domain/dough-recipe/defaults'
import { isDoughRecipeInput } from '../domain/dough-recipe/persistence'
import {
  applyDoughStyle,
  normalizeDisabledDoughRecipeFields,
  setFlourCount,
  setTemperatureUnit,
  toggleAutolysis,
  togglePreferment
} from '../domain/dough-recipe/transitions'
import { validateDoughRecipeInput } from '../domain/dough-recipe/validation'
import type { DoughRecipeInput, DoughStyleId, PrefermentType, TemperatureUnit } from '../domain/dough-recipe/types'
import { readRecipeShareFromHash } from '../utils/recipe-share'
import { usePersistedCalculatorState } from './usePersistedCalculatorState'

export function useDoughRecipeState() {
  const recipe = usePersistedCalculatorState(
    'recipe',
    createDefaultDoughRecipeInput,
    isDoughRecipeInput
  )

  function applySharedRecipeFromHash(): boolean {
    if (typeof window === 'undefined') return false
    const sharedRecipe = readRecipeShareFromHash(window.location.hash)
    if (!sharedRecipe) return false
    recipe.value = sharedRecipe
    return true
  }

  let shareHashTimer: ReturnType<typeof setTimeout> | undefined

  onMounted(() => {
    if (applySharedRecipeFromHash()) return
    // Some client navigations restore the initial hash just after hydration.
    shareHashTimer = setTimeout(() => {
      shareHashTimer = undefined
      applySharedRecipeFromHash()
    }, 0)
  })

  onBeforeUnmount(() => {
    if (shareHashTimer !== undefined) clearTimeout(shareHashTimer)
  })

  const errors = computed(() => validateDoughRecipeInput(recipe.value))
  const result = computed(() => Object.keys(errors.value).length === 0
    ? calculateDoughRecipe(recipe.value)
    : null)
  const targetLabel = computed(() => {
    const target = recipe.value.target
    const secondGroup = target.secondGroupEnabled
      ? ` + ${target.secondBallCount} × ${target.secondBallWeightGrams} g`
      : ''
    return `${target.firstBallCount} × ${target.firstBallWeightGrams} g${secondGroup}`
  })
  const sourdoughDisabled = computed(() =>
    recipe.value.preferments.poolishEnabled || recipe.value.preferments.bigaEnabled
  )

  function updateTarget(target: DoughRecipeInput['target']) {
    recipe.value = normalizeDisabledDoughRecipeFields({ ...recipe.value, target })
  }

  function updateIngredients(ingredients: DoughRecipeInput['ingredients']) {
    recipe.value = normalizeDisabledDoughRecipeFields({ ...recipe.value, ingredients })
  }

  function updateFermentation(fermentation: DoughRecipeInput['fermentation']) {
    recipe.value = normalizeDisabledDoughRecipeFields({ ...recipe.value, fermentation })
  }

  function updateYeast(yeast: DoughRecipeInput['yeast']) {
    recipe.value = normalizeDisabledDoughRecipeFields({ ...recipe.value, yeast })
  }

  function updatePreferments(preferments: DoughRecipeInput['preferments']) {
    recipe.value = normalizeDisabledDoughRecipeFields({ ...recipe.value, preferments })
  }

  function changeStyle(style: DoughStyleId) {
    recipe.value = applyDoughStyle(recipe.value, style)
  }

  function changeTemperatureUnit(unit: TemperatureUnit) {
    recipe.value = setTemperatureUnit(recipe.value, unit)
  }

  function changeFlourCount(count: number) {
    recipe.value = setFlourCount(recipe.value, count)
  }

  function changePreferment(preferment: 'autolysis' | PrefermentType) {
    recipe.value = preferment === 'autolysis'
      ? toggleAutolysis(recipe.value)
      : togglePreferment(recipe.value, preferment)
  }

  return {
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
  }
}
