import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import IndexPage from '../../app/pages/index.vue'

describe('IndexPage', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('sets the recipe page head and renders the workspace', () => {
    const useHead = vi.fn()
    vi.stubGlobal('useHead', useHead)

    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          DoughRecipeWorkspace: true,
          CalculatorNavigation: true
        }
      }
    })

    expect(useHead).toHaveBeenCalledOnce()
    expect(wrapper.get('h1').text()).toContain('A better dough')
    expect(wrapper.find('dough-recipe-workspace-stub').exists()).toBe(true)
    expect(wrapper.find('calculator-navigation-stub').exists()).toBe(true)
  })
})
