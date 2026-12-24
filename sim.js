// Win-rate simulator. Uses the REAL battle engine (engine.js), no network, no delays.
//   node sim.js                 -> 1v1 round robin + random 5v5 teams, prints a report
//   node sim.js 1v1 6           -> only 1v1, 6 games per ordered pair
//   node sim.js teams 20000     -> only teams, 20000 random matches
// AI is the same simple "best damage" logic as the in-game bot (no switching), so read the numbers
// as relative balance (who is over/under tuned), not as absolute player win rates.
const E=require('./engine'),{chars,moves}=require('./data');
const IDS=Object.keys(chars);
const pick=(a,n)=>a.slice().sort(()=>Math.random()-0.5).slice(0,n);

function build(ids,name){
  const side={name,team:ids.map(E.make),active:0};
  side.team.forEach(c=>Object.defineProperty(c,'team',{value:side.team}));
  return side;
}
function choose(s,foe,wantSwitch){
  const a=s.team[s.active],d=foe.team[foe.active];
  if(a.hp<=0||wantSwitch)return {kind:'switch',i:s.team.findIndex((c,i)=>c.hp>0&&i!==s.active)};
  const ok=new Set(E.usable(a));   // no PP / Frostbite-blocked status moves are not offered
  if(!ok.size)return {kind:'move',i:-1};
  const score=n=>{const v=moves[n];if(v.cat==='S'&&d.ability==='Anti-Magic')return 0;if(v.fx==='sand')return foe.sand?0:60;return v.cat==='X'?30+E.rnd(30):(v.power||90)*E.eff(v.type,d)*(a.types.includes(v.type)?1.5:1)*(0.8+E.rnd(0.4));};
  const best=a.moves.map((n,i)=>({i,v:ok.has(i)?score(n):-1})).sort((p,q)=>q.v-p.v)[0];
  return {kind:'move',i:best.i};
}
async function battle(idsA,idsB){
  const p=[build(idsA,'A'),build(idsB,'B')];
  const b={p,turn:1,afk:[0,0],need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0]};
  const log=()=>{};
  E.begin(b,log);
  let guard=0;
  while(guard++<400){
    b.choice=b.p.map((s,i)=>b.need[i]?choose(s,b.p[1-i]):null);
    const r=await E.step(b);
    if(r.winner){
      const tl=r.logs.some(l=>l.startsWith('Turn limit'));
      return {w:r.winner==='draw'?-1:b.p.indexOf(r.winner),turns:b.turn,tiebreak:tl};
    }
  }
  return {w:-1,turns:b.turn,tiebreak:false};
}
const stat=()=>({g:0,w:0});
async function oneVone(games){
  const S={},turns=[];
  for(const id of IDS)S[id]=stat();
  for(const a of IDS)for(const b of IDS){if(a===b)continue;
    for(let k=0;k<games;k++){
      const r=await battle([a],[b]);turns.push(r.turns);
      S[a].g++;S[b].g++;if(r.w===0)S[a].w++;else if(r.w===1)S[b].w++;
    }}
  return {S,avgTurns:turns.reduce((x,y)=>x+y,0)/turns.length};
}
async function teams(n){
  const S={},turns=[];let draws=0,tb=0;
  for(const id of IDS)S[id]=stat();
  for(let k=0;k<n;k++){
    const A=pick(IDS,5),B=pick(IDS.filter(x=>!A.includes(x)),5);
    const r=await battle(A,B);turns.push(r.turns);if(r.w<0)draws++;if(r.tiebreak)tb++;
    A.forEach(x=>{S[x].g++;if(r.w===0)S[x].w++;});B.forEach(x=>{S[x].g++;if(r.w===1)S[x].w++;});
  }
  return {S,avgTurns:turns.reduce((x,y)=>x+y,0)/turns.length,draws:draws/n,tb:tb/n};
}
function report(title,R){
  const rows=Object.entries(R.S).filter(([,s])=>s.g).map(([id,s])=>({id,wr:s.w/s.g*100,g:s.g})).sort((a,b)=>b.wr-a.wr);
  console.log(`\n== ${title} ==  avg turns: ${R.avgTurns.toFixed(1)}`+(R.draws!==undefined?`  draws: ${(R.draws*100).toFixed(1)}%  decided by turn limit: ${(R.tb*100).toFixed(1)}%`:''));
  const f=r=>`${chars[r.id].name} ${r.wr.toFixed(0)}%`;
  console.log('TOP 12   :',rows.slice(0,12).map(f).join(' | '));
  console.log('BOTTOM 12:',rows.slice(-12).map(f).join(' | '));
  const mean=rows.reduce((s,r)=>s+r.wr,0)/rows.length,sd=Math.sqrt(rows.reduce((s,r)=>s+(r.wr-mean)**2,0)/rows.length);
  console.log(`spread: mean ${mean.toFixed(1)}% sd ${sd.toFixed(1)}  (>65%: ${rows.filter(r=>r.wr>65).length}, <35%: ${rows.filter(r=>r.wr<35).length})`);
  return rows;
}
(async()=>{
  const mode=process.argv[2]||'all',n=+process.argv[3]||0;
  const out={};
  if(mode==='all'||mode==='1v1'){const R=await oneVone(n||4);out.oneVone=report('1v1 round robin',R);}
  if(mode==='all'||mode==='teams'){const R=await teams(n||20000);out.teams=report('random 5v5 teams',R);}
  require('fs').writeFileSync('sim-report.json',JSON.stringify(out,null,1));
})();
