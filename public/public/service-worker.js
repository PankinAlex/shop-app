const CACHE_NAME = 'shop-app-v1';

// Файлы которые кешируем сразу при установке
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/js/main.chunk.js',
  '/static/js/bundle.js',
  '/manifest.json',
];

// ─── INSTALL ───────────────────────────────────────────────
// Срабатывает один раз при первой загрузке SW
self.addEventListener('install', (event) => {
  console.log('[SW] Установка...');

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Кешируем статические файлы');
      // addAll падает если хоть один файл не найден —
      // поэтому кешируем по одному чтобы не блокировать установку
      return Promise.allSettled(
        STATIC_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn(`[SW] Не удалось закешировать ${url}:`, err);
          })
        )
      );
    })
  );

  // Активируемся сразу, не ждём закрытия старых вкладок
  self.skipWaiting();
});

// ─── ACTIVATE ──────────────────────────────────────────────
// Срабатывает когда SW становится активным
// Здесь чистим старые кеши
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
    })
  );

  // Берём управление всеми вкладками сразу
  self.clients.claim();
});

// ─── FETCH ─────────────────────────────────────────────────
// Перехватывает все сетевые запросы
// Стратегия: Network First → если нет сети → Cache
self.addEventListener('fetch', (event) => {
  // Игнорируем не-GET запросы (POST, PUT и т.д.)
  if (event.request.method !== 'GET') return;

  // Игнорируем запросы к внешним API (fakestoreapi и т.п.)
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) {
    // Для внешних запросов — Cache First (офлайн-режим)
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          // Кешируем ответ от внешнего API
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            });
          }
          return response;
        });
      }).catch(() => {
        console.warn('[SW] Офлайн, кеш не найден для:', event.request.url);
      })
    );
    return;
  }

  // Для локальных файлов — Network First
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Сохраняем свежую копию в кеш
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone);
          });
        }
        return response;
      })
      .catch(() => {
        // Сеть недоступна — отдаём из кеша
        return caches.match(event.request).then((cached) => {
          if (cached) return cached;
          // Если нет даже в кеше — отдаём index.html (SPA fallback)
          return caches.match('/index.html');
        });
      })
  );
});
