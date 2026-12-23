// Answer from the saved copy at once, then refresh it in the background.
const CACHE="owlcal-v1", FILES=["index.html","sdk.js","manifest.json","icon.svg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==location.origin||!FILES.some(f=>url.pathname.endsWith("/"+f)))return;
 const key=url.origin+url.pathname; // ignore ?obrref=…
 const cache=caches.open(CACHE);
 const fresh=cache.then(c=>fetch(e.request,{cache:"no-cache"}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r}));
 e.respondWith(cache.then(c=>c.match(key)).then(hit=>hit||fresh));
 e.waitUntil(fresh.catch(()=>{}));
});
