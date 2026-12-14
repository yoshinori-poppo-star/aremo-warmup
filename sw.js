const PREFIX='aremo-warmup-';
const CACHE=PREFIX+'v4';
const FILES=["./", "./index.html", "./app.js", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./img/01A.webp", "./img/01B.webp", "./img/02A.webp", "./img/02B.webp", "./img/03A.webp", "./img/03B.webp", "./img/04A.webp", "./img/04B.webp", "./img/05A.webp", "./img/05B.webp", "./img/06A.webp", "./img/06B.webp", "./img/07A.webp", "./img/07B.webp", "./img/07C.webp", "./img/07D.webp", "./img/08A.webp", "./img/08B.webp", "./audio/v00.mp3", "./audio/v01.mp3", "./audio/v02.mp3", "./audio/v03.mp3", "./audio/v04.mp3", "./audio/v05.mp3", "./audio/v06.mp3", "./audio/v07.mp3", "./audio/v08.mp3", "./audio/p1.mp3", "./audio/p2.mp3", "./audio/p3.mp3", "./audio/p4.mp3", "./audio/side.mp3", "./audio/end.mp3", "./audio/bgm1.mp3", "./audio/bgm2.mp3", "./audio/bgm3.mp3", "./audio/bgm4.mp3", "./audio/bgm5.mp3", "./audio/bgm6.mp3", "./audio/bgm7.mp3", "./audio/bgm8.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).catch(()=>r.mode==='navigate'?c.match('./index.html'):Response.error()))));
});
