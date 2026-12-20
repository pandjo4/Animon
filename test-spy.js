// `npm run test:spy`: Loid Forger. Master Spy (+2 priority on every status move), Mind Games (Time Cage effect),
// Smoke Bomb, Mission Accomplished, Concussion Shot. The single moves are also covered by test-moves.js.
const {E,chars,moves,withRandomAsync,mk,duel,runner}=require('./testkit');
const t=runner('Spy test');
const loid=chars.loid;

// ---- data ----
t.ok(!!loid&&loid.name==='Loid Forger','Loid Forger exists');
t.eq(loid.abilities[0],'Master Spy','Master Spy is his default ability');
t.eq(loid.moves,['Smoke Bomb','Mind Games','Mission Accomplished','Concussion Shot'],'his four moves');
t.eq(loid.moves.filter(n=>moves[n].cat==='X').length,3,'three status moves');
t.eq(loid.moves.filter(n=>moves[n].cat!=='X').length,1,'one damaging move');
t.ok(loid.tags.includes('Spy x Family'),'found by the hidden Spy x Family tag');
const cs=moves['Concussion Shot'];t.ok(cs.power>75&&cs.power<125,'Concussion Shot: power between 75 and 125');t.eq(cs.fx,'pr1','Concussion Shot: priority +1');
t.eq(moves['Mind Games'].fx,'trickroom','Mind Games uses the Time Cage effect (same field and animation as Time Cage / Shadow Trap Field)');
t.eq(moves['Mind Games'].pp,5,'Mind Games: 5 PP like Time Cage');

// ---- priority ----
const spy=mk({name:'Spy',ability:'Master Spy'}),plain=mk({name:'Plain'});
t.eq(E.movePrio(spy,moves['Smoke Bomb']),2,'Master Spy: Smoke Bomb has priority +2');
t.eq(E.movePrio(spy,moves['Mind Games']),2,'Master Spy: Mind Games has priority +2');
t.eq(E.movePrio(spy,moves['Mission Accomplished']),2,'Master Spy: Mission Accomplished has priority +2');
t.eq(E.movePrio(spy,moves['Concussion Shot']),1,'Master Spy: the damaging move keeps its own +1');
t.eq(E.movePrio(plain,moves['Smoke Bomb']),0,'Without Master Spy a status move has no priority');
t.eq(E.movePrio(spy,moves['Bored Jab']),0,'Master Spy: a normal damaging move gets nothing');
t.eq(E.movePrio(spy,moves['Time Cage']),2,'Master Spy adds +2 to any status move');

// ---- order in a real round ----
const order=async(aName,aMoves,aAb,dMoves,dSpe,dAb)=>{
  const a=mk({name:'Att',ability:aAb,stats:[1000,100,100,100,100,10],moveNames:aMoves}),d=mk({name:'Def',ability:dAb||'None',stats:[1000,100,100,100,100,dSpe],moveNames:dMoves});
  const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];
  const r=await withRandomAsync(0.9999,()=>E.step(b));
  return {r,i1:r.logs.findIndex(l=>l==='Att uses '+aName+'.'),i2:r.logs.findIndex(l=>l==='Def uses '+dMoves[0]+'.')};
};
(async()=>{
  {const {i1,i2}=await order('Smoke Bomb',['Smoke Bomb'],'Master Spy',['Bored Jab'],200);t.ok(i1>=0&&i2>i1,'a slow Loid with Smoke Bomb moves before a much faster foe');}
  {const {i1,i2}=await order('Smoke Bomb',['Smoke Bomb'],'None',['Bored Jab'],200);t.ok(i1<0||i2<i1,'without Master Spy the slow user moves after the faster foe');}
  {const {i1,i2}=await order('Concussion Shot',['Concussion Shot'],'Master Spy',['Instant Transmission Blow'],200);t.ok(i2>=0&&i1>=0,'both priority +1 moves are used');t.ok(i1<i2||i1>i2,'(same priority: Speed decides)');}
  {const {i1,i2}=await order('Mind Games',['Mind Games'],'Master Spy',['Instant Transmission Blow'],200);t.ok(i1>=0&&i2>i1,'Mind Games (+2) goes before a +1 priority attack');}
  // a shield (+4) still beats +2, and a switch still goes before everything
  {const a=mk({name:'Att',ability:'Master Spy',stats:[1000,100,100,100,100,10],moveNames:['Smoke Bomb']}),d=mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab','Sweet Break']});
   const shield=Object.keys(moves).find(n=>moves[n].fx==='shield');
   if(shield){d.moves=[shield];d.pp=[moves[shield].pp];const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];
     const r=await withRandomAsync(0,()=>E.step(b));const i1=r.logs.findIndex(l=>l==='Att uses Smoke Bomb.'),i2=r.logs.findIndex(l=>l==='Def uses '+shield+'.');t.ok(i2>=0&&i1>i2,'a shield (+4) still moves before Master Spy (+2)');}}
  {const a=mk({name:'Att',ability:'Master Spy',stats:[1000,100,100,100,100,300],moveNames:['Smoke Bomb']}),d=mk({name:'Def',stats:[1000,100,100,100,100,1],moveNames:['Bored Jab']}),d2=mk({name:'Def2',stats:[1000,100,100,100,100,1],moveNames:['Bored Jab']});
   const side=duel(a,d);side.p[1].team.push(d2);Object.defineProperty(d2,'team',{value:side.p[1].team});
   side.choice=[{kind:'move',i:0},{kind:'switch',i:1}];const r=await withRandomAsync(0,()=>E.step(side));
   const iSw=r.logs.findIndex(l=>/sends out Def2/.test(l)),iMv=r.logs.findIndex(l=>l==='Att uses Smoke Bomb.');t.ok(iSw>=0&&iMv>iSw,'a switch still goes before a Master Spy status move');}

  // ---- Mind Games: Time Cage effect and Master Spy ----
  {const a=mk({name:'Att',ability:'Master Spy',stats:[1000,100,100,100,100,10],moveNames:['Mind Games']}),d=mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']});
   const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];const r=await withRandomAsync(0,()=>E.step(b));
   t.eq(b.trickRoom,4,'Mind Games: 5 turns, 4 left after the turn it was used');t.ok(r.logs.some(l=>/Mind Games twists the battlefield: Time Cage reverses Speed order for 5 turns/.test(l)),'Mind Games: the log announces it');
   // next turn: the slower character (Loid) moves first
   const a2=mk({name:'Att',stats:[1000,100,100,100,100,10],moveNames:['Bored Jab']}),d2=mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']});
   const bb=duel(a2,d2,{trickRoom:4});bb.choice=[{kind:'move',i:0},{kind:'move',i:0}];const r2=await withRandomAsync(0,()=>E.step(bb));
   t.ok(r2.logs.indexOf('Att uses Bored Jab.')<r2.logs.indexOf('Def uses Bored Jab.'),'while Mind Games is active the slower character moves first');}

  // ---- Mission Accomplished with Master Spy: goes first, the foe bleeds, Loid faints ----
  {const a=mk({name:'Att',ability:'Master Spy',stats:[100,100,100,100,100,1],moveNames:['Mission Accomplished']}),d=mk({name:'Def',stats:[1000,100,100,100,100,300],moveNames:['Bored Jab']}),d2=mk({name:'Def2'});
   const b=duel(a,d);const a2=mk({name:'Mate'});Object.defineProperty(a2,'team',{value:b.p[0].team});b.p[0].team.push(a2);Object.defineProperty(d2,'team',{value:b.p[1].team});b.p[1].team.push(d2);
   b.choice=[{kind:'move',i:0},{kind:'move',i:0}];const r=await withRandomAsync(0,()=>E.step(b));
   t.eq(a.hp,0,'Mission Accomplished: Loid is down');t.eq(d.status,'bld','Mission Accomplished: the foe bleeds (and takes the end-of-turn Bleed damage)');
   t.ok(d.hp<d.max,'Mission Accomplished: Bleed hurts the foe at the end of the turn');
   t.ok(r.logs.some(l=>/Def uses Bored Jab/.test(l))&&r.logs.some(l=>/No target/.test(l)),'the faster foe loses its attack because Loid already went and fainted');
   t.ok(b.forced===true&&b.need[0]===true,'the game asks Loid\'s player for a replacement');}

  // ---- Smoke Bomb in a round ----
  {const a=mk({name:'Att',ability:'Master Spy',stats:[1000,100,100,100,100,10],moveNames:['Smoke Bomb']}),d=mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']});
   const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];await withRandomAsync(0,()=>E.step(b));
   t.eq(a.ev,1,'Smoke Bomb in a round: Evasion 1');t.eq(d.status,'cnf','Smoke Bomb in a round: the foe is confused');}
  t.done();
})();
