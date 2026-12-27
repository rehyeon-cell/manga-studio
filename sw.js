// 앱 파일은 새 버전을 먼저 받고, 인터넷이 없으면 저장본을 쓴다. 글꼴은 저장본을 먼저 쓴다.
const C='manga-studio-v1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=(q,r)=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(e.request.url).then(m=>m||fetch(e.request.url,{mode:'cors',credentials:'omit'}).then(r=>keep(e.request.url,r))));
  else if(u.origin===location.origin&&u.href.startsWith(self.registration.scope))e.respondWith(fetch(e.request).then(r=>keep(e.request,r)).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
});
