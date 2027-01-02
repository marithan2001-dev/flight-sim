/* Flight Sim offline service worker (B58). The small start page is fetched fresh whenever there is internet
   (so a new upload shows up straight away); with no internet the saved copy opens. The game data (game-data.js) is
   downloaded and kept by the page itself. Icons and manifest: saved copy first. */
const CACHE='flightsim-offline-v2-B65-ba1a11';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
/* the artist-made planes live in their own cache that survives game updates (a new model gets a new cache name) */
const MCACHE='flightsim-models-b56',MODELS=["a320.glb", "a380.glb", "attendant.glb", "attendant_lo.glb", "concorde.glb", "pc12.glb", "pilot.glb", "vehicles.glb", "land.glb", "a21n.glb", "a333.glb", "a350.glb", "b747.glb", "an225.glb", "b38m.glb", "b738.glb", "b789.glb", "c172.glb", "e190.glb", "pc24.glb", "q400.glb", "sf340.glb", "v_c17.glb", "ck_a320.glb"];
/* how big each model is in this build: a saved copy of another size is an old one and is fetched again */
const SIZES={"a320.glb": 2767612, "a380.glb": 2594716, "attendant.glb": 841392, "attendant_lo.glb": 624312, "concorde.glb": 1999384, "pc12.glb": 355060, "pilot.glb": 643000, "vehicles.glb": 1414820, "land.glb": 10112147, "a21n.glb": 1399172, "a333.glb": 1187220, "a350.glb": 976152, "b747.glb": 1408336, "an225.glb": 784956, "b38m.glb": 1089852, "b738.glb": 1010836, "b789.glb": 1194376, "c172.glb": 685936, "e190.glb": 1180656, "pc24.glb": 819612, "q400.glb": 582556, "sf340.glb": 1552456, "v_c17.glb": 926320, "ck_a320.glb": 3818692};
const good=async(r,u)=>{if(!r)return false;const w=SIZES[String(u).split('/').pop().split('?')[0]];if(!w)return true;try{return(await r.clone().arrayBuffer()).byteLength===w;}catch(e){return true;}};
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))))
  .then(()=>caches.open(MCACHE)).then(mc=>Promise.all(MODELS.map(async u=>{try{if(await good(await mc.match(u),u))return;const res=await fetch(u,{cache:'no-cache'});if(res&&res.ok)await mc.put(u,res);}catch(err){}})))
  .then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('flightsim-offline-')&&k!==CACHE)||(k.startsWith('flightsim-models-')&&k!==MCACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/game-data(-2)?\.js$/.test(u.pathname))return;/* the page downloads and keeps this one itself */
  if(/\.glb$/.test(u.pathname)){e.respondWith(caches.open(MCACHE).then(async mc=>{const hit=await mc.match(r,{ignoreSearch:true});if(await good(hit,u.pathname)&&hit)return hit;
      try{const res=await fetch(r,{cache:'no-cache'});if(res&&res.ok){mc.put(u.pathname.split('/').pop(),res.clone());return res;}}catch(err){}return hit||new Response('Offline',{status:503});}));return;}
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
