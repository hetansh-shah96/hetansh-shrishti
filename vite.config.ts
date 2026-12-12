import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Shown at the bottom of Home so a phone can tell which version it is running.
const BUILD = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false })

// The public address, used in the WhatsApp preview. Cloudflare Pages sets CF_PAGES while it builds.
const GITHUB = 'https://hetansh-shah96.github.io/hetansh-shrishti/'
const SITE = process.env.SITE_URL ?? (process.env.CF_PAGES ? 'https://shrishti-hetansh.pages.dev/' : GITHUB)

export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(BUILD), __SITE__: JSON.stringify(SITE) },
  plugins: [
    react(),
    tailwindcss(),
    { name: 'site-address', transformIndexHtml: html => html.replaceAll(GITHUB, SITE) },
    // Offline mode: after the first visit the whole app (schedule, venue, story, cartoons, photos) opens without signal.
    VitePWA({
      registerType: 'autoUpdate', // new deploys replace the cached copy on next open
      injectRegister: 'auto',
      manifest: false, // we ship our own public/manifest.webmanifest
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,webmanifest,woff2}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        importScripts: ['push-sw.js'], // push + notification click handlers
        runtimeCaching: [
          { // Google Fonts (CSS + font files)
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts', expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
          },
          { // guest photos from storage: show cached ones offline
            urlPattern: /^https:\/\/srkmziulmhmalfuujens\.supabase\.co\/storage\/v1\/object\/public\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'guest-photos', expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
})
