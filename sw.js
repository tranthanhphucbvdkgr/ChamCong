/* Lưu phần mềm để mở được khi mất mạng. Có mạng thì luôn lấy bản mới nhất. */
const KHO='cham-cong',TEP=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.exe'))return;
  const khoa=e.request.mode==='navigate'?'./':e.request;
  e.respondWith((async()=>{const c=await caches.open(KHO),cu=await c.match(khoa);
    const moi=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(khoa,r.clone());return r});
    if(!cu)return moi;return Promise.race([moi.catch(()=>cu),new Promise(k=>setTimeout(()=>k(cu),5000))])})())});
