// `npm run test:server`: starts the real server on a free port and checks the page split into files, caching,
// the PWA files (manifest, service worker, offline screen, icons) and the per-IP rate limits.
const {spawn}=require('child_process'),net=require('net'),WebSocket=require('ws'),path=require('path');
const {runner}=require('./testkit'),{chars}=require('./data');
const t=runner('Server test');

const freePort=()=>new Promise(r=>{const s=net.createServer().listen(0,()=>{const p=s.address().port;s.close(()=>r(p));});});
async function boot(env={}){
  const port=await freePort();
  const proc=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:port,IMAGE_LOOKUP:'off',...env},stdio:['ignore','pipe','pipe']});
  let out='';proc.stdout.on('data',d=>out+=d);proc.stderr.on('data',d=>out+=d);
  const base='http://127.0.0.1:'+port;
  for(let i=0;i<60;i++){try{const r=await fetch(base+'/health');if(r.ok)return {base,port,proc,out:()=>out};}catch{}await new Promise(r=>setTimeout(r,100));}
  proc.kill();throw Error('server did not start:\n'+out);
}
const stop=s=>new Promise(r=>{s.proc.once('exit',r);s.proc.kill();});
const team=Object.keys(chars).slice(0,5);
const wsOpen=(base,headers)=>new Promise(res=>{const w=new WebSocket(base.replace('http','ws'),{headers});w.once('open',()=>res({w}));w.once('unexpected-response',(rq,rs)=>{res({status:rs.statusCode});rs.resume();});w.once('error',()=>res({status:0}));});
const nextMsg=(w,pred,ms=2000)=>new Promise((res,rej)=>{const to=setTimeout(()=>rej(Error('timeout')),ms);const f=raw=>{let m;try{m=JSON.parse(raw);}catch{return;}if(pred(m)){clearTimeout(to);w.off('message',f);res(m);}};w.on('message',f);});

(async()=>{
  // ================= the page, its files and caching =================
  const s=await boot();
  try{
    let r=await fetch(s.base+'/');const html=await r.text();
    t.eq(r.status,200,'GET / works');t.ok(html.length<20000,`index.html is small now (${html.length} bytes)`);
    t.ok(!/<style[\s>]/.test(html),'no inline <style> in index.html');t.ok(!/<script(?![^>]*\ssrc=)[^>]*>/.test(html),'no inline <script> in index.html');
    t.ok(/no-cache/.test(r.headers.get('cache-control')),'the page itself is revalidated every time');
    const refs=[...html.matchAll(/(?:href|src)="(\/[a-z0-9-]+\.(?:css|js)\?v=([a-f0-9]+))"/g)];
    t.eq(refs.map(x=>x[1].split('?')[0]).sort(),['/app.js','/info.js','/pwa.js','/search.js','/style.css','/titan-art.js'],'index.html links style.css, info.js, search.js, titan-art.js, app.js and pwa.js');
    t.ok(!/\{\{/.test(html),'no unreplaced {{version}} placeholder');
    for(const [,url,v] of refs){
      const f=await fetch(s.base+url);const body=await f.text();
      t.eq(f.status,200,`${url} is served`);t.ok(/immutable/.test(f.headers.get('cache-control')||''),`${url}: versioned URL is cached for a year`);
      t.ok(body.length>100,`${url} has content`);
      const again=await fetch(s.base+url,{headers:{'If-None-Match':f.headers.get('etag')}});t.eq(again.status,304,`${url}: ETag gives 304`);
      const stale=await fetch(s.base+url.split('?')[0]+'?v=0000');t.ok(/no-cache/.test(stale.headers.get('cache-control')||''),`${url}: wrong version is not cached long`);
    }
    r=await fetch(s.base+'/?room=ABCDE');t.eq(r.status,200,'invite link /?room=CODE opens the game');
    r=await fetch(s.base+'/nothing-here.js');t.eq(r.status,404,'unknown file is 404');
    r=await fetch(s.base+'/api/data');const data=await r.json();t.ok(data.chars&&data.moves,'/api/data works');
    t.eq((await fetch(s.base+'/server.js')).status,404,'server source is not served');t.eq((await fetch(s.base+'/data.js')).status,404,'data.js is not served as a file');

    // ================= PWA =================
    r=await fetch(s.base+'/manifest.webmanifest');const man=await r.json();
    t.ok(/manifest\+json/.test(r.headers.get('content-type')),'manifest has the right content type');
    t.ok(man.name&&man.short_name&&man.start_url&&man.scope==='/'&&man.display==='standalone','manifest: name, start_url, scope, display');
    t.ok(man.icons.some(i=>i.sizes==='192x192')&&man.icons.some(i=>i.sizes==='512x512'&&i.purpose==='any')&&man.icons.length===2,'manifest: exactly the 192 and 512 icons');
    for(const i of man.icons){const f=await fetch(s.base+i.src);t.ok(f.status===200&&/image\/png/.test(f.headers.get('content-type')),`icon ${i.src} is served`);}
    t.eq((await fetch(s.base+'/icon-192.png')).status,200,'icon-192 (also favicon and home-screen icon) is served');
    t.ok(/rel="apple-touch-icon" href="\/apple-touch-icon\.png\?v=[0-9a-f]{10}"/.test(html)&&/rel="manifest"/.test(html),'index.html links the manifest and the apple-touch-icon');
    t.ok(/id="install"/.test(html),'the Install button exists in the page');

    r=await fetch(s.base+'/sw.js');const sw=await r.text();
    t.eq(r.headers.get('service-worker-allowed'),'/','sw.js may control the whole site');t.ok(/no-cache/.test(r.headers.get('cache-control')),'sw.js is never cached for long');
    t.ok(!/__BUILD__|__PRECACHE__/.test(sw),'sw.js placeholders are filled in');
    const pre=JSON.parse(sw.match(/PRECACHE=(\[.*?\]),CACHE/)[1]);
    t.ok(pre.includes('/offline.html')&&pre.some(u=>u.startsWith('/app.js?v='))&&pre.some(u=>u.startsWith('/style.css?v=')),'sw.js keeps the offline page and the versioned app files');
    for(const u of pre){const f=await fetch(s.base+u);t.eq(f.status,200,`precached file exists: ${u}`);}   // cache.addAll fails (and the worker does not install) if one is missing
    // ================= picture icons (/icons/...) =================
    const appUrl=refs.find(x=>x[1].startsWith('/app.js'))[1],appSrc=await (await fetch(s.base+appUrl)).text();
    const iconMap=JSON.parse(appSrc.match(/const ICONV=(\{.*?\});/)[1]);
    t.ok(Object.keys(iconMap).length>=96,`app.js carries the hash of every icon (${Object.keys(iconMap).length})`);
    for(const key of ['status/burn','status/burn-s','log/damage','log/damage-s','log/recoil','field/arena-s']){
      const url='/icons/'+key+'.png',v=iconMap[key];
      const ok=await fetch(s.base+url+'?v='+v);t.ok(ok.status===200&&/image\/png/.test(ok.headers.get('content-type')),`${url} is served as PNG`);
      t.ok(/immutable/.test(ok.headers.get('cache-control')||''),`${url}?v=hash is cached for a year`);
      const un=await fetch(s.base+url);t.ok(/no-cache/.test(un.headers.get('cache-control')||''),`${url} without version is always re-checked`);
      const bad=await fetch(s.base+url+'?v=0000');t.ok(/no-cache/.test(bad.headers.get('cache-control')||''),`${url} with a wrong version is not cached long`);
    }
    for(const m of html.matchAll(/(\/icons\/[a-z]+\/[a-z-]+\.png\?v=[0-9a-f]{10})/g)){const f=await fetch(s.base+m[1]);t.ok(f.status===200&&/immutable/.test(f.headers.get('cache-control')||''),`index.html icon ${m[1].split('?')[0]} is served with its hash`);}
    t.eq((await fetch(s.base+'/icons/status/does-not-exist.png')).status,404,'a missing icon is 404');
    t.eq((await fetch(s.base+'/icons/status/')).status,404,'the icons folder itself is 404');
    t.eq((await fetch(s.base+'/icons/../server.js')).status,404,'no path tricks out of /icons');
    t.ok(pre.includes('/icons/status/burn.png?v='+iconMap['status/burn'])&&pre.includes('/icons/log/damage-s.png?v='+iconMap['log/damage-s']),'sw.js precaches the icons under their versioned URLs');
    t.ok(!pre.includes('/icons/log/damage.png?v='+iconMap['log/damage']),'large log icons are not precached (the small ones are enough there)');
    r=await fetch(s.base+'/offline.html');const off=await r.text();t.ok(r.status===200&&/offline/i.test(off)&&/Try again/.test(off),'offline screen is served and has a retry button');
    t.ok(!/https?:\/\/(?!127)/.test(off.replace(/http:\/\/www\.w3\.org[^"']*/g,'')),'offline screen needs nothing from other sites');
  }finally{await stop(s);}

  // ================= rate limits =================
  const L=await boot({RATE_HTTP:'12',RATE_WS_CONNECT:'4',RATE_WS_OPEN:'3',RATE_START:'2'});
  try{
    const codes=[];for(let i=0;i<16;i++){const x=await fetch(L.base+'/manifest.webmanifest');codes.push(x.status);if(x.status===429){t.ok(+x.headers.get('retry-after')>0,'429 carries Retry-After');break;}}
    t.ok(codes.includes(429),`HTTP: too many requests from one IP get 429 (statuses: ${codes.join(' ')})`);t.eq(codes.slice(0,12).every(c=>c===200),true,'HTTP: the first 12 requests are fine');
    t.eq((await fetch(L.base+'/health')).status,200,'/health is never limited (Render health check)');
    // a different IP (via X-Forwarded-For) is not affected
    t.eq((await fetch(L.base+'/manifest.webmanifest',{headers:{'x-forwarded-for':'203.0.113.7'}})).status,200,'HTTP: another IP has its own limit');
  }finally{await stop(L);}

  const W=await boot({RATE_HTTP:'1000',RATE_WS_CONNECT:'4',RATE_WS_OPEN:'3',RATE_START:'2'});
  try{
    const open=[];
    for(let i=0;i<3;i++){const c=await wsOpen(W.base);t.ok(c.w,`WebSocket ${i+1} opens`);if(c.w)open.push(c.w);}
    const refused=await wsOpen(W.base);t.eq(refused.status,429,'WebSocket: the 4th open connection from one IP is refused with 429');
    const other=await wsOpen(W.base,{'x-forwarded-for':'198.51.100.9'});t.ok(other.w,'WebSocket: another IP can still connect');if(other.w)other.w.close();
    // match-starting actions per IP: RATE_START=2 -> the third create is refused
    const w=open[0];const errors=[];w.on('message',raw=>{const m=JSON.parse(raw);if(m.t==='error')errors.push(m.msg);});
    for(let i=0;i<3;i++){w.send(JSON.stringify({t:'create',team,name:'Tester',pub:false}));await new Promise(r=>setTimeout(r,60));}
    t.ok(errors.some(e=>/Too many match requests/.test(e)),'WebSocket: the 3rd search/create/join/bot action within a minute is refused');
    open.forEach(w=>w.close());
    // after the connections closed the slots are free again (counter works)
    await new Promise(r=>setTimeout(r,300));
    const again=await wsOpen(W.base,{'x-forwarded-for':'192.0.2.50'});t.ok(again.w,'WebSocket: closing connections frees the slots');if(again.w)again.w.close();
  }finally{await stop(W);}

  // limits can be switched off
  const O=await boot({RATE_LIMIT:'off',RATE_HTTP:'3'});
  try{let ok=true;for(let i=0;i<10;i++)if((await fetch(O.base+'/manifest.webmanifest')).status!==200)ok=false;t.ok(ok,'RATE_LIMIT=off disables the limits');}finally{await stop(O);}

  t.done();
})().catch(e=>{console.error('Server test crashed:',e.message);process.exit(1);});
