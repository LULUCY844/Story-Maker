const CACHE='storymaker-0.7.17.1.18-pwa1';
const FILES=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png','./icon-192.png?v=2','./icon-512.png?v=2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(x=>new Request(x,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('storymaker-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='UPDATE')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate')return await c.match('./index.html')||fetch(e.request);return await c.match(e.request)||fetch(e.request)}))});