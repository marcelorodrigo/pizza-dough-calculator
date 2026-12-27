import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FormGrid from '../../app/components/ui/FormGrid.vue'

describe('FormGrid', () => {
  it.each([
    [1, ['grid-cols-1']],
    [2, ['grid-cols-2', 'below-420:grid-cols-1']],
    [3, ['grid-cols-3', 'below-720:grid-cols-2', 'below-420:grid-cols-1']],
    [4, ['grid-cols-4', 'below-960:grid-cols-2', 'below-420:grid-cols-2']]
  ] as const)('applies the column layout for %i columns', (columns, expected) => {
    const wrapper = mount(FormGrid, { props: { columns } })

    expect(wrapper.classes()).toContain('grid')
    expect(wrapper.classes()).toContain('gap-[14px]')
    for (const className of expected) expect(wrapper.classes()).toContain(className)
  })

  it('allows the compact 12px gap for one-off fields', () => {
    const wrapper = mount(FormGrid, { props: { gap: 12 } })

    expect(wrapper.classes()).toContain('gap-[12px]')
    expect(wrapper.classes()).not.toContain('gap-[14px]')
  })
})
