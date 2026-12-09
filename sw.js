const CACHE='adat-v1';
const FILES=['./','./index.html','./manifest.json','./icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// اول نسخهٔ ذخیره‌شده (سریع و بدون اینترنت)، و در پس‌زمینه به‌روزرسانی
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r;});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
  return net;
 }));
});
