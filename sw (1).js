const C='chartpro-v1',SH=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SH)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const put=(q,r)=>{if(r.ok||r.type=='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
if(u.origin==location.origin)e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q)));
else if(/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)$/.test(u.host))e.respondWith(caches.match(q).then(c=>c||fetch(q).then(r=>put(q,r))))});
