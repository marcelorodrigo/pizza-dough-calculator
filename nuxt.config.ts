import tailwindcss from '@tailwindcss/vite'
import { calculatorRoutes } from './app/utils/calculator-routes'
import { sitePages } from './app/utils/site-routes'
import { createThemeInitScript } from './app/utils/theme-init-script'

const siteDescription = 'A baker-focused pizza dough calculator, ready for your next bake.'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  components: [{ path: '~/components', pathPrefix: false }],
  vite: {
    plugins: [tailwindcss()]
  },
  compatibilityDate: '2025-07-15',
  experimental: {
    prerenderErrorPages: true
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@vite-pwa/nuxt'],
  app: {
    head: {
      title: 'Tipo 00 — Pizza dough calculator',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'description', content: siteDescription },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#f5f2eb', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#161311', media: '(prefers-color-scheme: dark)' },
        { property: 'og:site_name', content: 'Tipo 00' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ],
      script: [
        { innerHTML: createThemeInitScript() }
      ]
    }
  },
  pwa: {
    registerType: 'prompt',
    manifest: {
      id: '/',
      name: 'Tipo 00',
      short_name: 'Tipo 00',
      description: 'A baker-focused pizza dough calculator.',
      categories: ['utilities', 'food'],
      theme_color: '#f5f2eb',
      background_color: '#f5f2eb',
      display: 'standalone',
      start_url: '/',
      scope: '/',
      icons: [
        { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ],
      shortcuts: [
        {
          name: 'Recipe calculator',
          short_name: 'Recipe',
          url: '/',
          description: 'Plan pizza dough by ball count, hydration, fermentation and flour mix.',
          icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }]
        },
        {
          name: 'Flour strength calculator',
          short_name: 'Flour strength',
          url: '/tools/flour-strength',
          description: 'Blend flours to a target W value or measure an existing mix.',
          icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }]
        },
        {
          name: 'Tin dough mass calculator',
          short_name: 'Tin mass',
          url: '/tools/tin-mass',
          description: 'Estimate dough mass for a round tin or rectangular sheet pan.',
          icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }]
        },
        {
          name: 'Water temperature calculator',
          short_name: 'Water temp',
          url: '/tools/water-temperature',
          description: 'Find the water temperature for your target final dough temperature.',
          icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }]
        }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{css,html,ico,js,png,svg,webmanifest,woff2}'],
      navigateFallback: '/',
      cleanupOutdatedCaches: true
    },
    devOptions: { enabled: false }
  },
  nitro: {
    preset: 'static',
    prerender: {
      routes: [...calculatorRoutes, ...sitePages].map(route => route.path),
      crawlLinks: true,
      failOnError: true
    }
  }
})
