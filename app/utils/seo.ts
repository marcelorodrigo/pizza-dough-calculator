import { calculatorRoutes } from './calculator-routes'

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

/** Builds the absolute URL for a calculator route path. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}

/** Builds the full Nuxt head input, including social and structured data, for a route path. */
export function createPageHead(path: string) {
  const route = calculatorRoutes.find(entry => entry.path === path)
  if (!route) {
    throw new Error(`Unknown calculator route: ${path}`)
  }

  const url = absoluteUrl(route.path)
  const featureList = routeFeatureLists[route.path] ?? []
  const structuredData: Record<string, unknown>[] = [
    {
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
    }
  ]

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

  return {
    title: route.title,
    meta: [
      { name: 'description', content: route.description },
      { property: 'og:title', content: route.title },
      { property: 'og:description', content: route.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: OG_IMAGE_URL },
      { property: 'og:image:width', content: OG_IMAGE_WIDTH },
      { property: 'og:image:height', content: OG_IMAGE_HEIGHT },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: route.title },
      { name: 'twitter:description', content: route.description },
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
