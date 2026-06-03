const CACHE_NAME = 'shop-app-cache-v1';

// Ресурсы для кеширования при установке
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
];

// INSTALL — кешируем основные ресурсы
self.addEventListener('install', (event) => {
  console.log('[SW] Установка...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Кешируем ресурсы');
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// ACTIVATE — удаляем старый кеш
self.addEventListener('activate', (event) => {
  console.log('[SW] Активация...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[SW] Удаляем старый кеш:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// FETCH — стратегия Cache-first
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Есть в кеше — отдаём из кеша
      if (cachedResponse) {
        console.log('[SW] Из кеша:', event.request.url);
        return cachedResponse;
      }

      // Нет в кеше — идём в сеть и кешируем ответ
      return fetch(event.request)
        .then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          // Офлайн — возвращаем index.html для SPA-маршрутов
          if (event.request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          // Для API — JSON с сообщением об офлайне
          return new Response(
            JSON.stringify({ message: 'Вы находитесь в офлайн-режиме' }),
            {
              status: 503,
              headers: { 'Content-Type': 'application/json' },
            }
          );
        });
    })
  );
});
