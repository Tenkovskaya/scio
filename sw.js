// Scio 2027 — offline cache
const VERSION="scio27-v6";
const CORE=["./","./index.html","./app.js","./unis.js","./ref.js","./lessons.js","./vsp.js","./mats.js","./mat.js","./aj.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const url=new URL(req.url);
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    // network first for own files (fresh content after updates), cache fallback offline
    e.respondWith(fetch(req).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(VERSION).then(c=>c.put(req,cp))}return r}).catch(()=>caches.match(req).then(h=>h||caches.match("./index.html"))))}
});
