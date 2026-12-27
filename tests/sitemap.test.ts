import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { calculatorRoutes } from '../app/utils/calculator-routes'
import { sitePages } from '../app/utils/site-routes'

const origin = 'https://pizza.marcelorodrigo.com'

function sitemapPaths(): string[] {
  const xml = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc.replace(origin, ''))
}

describe('static sitemap', () => {
  it('lists exactly the prerendered site routes', () => {
    const siteRoutes = [...calculatorRoutes, ...sitePages]
    expect(sitemapPaths().sort()).toEqual(siteRoutes.map(route => route.path).sort())
  })

  it('advertises the sitemap in robots.txt', () => {
    const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8')
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`)
  })
})
