import { describe, expect, it } from 'vitest'
import { calculatorRoutes } from '../../app/utils/calculator-routes'
import { toolContent, type ToolContentPath } from '../../app/utils/tool-content'

describe('toolContent', () => {
  it('provides content for exactly the calculator routes', () => {
    expect(Object.keys(toolContent).sort()).toEqual(calculatorRoutes.map(route => route.path).sort())
  })

  it('has an intro and two or three FAQs for every route', () => {
    for (const route of calculatorRoutes) {
      const content = toolContent[route.path as ToolContentPath]

      expect(content.heading.trim()).not.toBe('')
      expect(content.paragraphs.length).toBeGreaterThan(0)
      expect(content.paragraphs.every(paragraph => paragraph.trim().length > 0)).toBe(true)
      expect(content.faqs.length).toBeGreaterThanOrEqual(2)
      expect(content.faqs.length).toBeLessThanOrEqual(3)
      for (const faq of content.faqs) {
        expect(faq.question.trim()).not.toBe('')
        expect(faq.answer.trim()).not.toBe('')
      }
    }
  })
})
