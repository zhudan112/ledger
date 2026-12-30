const CACHE_NAME = 'zhudan-pwa-v65';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './patterns.js', './art2.js'];
const NET_TIMEOUT = 3500;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function putInCache(key, res) {
  if (!res || !res.ok) return;
  const copy = res.clone();
  caches.open(CACHE_NAME).then(cache => cache.put(key, copy)).catch(() => {});
}

function fetchWithTimeout(request, ms) {
  return new Promise(resolve => {
    let done = false;
    const finish = val => { if (!done) { done = true; clearTimeout(timer); resolve(val); } };
    const timer = setTimeout(() => finish(null), ms);
    fetch(request).then(finish).catch(() => finish(null));
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // 带 zd_nocache=1 的请求（如壳版本检查 shell-version.json）直连网络，不进缓存
  if (url.searchParams && url.searchParams.get('zd_nocache')) return;

  const isNav = request.mode === 'navigate';
  const key = isNav ? './index.html' : request;

  // 网络请求带超时，后台静默更新缓存（stale-while-revalidate）
  const netPromise = fetchWithTimeout(request, isNav ? NET_TIMEOUT : 8000)
    .then(res => { if (res && res.ok) putInCache(key, res); return res; })
    .catch(() => null);

  const handle = caches.open(CACHE_NAME).then(cache => cache.match(key)).then(cached => {
    if (cached) return cached;
    return netPromise.then(fresh => {
      if (fresh) return fresh;
      return caches.match(key).then(fb => fb || (isNav ? caches.match('./index.html') : null)).then(fb => fb || Response.error());
    });
  });

  event.respondWith(handle);
  event.waitUntil(netPromise.then(() => {}));
});
