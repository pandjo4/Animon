// `npm run test:status`: the status rules (Burn, Seal, Bleed, Frostbite) and the Statuses sheet that describes them.
const {E,withRandomAsync,mk,duel,useOnce,runner}=require('./testkit');
const Info=require('./info');
const t=runner('Status test');
const P='Bored Jab',S='Kamehameha',X='Sweet Break';   // a physical, a special and a status move
const fresh=(status,moveNames=[P,S,X,'Gear Second'])=>{
  const a=mk({name:'Att',moveNames,types:['Fire']}),d=mk({name:'Def',stats:[400,100,100,100,100,100]});
  if(status)E.inflict(a,status,()=>{});
  return {a,d};
};
const loss=(c,f)=>{const h=c.hp;f();return h-c.hp;};
const max16=c=>Math.floor(c.max/16);

// ---- Burn: 1/16 per turn, ATK -25% ----
{
  t.eq(E.BURN_ATK,0.75,'BURN_ATK is 0.75 (ATK -25%)');t.eq(E.DOT,16,'damage over time is 1/16');
  const {a}=fresh('brn');t.eq(loss(a,()=>E.endTurn(a,()=>{})),max16(a),'Burn: 1/16 max HP at the end of the turn');
  for(const [name,cat,cost] of [[P,'physical',true],[S,'special',false],[X,'status',false]]){
    const {a,d}=fresh('brn');const i=a.moves.indexOf(name);
    t.eq(loss(a,()=>useOnce(a,d,{i})),0,`Burn: a ${cat} move costs nothing`);
  }
  const {a:b0}=fresh(null),{a:b1}=fresh('brn');
  t.eq(E.stat(b1,'atk')/E.stat(b0,'atk'),0.75,'Burn: ATK x0.75');t.eq(E.stat(b1,'spa'),E.stat(b0,'spa'),'Burn: SPA unchanged');
  t.ok(!E.inflict(mk({ability:'Holy Vessel'}),'brn',()=>{}),'Holy Vessel is immune to Burn');
}
// ---- Seal: 1/16 per turn, SPA -25% ----
{
  t.eq(E.SEAL_SPA,0.75,'SEAL_SPA is 0.75');
  const {a}=fresh('seal');t.eq(loss(a,()=>E.endTurn(a,()=>{})),max16(a),'Seal: 1/16 max HP at the end of the turn');
  for(const [name,cat,cost] of [[S,'special attack',true],[P,'physical',false],[X,'status',false]]){
    const {a,d}=fresh('seal');const i=a.moves.indexOf(name);
    t.eq(loss(a,()=>useOnce(a,d,{i})),0,`Seal: a ${cat} move costs nothing`);
  }
  const {a:s0}=fresh(null),{a:s1}=fresh('seal');
  t.eq(E.stat(s1,'spa')/E.stat(s0,'spa'),0.75,'Seal: SPA x0.75');t.eq(E.stat(s1,'atk'),E.stat(s0,'atk'),'Seal: ATK unchanged');
}
// ---- Bleed: 1/16 per turn ----
{
  const {a}=fresh('bld');t.eq(loss(a,()=>E.endTurn(a,()=>{})),max16(a),'Bleed: 1/16 at the end of the turn');
  const {a:b,d}=fresh('bld');t.eq(loss(b,()=>useOnce(b,d,{i:0})),0,'Bleed: physical move costs nothing');
  const {a:c,d:e}=fresh('bld');t.eq(loss(c,()=>useOnce(c,e,{i:1})),0,'Bleed: special attack move costs nothing');
  const {a:f,d:g}=fresh('bld');t.eq(loss(f,()=>useOnce(f,g,{i:f.moves.indexOf(X)})),0,'Bleed: status move is free');
}
// ---- Frostbite: status moves cannot be used, 2 turns ----
{
  const {a,d}=fresh('chl');
  t.ok(E.blocked(a,a.moves.indexOf(X))&&E.blocked(a,3),'Frostbite blocks status moves');
  t.ok(!E.blocked(a,0)&&!E.blocked(a,1),'Frostbite does not block physical or special attacks');
  t.ok(!E.blocked(a,-1),'Last Stand is never blocked');t.ok(!E.blocked(fresh(null).a,2),'no Frostbite, nothing is blocked');
  t.eq(E.usable(a),[0,1],'usable() lists only the attacks');
  // a blocked move does nothing and costs no PP
  d.hp=1;const pp=a.pp[2],log=useOnce(a,d,{i:2});
  t.eq(d.hp,1,'a blocked move changes nothing');t.eq(a.pp[2],pp,'a blocked move costs no PP');t.ok(log.some(l=>/frostbitten/.test(l)),'the log says why it failed');
  // a status move on yourself is blocked too
  const {a:h0,d:h1}=fresh('chl');h0.hp=1;useOnce(h0,h1,{i:2});t.eq(h0.hp,1,'a blocked healing move does not heal');
  // attacks still work
  const {a:a2,d:d2}=fresh('chl');const h=d2.hp;useOnce(a2,d2,{i:0});t.ok(d2.hp<h,'a physical attack works while frostbitten');
  const h2=d2.hp;useOnce(a2,d2,{i:1});t.ok(d2.hp<h2,'a special attack works while frostbitten');
  // wears off after 2 turns
  const {a:a3}=fresh('chl');t.eq(a3.status,'chl','frostbite set');E.endTurn(a3,()=>{});t.eq(a3.status,'chl','still frostbitten after 1 turn');E.endTurn(a3,()=>{});t.eq(a3.status,null,'gone after 2 turns');
  // only status moves: fallback is Last Stand
  const {a:a4}=fresh('chl',['Sweet Break','Gear Second','Wild Sense','Armament Stance']);
  t.eq(E.usable(a4),[],'all moves blocked: nothing usable');t.eq(E.fallback(a4),-1,'fallback is Last Stand');
  t.eq(E.fallback(fresh('chl').a),0,'fallback picks the first attack');
  const {a:a5}=fresh(null);a5.pp=[0,0,0,0];t.eq(E.fallback(a5),-1,'no PP at all: Last Stand');
  t.ok(!E.inflict(mk({ability:'Snow Reindeer'}),'chl',()=>{}),'Snow Reindeer is immune to Frostbite');
}
// ---- a whole round, and the Statuses sheet ----
(async()=>{
  const a=mk({name:'Att',moveNames:['Sweet Break','Gear Second','Wild Sense','Armament Stance']}),d=mk({name:'Def',stats:[400,100,100,100,100,100]});
  E.inflict(a,'chl',()=>{});const b=duel(a,d),h=d.hp;
  const r=await withRandomAsync(0,()=>E.step(b));
  t.ok(r.logs.some(l=>/Last Stand/.test(l))&&d.hp<h,'step(): a frostbitten character with only status moves falls back to Last Stand');
  // the Statuses sheet tells the same numbers the engine uses
  const card=n=>Info.STATUS_CARDS.find(c=>c.n===n);
  t.ok(card('Burn').t.includes('1/16 per turn')&&!/each time/.test(card('Burn').d)&&card('Burn').t.includes(`ATK x${E.BURN_ATK}`),'Statuses sheet: Burn matches the engine');
  t.ok(card('Seal').t.includes('1/16 per turn')&&!/each time/.test(card('Seal').d)&&card('Seal').t.includes(`SPA x${E.SEAL_SPA}`),'Statuses sheet: Seal matches the engine');
  t.ok(/Status \(non-damaging\) moves cannot be used/.test(card('Frostbite').d)&&card('Frostbite').t.includes('2 turns'),'Statuses sheet: Frostbite matches the engine');
  t.ok(card('Bleed').t.includes('1/16 per turn')&&!/each time/.test(card('Bleed').d),'Statuses sheet: Bleed matches the engine');
  // Nakama Bond: one heal is shared once, it does not bounce between several Nakama Bond characters
  const team=['A','B','C'].map(n=>mk({name:n,ability:'Nakama Bond'}));
  team.forEach(c=>{Object.defineProperty(c,'team',{value:team});c.hp=10;});
  const hl=[];E.heal(team[0],100,x=>hl.push(x));
  t.eq(hl.filter(l=>/restores/.test(l)).length,2,'Nakama Bond: the heal and exactly one shared heal');
  t.done();
})();
