// 앱 파일은 새 버전을 먼저 받고, 인터넷이 없으면 저장본을 쓴다. 글꼴은 저장본을 먼저 쓴다.
const C='manga-studio-v2',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // 이전 버전(v1)은 브라우저가 기억한 옛 화면을 보여줄 수 있어, 바뀔 때 열려 있는 화면을 한 번 새로 연다
  const old=(await caches.keys()).filter(k=>/^manga-studio-/.test(k)&&k!==C);await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>0);
})()));
const keep=(q,r)=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(e.request.url).then(m=>m||fetch(e.request.url,{mode:'cors',credentials:'omit'}).then(r=>keep(e.request.url,r))));
  else if(u.origin===location.origin&&u.href.startsWith(self.registration.scope))e.respondWith(fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):new Request(e.request,{cache:'no-cache'})).then(r=>keep(e.request,r)).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
});
