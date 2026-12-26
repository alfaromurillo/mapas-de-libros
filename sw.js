// Written by publish.py. Online: always the latest page. Offline, or if the
// network takes over 6 seconds: the saved copy.
const NAME='mapas-fa5538b196',FILES=['./', 'index.html', 'pasado-perfecto.html', 'vientos-de-cuaresma.html', 'mascaras.html', 'paisaje-de-otono.html', 'la-transparencia-del-tiempo.html', 'limon-blues.html', 'como-el-mundo-creo-occidente.html', 'powers-and-thrones.html', 'img/como-el-mundo-creo-occidente.png', 'img/la-transparencia-del-tiempo.png', 'img/limon-blues.png', 'img/mascaras.png', 'img/paisaje-de-otono.png', 'img/pasado-perfecto.png', 'img/powers-and-thrones.png', 'img/vientos-de-cuaresma.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mapas-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(self.registration.scope))return;
 const saved=()=>caches.open(NAME).then(c=>c.match(q,{ignoreSearch:true}));
 e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>saved().then(r=>r&&ok(r)),6000);
  fetch(q).then(r=>{clearTimeout(t);if(r.ok)ok(r);else saved().then(s=>ok(s||r))},x=>{clearTimeout(t);saved().then(s=>s?ok(s):no(x),no)})}))});
