import { calculatorRoutes } from './calculator-routes'
import { sitePages } from './site-routes'
import { toolContent, type ToolContentPath } from './tool-content'

export const SITE_URL = 'https://pizza.marcelorodrigo.com'
export const SITE_NAME = 'Tipo 00'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const OG_IMAGE_WIDTH = '1200'
export const OG_IMAGE_HEIGHT = '630'
export const OG_IMAGE_ALT = 'Tipo 00 pizza dough calculator — recipe, flour strength, tin mass and water temperature tools'

const routeFeatureLists: Record<string, string[]> = {
  '/': [
    'Pizza dough recipe calculator',
    'Baker’s percentages and hydration',
    'Flour blend calculations',
    'Fermentation scheduling',
    'Preferment and old dough planning',
    'Offline-capable baking calculator'
  ],
  '/tools/flour-strength': [
    'Flour strength W value calculator',
    'Flour blend target solver',
    'Weighted flour mix strength',
    'Baker’s percentage flour inputs'
  ],
  '/tools/tin-mass': [
    'Round pizza tin dough mass calculator',
    'Rectangular sheet pan dough mass calculator',
    'Dough thickness adjustment',
    'Pan dimension dough calculations'
  ],
  '/tools/water-temperature': [
    'Pizza dough water temperature calculator',
    'Target final dough temperature',
    'Room temperature adjustment',
    'Mixer friction factors',
    'Celsius and Fahrenheit support'
  ]
}

/** Builds the absolute URL for a site route path. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}

/** Builds the FAQPage JSON-LD block from the visible tool content. */
function createFaqStructuredData(path: ToolContentPath): Record<string, unknown> {
  const content = toolContent[path]

  return {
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
  }
}

/** Builds the full Nuxt head input, including social and structured data, for a route path. */
export function createPageHead(path: string) {
  const route = calculatorRoutes.find(entry => entry.path === path)
  const page = route ? undefined : sitePages.find(entry => entry.path === path)
  if (!route && !page) {
    throw new Error(`Unknown calculator route: ${path}`)
  }

  const metadata = route ?? page!
  const url = absoluteUrl(metadata.path)
  const structuredData: Record<string, unknown>[] = []

  if (route) {
    const featureList = routeFeatureLists[route.path] ?? []
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME,
      url,
      description: route.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      inLanguage: 'en',
      isAccessibleForFree: true,
      featureList,
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL
      }
    })

    if (route.path.startsWith('/tools/')) {
      structuredData.push({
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
            item: url
          }
        ]
      })
    }

    structuredData.push(createFaqStructuredData(route.path as ToolContentPath))
  }

  if (page) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
      url,
      description: page.description,
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL
      }
    })
    structuredData.push({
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
  }

  return {
    title: metadata.title,
    meta: [
      { name: 'description', content: metadata.description },
      { property: 'og:title', content: metadata.title },
      { property: 'og:description', content: metadata.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: OG_IMAGE_URL },
      { property: 'og:image:width', content: OG_IMAGE_WIDTH },
      { property: 'og:image:height', content: OG_IMAGE_HEIGHT },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: metadata.title },
      { name: 'twitter:description', content: metadata.description },
      { name: 'twitter:image', content: OG_IMAGE_URL }
    ],
    link: [
      { rel: 'canonical' as const, href: url }
    ],
    script: structuredData.map((data, index) => ({
      key: `ld-json-${index}`,
      type: 'application/ld+json' as const,
      innerHTML: JSON.stringify(data)
    }))
  }
}
