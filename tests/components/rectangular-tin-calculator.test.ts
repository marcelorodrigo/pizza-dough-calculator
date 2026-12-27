import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import RectangularTinCalculator from '../../app/components/tools/tin-mass/RectangularTinCalculator.vue'

describe('RectangularTinCalculator', () => {
  it('shows the dough mass and emits updated dimensions', async () => {
    const rectangular = { side1Cm: 30, side2Cm: 40, adjustmentPercent: 10 }
    const wrapper = mount(RectangularTinCalculator, {
      props: { modelValue: rectangular, errors: {} }
    })

    expect(wrapper.get('[aria-label="Rectangular tin dough mass"]').text()).toBe('660 g')

    await wrapper.get('#rectangular-side-1').setValue('31')

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({
      ...rectangular,
      side1Cm: 31
    })
  })

  it('withholds the dough mass when a rectangular field has an error', () => {
    const wrapper = mount(RectangularTinCalculator, {
      props: {
        modelValue: { side1Cm: 30, side2Cm: 40, adjustmentPercent: 10 },
        errors: { 'rectangular.side1Cm': 'Side is out of range.' }
      }
    })

    expect(wrapper.get('[aria-label="Rectangular tin dough mass"]').text()).toBe('–')
    expect(wrapper.text()).toContain('Side is out of range.')
  })
})
