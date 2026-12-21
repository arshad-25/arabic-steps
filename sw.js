const PREFIX="arabic-steps-v2:"+self.registration.scope;
const CACHE=PREFIX+":10";
const FILES=["./index.html","./styles.css?v=10","./config.js","./lessons.js","./quran-lesson-1.js?v=10","./cloud.js","./app.js?v=10",
 "./manifest.webmanifest","./ayaath-gold.svg?v=10","./icon-180.png","./icon-192.png","./icon-512.png",
 "./NotoNaskhArabic-Regular.ttf","./NotoNaskhArabic-Bold.ttf",
 "./NotoSansMalayalam-Regular.ttf","./NotoSansMalayalam-Bold.ttf"];
self.addEventListener("install",e=>e.waitUntil(
 caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:"reload"}))))
 .then(()=>self.skipWaiting())
));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX+":")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==="navigate"){
  e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match("./index.html"))));return;
 }
 const known=FILES.some(f=>new URL(f,self.registration.scope).href===u.href);
 if(known)e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request))));
});
