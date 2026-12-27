import tailwindcss from '@tailwindcss/vite'
import { calculatorRoutes } from './app/utils/calculator-routes'
import { createThemeInitScript } from './app/utils/theme-init-script'

const siteDescription = 'A baker-focused pizza dough calculator, ready for your next bake.'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  components: [{ path: '~/components', pathPrefix: false }],
  vite: {
    plugins: [tailwindcss()]
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@vite-pwa/nuxt'],
  app: {
    head: {
      title: 'Tipo 00 — Pizza dough calculator',
      meta: [
        { name: 'description', content: siteDescription },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ],
      script: [
        { innerHTML: createThemeInitScript(), tagPriority: 'critical' },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Tipo 00',
            url: 'https://pizza.marcelorodrigo.com',
            description: siteDescription,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any'
          })
        }
      ]
    }
  },
  pwa: {
    registerType: 'prompt',
    manifest: {
      name: 'Tipo 00',
      short_name: 'Tipo 00',
      description: 'A baker-focused pizza dough calculator.',
      theme_color: '#f5f2eb',
      background_color: '#f5f2eb',
      display: 'standalone',
      start_url: '/',
      scope: '/',
      icons: [
        { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{css,html,ico,js,png,svg,webmanifest,woff2}'],
      navigateFallback: '/',
      // Without this the SPA fallback serves index.html for these in-SW navigations
      navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/],
      cleanupOutdatedCaches: true
    },
    devOptions: { enabled: false }
  },
  nitro: {
    preset: 'static',
    prerender: {
      routes: calculatorRoutes.map(route => route.path),
      crawlLinks: true,
      failOnError: true
    }
  }
})
