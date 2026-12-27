import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import RoundTinCalculator from '../../app/components/tools/tin-mass/RoundTinCalculator.vue'

describe('RoundTinCalculator', () => {
  it('shows the dough mass and emits an updated diameter', async () => {
    const round = { diameterCm: 30, adjustmentPercent: 0 }
    const wrapper = mount(RoundTinCalculator, {
      props: { modelValue: round, errors: {} }
    })

    expect(wrapper.get('[aria-label="Round tin dough mass"]').text()).toBe('353 g')

    await wrapper.get('#round-diameter').setValue('35')

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({
      ...round,
      diameterCm: 35
    })
  })

  it('withholds the dough mass when a round field has an error', () => {
    const wrapper = mount(RoundTinCalculator, {
      props: {
        modelValue: { diameterCm: 30, adjustmentPercent: 0 },
        errors: { 'round.diameterCm': 'Diameter is out of range.' }
      }
    })

    expect(wrapper.get('[aria-label="Round tin dough mass"]').text()).toBe('–')
    expect(wrapper.text()).toContain('Diameter is out of range.')
  })
})
