import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ToggleFieldGroup from '../../app/components/form/ToggleFieldGroup.vue'

describe('ToggleFieldGroup', () => {
  it('shows the conditional fields only while the checkbox is checked', () => {
    const off = mount(ToggleFieldGroup, {
      props: { modelValue: false, label: 'Optional group' },
      slots: { default: '<p id="conditional-field">Conditional field</p>' }
    })
    expect(off.find('#conditional-field').exists()).toBe(false)

    const on = mount(ToggleFieldGroup, {
      props: { modelValue: true, label: 'Optional group', ariaLabel: 'Optional group' },
      slots: { default: '<p id="conditional-field">Conditional field</p>' }
    })
    expect(on.find('#conditional-field').exists()).toBe(true)
    expect(on.get('label.check-control').text()).toContain('Optional group')
    expect(on.get('label.check-control input').attributes('aria-label')).toBe('Optional group')
  })

  it('emits the new checkbox value', async () => {
    const wrapper = mount(ToggleFieldGroup, {
      props: { modelValue: false, label: 'Optional group' }
    })

    await wrapper.get('input[type="checkbox"]').setValue(true)

    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
  })

  it('passes a compact gap to the conditional fields grid', () => {
    const wrapper = mount(ToggleFieldGroup, {
      props: { modelValue: true, label: 'Optional group', fieldGap: 12 },
      slots: { default: '<p>Conditional field</p>' }
    })

    expect(wrapper.get('div.grid').classes()).toContain('gap-[12px]')
  })
})
