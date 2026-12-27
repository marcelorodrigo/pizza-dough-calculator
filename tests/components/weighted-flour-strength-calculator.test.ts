import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import WeightedFlourStrengthCalculator from '../../app/components/tools/flour-strength/WeightedFlourStrengthCalculator.vue'

describe('WeightedFlourStrengthCalculator', () => {
  it('shows the weighted strength and emits an updated share', async () => {
    const weighted = {
      sharesPercent: [20, 30, 20, 30] as [number, number, number, number],
      strengthsW: [100, 200, 100, 200] as [number, number, number, number]
    }
    const wrapper = mount(WeightedFlourStrengthCalculator, {
      props: { modelValue: weighted, errors: {} }
    })

    expect(wrapper.get('[aria-label="Weighted flour strength"]').text()).toBe('160')

    await wrapper.get('#flour-1-share').setValue('30')

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({
      ...weighted,
      sharesPercent: [30, 30, 20, 30]
    })
  })

  it('withholds the weighted strength when a weighted field has an error', () => {
    const wrapper = mount(WeightedFlourStrengthCalculator, {
      props: {
        modelValue: {
          sharesPercent: [20, 30, 20, 30],
          strengthsW: [100, 200, 100, 200]
        },
        errors: { 'weighted.shares.1': 'Share is out of range.' }
      }
    })

    expect(wrapper.get('[aria-label="Weighted flour strength"]').text()).toBe('–')
    expect(wrapper.text()).toContain('Share is out of range.')
  })
})
