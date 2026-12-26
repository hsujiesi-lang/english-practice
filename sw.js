const C="english-practice-v21";
const FILES=["./","index.html","articles.html","daily.html","memorize.html","mem_ex.js","mem_ex.js?v=2","verbs.html","units.html","sports.html","prep.html","count.html","pin.js","sync.js","prep/p01.js","conv/u01.js","conv/u02.js","conv/u03.js","conv/u04.js","conv/u05.js","conv/u06.js","conv/u07.js","conv/u08.js","conv/u09.js","conv/u10.js","conv/u11.js","conv/u12.js","conv/u13.js","conv/u14.js","conv/u15.js","conv/u16.js","verbs/s01.js","verbs/s02.js","verbs/s03.js","verbs/s04.js","verbs/s05.js","verbs/s06.js","verbs/s07.js","verbs/s08.js","verbs/s09.js","verbs/s10.js","verbs/s11.js","verbs/s12.js","verbs/s13.js","verbs/i01.js","verbs/i02.js","verbs/i03.js","verbs/i04.js","verbs/l01.js","verbs/l02.js","verbs/l03.js","verbs/l04.js","manifest.json","icon.svg","apple-touch-icon.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
// 網路優先，離線時用快取（更新內容後不會卡舊版）
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).origin!==location.origin)return; // Firebase 等外部請求不經過快取
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));
});
