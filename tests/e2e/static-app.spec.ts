import { expect, test } from '@nuxt/test-utils/playwright'
import { createDefaultDoughRecipeInput } from '../../app/domain/dough-recipe/defaults'
import { encodeRecipeShare } from '../../app/utils/recipe-share'

test('static output serves every calculator route', async ({ page, goto }) => {
  const routes = [
    { path: '/', heading: 'A better dough' },
    { path: '/tools/flour-strength', heading: 'Flour strength' },
    { path: '/tools/tin-mass', heading: 'Tin dough mass' },
    { path: '/tools/water-temperature', heading: 'Water temperature' }
  ]

  for (const route of routes) {
    await goto(route.path, { waitUntil: 'hydration' })
    await expect(page.getByRole('heading', { name: new RegExp(route.heading, 'i'), level: 1 })).toBeVisible()
  }
})

test('serves the prerendered about page, tool notes, llms.txt and sitemap', async ({ page }) => {
  const aboutResponse = await page.request.get('/about')
  expect(aboutResponse.status()).toBe(200)
  const aboutHtml = await aboutResponse.text()
  expect(aboutHtml).toContain('A quiet kitchen tool.')
  expect(aboutHtml).toContain('Source on GitHub')

  const tinResponse = await page.request.get('/tools/tin-mass')
  expect(tinResponse.status()).toBe(200)
  const tinHtml = await tinResponse.text()
  expect(tinHtml).toContain('How tin dough mass is estimated')
  expect(tinHtml).toContain('Should I measure the tin inside or outside?')

  const llmsResponse = await page.request.get('/llms.txt')
  expect(llmsResponse.ok()).toBe(true)
  expect(await llmsResponse.text()).toContain('https://pizza.marcelorodrigo.com/tools/water-temperature')

  const sitemapResponse = await page.request.get('/sitemap.xml')
  expect(sitemapResponse.ok()).toBe(true)
  expect(await sitemapResponse.text()).toContain('https://pizza.marcelorodrigo.com/about')
})

test('returns 404 for missing assets and unknown routes', async ({ page }) => {
  expect((await page.request.get('/_nuxt/does-not-exist')).status()).toBe(404)
  expect((await page.request.get('/_nuxt/does-not-exist.js')).status()).toBe(404)
  expect((await page.request.get('/missing.png')).status()).toBe(404)

  const notFound = await page.request.get('/client-only-route')
  expect(notFound.status()).toBe(404)
  expect(notFound.headers()['content-type']).toContain('text/html')
  const html = await notFound.text()
  expect(html).toContain('Dough recipe not found')
  expect(html).toContain('Back to the recipe calculator')
})

test('generated output includes the PWA manifest and precaching service worker', async ({ page }) => {
  const manifestResponse = await page.request.get('/manifest.webmanifest')
  expect(manifestResponse.ok()).toBe(true)
  const manifest = await manifestResponse.json()
  expect(manifest.name).toBe('Tipo 00')
  expect(manifest.id).toBe('/')
  expect(manifest.categories).toEqual(['utilities', 'food'])
  expect(manifest.shortcuts.map((shortcut: { url: string }) => shortcut.url)).toEqual([
    '/',
    '/tools/flour-strength',
    '/tools/tin-mass',
    '/tools/water-temperature'
  ])
  expect(manifest.shortcuts.every((shortcut: { name: string; description: string }) => (
    shortcut.name.length > 0 && shortcut.description.length > 0
  ))).toBe(true)
  expect(manifest.icons).toEqual(expect.arrayContaining([
    expect.objectContaining({ src: '/pwa-192.png', sizes: '192x192' }),
    expect.objectContaining({ src: '/pwa-512.png', sizes: '512x512' }),
    expect.objectContaining({ src: '/pwa-maskable-512.png', purpose: 'maskable' })
  ]))

  const workerResponse = await page.request.get('/sw.js')
  expect(workerResponse.ok()).toBe(true)
  const worker = await workerResponse.text()
  expect(worker).toContain('precacheAndRoute')
  expect(worker).toContain('tools/tin-mass')
})

test('restores the last recipe inputs after reloading', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  const roomHours = page.getByLabel('Room fermentation time')
  await roomHours.fill('12')
  await expect(roomHours).toHaveValue('12')

  await page.reload()

  await expect(page.getByLabel('Room fermentation time')).toHaveValue('12')
})

test('restores a recipe shared in the URL hash and shows share controls', async ({ page, goto }) => {
  const shared = createDefaultDoughRecipeInput()
  shared.ingredients.hydrationPercent = 72
  const encoded = encodeRecipeShare(shared)

  await goto(`/#r=${encoded}`, { waitUntil: 'hydration' })

  await expect(page.getByRole('spinbutton', { name: /Hydration/ })).toHaveValue('72')
  await expect(page.getByRole('region', { name: 'Share this recipe' })).toBeVisible()
})

test('serves the calculator shell and calculates after going offline', async ({ page, context, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null)

  await context.setOffline(true)
  await page.goto('/tools/tin-mass')

  await expect(page.getByRole('heading', { name: 'Tin dough mass', level: 1 })).toBeVisible()
  await page.getByLabel('Side 1').fill('30')
  await page.getByLabel('Side 2').fill('40')
  await expect(page.getByLabel('Rectangular tin dough mass')).toHaveText('600 g')
})
