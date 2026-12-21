const C='fangbuch-v1';
const SHELL=['./','index.html','fish.js','manifest.json','icon.svg','icon-192.png',
 'lib/leaflet.css','lib/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(/open-meteo|nominatim/.test(u.host))return; // live data: network only
  const isTile=/tile\.openstreetmap|arcgisonline/.test(u.host);
  if(isTile){ // cache tiles you've seen, so the map works offline at the river
    e.respondWith(caches.open('tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));
    return;
  }
  // app shell: network first, fall back to cache
  e.respondWith(fetch(e.request).then(n=>{const cl=n.clone();caches.open(C).then(c=>c.put(e.request,cl));return n;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
