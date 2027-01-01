// 画面本体(index.html等)を控えておき、通信が無いときも起動できるようにする。素材(data/NN.js)はページ側が保存する
const V='yaiba2hd-app-9b9cb74013';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('yaiba2hd-app')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/data/')||u.pathname.startsWith('/api'))return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request);if(r.ok)c.put(u.pathname,r.clone()).catch(()=>{});return r}catch(x){const h=await c.match(u.pathname);if(h)return h;throw x}})())});
