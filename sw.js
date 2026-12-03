/* Flight Sim offline service worker (B20). The small start page is fetched fresh whenever there is internet
   (so a new upload shows up straight away); with no internet the saved copy opens. The game data (game-data.js) is
   downloaded and kept by the page itself. Icons and manifest: saved copy first. */
const CACHE='flightsim-offline-v2-B20-641fd5';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('flightsim-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/game-data\.js$/.test(u.pathname))return;/* the page downloads and keeps this one itself */
  const page=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  if(page){e.respondWith((async()=>{const c=await caches.open(CACHE);
    try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),5000);const res=await fetch(u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname,{cache:'no-cache',signal:ctl.signal});
      const body=await res.clone().arrayBuffer();clearTimeout(t);
      if(res&&res.ok){c.put('index.html',new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8'}}));return new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8'}});}}catch(err){}
    return (await c.match('index.html'))||(await c.match(r,{ignoreSearch:true}))||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}});})());return;}
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;}).catch(()=>null);
  e.waitUntil(net.then(()=>{}));
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(r,{ignoreSearch:true}))||(await net)||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}})));
});
