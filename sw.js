// Service worker. server.js fills in the build id (changes when any client file or icon changes) and the precache list (URLs with ?v=hash).
// What it does: keeps the files the app starts from, so installed copies open fast, and shows /offline.html when the
// page cannot be loaded. Gameplay itself needs the server (opponents, bot, battles), so it is not cached:
// the API and the WebSocket never pass through here.
const IMGCACHE='animon-pics-v1';   // character pictures live in their own cache: it survives new builds
const BUILD='__BUILD__',PRECACHE=__PRECACHE__,CACHE='animon-'+BUILD;

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('animon-')&&k!==CACHE&&k!==IMGCACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // the game page: always from the network (so a deploy is seen at once); offline screen when that fails
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).catch(()=>caches.match('/offline.html').then(x=>x||Response.error())));
    return;
  }
  // character pictures (/img/<id>.jpg?v=...): the URL changes when the picture changes, so cache first; stays on the device between visits
  if(u.pathname.startsWith('/img/')){
    e.respondWith(caches.open(IMGCACHE).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res;}))));
    return;
  }
  // files of the app shell: cache first (versioned URLs never change), network as fallback
  if(PRECACHE.includes(u.pathname+u.search)||PRECACHE.includes(u.pathname)){
    e.respondWith(caches.match(r,{ignoreSearch:!u.search}).then(hit=>hit||fetch(r).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}
      return res;
    })));
  }
});
