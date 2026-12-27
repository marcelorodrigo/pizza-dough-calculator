import { describe, expect, it } from 'vitest'
import { calculatorRoutes } from '../app/utils/calculator-routes'
import { sitePages } from '../app/utils/site-routes'
import { toolContent, type ToolContentPath } from '../app/utils/tool-content'
import { createPageHead, SITE_URL } from '../app/utils/seo'

type PageHead = ReturnType<typeof createPageHead>

interface HeadMeta {
  name?: string
  property?: string
  content?: string
}

interface StructuredData {
  '@context': string
  '@type': string
  [key: string]: unknown
}

/** Finds a meta tag by name or property. */
function findMeta(head: PageHead, key: 'name' | 'property', value: string): HeadMeta | undefined {
  return (head.meta as HeadMeta[]).find(meta => meta[key] === value)
}

/** Parses every JSON-LD script block from a page head. */
function parseJsonLd(head: PageHead): StructuredData[] {
  return head.script.map((script) => {
    expect(script.type).toBe('application/ld+json')
    return JSON.parse(script.innerHTML) as StructuredData
  })
}

describe('route SEO metadata', () => {
  it('gives every route a unique, non-empty title and description', () => {
    const heads = calculatorRoutes.map(route => ({ route, head: createPageHead(route.path) }))
    const titles = heads.map(({ head }) => head.title)
    const descriptions = heads.map(({ head }) => {
      const description = findMeta(head, 'name', 'description')
      expect(description?.content).toBeTruthy()
      return description!.content!
    })

    expect(new Set(titles).size).toBe(calculatorRoutes.length)
    expect(new Set(descriptions).size).toBe(calculatorRoutes.length)

    for (const { route, head } of heads) {
      expect(head.title).toBe(route.title)
      expect(head.title.length).toBeGreaterThan(0)
      expect(head.title.length).toBeLessThanOrEqual(70)
      expect(head.title).toContain('Tipo 00')
      const description = findMeta(head, 'name', 'description')?.content ?? ''
      expect(description).toBe(route.description)
      expect(description.length).toBeGreaterThanOrEqual(140)
      expect(description.length).toBeLessThanOrEqual(160)
    }
  })

  it('builds an absolute canonical URL and social tags for every route', () => {
    for (const route of calculatorRoutes) {
      const head = createPageHead(route.path)
      const url = `${SITE_URL}${route.path}`

      expect(head.link).toContainEqual({ rel: 'canonical', href: url })
      expect(findMeta(head, 'property', 'og:title')?.content).toBe(head.title)
      expect(findMeta(head, 'property', 'og:description')?.content).toBe(route.description)
      expect(findMeta(head, 'property', 'og:url')?.content).toBe(url)
      expect(findMeta(head, 'property', 'og:image')?.content).toBe(`${SITE_URL}/og-image.png`)
      expect(findMeta(head, 'property', 'og:image:width')?.content).toBe('1200')
      expect(findMeta(head, 'property', 'og:image:height')?.content).toBe('630')
      expect(findMeta(head, 'property', 'og:image:alt')?.content).toBeTruthy()
      expect(findMeta(head, 'property', 'og:type')?.content).toBe('website')
      expect(findMeta(head, 'property', 'og:site_name')?.content).toBe('Tipo 00')
      expect(findMeta(head, 'name', 'twitter:card')?.content).toBe('summary_large_image')
      expect(findMeta(head, 'name', 'twitter:title')?.content).toBe(head.title)
      expect(findMeta(head, 'name', 'twitter:description')?.content).toBe(route.description)
      expect(findMeta(head, 'name', 'twitter:image')?.content).toBe(`${SITE_URL}/og-image.png`)
    }
  })

  it('emits route-specific WebApplication JSON-LD for every route', () => {
    for (const route of calculatorRoutes) {
      const head = createPageHead(route.path)
      const url = `${SITE_URL}${route.path}`
      const data = parseJsonLd(head)
      const webApplication = data.find(entry => entry['@type'] === 'WebApplication')

      expect(webApplication).toBeDefined()
      expect(webApplication).toMatchObject({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Tipo 00',
        url,
        description: route.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        inLanguage: 'en',
        isAccessibleForFree: true,
        publisher: {
          '@type': 'Organization',
          name: 'Tipo 00',
          url: SITE_URL
        }
      })
      expect(Array.isArray(webApplication?.featureList)).toBe(true)
      expect((webApplication?.featureList as unknown[]).length).toBeGreaterThan(0)
      expect((webApplication?.featureList as unknown[]).every(item => typeof item === 'string')).toBe(true)
    }
  })

  it('emits FAQPage JSON-LD matching the visible tool content for every calculator route', () => {
    for (const route of calculatorRoutes) {
      const head = createPageHead(route.path)
      const data = parseJsonLd(head)
      const faqPage = data.find(entry => entry['@type'] === 'FAQPage')
      const content = toolContent[route.path as ToolContentPath]

      expect(faqPage).toEqual({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      })
    }
  })

  it('emits valid JSON-LD in every script block', () => {
    for (const route of calculatorRoutes) {
      const head = createPageHead(route.path)
      for (const script of head.script) {
        expect(script.type).toBe('application/ld+json')
        expect(() => JSON.parse(script.innerHTML)).not.toThrow()
      }
    }
  })

  it('gives non-calculator pages unique metadata and structured data', () => {
    const calculatorTitles = calculatorRoutes.map(route => route.title)
    const calculatorDescriptions = calculatorRoutes.map(route => route.description)

    for (const page of sitePages) {
      const head = createPageHead(page.path)
      const url = `${SITE_URL}${page.path}`
      const description = findMeta(head, 'name', 'description')?.content ?? ''
      const data = parseJsonLd(head)

      expect(head.title).toBe(page.title)
      expect(head.title).toContain('Tipo 00')
      expect(head.title.length).toBeLessThanOrEqual(70)
      expect(calculatorTitles).not.toContain(head.title)
      expect(description).toBe(page.description)
      expect(description.length).toBeGreaterThanOrEqual(140)
      expect(description.length).toBeLessThanOrEqual(160)
      expect(calculatorDescriptions).not.toContain(description)
      expect(head.link).toContainEqual({ rel: 'canonical', href: url })
      expect(findMeta(head, 'property', 'og:title')?.content).toBe(page.title)
      expect(findMeta(head, 'property', 'og:description')?.content).toBe(page.description)
      expect(findMeta(head, 'property', 'og:url')?.content).toBe(url)
      expect(findMeta(head, 'name', 'twitter:title')?.content).toBe(page.title)
      expect(findMeta(head, 'name', 'twitter:description')?.content).toBe(page.description)
      expect(data.find(entry => entry['@type'] === 'WebPage')).toMatchObject({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        url,
        description: page.description,
        inLanguage: 'en'
      })
      expect(data.find(entry => entry['@type'] === 'BreadcrumbList')).toMatchObject({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.label,
            item: url
          }
        ]
      })
      expect(data.some(entry => entry['@type'] === 'FAQPage')).toBe(false)
    }
  })

  it('adds a BreadcrumbList to tool routes', () => {
    for (const route of calculatorRoutes) {
      const data = parseJsonLd(createPageHead(route.path))
      const breadcrumb = data.find(entry => entry['@type'] === 'BreadcrumbList')

      if (route.path.startsWith('/tools/')) {
        expect(breadcrumb).toMatchObject({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: route.navTitle,
              item: `${SITE_URL}${route.path}`
            }
          ]
        })
      } else {
        expect(breadcrumb).toBeUndefined()
      }
    }
  })

  it('rejects unknown route paths', () => {
    expect(() => createPageHead('/not-a-route')).toThrow('Unknown calculator route')
  })
})
