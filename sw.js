/* ============================================================
   ⚙️ Service Worker — لغات PWA
   - يعمل دون اتصال (Offline-first)
   - يخزن كل الملفات (HTML + JS) في Cache
   - يكتشف التحديثات تلقائياً
   ============================================================ */

const CACHE = 'lughat-v6';

/* قائمة الملفات الأساسية (كل الموجود في مشروعك) */
const STATIC = [
  './',
  './index.html',
  /* الإنجليزية */
  './a1.js', './a2.js', './b1.js', './b2.js', './c1.js',
  /* الفرنسية */
  './fr-a1.js', './fr-a2.js', './fr-b1.js', './fr-b2.js', './fr-c1.js',
  /* الإسبانية */
  './es-a1.js', './es-a2.js', './es-b1.js', './es-b2.js', './es-c1.js',
  /* الألمانية */
  './de-a1.js', './de-a2.js', './de-b1.js', './de-b2.js', './de-c1.js',
  /* الإيطالية */
  './it-a1.js', './it-a2.js', './it-b1.js', './it-b2.js', './it-c1.js',
  /* أيقونة إن وُجدت */
  './logo'
];

/* ===== install: خزّن كل الملفات ===== */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => {
      /* استخدم addAll مع fallback لكل ملف على حدة حتى لا يفشل كل شيء
         إذا كان أحد الملفات غير موجود */
      return Promise.allSettled(
        STATIC.map(url =>
          cache.add(url).catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

/* ===== activate: احذف النسخ القديمة ===== */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ===== fetch: استراتيجية ذكية ===== */
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  /* الصفحة الرئيسية: Network-first (تحاول الشبكة ثم Cache) */
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(c => c.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request)
            .then(r => r || caches.match('./index.html'))
        )
    );
    return;
  }

  /* الملفات الأخرى (JS/CSS/صور/خطوط): Cache-first */
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) {
        /* حدّث في الخلفية */
        fetch(request)
          .then(response => {
            if (response.ok && request.url.startsWith(location.origin)) {
              caches.open(CACHE).then(c => c.put(request, response));
            }
          })
          .catch(() => {});
        return cached;
      }

      /* غير موجود في Cache → اجلبه من الشبكة وخزّنه */
      return fetch(request)
        .then(response => {
          if (response.ok && request.url.startsWith(location.origin)) {
            const copy = response.clone();
            caches.open(CACHE).then(c => c.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          /* Fallback آمن حتى لا تتعطل الصفحة */
          if (request.destination === 'script') {
            return new Response('/* offline */', {
              status: 200,
              headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
            });
          }
          return new Response('Offline', { status: 503 });
        });
    })
  );
});

/* ===== message: اسمح للصفحة بتخطي انتظار SW ===== */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
