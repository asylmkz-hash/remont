const C='remont-29.12-100-964e81486d',F=["./", "index.html", "fbsdk.js?h=fc8b7d5d", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "lib/jszip.min.js", "lib/mammoth.browser.min.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "lib/xlsx-style.LICENSE.txt", "lib/xlsx-style.min.js", "lib/xlsx.full.min.js"];
// страница: сеть ждём не дольше 0,7 с, потом открываем сохранённую; свежая скачивается в фоне, приложение предложит «Обновить»
const tag=x=>x&&(x.headers.get('etag')||x.headers.get('last-modified')||'');
async function page(r){const c=await caches.open(C),k=await c.match('index.html');let shown=0;
 const net=fetch(r).then(async n=>{if(n.ok){await c.put('index.html',n.clone());if(shown&&tag(k)&&tag(n)!==tag(k))(await self.clients.matchAll()).forEach(x=>x.postMessage({upd:1}))}return n});
 if(!k)return net;
 return Promise.race([net.then(n=>n.ok?n:k,()=>k),new Promise(ok=>setTimeout(()=>{shown=1;ok(k)},700))])}
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);if(u.origin!=location.origin)return;
 if(r.mode=='navigate'){e.respondWith(page(r));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n})))});
