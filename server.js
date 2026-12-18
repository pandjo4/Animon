const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const {CHART,moves,chars,INFO}=require('./data');
const images=require('./images');
const MAXT=50,STAB=1.5,IDX={atk:1,def:2,spa:3,spd:4,spe:5};
const NAMES={brn:'Burn',psn:'Poison',frz:'Freeze',par:'Paralysis',slp:'Sleep',bld:'Bleed',seal:'Seal',cnf:'Confusion',chl:'Frostbite',bln:'Blind',fear:'Fear'};
const rnd=n=>Math.random()*n, chance=p=>rnd(100)<p;
const has=(c,a)=>c.ability===a;

function validate(t){
  if(!Array.isArray(t)||t.length!==5)return 'A team must have exactly 5 characters.';
  if(new Set(t.map(x=>String(x).split(':')[0])).size!==5)return 'The same character cannot appear twice.';
  if(new Set(t.map(x=>chars[String(x).split(':')[0]]?.name.toLowerCase())).size!==5)return 'The same character cannot appear twice (duplicate name).';
  const bad=t.find(id=>{if(typeof id!=='string')return true;const[k,ab]=id.split(':');return !Object.hasOwn(chars,k)||(ab!==undefined&&!chars[k].abilities.includes(ab));});
  return bad===undefined?null:'Unknown character on team.';
}
function make(entry){
  const[id,ab]=entry.split(':'),c=chars[id],max=c.stats[0]+75;
  return {...c,ability:ab||c.ability,pct:{},intim:0,ev:0,ac:0,trap:0,chill:0,perish:0,tailwind:0,max,hp:max,pp:c.moves.map(m=>moves[m].pp),status:null,mod:null,sleep:0,tox:0};
}
function stat(c,k,skip){
  let v=c.stats[IDX[k]]+20;
  let p=c.pct[k]||0;if(skip)p=Math.min(0,p);v*=Math.max(0.25,1+p);
  if(k==='atk'&&c.intim>0)v*=0.75;
  if(k==='spe'&&c.status&&has(c,'Adrenaline Rush'))v*=1.3;
  if(c.mod&&c.mod.stat===k&&!(skip&&c.mod.stage>0)){const s=c.mod.stage;v*=s>0?(2+s)/2:2/(2-s);}
  if(k==='atk'&&c.status==='brn')v*=0.5;
  if((k==='atk'||k==='spa')&&c.status==='fear')v*=0.8;
  if(k==='spe'){if(c.status==='par'&&!has(c,'Adrenaline Rush'))v*=0.5;if(has(c,'Flash Motion'))v*=1.25;if(c.tailwind>0)v*=2;}
  if(k==='atk'&&has(c,'Oni Blood')&&c.hp<c.max/2)v*=1.5;
  return v;
}
const eff=(type,def)=>def.types.reduce((m,d)=>{const[s,w]=CHART[type];return m*(s.split(' ').includes(d)?2:w.split(' ').includes(d)?0.5:1)},1);

// Only one stat stage change per character: a new one on another stat replaces the old one.
// Returns the actual direction of change (0 if blocked); Rival Fire/Pride Surge react to the foe lowering stats.
function change(c,k,n,log,foe){
  if(has(c,'Twisted Fate'))n=-n;
  if(n<0&&foe&&has(c,'Calm Flow')&&(k==='spa'||k==='spd'))return log(`${c.name}: Calm Flow prevents the drop.`),0;
  if(n<0&&foe){if(has(c,'Rival Fire'))pct(c,'atk',0.5,log);if(has(c,'Pride Surge'))pct(c,'spa',0.5,log);}
  return n;
}
function pct(c,k,v,log,foe){v=change(c,k,v,log,foe);if(!v)return;c.pct[k]=Math.min(1.5,(c.pct[k]||0)+v);log(`${c.name}: ${k.toUpperCase()} ${v>0?'+':''}${v*100}%`);}
function stage(c,k,n,log,foe){n=change(c,k,n,log,foe);if(!n)return;c[k]=Math.max(-3,Math.min(3,c[k]+n));log(`${c.name}: ${k==='ev'?'Evasion':'Accuracy'} ${c[k]}`);}
function boost(c,k,n,log,foe){
  n=change(c,k,n,log,foe);if(!n)return;
  const cur=c.mod&&c.mod.stat===k?c.mod.stage:0, s=Math.max(-3,Math.min(3,cur+n));
  c.mod=s?{stat:k,stage:s}:null;
  log(`${c.name}: ${k.toUpperCase()} ${s>0?'+':''}${s}`);
}
function inflict(c,st,log){
  if(c.status||c.hp<=0)return false;
  if(has(c,'Unbroken Soul')&&(st==='fear'||st==='cnf'))return false;
  if(has(c,'Holy Vessel')&&['brn','psn','bld','seal'].includes(st))return false;
  c.status=st;c.tox=0;if(st==='chl')c.chill=2;if(st==='slp')c.sleep=1+Math.floor(rnd(5));
  log(`${c.name} is afflicted with ${NAMES[st]}!`);return true;
}
function hurt(c,n,log){c.hp=Math.max(0,c.hp-Math.max(1,Math.floor(n)));if(!c.hp){log(`${c.name} fainted!`);c.status=c.mod=null;}}
function heal(c,n,log){const h=Math.min(c.max-c.hp,Math.floor(n));if(h>0){c.hp+=h;log(`${c.name} restores ${h} HP.`);
  if(has(c,'Nakama Bond')){const m=c.team.filter(x=>x!==c&&x.hp>0&&x.hp<x.max).sort((p,q)=>p.hp/p.max-q.hp/q.max)[0];if(m)heal(m,h/4,log);}}}
const indirect=(c,d,log)=>{if(c.hp>0&&!has(c,'Spirit Ward'))hurt(c,d,log);};

function enter(side,i,foe,log){
  const old=side.team[side.active];
  if(old&&old.hp>0){old.mod=null;old.pct={};old.ev=old.ac=old.trap=old.perish=0;old.shield=old.prot=false;old.intim=0;old.types=chars[old.id].types;if(has(old,'Fresh Start'))old.status=null;}
  side.active=i;const c=side.team[i];c.guard=true;log(`${side.name} sends out ${c.name}.`);
  const o=foe&&foe.team[foe.active];
  if(o&&o.hp>0&&has(c,'Conqueror Aura')){const n=change(o,'atk',-1,log,true);if(n<0){o.intim=2;log(`${o.name}: ATK -25% (2 turns).`);}else if(n>0)pct(o,'atk',-0.25,log,true);}
}

function attack(a,d,i,log,b,side){
  const m=use(a,d,i,log,b,side);
  if(m&&a.hp>0&&((a.status==='bld'&&m.cat==='P')||(a.status==='seal'&&m.cat!=='P')))indirect(a,a.max/16,log);
}
function use(a,d,i,log,b,side){
  if(a.status==='slp'){if(--a.sleep<0){a.status=null;log(`${a.name} wakes up.`);}else if(!(i>=0&&['talk','snore'].includes(moves[a.moves[i]].fx)))return log(`${a.name} is fast asleep.`);}
  if(a.status==='frz'){if(chance(20)){a.status=null;log(`${a.name} thawed out.`);}else return log(`${a.name} is frozen solid.`);}
  if(a.status==='par'&&chance(25))return log(`${a.name} is paralyzed and can't move.`);
  if(a.status==='cnf'&&chance(20)){log(`${a.name} hurt itself in confusion!`);return hurt(a,a.max/10,log);}
  if(a.status==='chl'&&i>=0&&moves[a.moves[i]].cat==='P')return log(`${a.name} is frostbitten and can't attack physically.`);
  let m=i<0?{name:'Last Stand',type:'Neutral',cat:'P',power:40,acc:100,fx:''}:moves[a.moves[i]];
  if(i>=0)a.pp[i]--;
  log(`${a.name} uses ${m.name}.`);
  let fx=m.fx.split(' ')[0];
  if(fx==='talk'||fx==='snore'){
    if(a.status!=='slp')return log('It failed: the user is not asleep.'),m;
    if(fx==='talk'){const o=a.moves.map(n=>moves[n]).filter(x=>x.fx!=='talk');m=o[Math.floor(rnd(o.length))];fx=m.fx;log(`Sleeping Swordplay calls ${m.name}.`);}
  }
  const was=a.prot;a.prot=false;
  if(fx==='shield'){if(was&&chance(67))return log('The shield failed.'),m;a.shield=a.prot=true;return log(`${a.name} protects itself.`),m;}
  if(m.acc){const acc=(m.acc+(has(a,'Deadeye')?10:0)-(a.status==='bln'?25:0))*(1+0.15*Math.max(-3,Math.min(3,a.ac-(has(a,'Poker Face')?0:d.ev))));if(!chance(acc))return log('Missed!'),m;}
  if(fx==='heal')return heal(a,a.max/2,log),m;
  if(fx==='lightfield'||fx==='darkfield'){
    b.arena={kind:fx==='lightfield'?'Light':'Dark',turns:5};
    log(`${b.arena.kind} Arena surrounds the battlefield for 5 turns!`);return m;
  }
  if(fx==='trickroom'){
    b.trickRoom=b.trickRoom>0?0:5;
    log(b.trickRoom>0?'Time Cage reverses Speed order for 5 turns!':'The distorted time field fades.');return m;
  }
  if(fx==='tailwind'){
    b.tailwind[side]=4;a.team.forEach(c=>c.tailwind=4);
    log(`${a.name}'s team is carried by Sky Current! Speed doubled for 4 turns.`);return m;
  }
  if(fx[0]==='+')return boost(a,fx.slice(1,-1),+fx.slice(-1),log),m;
  if(fx==='eva+1'){stage(a,'ev',1,log);return m;}
  if(d.hp<=0)return log('No target.'),m;
  if(d.shield)return log(`${d.name} blocks the attack with a shield.`),m;
  if(m.cat==='X'){if(has(d,'Mirror Counter')){log('Mirror Counter reflects the move!');d=a;}
    const q=fx.match(/^(atk|def|spa|spd|spe|accu)-(\d)$/);
    if(q){if(q[1]==='accu')stage(d,'ac',-q[2],log,d!==a);else boost(d,q[1],-q[2],log,d!==a);}
    else if(fx==='trap'){d.trap=4;log(`${d.name} is trapped.`);}
    else if(fx==='perish'){d.perish=3;log(`${d.name} is marked by Death Mark! Switch out before the third end-of-turn countdown.`);}
    else if(!inflict(d,fx,log))log('No effect.');return m;}
  const guard=d.guard&&has(d,'Guardian Oath');d.guard=false;
  const phys=m.cat==='P';
  let hits=1;const h=fx.match(/^hit(\d)-(\d)/);
  if(h)hits=has(a,'Endless Combo')?+h[2]:+h[1]+Math.floor(rnd(h[2]-h[1]+1));
  const e=eff(m.type,d);const arenaBoost=b.arena&&((b.arena.kind==='Light'&&['Divine','Light','Spirit','Nature','Water','Wind','Cosmic'].includes(m.type))||(b.arena.kind==='Dark'&&['Shadow','Demon','Poison','Fire','Psychic','Beast','Reality'].includes(m.type)))?1.5:1;let total=0,n=0;
  for(;n<hits&&d.hp>0;n++){
    let dmg;
    if(fx.startsWith('fix'))dmg=+fx.slice(3)*arenaBoost;
    else{
      const A=stat(a,phys?'atk':'spa',has(d,'Poker Face'));let D=stat(d,phys?'def':'spd',has(a,'Poker Face'));
      if(has(a,'Brute Impact'))D/=1.3;
      if(has(a,'Mastermind')&&d.acted)D/=1.3;
      if(has(a,'Weak Point'))D*=0.75;
      dmg=((22*m.power*A/D)/50+2)*e*arenaBoost*(0.85+rnd(0.15));
      if(a.types.includes(m.type))dmg*=STAB*(has(a,'Style Mastery')?1.25:1);
      if(has(a,'Plot Armor'))dmg*=1.2;
      if(has(a,'Precise Form')&&m.power<=60)dmg*=1.5;
      if(has(a,'Last Resolve')&&a.hp<a.max/4)dmg*=1.3;
      if(!has(d,'Hero Hide')&&chance(a.crit+(has(a,'Hawk Vision')?20:0))){dmg*=a.critx+(has(a,'Fatal Edge')?0.25:0);log('Critical hit!');if(has(d,'Rage Awakening'))pct(d,'atk',0.5,log);}
    }
    if(guard&&n===0)dmg*=0.5;
    if(has(d,'Iron Body'))dmg*=0.8;
    if(has(d,'Limitless Veil')&&d.hp>d.max*0.75)dmg*=0.5;
    if(has(d,'Guts')&&d.hp===d.max&&dmg>=d.hp)dmg=d.hp-1;
    const before=d.hp;hurt(d,dmg,log);total+=before-d.hp;
  }
  if(d.hp&&total&&has(d,'Mimic Essence'))d.types=[m.type];
  if(hits>1)log(`Hits: ${n}.`);
  if(arenaBoost>1)log(`${m.type} is empowered by the ${b.arena.kind} Arena!`);
  if(!fx.startsWith('fix')&&e>1)log('Super effective!');
  if(e<1&&!fx.startsWith('fix'))log('Not very effective.');
  log(`Damage: ${total}.`);
  if(fx==='drain')heal(a,total/2,log);
  if(has(a,'Crimson Feast'))heal(a,total/4,log);
  const s=fx.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear)(\d+)/);
  if(s&&!has(a,'Brute Impact')&&chance(+s[2]))inflict(d,s[1],log);
  const db=fx.match(/^(atk|def|spa|spd|spe)-(\d):(\d+)/);
  if(db&&d.hp>0&&!has(a,'Brute Impact')&&chance(+db[3]))boost(d,db[1],-db[2],log,true);
  if(!d.hp){if(has(a,'Bloodlust'))pct(a,'atk',0.25,log);if(has(a,'Rising Spirit'))boost(a,'spe',1,log);if(has(d,'Final Curse'))indirect(a,a.max/4,log);}
  return m;
}

function endTurn(c,log){
  if(c.hp<=0)return;
  if(c.status==='brn')indirect(c,c.max/8,log);
  if(c.status==='psn')indirect(c,c.max*(++c.tox)/16,log);
  if(c.status==='bld'||c.status==='seal')indirect(c,c.max/16,log);
  if(c.hp>0&&has(c,'Hollow Rebirth'))heal(c,c.max/16,log);
  if(c.intim>0)c.intim--;
  if(c.trap>0){c.trap--;indirect(c,c.max/16,log);}
  if(c.status==='chl'&&--c.chill<=0){c.status=null;log(`${c.name} warmed up.`);}
  c.shield=false;
  if(c.hp>0&&has(c,'Chaos Heart')){const k=Object.keys(IDX).sort(()=>Math.random()-0.5);pct(c,k[0],0.25,log);pct(c,k[1],-0.25,log);}
}
function exits(b,log){b.p.forEach((s,i)=>{const c=s.team[s.active];if(!has(c,'Tactical Retreat')||c.exited||c.hp<=0||c.hp>=c.max/4)return;
  const n=s.team.map((x,j)=>j).filter(j=>j!==s.active&&s.team[j].hp>0).sort((p,q)=>s.team[q].hp-s.team[p].hp)[0];
  if(n!==undefined){c.exited=true;log(`${c.name}: Tactical Retreat!`);enter(s,n,b.p[1-i],log);}});}

const send=(ws,o)=>ws.readyState===1&&ws.send(JSON.stringify(o));
function bot(){
  const ids=Object.keys(chars).sort(()=>Math.random()-0.5).slice(0,5);
  const ws={name:'Bot',team:ids,readyState:1,send(raw){const m=JSON.parse(raw);if(m.t!=='state'||!m.need||m.result)return;
    setTimeout(()=>{const b=ws.b;if(!b||b.over)return;const s=b.p[ws.i],a=s.team[s.active],f=b.p[1-ws.i],d=f.team[f.active];
      if(a.hp<=0)return choose(ws,{kind:'switch',i:s.team.findIndex(c=>c.hp>0)});
      const score=n=>{const v=moves[n];return v.cat==='X'?30+rnd(30):(v.power||90)*eff(v.type,d)*(a.types.includes(v.type)?1.5:1)*(0.8+rnd(0.4));};
      const best=a.moves.map((n,i)=>({i,v:a.pp[i]>0?score(n):-1})).sort((p,q)=>q.v-p.v)[0];
      choose(ws,{kind:'move',i:best.i});},400);}};
  return ws;
}
const rooms=new Map();let waiting=null;

function timeout(b){
  [...b.need].forEach((need,i)=>{if(!need||b.over||!b.need[i])return;const s=b.p[i],a=s.team[s.active];
    if(a.hp<=0)choose(s.ws,{kind:'switch',i:s.team.findIndex(c=>c.hp>0)});
    else choose(s.ws,{kind:'move',i:Math.max(0,a.pp.findIndex(n=>n>0))});});
}
const pub=f=>({id:f.id,name:f.name,types:f.types,hp:f.hp,max:f.max,status:f.status,mod:f.mod,ability:f.ability,perish:f.perish});
const left=s=>s.team.filter(c=>c.hp>0).length;
function state(b,logs,result,skip){
  clearTimeout(b.timer);if(!result)b.timer=setTimeout(()=>timeout(b),60000);
  b.p.forEach((s,i)=>{
    if(s.ws===skip)return;
    const o=b.p[1-i],f=o.team[o.active];
    send(s.ws,{t:'state',turn:b.turn,log:logs,field:b.arena?{kind:b.arena.kind,turns:b.arena.turns}:null,trickRoom:b.trickRoom,tailwind:b.tailwind[i],result:result?(result==='draw'?'Draw.':result===s?'Victory!':'Defeat.'):null,
      need:b.need[i],you:{active:s.active,team:s.team},
      foe:{name:o.name,left:left(o),c:pub(f)}});
  });
}
function start(x,y){
  x.opp=y;y.opp=x;x.again=y.again=false;
  const p=[x,y].map(ws=>({ws,name:ws.name,team:ws.team.map(make),active:0}));
  p.forEach(s=>s.team.forEach(c=>Object.defineProperty(c,'team',{value:s.team})));
  const b={p,turn:1,need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0]};
  const logs=[],log=m=>logs.push(m);
  p.forEach((s,i)=>{s.ws.b=b;s.ws.i=i;});
  enter(p[0],0,null,log);enter(p[1],0,p[0],log);
  state(b,logs);
}
function finish(b,logs,winner,skip){b.over=true;state(b,logs,winner,skip);b.p.forEach(s=>s.ws.b=null);}
function choose(ws,c){
  const b=ws.b;if(!b||b.over)return;
  const i=ws.i,s=b.p[i],a=s.team[s.active];
  if(!b.need[i]||!c||!Number.isInteger(c.i))return;
  if(c.kind==='switch'){if(a.hp>0&&a.trap>0)return;if(!s.team[c.i]||c.i===s.active||s.team[c.i].hp<=0)return;}
  else{
    if(b.forced||c.kind!=='move')return;
    if(a.pp.every(n=>n<=0))c.i=-1;else if(!(a.pp[c.i]>0))return;
  }
  b.choice[i]={kind:c.kind,i:c.i};b.need[i]=false;
  if(b.need.some(Boolean))return send(ws,{t:'wait'});
  resolve(b);
}
const prio=fx=>fx==='shield'?4:+(/^pr(-?\d)/.exec(fx)||[0,0])[1];
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function broadcastHP(b){b.p.forEach((s,i)=>{const o=b.p[1-i];send(s.ws,{t:'anim',you:s.team[s.active],foe:{name:o.name,left:left(o),c:pub(o.team[o.active])}});});}
async function resolve(b){
  clearTimeout(b.timer);
  const logs=[],log=m=>logs.push(m),[x,y]=b.p;
  if(b.forced){b.p.forEach((s,i)=>{if(b.choice[i])enter(s,b.choice[i].i,b.p[1-i],log);});}
  else{
    log(`Turn ${b.turn}`);
    const acts=b.p.map((s,i)=>{const c=b.choice[i],a=s.team[s.active];
      return {s,i,c,a,pr:c.kind==='switch'?6:prio(c.i>=0?moves[a.moves[c.i]].fx:''),spe:stat(a,'spe'),r:Math.random()};});
    b.p.forEach(s=>s.team.forEach(c=>c.acted=false));
    acts.sort((p,q)=>q.pr-p.pr||(b.trickRoom>0?p.spe-q.spe:q.spe-p.spe)||p.r-q.r);
    for(const t of acts){
      const foe=b.p[1-t.i];
      if(t.c.kind==='switch')enter(t.s,t.c.i,foe,log);
      else if(t.a.hp>0&&t.s.team[t.s.active]===t.a)attack(t.a,foe.team[foe.active],t.c.i,log,b,t.i);
      t.a.acted=true;exits(b,log);broadcastHP(b);await pause(1100);
      if(b.over)return;
    }
    b.p.forEach(s=>endTurn(s.team[s.active],log));
    // Countdown is checked after both actions; switching clears the mark before this point.
    const marked=b.p.map((s,i)=>({s,i,c:s.team[s.active]})).filter(x=>x.c.hp>0&&x.c.perish>0)
      .sort((a,z)=>b.trickRoom>0?stat(a.c,'spe')-stat(z.c,'spe'):stat(z.c,'spe')-stat(a.c,'spe'));
    for(const x of marked){x.c.perish--;log(`${x.c.name}: Death Mark countdown ${x.c.perish}.`);if(x.c.perish===0){log(`${x.c.name} is claimed by the Death Mark mark!`);hurt(x.c,x.c.hp,log);}}
    if(b.arena&&--b.arena.turns<=0){log(`${b.arena.kind} Arena fades.`);b.arena=null;}
    if(b.trickRoom>0&&--b.trickRoom===0)log('Time Cage fades.');
    b.p.forEach((s,i)=>{if(b.tailwind[i]>0&&--b.tailwind[i]===0){s.team.forEach(c=>c.tailwind=0);log(`${s.name}'s Sky Current fades.`);}});
    exits(b,log);
  }
  b.choice=[null,null];
  const alive=b.p.map(s=>s.team.some(c=>c.hp>0));
  if(!alive[0]||!alive[1])return finish(b,logs,alive[0]?x:alive[1]?y:'draw');
  const dead=b.p.map(s=>s.team[s.active].hp<=0);
  b.forced=dead.some(Boolean);
  if(!b.forced||!b.counted){b.turn+=b.counted?0:1;}
  if(b.forced){b.need=dead;b.counted=true;}
  else{b.counted=false;b.need=[true,true];}
  if(b.turn>MAXT)return finish(b,logs,'draw');
  state(b,logs);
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
  const rs=[];for(const[code,h]of rooms)if(h.pub&&h.readyState===1)rs.push({code,name:h.name});
  let online=0;for(const p of sessions.values())if(p.readyState===1)online++;
  return {t:'lobby',online,searching:waiting&&waiting.readyState===1?1:0,rooms:rs.slice(0,20)};
}
function pushLobby(){
  if(lobT)return;
  lobT=setTimeout(()=>{lobT=null;const d=JSON.stringify(lobbyData());for(const p of sessions.values())if(p.readyState===1&&!p.b)p.send(d);},250);
}

function rematch(p){
  const o=p.opp;if(!o||p.b)return;
  if(o.name==='Bot'&&!o.token){const n=bot();n.team=o.team;return start(p,n);}
  if(o.opp!==p||o.b||o.readyState!==1)return send(p,{t:'info',msg:'Your opponent is no longer available.'});
  p.again=true;
  if(o.again)return start(o,p);
  send(p,{t:'info',msg:'Waiting for your opponent to accept the rematch...'});send(o,{t:'info',msg:'Your opponent wants a rematch. Click "Rematch".'});
}
function leave(ws){
  const o=ws.opp;ws.opp=null;
  if(o&&o.opp===ws&&!ws.b&&o.token)send(o,{t:'info',msg:'Your opponent left.'});
  if(waiting===ws)waiting=null;
  if(ws.code){rooms.delete(ws.code);ws.code=null;}
  const b=ws.b;
  // the player who leaves gets no further battle screen; only the opponent is told they won
  if(b&&!b.over)finish(b,['Your opponent left the match.'],b.p[1-ws.i],ws);
  pushLobby();
}

const ASSETS={'/icon-192.png':['icon-192.png','image/png'],'/icon-512.png':['icon-512.png','image/png'],'/favicon.png':['favicon.png','image/png'],'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json']};
const server=http.createServer((req,res)=>{
  if(req.url==='/health'||req.url==='/healthz'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end();}
  const asset=ASSETS[req.url.split('?')[0]];
  if(asset){res.writeHead(200,{'Content-Type':asset[1],'Cache-Control':'public, max-age=86400'});if(req.method==='HEAD')return res.end();return fs.createReadStream(path.join(__dirname,asset[0])).on('error',()=>res.end()).pipe(res);}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
  if(req.method==='HEAD')return res.end();
  fs.createReadStream(path.join(__dirname,'index.html')).on('error',()=>res.end('index.html is missing')).pipe(res);
});
const wss=new WebSocketServer({server,maxPayload:4096});
wss.on('connection',sock=>{
  let ws=player(sock);sessions.set(ws.token,ws);
  let cnt=0,win=Date.now();
  send(ws,{t:'data',images:images.urls,chars,moves,info:INFO,chart:CHART,token:ws.token});
  pushLobby();
  sock.on('message',raw=>{
    const now=Date.now();if(now-win>10000){win=now;cnt=0;}if(++cnt>80)return sock.terminate();
    try{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(!m||typeof m!=='object')return;
    if(m.t==='resume'){
      const old=sessions.get(m.token);
      if(!old||old===ws)return send(ws,{t:'gone'});
      sessions.delete(ws.token);clearTimeout(old.gone);if(old.sock)old.sock.terminate();old.sock=sock;ws=old;
      send(ws,{t:'resumed',token:ws.token});
      if(ws.last&&(ws.b||ws.opp)){sock.send(ws.last);if(ws.b&&!ws.b.need[ws.i])send(ws,{t:'wait'});
        if(ws.b)send(ws.opp,{t:'info',msg:'Your opponent is back.'});}
      pushLobby();
      return;
    }
    if(m.t==='rematch')return rematch(ws);
    if(m.t==='choice')return choose(ws,m);
    if(m.t==='leave'){leave(ws);send(ws,{t:'status',mode:'idle'});return;}
    if(!['search','create','join','bot'].includes(m.t)||ws.b)return;
    const err=validate(m.team);if(err)return send(ws,{t:'error',msg:err});
    let host=null;
    if(m.t==='join'){
      const code=cleanCode(m.code);host=rooms.get(code);
      if(host===ws)return send(ws,{t:'error',msg:'That is your own room - share the code with a friend.'});
      if(!host||host.readyState!==1)return send(ws,{t:'error',msg:'Room not found. Check the code - the room may have been closed.'});
    }
    if(m.t==='create'&&rooms.size>=MAX_ROOMS&&!ws.code)return send(ws,{t:'error',msg:'Too many open rooms right now. Try again in a minute.'});
    leave(ws);ws.team=m.team.map(String);ws.name=cleanName(m.name);
    if(m.t==='bot')start(ws,bot());
    else if(m.t==='search'){
      if(waiting&&waiting!==ws&&waiting.readyState===1){const o=waiting;waiting=null;pushLobby();return start(o,ws);}
      waiting=ws;send(ws,{t:'status',mode:'searching'});pushLobby();
    }else if(m.t==='create'){
      const code=newCode();ws.pub=!!m.pub;ws.roomAt=Date.now();
      rooms.set(code,ws);ws.code=code;send(ws,{t:'status',mode:'room',code,pub:ws.pub});pushLobby();
    }else{
      rooms.delete(host.code);host.code=null;pushLobby();start(host,ws);
    }
    }catch(e){console.error('message error:',e);}
  });
  sock.on('close',()=>{
    if(ws.sock!==sock)return;ws.sock=null;const p=ws;
    if(!p.b&&(p===waiting||p.code))leave(p);
    else if(p.b)send(p.opp,{t:'info',msg:'Your opponent lost connection. They have 60 s to return.'});
    p.gone=setTimeout(()=>{leave(p);sessions.delete(p.token);pushLobby();},60000);
    pushLobby();
  });
  sock.on('error',()=>{});
});
setInterval(()=>wss.clients.forEach(w=>w.ping()),30000);
// rooms nobody joined are closed after 15 minutes
setInterval(()=>{const now=Date.now();for(const h of[...rooms.values()])if(now-h.roomAt>ROOM_TTL){leave(h);send(h,{t:'status',mode:'idle'});send(h,{t:'info',msg:'Your room expired after 15 minutes. Create a new one.'});}},30000);
process.on('uncaughtException',e=>console.error('uncaught:',e));
process.on('unhandledRejection',e=>console.error('unhandled:',e));
server.listen(process.env.PORT||3000);
images.fill(chars,()=>wss.clients.forEach(w=>send(w,{t:'images',images:images.urls})));
