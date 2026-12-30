/* Flight Sim offline service worker (B56). The small start page is fetched fresh whenever there is internet
   (so a new upload shows up straight away); with no internet the saved copy opens. The game data (game-data.js) is
   downloaded and kept by the page itself. Icons and manifest: saved copy first. */
const CACHE='flightsim-offline-v2-B57-5ba225';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
/* the artist-made planes live in their own cache that survives game updates (a new model gets a new cache name) */
const MCACHE='flightsim-models-b56',MODELS=["a320.glb", "a380.glb", "attendant.glb", "attendant_lo.glb", "concorde.glb", "pc12.glb", "pilot.glb", "a21n.glb", "a333.glb", "a350.glb", "b747.glb", "an225.glb", "b38m.glb", "b738.glb", "b789.glb", "c172.glb", "e190.glb", "pc24.glb", "q400.glb", "sf340.glb", "v_c17.glb", "ck_a320.glb", "ck_a350.glb", "ck_737.glb", "ck_dh8.glb", "ck_787.glb", "ck_pc24.glb", "ck_pc12.glb"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))))
  .then(()=>caches.open(MCACHE)).then(mc=>Promise.all(MODELS.map(async u=>{try{if(await mc.match(u))return;const res=await fetch(u,{cache:'no-cache'});if(res&&res.ok)await mc.put(u,res);}catch(err){}})))
  .then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('flightsim-offline-')&&k!==CACHE)||(k.startsWith('flightsim-models-')&&k!==MCACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/game-data(-2)?\.js$/.test(u.pathname))return;/* the page downloads and keeps this one itself */
  if(/\.glb$/.test(u.pathname)){e.respondWith(caches.open(MCACHE).then(async mc=>{const hit=await mc.match(r,{ignoreSearch:true});if(hit)return hit;
      try{const res=await fetch(r);if(res&&res.ok)mc.put(r,res.clone());return res;}catch(err){return new Response('Offline',{status:503});}}));return;}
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
