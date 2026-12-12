/* Push handlers, imported into the generated service worker (see vite.config.ts → workbox.importScripts). */
self.addEventListener('push', (event) => {
  let d = {}
  try { d = event.data ? event.data.json() : {} } catch { d = { title: event.data && event.data.text() } }
  const title = d.title || 'Shrishti & Hetansh'
  event.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: d.tag || 'hs-update',
    renotify: true,
    data: { url: d.url || './#/chat' },
  }))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope).href
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
    for (const w of wins) {
      if ('focus' in w) { if ('navigate' in w) w.navigate(url); return w.focus() }
    }
    return self.clients.openWindow(url)
  }))
})
