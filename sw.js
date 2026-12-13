const PREFIX='aremo-warmup-';
const CACHE=PREFIX+'v3';
const FILES=["./", "./index.html", "./app.js", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./img/01A.webp", "./img/01B.webp", "./img/02A.webp", "./img/02B.webp", "./img/03A.webp", "./img/03B.webp", "./img/04A.webp", "./img/04B.webp", "./img/05A.webp", "./img/05B.webp", "./img/06A.webp", "./img/06B.webp", "./img/07A.webp", "./img/07B.webp", "./img/07C.webp", "./img/07D.webp", "./img/08A.webp", "./img/08B.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).catch(()=>r.mode==='navigate'?c.match('./index.html'):Response.error()))));
});
