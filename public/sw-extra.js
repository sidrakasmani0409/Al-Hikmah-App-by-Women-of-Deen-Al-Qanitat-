/* Al Hikmah App — Extended Service Worker Handlers */

self.addEventListener('push', (event) => {
  let payload = {
    title: 'Al Hikmah — Gentle Reminder',
    body: 'Take a peaceful moment for remembrance and gratitude.',
    target: '#home',
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    }
  } catch {
    if (event.data) {
      payload.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: './pwa-192x192.png',
      badge: './pwa-192x192.png',
      tag: payload.tag || 'al-hikmah-reminder',
      renotify: true,
      data: { target: payload.target || '#home' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.target) || '#home';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.focus();
          client.postMessage({ type: 'AL_HIKMAH_NAVIGATE', target });
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(`./${target.startsWith('#') ? target : `#${target}`}`);
      }
      return undefined;
    })
  );
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'al-hikmah-daily-refresh') {
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
        clients.forEach((client) => {
          client.postMessage({ type: 'AL_HIKMAH_SYNC_REFRESH' });
        });
      })
    );
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'al-hikmah-reminder-check') {
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
        clients.forEach((client) => {
          client.postMessage({ type: 'AL_HIKMAH_PERIODIC_CHECK' });
        });
      })
    );
  }
});
