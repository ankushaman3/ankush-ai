// Always tries the internet first, and opens the saved copy when offline.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('ankush-ai').then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});
