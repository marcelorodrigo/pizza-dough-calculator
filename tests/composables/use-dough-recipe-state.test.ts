import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useDoughRecipeState } from '../../app/composables/useDoughRecipeState'
import { createDefaultDoughRecipeInput } from '../../app/domain/dough-recipe/defaults'
import { encodeRecipeShare } from '../../app/utils/recipe-share'

function mountRecipe() {
  let state: ReturnType<typeof useDoughRecipeState> | undefined
  const component = defineComponent({
    setup() {
      state = useDoughRecipeState()
      return () => h('div')
    }
  })

  const wrapper = mount(component)
  return { wrapper, getState: () => state! }
}

describe('useDoughRecipeState share links', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('applies a valid shared recipe from the URL hash on mount', () => {
    vi.stubGlobal('useNuxtApp', () => ({}))
    const shared = createDefaultDoughRecipeInput()
    shared.ingredients.hydrationPercent = 72
    window.history.replaceState(null, '', `/#r=${encodeRecipeShare(shared)}`)

    const { wrapper, getState } = mountRecipe()

    expect(getState().recipe.value.ingredients.hydrationPercent).toBe(72)
    wrapper.unmount()
  })

  it('picks up a hash restored just after hydration and cancels on unmount', async () => {
    vi.stubGlobal('useNuxtApp', () => ({}))
    vi.useFakeTimers()
    const shared = createDefaultDoughRecipeInput()
    shared.ingredients.hydrationPercent = 68

    const delayed = mountRecipe()
    window.history.replaceState(null, '', `/#r=${encodeRecipeShare(shared)}`)
    vi.advanceTimersByTime(0)
    expect(delayed.getState().recipe.value.ingredients.hydrationPercent).toBe(68)
    delayed.wrapper.unmount()

    window.history.replaceState(null, '', '/')
    const unmounted = mountRecipe()
    unmounted.wrapper.unmount()
    window.history.replaceState(null, '', `/#r=${encodeRecipeShare(shared)}`)
    vi.advanceTimersByTime(0)
    expect(unmounted.getState().recipe.value.ingredients.hydrationPercent)
      .toBe(createDefaultDoughRecipeInput().ingredients.hydrationPercent)
  })

  it('ignores an invalid hash and keeps the default recipe', () => {
    vi.stubGlobal('useNuxtApp', () => ({}))
    window.history.replaceState(null, '', '/#r=v1.not-valid')

    const { wrapper, getState } = mountRecipe()

    expect(getState().recipe.value).toEqual(createDefaultDoughRecipeInput())
    wrapper.unmount()
  })
})
