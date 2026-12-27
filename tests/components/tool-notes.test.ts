import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ToolNotes from '../../app/components/app/ToolNotes.vue'
import { toolContent } from '../../app/utils/tool-content'

describe('ToolNotes', () => {
  it('renders the intro prose and FAQ list for a tool path', () => {
    const content = toolContent['/tools/tin-mass']
    const wrapper = mount(ToolNotes, {
      props: { path: '/tools/tin-mass' }
    })

    expect(wrapper.get('section').attributes('aria-labelledby')).toBe('tool-notes-heading')
    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual([
      content.heading,
      'Questions bakers ask'
    ])
    expect(wrapper.findAll('p').slice(1).map(paragraph => paragraph.text())).toEqual(content.paragraphs)
    expect(wrapper.findAll('dt').map(question => question.text())).toEqual(
      content.faqs.map(faq => faq.question)
    )
    expect(wrapper.findAll('dd').map(answer => answer.text())).toEqual(
      content.faqs.map(faq => faq.answer)
    )
  })
})
