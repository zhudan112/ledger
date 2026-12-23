/* 猪蛋记账 Service Worker
   页面导航：网络优先（带 3.5s 超时），离线回落缓存
   静态资源：缓存优先，后台顺手更新
   版本号 CACHE 改动才清旧缓存，改图标 / manifest 记得手动 +1
*/
const CACHE = 'zhudan-v3';
const CORE = ['./', './manifest.json', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function putCache(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return;
  try {
    const cache = await caches.open(CACHE);
    await cache.put(req, res);
  } catch (_) {}
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return;
  const url = new URL(req.url);
if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await Promise.race([
          fetch(req),
          new Promise((_, rej) => setTimeout(() => rej(0), 3500))
        ]);
        await putCache(req, res.clone());
        return res;
      } catch (_) {
        const cache = await caches.open(CACHE);
        return (await cache.match(req)) || (await cache.match('./')) ||
          new Response('<!doctype html><meta charset="utf-8"><body style="font:16px system-ui;padding:40px;text-align:center">连不上网，也没有本地缓存。<br>连上网再打开一次。</body>',
            { headers: { 'content-type': 'text/html;charset=utf-8' } });
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then(r => putCache(req, r.clone())).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      await putCache(req, res.clone());
      return res;
    } catch (_) {
      return new Response('', { status: 504 });
    }
  })());
});
