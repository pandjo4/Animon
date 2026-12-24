// `npm run test:moves`: every move in data.js is used in the real engine and checked against what the game tells the player.
//   1. Damaging moves: they hit with their accuracy, use the right stats (ATK/DEF or SPA/SPD), STAB x1.5, type effectiveness x2.
//   2. The effect code (`fx`) of the move: each kind of effect has a behaviour check (hits, chances, drain, recoil, stat stages,
//      statuses, priority, fields, ...). An effect without a check fails the test, so a new kind of effect cannot slip in untested.
//   3. The description shown in the game (fxText in info.js) names the numbers the engine really uses.
// Random numbers are fixed: 0 = every chance succeeds, 0.9999 = every chance below 100 fails and ranges take their maximum.
const {E,moves,CHART,TYPES,withRandom,withRandomAsync,mk,duel,neutralTypeFor,weakTypeFor,withMove,sure,useOnce,runner}=require('./testkit');
const Info=require('./info');
const {SN,STN,fxText}=Info;
const t=runner('Move test');
const BIG=[1000,100,100,100,100,100];   // a defender that survives everything
const dmgOf=(d,f)=>{const h=d.hp;f();return h-d.hp;};
const STAT_IDX={atk:1,def:2,spa:3,spd:4,spe:5};

// attacker / defender for a move: the defender takes x1 from the move's type
// (big attack stats, so that rounding down to whole HP points hardly matters)
const OFF=[100,800,800,800,800,100];
function pair(m,{atk={},def={},aTypes,dTypes}={}){
  const own=TYPES.find(ty=>ty!==m.type);   // by default the user does NOT share the move's type (no STAB)
  const a=mk({name:'Att',stats:OFF,types:aTypes||[own],moveNames:[m.name,'Bored Jab','Sweet Break','Wild Sense'],...atk});
  const d=mk({name:'Def',stats:BIG,types:dTypes||[neutralTypeFor(m.type)],...def});
  if(m.fx==='snore')E.inflict(a,'slp',()=>{}),a.sleep=3;   // Snore Bomb only works while asleep
  return {a,d};
}
const stats=(k,v,base=OFF)=>{const s=[...base];s[STAT_IDX[k]]=v;return s;};
// ratios of whole-HP damage are only exact up to rounding: allow a couple of HP points
const near=(ratio,target,base)=>Math.abs(ratio-target)<=0.01+target*3/Math.max(1,base);
const firstDmg=(m,opts,rand=0)=>{const {a,d}=pair(m,opts);return dmgOf(d,()=>useOnce(a,d,{rand}));};

for(const m of Object.values(moves)){
  const w=`${m.name} (${m.fx||'no effect'})`,fx=m.fx||'';
  const run=(opts,rand=0)=>{const {a,d}=pair(m,opts);const log=useOnce(a,d,{rand});return {a,d,log};};

  // ======== 1. damaging moves ========
  if(m.cat!=='X'){
    const phys=m.cat==='P',off=phys?'atk':'spa',def=phys?'def':'spd',offOther=phys?'spa':'atk',defOther=phys?'spd':'def';
    const fixed=/^fix\d+$/.test(fx);
    const base=firstDmg(m);
    t.ok(base>0,`${w}: deals damage when it hits`);
    // accuracy: 100 always hits; below 100 misses on a roll of 0.9999 and hits on 0
    {const {a,d}=pair(m);const log=useOnce(a,d,{rand:0.9999,sureHit:false});
      t.eq(/Missed!/.test(log.join('|')),m.acc<100,`${w}: accuracy ${m.acc} ${m.acc<100?'can miss':'never misses'}`);}
    // PP
    {const {a,d}=pair(m);useOnce(a,d);t.eq(a.pp[0],m.pp-1,`${w}: uses 1 PP`);}
    if(!fixed&&!/^byhp|^monster$/.test(fx)){
      // right stat pair: raising the matching offence raises damage, the other one changes nothing
      t.ok(firstDmg(m,{atk:{stats:stats(off,1600)}})>base,`${w}: ${CATN(m)} damage grows with ${SN[off]}`);
      t.eq(firstDmg(m,{atk:{stats:stats(offOther,1600)}}),base,`${w}: ${CATN(m)} damage ignores ${SN[offOther]}`);
      t.ok(firstDmg(m,{def:{stats:stats(def,200,BIG)}})<base,`${w}: ${CATN(m)} damage drops with the target's ${SN[def]}`);
      t.eq(firstDmg(m,{def:{stats:stats(defOther,200,BIG)}}),base,`${w}: ${CATN(m)} damage ignores the target's ${SN[defOther]}`);
      // STAB and type effectiveness
      const stab=firstDmg(m,{aTypes:[m.type]});t.ok(near(stab/base,1.5,base),`${w}: same-type bonus is x1.5 (got x${(stab/base).toFixed(2)})`);
      const weak=weakTypeFor(m.type);
      if(weak){const se=firstDmg(m,{dTypes:[weak]});t.ok(near(se/base,2,base),`${w}: super effective is x2 (got x${(se/base).toFixed(2)})`);}
    }
    if(fixed){   // fixed damage: about N, and the target's defence does not matter
      const n=+fx.slice(3),dm=firstDmg(m,{atk:{stats:stats(off,100)}});
      t.eq(dm,n,`${w}: fixed damage is ${n} for an average attacker`);
      t.eq(firstDmg(m,{atk:{stats:stats(off,100)},def:{stats:stats('def',300,BIG)}}),dm,`${w}: fixed damage ignores DEF`);
      t.eq(firstDmg(m,{atk:{stats:stats(off,100)},def:{stats:stats('spd',300,BIG)}}),dm,`${w}: fixed damage ignores SPD`);
      const strong=firstDmg(m,{atk:{stats:stats(off,1600)}});t.ok(strong>dm&&strong<=Math.ceil(n*1.15),`${w}: fixed damage scales a little with ${SN[off]} (max x1.15)`);
    }
  } else {
    t.ok(fx!=='',`${w}: a status move needs an effect`);
  }

  // ======== 2. effects ========
  let x;
  if(fx===''||/^fix\d+$/.test(fx)){ /* nothing more than the damage above */ }
  else if(x=fx.match(/^pr(-?\d)$/)){
    const n=+x[1];t.eq(E.prio(fx),n,`${w}: priority is ${n}`);
    // order of play: a slow user with this priority against a fast foe using a normal move
    const a=mk({name:'Att',stats:[100,100,100,100,100,10],moveNames:[m.name]}),d=mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']});
    const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];
    // step() is async but only awaits the hook; run it with fixed rolls
    t.pending=(t.pending||[]).concat(withRandomAsync(0,()=>E.step(b)).then(r=>{
      const ia=r.logs.findIndex(l=>l==='Att uses '+m.name+'.'),id=r.logs.findIndex(l=>l==='Def uses Bored Jab.');
      t.ok(ia>=0&&id>=0,`${w}: both moves are used`);t.ok(n>0?ia<id:ia>id,`${w}: priority ${n} moves ${n>0?'before':'after'} a faster foe`);}));
  }
  else if(x=fx.match(/^\+(atk|def|spa|spd|spe)(\d)$/)){
    const {a}=run();t.eq(a.mod,{stat:x[1],stage:+x[2]},`${w}: raises own ${SN[x[1]]} by ${x[2]}`);
    const {a:b}=pair(m),before=E.stat(b,x[1]);useOnce(b,pair(m).d);t.eq(E.stat(b,x[1])/before,(2+ +x[2])/2,`${w}: ${x[2]} stage(s) multiply the stat by ${(2+ +x[2])/2}`);
  }
  else if(fx==='wall'){
    const {a,d}=pair(m);a.hp=1;useOnce(a,d);t.eq(a.hp,1+Math.floor(a.max*0.1),`${w}: restores 10% of max HP`);t.eq(a.mod,{stat:'def',stage:2},`${w}: DEF +2`);
  }
  else if(fx==='heal'){
    const {a,d}=pair(m);a.hp=1;useOnce(a,d);t.eq(a.hp,1+Math.floor(a.max*0.5),`${w}: restores 50% of max HP`);
    const {a:b,d:e}=pair(m);b.hp=b.max-3;useOnce(b,e);t.eq(b.hp,b.max,`${w}: never heals above max HP`);
  }
  else if(x=fx.match(/^hit(\d)-(\d)$/)){
    const hitsAt=rand=>{const {log}=run({},rand);const h=log.join('|').match(/Hits: (\d+)\./);return h?+h[1]:1;};
    t.eq(hitsAt(0),+x[1],`${w}: minimum ${x[1]} hits`);t.eq(hitsAt(0.9999),+x[2],`${w}: maximum ${x[2]} hits`);
    // Endless Combo always gives the maximum
    const {a,d}=pair(m,{atk:{ability:'Endless Combo'}});const log=useOnce(a,d,{rand:0});const h=log.join('|').match(/Hits: (\d+)\./);t.eq(h?+h[1]:1,+x[2],`${w}: Endless Combo always hits ${x[2]} times`);
  }
  else if(x=fx.match(/^(atk|def|spa|spd|spe|accu)-(\d)$/)){   // lowers the foe (status move)
    const {d}=run();
    if(x[1]==='accu')t.eq(d.ac,-x[2],`${w}: foe's Accuracy -${x[2]}`);else t.eq(d.mod,{stat:x[1],stage:-x[2]},`${w}: foe's ${SN[x[1]]} -${x[2]}`);
  }
  else if(x=fx.match(/^(atk|def|spa|spd|spe)-(\d):(\d+)$/)){   // chance to lower the foe
    const lowered={stat:x[1],stage:-x[2]};
    t.eq(run({},0).d.mod,lowered,`${w}: can lower the foe's ${SN[x[1]]} by ${x[2]}`);
    t.eq(run({},0.9999).d.mod,+x[3]>=100?lowered:null,`${w}: ${x[3]}% chance (does not happen on a bad roll)`);
  }
  else if(x=fx.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear|bln)(\d*)$/)){
    const st=x[1],chance=x[2]===''?100:+x[2];
    if(m.cat==='X'&&x[2]===''){   // sure status move
      t.eq(run({},0).d.status,st,`${w}: inflicts ${STN[st]}`);
      t.eq(run({},0.9999).d.status,st,`${w}: always inflicts ${STN[st]} when it hits`);
    }else{                         // chance of a status (damaging move, or a status move with a chance)
      t.eq(run({},0).d.status,st,`${w}: can inflict ${STN[st]}`);
      t.eq(run({},0.9999).d.status,chance>=100?st:null,`${w}: ${chance}% chance of ${STN[st]} (not on a bad roll)`);
    }
    if(st==='slp'){const s=run({},0.9999).d;t.ok(s.sleep>=1&&s.sleep<=3,`${w}: sleep lasts 1-3 turns`);}
    if(st==='chl'){t.eq(run({},0).d.chill,2,`${w}: Frostbite lasts 2 turns`);}
  }
  else if(x=fx.match(/^drain(\d*)$/)){
    const frac=(x[1]===''?50:+x[1])/100;
    const {a,d}=pair(m);a.hp=1;const dealt=dmgOf(d,()=>useOnce(a,d));t.eq(a.hp-1,Math.floor(dealt*frac),`${w}: heals ${frac*100}% of the damage dealt (${dealt} dealt)`);
  }
  else if(x=fx.match(/^recoil(\d+)$/)){
    const {a,d}=pair(m);const hp0=a.hp;const dealt=dmgOf(d,()=>useOnce(a,d));t.eq(hp0-a.hp,Math.max(1,Math.floor(dealt*x[1]/100)),`${w}: user loses ${x[1]}% of the damage dealt (${dealt} dealt)`);
  }
  else if(x=fx.match(/^byhp(\d+)$/)){   // power = N% of the target's BASE HP stat (min 40, max 125), never its current HP
    for(const baseHp of [30,100,150,400]){
      const pw=Math.max(40,Math.min(125,Math.round(baseHp*x[1]/100)));
      const d1=pair(m,{def:{stats:stats('hp',baseHp,BIG).map((v,i)=>i===0?baseHp:v)}});
      const real=dmgOf(d1.d,()=>useOnce(d1.a,d1.d));
      const ref=withMove('Bored Jab',{type:m.type,cat:m.cat,power:pw,fx:'',acc:100},()=>{const p=pair({...m,name:'Bored Jab'},{def:{stats:stats('hp',baseHp,BIG).map((v,i)=>i===0?baseHp:v)}});return dmgOf(p.d,()=>useOnce(p.a,p.d));});
      t.eq(real,ref,`${w}: foe with ${baseHp} base HP -> power ${pw}`);
    }
    const dd=pair(m);dd.d.hp=Math.floor(dd.d.max/5);const lowHp=dmgOf(dd.d,()=>useOnce(dd.a,dd.d)),full=firstDmg(m);t.eq(lowHp,full,`${w}: the foe's current HP does not change the power`);
  }
  else if(fx==='monster'){   // 80 normally, 120 in Monster form (a form also gives ATK x2.5)
    const mkRef=(power,atkStat)=>withMove('Bored Jab',{type:m.type,cat:m.cat,power,fx:'',acc:100},()=>{const p=pair({...m,name:'Bored Jab'},{atk:{stats:atkStat}});return dmgOf(p.d,()=>useOnce(p.a,p.d));});
    t.eq(firstDmg(m),mkRef(80,OFF),`${w}: power 80 in normal form`);
    const {a,d}=pair(m);a.form='monster';const dm=dmgOf(d,()=>useOnce(a,d));
    t.eq(dm,mkRef(120,OFF.map((v,i)=>i===1?(v+20)*2.5-20:v)),`${w}: power 120 in Monster form (and ATK x2.5)`);
  }
  else if(fx==='lightfield'||fx==='darkfield'){
    const kind=fx==='lightfield'?'Light':'Dark';
    const {a,d}=pair(m);const b=duel(a,d);useOnce(a,d,{b});t.eq(b.arena,{kind,turns:5},`${w}: opens the ${kind} Domain for 5 turns`);
    // the types named in the description are exactly the empowered ones, at x1.5
    const listed=((fxText(m).match(/5 turns: (.+?) deal 1\.5/)||[])[1]||'').split(/, | and /).filter(Boolean);
    t.ok(listed.length===7,`${w}: description lists 7 types`);
    for(const ty of TYPES){
      const probe=type=>{const p=mk({name:'P',stats:OFF,moveNames:['Bored Jab']}),q=mk({name:'Q',stats:BIG,types:['Neutral']});return withMove('Bored Jab',{type,power:80,cat:'P',acc:100,fx:''},()=>{const bb=duel(p,q,{arena:{kind,turns:5}});const h=q.hp;withRandom(0,()=>E.attack(p,q,0,()=>{},bb,0));return h-q.hp;});};
      const withArena=probe(ty);const bare=withMove('Bored Jab',{type:ty,power:80,cat:'P',acc:100,fx:''},()=>{const p=mk({name:'P',stats:OFF,moveNames:['Bored Jab']}),q=mk({name:'Q',stats:BIG});const h=q.hp;withRandom(0,()=>E.attack(p,q,0,()=>{},duel(p,q),0));return h-q.hp;});
      t.eq(withArena>bare,listed.includes(ty),`${w}: ${ty} is ${listed.includes(ty)?'':'not '}empowered by the ${kind} Domain`);
      if(listed.includes(ty))t.ok(near(withArena/bare,1.5,bare),`${w}: ${ty} deals x1.5 in the ${kind} Domain`);
    }
  }
  else if(fx==='trickroom'){
    const {a,d}=pair(m);const b=duel(a,d);useOnce(a,d,{b});t.eq(b.trickRoom,5,`${w}: Time Cage lasts 5 turns`);
    const sl=mk({name:'Slow',stats:[1000,100,100,100,100,10],moveNames:['Bored Jab']}),fa=mk({name:'Fast',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']});
    const bb=duel(sl,fa,{trickRoom:5});bb.choice=[{kind:'move',i:0},{kind:'move',i:0}];
    t.pending=(t.pending||[]).concat(withRandomAsync(0,()=>E.step(bb)).then(r=>{const i1=r.logs.indexOf('Slow uses Bored Jab.'),i2=r.logs.indexOf('Fast uses Bored Jab.');t.ok(i1>=0&&i1<i2,`${w}: the slower character moves first in Time Cage`);}));
    const {a:a2,d:d2}=pair(m);const b2=duel(a2,d2,{trickRoom:3});useOnce(a2,d2,{b:b2});t.eq(b2.trickRoom,0,`${w}: using it again cancels it`);
  }
  else if(fx==='tailwind'){
    const a=mk({name:'Att',moveNames:[m.name]}),mate=mk({name:'Mate'}),d=mk({name:'Def'});const team=[a,mate];Object.defineProperty(a,'team',{value:team});Object.defineProperty(mate,'team',{value:team});
    const b=duel(a,d);const s0=E.stat(mate,'spe');useOnce(a,d,{b});
    t.eq(b.tailwind[0],4,`${w}: lasts 4 turns`);t.eq(E.stat(mate,'spe')/s0,2,`${w}: doubles the Speed of the whole team`);t.eq(E.stat(d,'spe')/E.stat(mk({name:'x'}),'spe'),1,`${w}: the foe is not affected`);
  }
  else if(fx==='perish'){
    const {a,d}=pair(m);useOnce(a,d);t.eq(d.perish,3,`${w}: Death Mark starts at 3`);
    // 3 end-of-turn countdowns, then it faints
    const a2=mk({name:'Att',moveNames:[m.name,'Bored Jab']}),d2=mk({name:'Def',stats:BIG,moveNames:['Sweet Break']});d2.perish=3;
    const b=duel(a2,d2);b.choice=[{kind:'move',i:1},{kind:'move',i:0}];
    t.pending=(t.pending||[]).concat((async()=>{const hp=[];for(let k=0;k<3;k++){b.choice=[{kind:'move',i:1},{kind:'move',i:0}];await withRandomAsync(0,()=>E.step(b));hp.push(d2.hp>0);if(k<2&&d2.hp<=0)break;}
      t.ok(hp[0]&&hp[1]&&!hp[2],`${w}: the marked character faints at the third countdown (alive after turns: ${hp.join(',')})`);})());
    // switching out clears the mark
    const s1=mk({name:'S1'}),s2=mk({name:'S2'}),side={name:'X',team:[s1,s2],active:0};s1.perish=2;E.enter(side,1,null,()=>{},true);t.eq(s1.perish,0,`${w}: switching out removes the mark`);
  }
  else if(fx==='coffin'){
    const {a,d}=pair(m);useOnce(a,d);t.eq(d.trap,3,`${w}: traps for 3 turns`);
    d.trap=1;useOnce(a,d);t.eq(d.trap,1,`${w}: does not refresh an active trap`);
  }
  else if(fx==='burial'){
    const free=firstDmg(m);const {a,d}=pair(m);d.trap=2;const real=dmgOf(d,()=>useOnce(a,d));t.ok(near(real/free,2,free),`${w}: double damage on a trapped foe`);t.eq(d.trap,0,`${w}: removes the trap`);
  }
  else if(fx==='sand'){
    const {a,d}=pair(m);const b=duel(a,d);useOnce(a,d,{b});t.ok(b.p[1].sand&&!b.p[0].sand,`${w}: hazard on the foe side only`);
    const log=useOnce(a,d,{b});t.ok(log.some(l=>/already there/.test(l)),`${w}: does not stack`);
  }
  else if(fx==='trap'){
    const {a,d}=pair(m);useOnce(a,d);t.eq(d.trap,4,`${w}: traps for 4 turns`);
    const hp0=d.hp;for(let k=0;k<4;k++)E.endTurn(d,()=>{});t.eq(hp0-d.hp,4*Math.floor(d.max/16),`${w}: 1/16 max HP per turn for 4 turns`);t.eq(d.trap,0,`${w}: trap is over after 4 turns`);E.endTurn(d,()=>{});t.eq(hp0-d.hp,4*Math.floor(d.max/16),`${w}: no damage after the trap ends`);
  }
  else if(fx==='shield'){
    t.eq(E.prio(fx),4,`${w}: priority +4`);
    const a=mk({name:'Att',moveNames:[m.name]}),d=mk({name:'Def',moveNames:['Bored Jab']});
    const b=duel(a,d);useOnce(a,d,{b});t.ok(a.shield,`${w}: shield is up`);
    const h=a.hp;const log=[];withRandom(0,()=>E.attack(d,a,0,l=>log.push(l),b,1));t.eq(a.hp,h,`${w}: blocks the attack`);t.ok(log.some(l=>/blocks the attack/.test(l)),`${w}: the log says it was blocked`);
    // repeated use: 67% to fail
    const r1=mk({name:'R1',moveNames:[m.name]});r1.prot=true;const l1=withRandom(0,()=>{const L=[];E.attack(r1,d,0,l=>L.push(l),duel(r1,d),0);return L;});t.ok(l1.some(l=>/shield failed/.test(l))&&!r1.shield,`${w}: fails when used twice in a row (roll below 67)`);
    const r2=mk({name:'R2',moveNames:[m.name]});r2.prot=true;withRandom(0.9999,()=>E.attack(r2,d,0,()=>{},duel(r2,d),0));t.ok(r2.shield,`${w}: can work when used twice in a row (roll above 67)`);
  }
  else if(fx==='eva+1'){const {a}=run();t.eq(a.ev,1,`${w}: raises own Evasion by 1`);}
  else if(fx==='talk'||fx==='snore'){
    const {a:aw,d:dw}=pair(m);aw.status=null;aw.sleep=0;const alog=useOnce(aw,dw);t.ok(alog.some(l=>/failed/.test(l)),`${w}: fails while awake`);t.eq(dw.hp,dw.max,`${w}: awake: nothing happens`);
    const {a,d}=pair(m);E.inflict(a,'slp',()=>{});a.sleep=3;const log=useOnce(a,d);
    if(fx==='snore')t.ok(d.hp<d.max,`${w}: works (deals damage) while asleep`);
    else t.ok(log.some(l=>/Sleeping Swordplay calls/.test(l)),`${w}: while asleep it calls another move`);
  }
  else if(fx==='fakeout'){   // priority +1, and a foe that has not moved yet flinches (loses its move, no PP spent)
    t.eq(E.prio(fx),1,`${w}: priority +1`);
    const mkSide=()=>({a:mk({name:'Att',stats:[100,100,100,100,100,10],moveNames:[m.name]}),d:mk({name:'Def',stats:[1000,100,100,100,100,200],moveNames:['Bored Jab']})});
    {const {a,d}=mkSide();const b=duel(a,d);b.choice=[{kind:'move',i:0},{kind:'move',i:0}];
      t.pending=(t.pending||[]).concat(withRandomAsync(0,()=>E.step(b)).then(r=>{
        t.ok(r.logs.includes('Att uses '+m.name+'.'),`${w}: the user moves`);
        t.ok(!r.logs.includes('Def uses Bored Jab.'),`${w}: a much faster foe loses its move`);
        t.ok(r.logs.some(l=>/Def flinched and couldn't move/.test(l)),`${w}: the log says the foe flinched`);
        t.eq(d.pp[0],moves['Bored Jab'].pp,`${w}: a flinched move spends no PP`);t.eq(a.hp,a.max,`${w}: the foe's move did no damage`);}));}
    {const {a,d}=mkSide();d.acted=true;useOnce(a,d);t.ok(!d.flinch,`${w}: no flinch when the foe has already moved this turn`);}
    {const {a,d}=mkSide();d.switched=true;useOnce(a,d);t.ok(!d.flinch,`${w}: no flinch on a foe that just switched in`);}
    {const {a,d}=mkSide();d.ability='Unbroken Soul';const log=useOnce(a,d);t.ok(!d.flinch,`${w}: Unbroken Soul is immune to the flinch`);t.ok(log.some(l=>/keeps it from flinching/.test(l)),`${w}: the log names Unbroken Soul`);}
    {const {a,d}=mkSide();d.hp=1;useOnce(a,d);t.ok(d.hp===0&&!d.flinch,`${w}: a foe that faints does not get a flinch mark`);}
    {const {a,d}=mkSide();d.ev=3;a.ac=0;const log=useOnce(a,d,{rand:0.9999,sureHit:false});t.ok(/Missed!/.test(log.join('|'))||m.acc===100,`${w}: setup`);if(/Missed!/.test(log.join('|')))t.ok(!d.flinch,`${w}: a missed move does not make the foe flinch`);}
    {const {a,d}=mkSide();useOnce(a,d);t.ok(d.flinch===true,`${w}: the foe is marked as flinching after a hit`);E.endTurn(d,()=>{});t.ok(!d.flinch,`${w}: the flinch ends with the turn`);}
  }
  else if(x=fx.match(/^first(\d+)$/)){   // power N if the user moves before the foe, otherwise the move's own power
    const ref=power=>withMove('Bored Jab',{type:m.type,cat:m.cat,power,fx:'',acc:100},()=>{const p=pair({...m,name:'Bored Jab'});return dmgOf(p.d,()=>useOnce(p.a,p.d));});
    const direct=acted=>{const {a,d}=pair(m);d.acted=acted;return dmgOf(d,()=>useOnce(a,d));};
    t.eq(direct(false),ref(+x[1]),`${w}: power ${x[1]} when the foe has not moved yet`);
    t.eq(direct(true),ref(m.power),`${w}: power ${m.power} when the foe has already moved`);
    t.ok(+x[1]>m.power,`${w}: the "moves first" power is higher than the normal power`);
    t.eq(E.prio(fx),0,`${w}: no priority of its own`);
    // in a real round: the faster user moves first (full power), the slower one moves second (normal power); Time Cage turns that around
    const round=async(userSpe,room)=>{const a=mk({name:'Att',types:[TYPES.find(ty=>ty!==m.type)],stats:[100,800,800,800,800,userSpe],moveNames:[m.name]}),d=mk({name:'Def',types:[neutralTypeFor(m.type)],stats:[1000,100,100,100,100,100],moveNames:['Bored Jab']});
      const b=duel(a,d,{trickRoom:room?5:0});b.choice=[{kind:'move',i:0},{kind:'move',i:0}];const h=d.hp;await withRandomAsync(0,()=>E.step(b));return h-d.hp;};
    t.pending=(t.pending||[]).concat((async()=>{
      const ref2=acted=>{const a=mk({name:'Att',types:[TYPES.find(ty=>ty!==m.type)],stats:[100,800,800,800,800,300],moveNames:[m.name]}),d=mk({name:'Def',types:[neutralTypeFor(m.type)],stats:[1000,100,100,100,100,100],moveNames:['Bored Jab']});d.acted=acted;const h=d.hp;withRandom(0,()=>E.attack(a,d,0,()=>{},duel(a,d),0));return h-d.hp;};
      t.eq(await round(300,false),ref2(false),`${w}: a faster user deals the "first" damage in a round`);
      t.eq(await round(1,false),ref2(true),`${w}: a slower user deals the normal damage in a round`);
      t.eq(await round(1,true),ref2(false),`${w}: a slower user in Time Cage moves first and deals the "first" damage`);})());
  }
  else if(fx==='smoke'){   // Smoke Bomb: own Evasion +1 and the foe is confused
    {const {a,d}=pair(m);useOnce(a,d);t.eq(a.ev,1,`${w}: raises own Evasion by 1`);t.eq(d.status,'cnf',`${w}: the foe is confused`);}
    {const {a,d}=pair(m);const log=useOnce(a,d,{rand:0.9999});t.eq(d.status,'cnf',`${w}: always confuses (no chance involved)`);t.ok(!/Missed!/.test(log.join('|')),`${w}: never misses`);}
    {const {a,d}=pair(m);d.status='brn';useOnce(a,d);t.eq(a.ev,1,`${w}: Evasion still rises when the foe already has a status`);t.eq(d.status,'brn',`${w}: an existing status is not replaced`);}
    {const {a,d}=pair(m);d.ability='Unbroken Soul';useOnce(a,d);t.eq(d.status,null,`${w}: Unbroken Soul is immune to the confusion`);t.eq(a.ev,1,`${w}: Evasion still rises against Unbroken Soul`);}
    {const {a,d}=pair(m);d.shield=true;useOnce(a,d);t.eq(d.status,null,`${w}: a shield stops the confusion`);}
  }
  else if(fx==='sacbld'){   // Mission Accomplished: the user loses ALL its HP, the foe bleeds
    {const {a,d}=pair(m);const log=useOnce(a,d);t.eq(a.hp,0,`${w}: the user loses all its HP`);t.eq(d.status,'bld',`${w}: the foe bleeds`);t.eq(d.hp,d.max,`${w}: the foe takes no direct damage`);t.ok(log.some(l=>/fainted/.test(l)),`${w}: the log says the user fainted`);}
    {const {a,d}=pair(m);a.hp=7;useOnce(a,d);t.eq(a.hp,0,`${w}: works at any HP (7 HP left)`);}
    {const {a,d}=pair(m);d.status='par';const log=useOnce(a,d);t.eq(a.hp,a.max,`${w}: fails without sacrificing when the foe already has a status`);t.eq(d.status,'par',`${w}: the old status stays`);t.ok(log.some(l=>/It failed/.test(l)),`${w}: the log says it failed`);}
    {const {a,d}=pair(m);d.ability='Holy Vessel';useOnce(a,d);t.eq(a.hp,a.max,`${w}: Holy Vessel is immune to Bleed, so the user stays`);t.eq(d.status,null,`${w}: no Bleed on Holy Vessel`);}
    {const {a,d}=pair(m);d.shield=true;useOnce(a,d);t.eq(a.hp,a.max,`${w}: a shield blocks it and nothing is sacrificed`);}
  }
  else if(fx==='serious'){const {a,d}=pair(m);a.bored=2;useOnce(a,d);t.eq(a.bored,0,`${w}: spends Boredom`);}
  else if(fx==='bored'){const {a,d}=pair(m);useOnce(a,d);t.eq(a.bored,1,`${w}: gains Boredom`);}
  else if(fx==='void'){const {a,d}=pair(m);useOnce(a,d);t.eq(d.voided,2,`${w}: foe loses 2 moves`);}
  else if(fx==='exhaust'){const {a,d}=pair(m);useOnce(a,d);t.eq(a.tired,true,`${w}: user is exhausted`);}
  else if(fx==='mana'){const {a,d}=pair(m);a.hp=10;useOnce(a,d);t.ok(a.hp>10,`${w}: heals`);}
  else if(fx==='sale'){const {a,d}=pair(m);a.hp=10;useOnce(a,d);t.ok(a.hp>10&&a.bored===1,`${w}: heals and gains Boredom`);}
  else t.ok(false,`${w}: effect "${fx}" has no behaviour test in test-moves.js - add one`);

  // ======== 3. the description shown in the game names the real numbers ========
  const text=fxText(m);
  if(fx&&!/^fix\d+$/.test(fx)||/^fix\d+$/.test(fx)){
    t.ok(text!=='',`${w}: has a description`);
    const need=[];
    if(x=fx.match(/^pr(-?\d)$/))need.push(`Priority ${+x[1]>0?'+':''}${x[1]}`);
    else if(x=fx.match(/^\+(atk|def|spa|spd|spe)(\d)$/))need.push(SN[x[1]],`by ${x[2]}`);
    else if(fx==='heal')need.push('50%');
    else if(fx==='wall')need.push('10%','DEF');
    else if(x=fx.match(/^hit(\d)-(\d)$/))need.push(x[1]===x[2]?`Hits ${x[1]} times`:`Hits ${x[1]}-${x[2]} times`);
    else if(x=fx.match(/^(atk|def|spa|spd|spe|accu)-(\d)$/))need.push(x[1]==='accu'?'Accuracy':SN[x[1]],`by ${x[2]}`);
    else if(x=fx.match(/^(atk|def|spa|spd|spe)-(\d):(\d+)$/))need.push(`${x[3]}%`,SN[x[1]],`by ${x[2]}`);
    else if(x=fx.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear|bln)(\d*)$/))need.push(STN[x[1]],...(x[2]!==''&&+x[2]<100?[`${x[2]}%`]:[]));
    else if(x=fx.match(/^drain(\d*)$/))need.push(`${x[1]===''?50:x[1]}%`);
    else if(x=fx.match(/^recoil(\d+)$/))need.push(`${x[1]}%`);
    else if(x=fx.match(/^byhp(\d+)$/))need.push(`${x[1]}%`,'base HP');
    else if(x=fx.match(/^fix(\d+)$/))need.push(x[1]);
    else if(fx==='monster')need.push('120','80');
    else if(fx==='fakeout')need.push('Priority +1','flinch');
    else if(x=fx.match(/^first(\d+)$/))need.push(`power ${x[1]}`,`Power ${m.power}`);
    else if(fx==='trickroom')need.push('5 turns');
    else if(fx==='tailwind')need.push('4 turns');
    else if(fx==='perish')need.push('3');
    else if(fx==='trap')need.push('4 turns');
    else if(fx==='coffin')need.push('3 turns','1/16');
    else if(fx==='burial')need.push('Double','trap');
    else if(fx==='sand')need.push('1/8');
    else if(fx==='eva+1')need.push('Evasion');
    else if(fx==='smoke')need.push('Evasion','Confusion');
    else if(fx==='sacbld')need.push('faints','Bleed');
    else if(fx==='talk'||fx==='snore')need.push('asleep');
    else if(fx==='lightfield'||fx==='darkfield')need.push('5 turns','1.5');
    for(const n of need)t.ok(text.includes(n),`${w}: description "${text}" should mention "${n}"`);
  }
}
function CATN(m){return m.cat==='P'?'physical':'special';}

Promise.all(t.pending||[]).then(()=>t.done());
