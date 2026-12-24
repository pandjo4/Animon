const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const {CHART,moves,chars,INFO,TITANS,DEVILS,DEVIL_MOVES}=require('./data');
const images=require('./images');
const E=require('./engine');
const crypto=require('crypto'),zlib=require('zlib');
const RL=require('./ratelimit');
// Fail fast: a typo in data.js stops the server (and the Render deploy) here, not in the middle of a match.
if(!require('./validate-data').assertData(require('./data')))process.exit(1);
const BOOT=crypto.randomUUID().slice(0,8); // changes on every start; clients use it to notice a restart
const {make,eff,enter,left,step,rnd}=E;
const TURN_MS=+process.env.TURN_MS||60000;
const MAX_AFK=3; // consecutive missed turns (60 s each) before a player forfeits
function validate(t){
  if(!Array.isArray(t)||t.length!==5)return 'A team must have exactly 5 characters.';
  if(new Set(t.map(x=>String(x).split(':')[0])).size!==5)return 'The same character cannot appear twice.';
  if(new Set(t.map(x=>chars[String(x).split(':')[0]]?.name.toLowerCase())).size!==5)return 'The same character cannot appear twice (duplicate name).';
  const bad=t.find(id=>{if(typeof id!=='string')return true;const[k,ab]=id.split(':');return !Object.hasOwn(chars,k)||(ab!==undefined&&!chars[k].abilities.includes(ab));});
  return bad===undefined?null:'Unknown character on team.';
}
const send=(ws,o)=>ws.readyState===1&&ws.send(JSON.stringify(o));
function bot(){
  const ids=Object.keys(chars).sort(()=>Math.random()-0.5).slice(0,5);
  const ws={name:'Bot',team:ids,readyState:1,send(raw){const m=JSON.parse(raw);if(m.t!=='state'||!m.need||m.result)return;
    setTimeout(()=>{const b=ws.b;if(!b||b.over)return;const s=b.p[ws.i],a=s.team[s.active],f=b.p[1-ws.i],d=f.team[f.active];
      if(a.hp<=0)return choose(ws,{kind:'switch',i:s.team.findIndex(c=>c.hp>0)});
      const score=n=>{const v=moves[n];if(v.cat==='S'&&d.ability==='Anti-Magic')return 0;if(v.fx==='sand')return f.sand?0:60;return v.cat==='X'?30+rnd(30):(v.power||90)*eff(v.type,d)*(a.types.includes(v.type)?1.5:1)*(0.8+rnd(0.4));};
      const ok=new Set(E.usable(a));   // Frostbite blocks status moves
      const best=a.moves.map((n,i)=>({i,v:ok.has(i)?score(n):-1})).sort((p,q)=>q.v-p.v)[0];
      choose(ws,{kind:'move',i:best.v<0?-1:best.i});},400);}};
  return ws;
}
const rooms=new Map();let waiting=null;

// ---- spectators ----
// A "slot" is a running match that can be watched, or an open room that allows spectators (reserved for its match).
const live=new Map(),MAX_SPEC=10,MAX_WATCHERS=50;
const specSlots=except=>live.size+[...rooms.values()].filter(h=>h.spec&&h!==except).length;
const fieldOf=b=>b.arena?{kind:b.arena.kind,turns:b.arena.turns}:null;
// spectators get public information only: never the bench, moves or PP of either player
const sides=(b,tr,hp)=>b.p.map(s=>{const f=s.team[s.active];return {name:s.name,left:left(s),c:pub(tr&&s.team.includes(tr.t)?{...tr.t,...tr.snap,hp}:f)};});
function specMsg(b,log,full){return {t:'spec',id:b.id,full,turn:b.turn,log,field:fieldOf(b),trickRoom:b.trickRoom,tailwind:b.tailwind,sand:b.p.map(x=>!!x.sand),p:sides(b),result:b.result||null,ms:b.over?0:Math.max(0,b.deadline-Date.now()),tot:TURN_MS};}
function unwatch(ws){const b=live.get(ws.watch);if(b)b.watchers.delete(ws);ws.watch=null;}
function watch(ws,id){
  const b=live.get(id);
  if(!b){send(ws,{t:'specEnd',msg:'That match has already ended.'});return false;}
  if(b.watchers.size>=MAX_WATCHERS&&!b.watchers.has(ws)){send(ws,{t:'specEnd',msg:'That match already has the maximum number of spectators.'});return false;}
  ws.watch=id;b.watchers.add(ws);send(ws,specMsg(b,b.hist,true));return true;
}

function timeout(b){
  if(b.over)return;
  const miss=b.need.map((n,i)=>n?i:-1).filter(i=>i>=0);
  for(const i of miss){
    b.afk[i]++;
    const s=b.p[i];
    if(b.afk[i]>=MAX_AFK){
      send(s.ws,{t:'info',msg:`You missed ${MAX_AFK} turns in a row and forfeited the match.`});
      return finish(b,[`${s.name} was inactive for ${MAX_AFK} turns in a row and forfeits the match.`],b.p[1-i]);
    }
    send(s.ws,{t:'info',msg:`You missed a turn (${b.afk[i]}/${MAX_AFK}). A move was picked for you. ${MAX_AFK} missed turns in a row = forfeit.`});
  }
  miss.forEach(i=>{if(b.over||!b.need[i])return;const s=b.p[i],a=s.team[s.active];
    if(a.hp<=0)choose(s.ws,{kind:'switch',i:s.team.findIndex(c=>c.hp>0)},true);
    else choose(s.ws,{kind:'move',i:E.fallback(a)},true);});
}
const pub=f=>({id:f.id,name:f.name,types:f.types,hp:f.hp,max:f.max,status:f.status,mod:f.mod,ability:f.ability,perish:f.perish,intim:f.intim,form:f.form,tired:f.tired,voided:f.voided,bored:f.bored,stacks:f.stacks,sub:f.sub});
function state(b,logs,result,skip){
  clearTimeout(b.timer);b.deadline=result?0:Date.now()+TURN_MS;if(!result)b.timer=setTimeout(()=>timeout(b),TURN_MS);
  b.hist.push(...logs);
  if(result)b.result=result==='draw'?'Draw.':result.name+' wins!';
  for(const w of b.watchers)send(w,specMsg(b,logs,false));
  if(b.spec)pushLobby();
  b.p.forEach((s,i)=>{
    if(s.ws===skip)return;
    const o=b.p[1-i],f=o.team[o.active];
    send(s.ws,{t:'state',turn:b.turn,log:logs,field:b.arena?{kind:b.arena.kind,turns:b.arena.turns}:null,trickRoom:b.trickRoom,tailwind:b.tailwind[i],foeTailwind:b.tailwind[1-i],sand:!!s.sand,foeSand:!!o.sand,result:result?(result==='draw'?'Draw.':result===s?'Victory!':'Defeat.'):null,
      need:b.need[i],ms:result?0:TURN_MS,tot:TURN_MS,you:{active:s.active,team:s.team},
      foe:{name:o.name,left:left(o),c:pub(f)}});
  });
}
function start(x,y,wanted){
  const spec=!!wanted&&specSlots()<MAX_SPEC;
  x.lastSpec=y.lastSpec=!!wanted;
  x.opp=y;y.opp=x;x.again=y.again=false;
  const p=[x,y].map(ws=>({ws,name:ws.name,team:ws.team.map(make),active:0}));
  p.forEach(s=>s.team.forEach(c=>Object.defineProperty(c,'team',{value:s.team})));
  const b={p,turn:1,afk:[0,0],need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0],id:crypto.randomUUID().slice(0,8),spec,hist:[],watchers:new Set()};
  if(spec)live.set(b.id,b);
  const logs=[],log=m=>logs.push(m);
  p.forEach((s,i)=>{s.ws.b=b;s.ws.i=i;});
  E.begin(b,log);
  state(b,logs);
  if(wanted)for(const s of p)send(s.ws,{t:'info',msg:spec?'Spectators can watch this match.':`Spectator limit reached (${MAX_SPEC}/${MAX_SPEC}). This match is private.`});
}
function finish(b,logs,winner,skip){
  b.over=true;const listed=live.delete(b.id);   // frees the slot
  state(b,logs,winner,skip);b.p.forEach(s=>s.ws.b=null);
  b.watchers.forEach(w=>w.watch=null);b.watchers.clear();
  if(listed)pushLobby();
}
function choose(ws,c,auto){
  const b=ws.b;if(!b||b.over)return;
  const i=ws.i,s=b.p[i],a=s.team[s.active];
  if(!b.need[i]||!c||typeof c!=='object'||!Number.isInteger(c.i)||c.i<-1||c.i>4)return;
  if(c.kind!=='switch'&&c.kind!=='move')return;
  if(c.kind==='switch'){if(a.hp>0&&a.trap>0)return;if(!s.team[c.i]||c.i===s.active||s.team[c.i].hp<=0)return;}
  else{
    if(b.forced||c.kind!=='move')return;
    // Last Stand (-1) is the only legal move when nothing is usable: no PP left, or only status moves while frostbitten
    const ok=E.usable(a);
    if(!ok.length)c.i=-1;else if(!ok.includes(c.i))return;
  }
  if(!auto)b.afk[i]=0;
  b.choice[i]={kind:c.kind,i:c.i};b.need[i]=false;
  if(b.need.some(Boolean))return send(ws,{t:'wait'});
  resolve(b);
}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const HIT_MS=520;   // pause between the single hits of a multi-hit move
// tr (optional): one hit of a multi-hit move; the target is shown with the HP it had after that hit
function broadcastHP(b,tr,hp){b.p.forEach((s,i)=>{const o=b.p[1-i];
  let you=s.team[s.active],foe=pub(o.team[o.active]);
  if(tr&&s.team.includes(tr.t))you={...tr.t,...tr.snap,hp};
  else if(tr&&o.team.includes(tr.t))foe=pub({...tr.t,...tr.snap,hp});
  send(s.ws,{t:'anim',field:fieldOf(b),trickRoom:b.trickRoom,tailwind:b.tailwind[i],foeTailwind:b.tailwind[1-i],sand:!!s.sand,foeSand:!!o.sand,you,foe:{name:o.name,left:left(o),c:foe}});});
  for(const w of b.watchers)send(w,{t:'specAnim',id:b.id,field:fieldOf(b),trickRoom:b.trickRoom,tailwind:b.tailwind,sand:b.p.map(x=>!!x.sand),p:sides(b,tr,hp)});}
async function resolve(b){
  clearTimeout(b.timer);
  let r;
  try{
    r=await step(b,async(logs,tr)=>{
      const multi=tr&&tr.hp.length>1;
      if(multi)for(let k=0;k<tr.hp.length-1;k++){broadcastHP(b,tr,tr.hp[k]);await pause(HIT_MS);if(b.over)return true;}   // hit 1, 2, ... one at a time
      broadcastHP(b);await pause(multi?HIT_MS+500:1100);return b.over;});
  }catch(e){
    // Safety net: an unexpected engine error ends the match cleanly instead of freezing both players.
    console.error('resolve error:',e);
    if(!b.over)finish(b,['An internal error ended this match. Sorry! Start a new one.'],'draw');
    return;
  }
  if(!r||b.over)return; // the match was left while the animation ran
  if(r.winner)return finish(b,r.logs,r.winner);
  state(b,r.logs);
}
function player(sock){
  return {sock,token:require('crypto').randomUUID(),get readyState(){return this.sock?this.sock.readyState:3},
    send(raw){if(raw.startsWith('{"t":"state"'))this.last=raw;if(this.readyState===1)this.sock.send(raw);}};
}
const sessions=new Map();
const CODE_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',ROOM_TTL=15*60000,MAX_ROOMS=500;
const cleanName=n=>String(n||'').replace(/[\u0000-\u001f<>&"'`]/g,'').trim().slice(0,20)||'Player';
const cleanCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
function newCode(){let c;do{c='';for(let i=0;i<5;i++)c+=CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)];}while(rooms.has(c));return c;}

// ---- lobby info (online count + public rooms), throttled push to everyone not in a match ----
let lobT=null;
function lobbyData(){
  const rs=[];for(const[code,h]of rooms)if(h.pub&&h.readyState===1)rs.push({code,name:h.name,spec:!!h.spec});
  let online=0;for(const p of sessions.values())if(p.readyState===1)online++;
  const matches=[...live.values()].map(b=>({id:b.id,names:b.p.map(s=>s.name),turn:b.turn}));
  return {t:'lobby',matches,maxSpec:MAX_SPEC,specFull:specSlots()>=MAX_SPEC,online,searching:waiting&&waiting.readyState===1?1:0,rooms:rs.slice(0,20)};
}
function pushLobby(){
  if(lobT)return;
  lobT=setTimeout(()=>{lobT=null;const d=JSON.stringify(lobbyData());for(const p of sessions.values())if(p.readyState===1&&!p.b)p.send(d);},250);
}

function rematch(p){
  const o=p.opp;if(!o||p.b)return;
  unwatch(p);
  if(o.name==='Bot'&&!o.token){const n=bot();n.team=o.team;return start(p,n);}
  if(o.opp!==p||o.b||o.readyState!==1)return send(p,{t:'info',msg:'Your opponent is no longer available.'});
  p.again=true;
  if(o.again)return start(o,p,p.lastSpec);
  send(p,{t:'info',msg:'Waiting for your opponent to accept the rematch...'});send(o,{t:'info',msg:'Your opponent wants a rematch. Click "Rematch".'});
}
function leave(ws){
  unwatch(ws);
  const o=ws.opp;ws.opp=null;
  if(o&&o.opp===ws&&!ws.b&&o.token)send(o,{t:'info',msg:'Your opponent left.'});
  if(waiting===ws)waiting=null;
  if(ws.code){rooms.delete(ws.code);ws.code=null;}
  const b=ws.b;
  // the player who leaves gets no further battle screen; only the opponent is told they won
  if(b&&!b.over)finish(b,['Your opponent left the match.'],b.p[1-ws.i],ws);
  pushLobby();
}

// ---- static files ----
// Text files of the client (style.css, app.js, ...) are read once at start. index.html carries their content hash in the
// URL (/app.js?v=3fa9c1...), so the browser may keep them for a year and still gets the new version after every deploy.
const ROOT=__dirname,sha=b=>crypto.createHash('sha1').update(b).digest('hex');
const TYPE={'.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const SCRIPTS=['info.js','search.js','titan-art.js','app.js','pwa.js'],VERSIONED=['style.css',...SCRIPTS];
const mem=new Map();   // url -> {body,gz,etag,type,ver}
function addMem(url,body,type,ver){body=Buffer.from(body);mem.set(url,{body,gz:zlib.gzipSync(body),etag:'"'+sha(body).slice(0,20)+'"',type,ver});}
const read=f=>fs.readFileSync(path.join(ROOT,f));
const ICONS={'/icon-192.png':'icon-192.png','/icon-512.png':'icon-512.png','/apple-touch-icon.png':'apple-touch-icon.png','/favicon.png':'favicon.png'};
// the picture icons of the game: /icons/<folder>/<name>.png (128 px) and <name>-s.png (48 px); found by scanning the folder
const GAMEICONS={};   // 'status/burn' or 'status/burn-s' -> content hash; app.js gets this map (see below)
for(const g of fs.readdirSync(path.join(ROOT,'icons')).sort())for(const f of fs.readdirSync(path.join(ROOT,'icons',g)).sort())if(/^[a-z0-9-]+\.png$/.test(f))ICONS['/icons/'+g+'/'+f]='icons/'+g+'/'+f;
const ICONVER={};for(const u in ICONS)ICONVER[u]=sha(read(ICONS[u])).slice(0,10);   // icon content hash: a new picture gets a new URL and a new service-worker build
for(const u in ICONS)if(u.startsWith('/icons/'))GAMEICONS[u.slice(7,-4)]=ICONVER[u];
const VER={};for(const f of VERSIONED){let b=read(f);if(f==='app.js')b=Buffer.from(b.toString().replace('/*ICONVER*/{}',JSON.stringify(GAMEICONS)));   // the icon hashes are part of app.js, so it gets a new ?v= whenever an icon changes
  VER[f]=sha(b).slice(0,10);addMem('/'+f,b,TYPE[path.extname(f)],VER[f]);}
const BUILD=sha(Buffer.from(Object.values(VER).join()+Object.values(ICONVER).join())).slice(0,10);   // every icon hash is part of the service-worker build
// kept by the service worker: the app icons, every small (48 px) game icon and the large (128 px) ones the Statuses sheet shows. Other large files stay with the browser cache.
const PRECACHE_ICONS=Object.keys(ICONS).filter(u=>!u.startsWith('/icons/')||u.endsWith('-s.png')||/^\/icons\/(status|field)\//.test(u)||['/icons/log/monster-point.png','/icons/log/stat-stages.png','/icons/log/accuracy-evasion.png'].includes(u));
// the files that make the app start, also kept by the service worker (see sw.js)
const FONTS=['bangers-400','nunito-400','nunito-700','nunito-800'].map(n=>'/fonts/'+n+'.woff2');
const vurl=f=>'/'+f+'?v='+VER[f];
addMem('/',read('index.html').toString().replace(/\{\{([\w./-]+)\}\}/g,(m,f)=>VER[f]||ICONVER['/'+f]||m),TYPE['.html']);
addMem('/offline.html',read('offline.html').toString().replace(/\{\{([\w.-]+)\}\}/g,(m,f)=>ICONVER['/'+f]||m),TYPE['.html']);
addMem('/manifest.webmanifest',read('manifest.webmanifest').toString().replace(/\{\{([\w.-]+)\}\}/g,(m,f)=>ICONVER['/'+f]||m),TYPE['.webmanifest']);
addMem('/sw.js',read('sw.js').toString().split('__BUILD__').join(BUILD).split('__PRECACHE__').join(JSON.stringify(['/offline.html',...PRECACHE_ICONS.map(u=>u+'?v='+ICONVER[u]),...FONTS,...VERSIONED.map(vurl)])),TYPE['.js']);
const FILES={...Object.fromEntries(FONTS.map(u=>[u,[u.slice(1),'font/woff2']])),...Object.fromEntries(Object.entries(ICONS).map(([u,f])=>[u,[f,'image/png']]))};   // streamed from disk
// ---- cacheable JSON for the client: characters/moves/chart never change while the server runs, images do ----
const apiCache={};
function apiEntry(name){
  if(apiCache[name])return apiCache[name];
  const obj=name==='data'?{chars,moves,info:INFO,chart:CHART,titans:TITANS,devils:DEVILS,devilMoves:DEVIL_MOVES}:{images:images.served()};
  const body=Buffer.from(JSON.stringify(obj));
  return apiCache[name]={body,gz:zlib.gzipSync(body),etag:'"'+sha(body).slice(0,20)+'"'};
}
// serves a cached {body,gz,etag} entry with ETag/304 and gzip
function serveEntry(req,res,e,type,cache){
  const h={'Content-Type':type,'ETag':e.etag,'Cache-Control':cache,'Vary':'Accept-Encoding'};
  if(req.headers['if-none-match']===e.etag){res.writeHead(304,h);return res.end();}
  const gz=/\bgzip\b/.test(req.headers['accept-encoding']||'');
  if(gz)h['Content-Encoding']='gzip';
  res.writeHead(200,h);res.end(req.method==='HEAD'?undefined:gz?e.gz:e.body);
}
const serveApi=(req,res,name)=>serveEntry(req,res,apiEntry(name),'application/json; charset=utf-8','no-cache');
// ---- rate limits per IP (ratelimit.js; RATE_LIMIT=off switches them off) ----
const LIM=RL.LIMITS(),httpLim=RL.limiter(...LIM.http),connLim=RL.limiter(...LIM.connect),msgLim=RL.limiter(...LIM.msg),startLim=RL.limiter(...LIM.start),openWs=RL.counter(LIM.open);
const ipOf=req=>RL.clientIp(req,LIM.hops);
setInterval(()=>[httpLim,connLim,msgLim,startLim].forEach(l=>l.sweep()),60000).unref();
const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'SAMEORIGIN'};
const server=http.createServer((req,res)=>{
  for(const k in SEC)res.setHeader(k,SEC[k]);
  if(req.url==='/health'||req.url==='/healthz'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
  if(!LIM.off&&!req.url.startsWith('/img/')){const r=httpLim.take(ipOf(req));if(!r.ok){res.writeHead(429,{'Content-Type':'text/plain','Retry-After':r.retry});return res.end(`Too many requests. Try again in ${r.retry} s.`);}}
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end();}
  const q=req.url.indexOf('?'),url=q<0?req.url:req.url.slice(0,q),query=q<0?'':req.url.slice(q+1);
  if(url==='/api/data')return serveApi(req,res,'data');
  if(url==='/api/images')return serveApi(req,res,'images');
  if(url==='/favicon.ico'){res.writeHead(302,{Location:'/favicon.png?v='+ICONVER['/favicon.png']});return res.end();}
  // pictures of the characters saved in img/ (see images.js): the URL carries ?v=, so the browser keeps them for a year
  if(url.startsWith('/img/')){
    const mm=/^\/img\/([a-z0-9_-]+)\.(jpg|png|webp|gif)$/.exec(url),L=mm&&images.local[mm[1]];
    if(!L||L.file!==mm[1]+'.'+mm[2]){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}
    const ct={jpg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif'}[mm[2]];
    res.writeHead(200,{'Content-Type':ct,'Cache-Control':query==='v='+L.ver?'public, max-age=31536000, immutable':'public, max-age=86400'});
    if(req.method==='HEAD')return res.end();
    return fs.createReadStream(path.join(images.DIR,L.file)).on('error',()=>res.end()).pipe(res);
  }
  const m=mem.get(url);
  if(m){
    // a versioned URL whose ?v= matches the file may be cached for a year; everything else is revalidated (ETag, so usually a 304)
    const immutable=m.ver&&query==='v='+m.ver;
    const cache=immutable?'public, max-age=31536000, immutable':'no-cache';
    if(url==='/sw.js')res.setHeader('Service-Worker-Allowed','/');
    return serveEntry(req,res,m,m.type,cache);
  }
  const f=FILES[url];
  if(f){const fresh=url.startsWith('/fonts/')||(ICONVER[url]&&query==='v='+ICONVER[url]);   // fonts and correctly versioned icons never change under that URL; an unversioned icon is always re-checked
    res.writeHead(200,{'Content-Type':f[1],'Cache-Control':fresh?'public, max-age=31536000, immutable':'no-cache'});if(req.method==='HEAD')return res.end();return fs.createReadStream(path.join(ROOT,f[0])).on('error',()=>res.end()).pipe(res);}
  if(/\.[a-z0-9]{2,5}$/i.test(url)||url.startsWith('/icons/')){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}   // unknown files are 404, not the game page
  return serveEntry(req,res,mem.get('/'),TYPE['.html'],'no-cache');   // the game page (also for /?room=CODE)
});
const wss=new WebSocketServer({server,maxPayload:4096,verifyClient:(info,cb)=>{
  if(LIM.off)return cb(true);
  const ip=ipOf(info.req);
  if(openWs.count(ip)>=openWs.max)return cb(false,429,'Too many open connections from your network');
  const r=connLim.take(ip);if(!r.ok)return cb(false,429,'Too many connections, try again in '+r.retry+' s');
  cb(true);}});
wss.on('connection',(sock,req)=>{
  const ip=ipOf(req);
  if(!LIM.off&&!openWs.enter(ip))return sock.terminate();   // normally verifyClient has refused it already
  sock.once('close',()=>{if(!LIM.off)openWs.leave(ip);});
  let ws=player(sock);sessions.set(ws.token,ws);
  let cnt=0,win=Date.now(),warned=0;
  send(ws,{t:'hello',token:ws.token,boot:BOOT}); // the big lists come from GET /api/data (cacheable), not from the socket
  pushLobby();
  sock.on('message',raw=>{
    const now=Date.now();if(now-win>10000){win=now;cnt=0;}if(++cnt>80)return sock.terminate();
    if(!LIM.off){const r=msgLim.take(ip);if(!r.ok){   // all connections of one IP together
      if(now-warned>5000){warned=now;send(ws,{t:'error',msg:`Too many requests from your network. Slow down and try again in ${r.retry} s.`});}
      return;}}
    try{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(!m||typeof m!=='object')return;
    if(m.t==='resume'){
      const old=sessions.get(m.token);
      if(!old||old===ws)return send(ws,{t:'gone',boot:BOOT});
      sessions.delete(ws.token);clearTimeout(old.gone);if(old.sock)old.sock.terminate();old.sock=sock;ws=old;
      send(ws,{t:'resumed',token:ws.token});
      if(ws.watch){watch(ws,ws.watch);pushLobby();return;}
      if(ws.last&&(ws.b||ws.opp)){let raw=ws.last;
        if(ws.b&&!ws.b.over&&ws.b.deadline)try{const o=JSON.parse(raw);o.ms=Math.max(0,ws.b.deadline-Date.now());raw=JSON.stringify(o);}catch{}
        sock.send(raw);if(ws.b&&!ws.b.need[ws.i])send(ws,{t:'wait'});
        if(ws.b)send(ws.opp,{t:'info',msg:'Your opponent is back.'});}
      pushLobby();
      return;
    }
    if(m.t==='rematch')return rematch(ws);
    if(m.t==='choice')return choose(ws,m);
    if(m.t==='watch'){
      if(ws.b||ws===waiting||ws.code)return send(ws,{t:'error',msg:'Cancel your search or room before watching a match.'});
      leave(ws);watch(ws,String(m.id));return;
    }
    if(m.t==='unwatch')return unwatch(ws);
    if(m.t==='leave'){leave(ws);send(ws,{t:'status',mode:'idle'});return;}
    if(!['search','create','join','bot'].includes(m.t)||ws.b)return;
    if(!LIM.off){const r=startLim.take(ip);if(!r.ok)return send(ws,{t:'error',msg:`Too many match requests from your network. Try again in ${r.retry} s.`});}
    const err=validate(m.team);if(err)return send(ws,{t:'error',msg:err});
    let host=null;
    if(m.t==='join'){
      const code=cleanCode(m.code);host=rooms.get(code);
      if(host===ws)return send(ws,{t:'error',msg:'That is your own room - share the code with a friend.'});
      if(!host||host.readyState!==1)return send(ws,{t:'error',msg:'Room not found. Check the code - the room may have been closed.'});
    }
    if(m.t==='create'&&rooms.size>=MAX_ROOMS&&!ws.code)return send(ws,{t:'error',msg:'Too many open rooms right now. Try again in a minute.'});
    const spec=m.t!=='join'&&m.t!=='bot'&&m.spec===true;
    if(spec&&specSlots(ws)>=MAX_SPEC)return send(ws,{t:'error',msg:`Spectator limit reached (${MAX_SPEC}/${MAX_SPEC}). Turn off "Allow spectators" or try again later.`});
    leave(ws);ws.team=m.team.map(String);ws.name=cleanName(m.name);ws.spec=spec;
    if(m.t==='bot')start(ws,bot());
    else if(m.t==='search'){
      if(waiting&&waiting!==ws&&waiting.readyState===1){const o=waiting;waiting=null;pushLobby();start(o,ws,o.spec&&ws.spec);
        if(o.spec!==ws.spec)send(o.spec?o:ws,{t:'info',msg:'Your opponent did not allow spectators, so this match is private.'});
        return;}
      waiting=ws;send(ws,{t:'status',mode:'searching'});pushLobby();
    }else if(m.t==='create'){
      const code=newCode();ws.pub=!!m.pub;ws.roomAt=Date.now();
      rooms.set(code,ws);ws.code=code;send(ws,{t:'status',mode:'room',code,pub:ws.pub});pushLobby();
    }else{
      rooms.delete(host.code);host.code=null;start(host,ws,host.spec);if(host.spec)send(ws,{t:'info',msg:'This room allows spectators.'});pushLobby();
    }
    }catch(e){console.error('message error:',e);}
  });
  sock.on('close',()=>{
    if(ws.sock!==sock)return;ws.sock=null;const p=ws;
    const w=live.get(p.watch);if(w)w.watchers.delete(p);   // p.watch stays, so a reconnect goes back to the match
    if(!p.b&&(p===waiting||p.code))leave(p);
    else if(p.b)send(p.opp,{t:'info',msg:'Your opponent lost connection. They have 60 s to return.'});
    p.gone=setTimeout(()=>{leave(p);sessions.delete(p.token);pushLobby();},60000);
    pushLobby();
  });
  sock.on('error',()=>{});
});
wss.on('connection',sock=>{sock.isAlive=true;sock.on('pong',()=>{sock.isAlive=true;});});
setInterval(()=>wss.clients.forEach(w=>{if(w.isAlive===false)return w.terminate();w.isAlive=false;try{w.ping();}catch{}}),30000);
// rooms nobody joined are closed after 15 minutes
setInterval(()=>{const now=Date.now();for(const h of[...rooms.values()])if(now-h.roomAt>ROOM_TTL){leave(h);send(h,{t:'status',mode:'idle'});send(h,{t:'info',msg:'Your room expired after 15 minutes. Create a new one.'});}},30000);
for(const sig of['SIGTERM','SIGINT'])process.on(sig,()=>{
  console.log(sig+': shutting down');
  wss.clients.forEach(w=>{try{w.close(1001,'Server restarting');}catch{}});
  server.close(()=>process.exit(0));setTimeout(()=>process.exit(0),3000).unref();});
process.on('uncaughtException',e=>console.error('uncaught:',e));
process.on('unhandledRejection',e=>console.error('unhandled:',e));
server.listen(process.env.PORT||3000);
{const missing=Object.keys(chars).filter(id=>!images.urls[id]);
  if(missing.length)console.warn(`Note: ${missing.length} of ${Object.keys(chars).length} characters have no image in images.json yet. Run "npm run images" locally and commit images.json and the img/ folder, otherwise they are looked up again after every deploy.`);}
images.fill(chars,()=>{delete apiCache.images;wss.clients.forEach(w=>send(w,{t:'images',images:images.served()}));});
