// Viskas laikoma telefone, todėl veikia ir be interneto. Nauja versija (V) parsiunčiama fone ir rodoma atidarius kitą kartą.
const V='pasirodo-c6e76c15a9',L=["./", "index.html", "programa.js", "stilius.css", "korteles.json", "saltiniai.json", "schemos.json", "zenklai.svg", "kumbh-latin.woff2", "kumbh-latin-ext.woff2", "manifest.webmanifest", "ikona-192.png", "ikona-180.png"];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pasirodo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
