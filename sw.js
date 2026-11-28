// версия кэша: поднимай при каждом релизе, иначе клиенты останутся на старых файлах
const V='wl-v10',SHELL=['./','index.html','style.css','config.js','custom.js','app.js','util.js','sources.js','cards.js','details.js','tools.js','theme.js','fx.js','layout.js','recommend.js','main.js','manifest.json','api.js'];
// каждый файл добавляем отдельно: отсутствующий config.js не должен ронять установку всего кэша
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});
