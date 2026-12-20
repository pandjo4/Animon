// `npm run test:flinch`: the fake-out style moves (Utsusemi, Vanishing Drive), the "moves first" moves (Pocket Time Strike, Shadow Stitch)
// and the two new characters (Yoruichi Shihouin, Tetsuya Kuroko), all through the real engine (E.step) and the real data.
const {E,chars,moves,mk,duel,withRandomAsync,runner}=require('./testkit');
const t=runner('Flinch test');
const play=async(b,c0,c1,rand=0)=>{b.choice=[c0,c1];return withRandomAsync(rand,()=>E.step(b));};
const mv=i=>({kind:'move',i});
const side=(name,team)=>{const s={name,team,active:0};team.forEach(c=>Object.defineProperty(c,'team',{value:team,configurable:true}));return s;};
const battle=(A,B,extra={})=>{const b={p:[side('A',A),side('B',B)],turn:1,afk:[0,0],need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0],...extra};E.begin(b,()=>{});return b;};
const uses=(r,who,name)=>r.logs.includes(`${who} uses ${name}.`);

// ---- the data ----
{
  const u=moves['Utsusemi'],v=moves['Vanishing Drive'];
  t.ok(u&&u.cat==='P'&&u.power===50&&u.fx==='fakeout','Utsusemi: physical, power 50, fake-out effect');
  t.ok(v&&v.cat==='S'&&v.power===50&&v.fx==='fakeout','Vanishing Drive: special, power 50, fake-out effect');
  t.eq(E.prio('fakeout'),1,'fakeout has priority +1');
  t.eq(u.pp,3,'Utsusemi has only 3 PP');t.eq(v.pp,3,'Vanishing Drive has only 3 PP');
  t.eq(Object.values(moves).filter(m=>m.fx==='fakeout'&&m.pp!==3).length,0,'every fake-out move has 3 PP');
  t.ok(chars.yoruichi.moves.includes('Utsusemi')&&!chars.kuroko.moves.includes('Utsusemi'),'Yoruichi has Utsusemi, Kuroko does not');
  t.ok(chars.kuroko.moves.includes('Vanishing Drive')&&!chars.yoruichi.moves.includes('Vanishing Drive'),'Kuroko has Vanishing Drive, Yoruichi does not');
  t.eq(chars.hit.stats[5],90,'Hit: SPE 90 (was 105)');
  t.eq(chars.hit.stats.slice(0,5),[85,110,90,95,90],'Hit: the other stats are unchanged');
  const p=moves['Pocket Time Strike'];t.ok(p.power===50&&p.fx==='first100'&&p.cat==='P'&&p.type==='Time','Pocket Time Strike: power 50, 100 if it moves first, no priority');
  t.ok(chars.hit.moves.includes('Pocket Time Strike'),'Hit still has Pocket Time Strike');
  const s=moves['Shadow Stitch'];t.ok(s.power===70&&s.fx==='first150'&&s.cat==='P'&&s.type==='Shadow','Shadow Stitch: power 70, 150 if it moves first');
  t.ok(chars.shikamaru.moves.includes('Shadow Stitch'),'Shikamaru still has Shadow Stitch');
  t.eq(Object.values(chars).filter(c=>c.moves.includes('Pocket Time Strike')).length,1,'Pocket Time Strike belongs to Hit only');
  t.eq(Object.values(chars).filter(c=>c.moves.includes('Shadow Stitch')).length,1,'Shadow Stitch belongs to Shikamaru only');
  t.ok(chars.yoruichi.tags.includes('Bleach')&&chars.kuroko.tags.some(x=>/Kuroko/.test(x)),'the new characters have hidden anime tags');
  t.eq(chars.yoruichi.abilities.length,3,'Yoruichi has 3 abilities');t.eq(chars.kuroko.abilities.length,3,'Kuroko has 3 abilities');
}

(async()=>{
  const small=(name,spe,mn,extra={})=>mk({name,stats:[300,100,100,100,100,spe],moveNames:mn,...extra});

  // 1. the faster foe loses its move; no PP spent; no damage
  {const a=small('Att',10,['Utsusemi','Bored Jab']),d=small('Def',200,['Bored Jab']);const b=battle([a],[d]);
    const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Att','Utsusemi')&&!uses(r,'Def','Bored Jab'),'Utsusemi: goes first and the faster foe loses its move');
    t.ok(r.logs.some(l=>/Def flinched and couldn't move/.test(l)),'the log says it flinched');t.eq(d.pp[0],moves['Bored Jab'].pp,'no PP spent by the flinched move');t.eq(a.hp,a.max,'no damage to the user');
    // 2. flinch lasts one turn only
    const r2=await play(b,mv(1),mv(0));
    t.ok(uses(r2,'Def','Bored Jab')&&a.hp<a.max,'the next turn the foe moves normally');}

  // 3. Vanishing Drive (special) does the same
  {const a=small('Att',10,['Vanishing Drive']),d=small('Def',200,['Bored Jab']);const b=battle([a],[d]);const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Att','Vanishing Drive')&&!uses(r,'Def','Bored Jab'),'Vanishing Drive: the foe flinches too');}

  // 4. a foe with higher priority moves first and is not flinched
  {const a=small('Att',200,['Utsusemi']),d=small('Def',10,['Time Skip']);const b=battle([a],[d]);const r=await play(b,mv(0),mv(0));
    const i1=r.logs.indexOf('Def uses Time Skip.'),i2=r.logs.indexOf('Att uses Utsusemi.');
    t.ok(i1>=0&&i2>i1,'a priority +2 move goes before Utsusemi and is not flinched');t.ok(!r.logs.some(l=>/flinched/.test(l)),'nothing flinches when the foe already moved');}

  // 5. Shield blocks it: no damage, no flinch
  {const a=small('Att',10,['Utsusemi']),d=small('Def',200,['Perfect Barrier']);const b=battle([a],[d]);const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Def','Perfect Barrier')&&r.logs.some(l=>/blocks the attack/.test(l))&&!d.flinch&&!r.logs.some(l=>/flinched/.test(l)),'a Shield blocks Utsusemi: no damage, no flinch');}

  // 6. a foe that switches is not flinched (the switch came first); its replacement moves normally next turn
  {const a=small('Att',10,['Utsusemi','Bored Jab']),d=small('Def',200,['Bored Jab']),d2=small('Def2',50,['Bored Jab']);const b=battle([a],[d,d2]);
    const r=await play(b,mv(0),{kind:'switch',i:1});
    t.ok(r.logs.some(l=>/sends out Def2/.test(l))&&!r.logs.some(l=>/flinched/.test(l)),'a foe that switches out is not flinched');
    t.ok(!d2.flinch,'the replacement carries no flinch into the next turn');
    const r2=await play(b,mv(1),mv(0));t.ok(uses(r2,'Def2','Bored Jab'),'the replacement can move on the next turn');}

  // 7. Unbroken Soul is immune
  {const a=small('Att',10,['Utsusemi']),d=small('Def',200,['Bored Jab'],{ability:'Unbroken Soul'});const b=battle([a],[d]);const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Def','Bored Jab'),'Unbroken Soul: the foe still moves');t.ok(r.logs.some(l=>/Unbroken Soul keeps it from flinching/.test(l)),'Unbroken Soul: the log says why');}

  // 8. both use a fake-out: only the faster one flinches the other
  {const a=small('Fast',200,['Utsusemi']),d=small('Slow',10,['Vanishing Drive']);const b=battle([a],[d]);const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Fast','Utsusemi')&&!uses(r,'Slow','Vanishing Drive'),'two fake-outs: the faster one goes first and the other flinches');}

  // 9. a fake-out in Time Cage: priority still comes before the slow-first order
  {const a=small('Att',200,['Utsusemi']),d=small('Def',10,['Bored Jab']);const b=battle([a],[d],{trickRoom:5});const r=await play(b,mv(0),mv(0));
    t.ok(uses(r,'Att','Utsusemi')&&!uses(r,'Def','Bored Jab'),'Time Cage: priority +1 still moves first, the slow foe flinches');}

  // 10. a flinch stays with the turn: a character that faints / is replaced never keeps it
  {const a=small('Att',10,['Utsusemi']),d=small('Def',200,['Bored Jab']);d.hp=1;const d2=small('Def2',50,['Bored Jab']);const b=battle([a],[d,d2]);const r=await play(b,mv(0),mv(0));
    t.ok(!uses(r,'Def','Bored Jab')&&d.hp===0&&!d.flinch,'a foe knocked out by the move has no flinch mark');}

  // 11. Pocket Time Strike (Hit) and Shadow Stitch (Shikamaru): power depends on who moves first (real characters, same random rolls)
  const real=async(idA,moveName,idD,speA,speD,room)=>{
    const a=E.make(idA+':'+chars[idA].abilities[1]);a.moves=[moveName];a.pp=[moves[moveName].pp];a.crit=0;a.stats=[...a.stats];a.stats[5]=speA;a.ability='None';
    const d=E.make(idD+':'+chars[idD].abilities[1]);d.moves=['Bored Jab'];d.pp=[moves['Bored Jab'].pp];d.crit=0;d.stats=[...d.stats];d.stats[5]=speD;d.ability='None';d.hp=d.max=2000;
    const b=battle([a],[d],{trickRoom:room?5:0});const h=d.hp;const r=await play(b,mv(0),mv(0));return {dmg:h-d.hp,r};};
  {const fast=await real('hit','Pocket Time Strike','korosensei',200,1,false),slow=await real('hit','Pocket Time Strike','korosensei',1,200,false),room=await real('hit','Pocket Time Strike','korosensei',1,200,true);
    t.ok(fast.dmg>slow.dmg*1.5,`Pocket Time Strike: moving first deals much more (${fast.dmg} vs ${slow.dmg})`);
    t.eq(room.dmg,fast.dmg,'Pocket Time Strike: in Time Cage a slow Hit moves first and deals the big hit');}
  {const fast=await real('shikamaru','Shadow Stitch','korosensei',200,1,false),slow=await real('shikamaru','Shadow Stitch','korosensei',1,200,false),room=await real('shikamaru','Shadow Stitch','korosensei',1,200,true);
    t.ok(fast.dmg>slow.dmg*1.5,`Shadow Stitch: moving first deals much more (${fast.dmg} vs ${slow.dmg})`);
    t.eq(room.dmg,fast.dmg,'Shadow Stitch: in Time Cage a slow Shikamaru moves first and deals the big hit');}

  // 12. the new characters in a real round: Yoruichi flinches Killua (faster ability off), Kuroko flinches Levi
  {const y=E.make('yoruichi:'+chars.yoruichi.abilities[0]),k=E.make('killua:'+chars.killua.abilities[0]);y.moves=['Utsusemi'];y.pp=[3];k.moves=['Narukami Bolt'];k.pp=[moves['Narukami Bolt'].pp];
    const b=battle([y],[k]);const r=await play(b,mv(0),mv(0));t.ok(uses(r,'Yoruichi Shihouin','Utsusemi')&&!uses(r,'Killua Zoldyck','Narukami Bolt'),'Yoruichi Shihouin: Utsusemi flinches Killua');}
  {const k=E.make('kuroko:'+chars.kuroko.abilities[0]),l=E.make('levi:'+chars.levi.abilities[0]);k.moves=['Vanishing Drive'];k.pp=[3];l.moves=['Titan Nape Cut'];l.pp=[moves['Titan Nape Cut'].pp];
    const b=battle([k],[l]);const r=await play(b,mv(0),mv(0));t.ok(uses(r,'Tetsuya Kuroko','Vanishing Drive')&&!uses(r,'Levi','Titan Nape Cut'),'Tetsuya Kuroko: Vanishing Drive flinches Levi');}

  t.done();
})();
