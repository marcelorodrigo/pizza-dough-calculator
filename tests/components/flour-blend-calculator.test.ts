import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FlourBlendCalculator from '../../app/components/tools/flour-strength/FlourBlendCalculator.vue'
import { createDefaultFlourStrengthState } from '../../app/domain/calculator-inputs'

describe('FlourBlendCalculator', () => {
  it('shows the blend shares and emits a changed blend', async () => {
    const blend = { targetW: 120, flour1W: 100, flour2W: 200 }
    const wrapper = mount(FlourBlendCalculator, {
      props: { modelValue: blend, errors: {} }
    })

    expect(wrapper.get('[aria-label="Flour 1 share"]').text()).toBe('80%')
    expect(wrapper.get('[aria-label="Flour 2 share"]').text()).toBe('20%')

    await wrapper.get('#target-w').setValue('140')

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({
      ...blend,
      targetW: 140
    })
  })

  it('withholds shares when a blend field has an error', () => {
    const state = createDefaultFlourStrengthState()
    const wrapper = mount(FlourBlendCalculator, {
      props: {
        modelValue: state.blend,
        errors: { 'blend.targetW': 'Target is out of range.' }
      }
    })

    expect(wrapper.get('[aria-label="Flour 1 share"]').text()).toBe('–')
    expect(wrapper.text()).toContain('Target is out of range.')
  })
})
