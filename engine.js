const {CHART,moves,chars,INSTINCTS,TITANS,DEVILS,DEVIL_MOVES,STACK_CAP}=require('./data');
const MAXT=50,STAB=1.5,DMGK=12,TOX_CAP=3,FRZ_MAX=2,THAW=30,BURN_ATK=0.75,SEAL_SPA=0.75,DOT=16,IDX={atk:1,def:2,spa:3,spd:4,spe:5};
const NAMES={brn:'Burn',psn:'Poison',frz:'Freeze',par:'Paralysis',slp:'Sleep',bld:'Bleed',seal:'Seal',cnf:'Confusion',chl:'Frostbite',bln:'Blind',fear:'Fear'};
const rnd=n=>Math.random()*n, chance=p=>rnd(100)<p;
const has=(c,a)=>c.ability===a;

function make(entry){
  const[id,ab]=entry.split(':'),c=chars[id],max=c.stats[0]+75;
  return {...c,ability:ab||c.ability,intim:0,frozen:0,ev:0,ac:0,trap:0,chill:0,perish:0,tailwind:0,max,hp:max,pp:c.moves.map(m=>moves[m].pp),status:null,mod:null,sleep:0,tox:0,form:null,stacks:0,opening:false,tired:false,voided:0,bored:0,infUsed:false,sub:(ab||c.ability)==='Fish-Man Instinct'?INSTINCTS[Math.floor(rnd(INSTINCTS.length))]:null,mastered:false};
}
function stat(c,k,skip){
  let v=c.stats[IDX[k]]+20;
  if(k==='atk'&&c.intim>0)v*=0.75;
  if(k==='spe'&&c.status&&has(c,'Adrenaline Rush'))v*=1.3;
  const devil=c.form==='devil'&&DEVILS[c.ability]===k;
  const titan=(c.form==='titan'&&TITANS[c.ability]===k)||devil;   // Titan form: this stat sits at the maximum, so a stage on it no longer counts
  if(c.mod&&c.mod.stat===k&&!titan&&!(skip&&c.mod.stage>0)){const s=c.mod.stage;v*=s>0?(2+s)/2:2/(2-s);}
  if(k==='atk'&&c.status==='brn')v*=BURN_ATK;
  if(k==='spa'&&c.status==='seal')v*=SEAL_SPA;
  if((k==='atk'||k==='spa')&&c.status==='fear')v*=0.8;
  if(k==='spe'){if(c.status==='par'&&!has(c,'Adrenaline Rush'))v*=0.5;if(has(c,'Flash Motion'))v*=1.25;if(c.tailwind>0)v*=2;}
  if(k==='atk'&&has(c,'Oni Blood')&&c.hp<c.max/2)v*=1.5;
  if(titan)v*=2.5;   // maximum, the same as +3 stages
  if((k==='spa'||k==='spe')&&c.form==='kurama')v*=1.5;
  if((k==='spd'||k==='spe')&&c.form==='shukaku')v*=1.5;
  if(k==='atk'&&c.form==='monster')v*=2.5;   // Monster Point: same as +3 stages, but a form: it survives switching and other stat changes
  return v;
}
const eff=(type,def)=>def.types.reduce((m,d)=>{const[s,w]=CHART[type];return m*(s.split(' ').includes(d)?2:w.split(' ').includes(d)?0.5:1)},1);

// Only one stat stage change per character: a new one on another stat replaces the old one.
// Returns the actual direction of change (0 if blocked); Rival Fire/Pride Surge react to the foe lowering stats.
function change(c,k,n,log,foe){
  if(has(c,'Twisted Fate'))n=-n;
  if(n<0&&foe&&has(c,'Calm Flow')&&(k==='spa'||k==='spd'))return log(`${c.name}: Calm Flow prevents the drop.`),0;
  if(n<0&&foe){if(has(c,'Rival Fire'))setStage(c,'atk',1,log);if(has(c,'Pride Surge'))setStage(c,'spa',1,log);}
  return n;
}
function stage(c,k,n,log,foe){n=change(c,k,n,log,foe);if(!n)return;c[k]=Math.max(-3,Math.min(3,c[k]+n));log(`${c.name}: ${k==='ev'?'Evasion':'Accuracy'} ${c[k]}`);}
// ONE stat stage per character, always: a change on another stat replaces the current one.
// Every ability and move goes through setStage, so nothing can stack a second stat on top.
const SN={atk:'ATK',def:'DEF',spa:'SPA',spd:'SPD',spe:'SPE'};
function setStage(c,k,n,log){
  const cur=c.mod&&c.mod.stat===k?c.mod.stage:0,s=Math.max(-3,Math.min(3,cur+n));
  if(c.mod&&c.mod.stat!==k)log(`${c.name}: ${SN[c.mod.stat]} ${c.mod.stage>0?'+':''}${c.mod.stage} is replaced (only one stat can be changed at a time).`);
  c.mod=s?{stat:k,stage:s}:null;
  log(`${c.name}: ${SN[k]} ${s>0?'+':''}${s}`);
}
function boost(c,k,n,log,foe){n=change(c,k,n,log,foe);if(!n)return;setStage(c,k,n,log);}
function inflict(c,st,log){
  if(c.status||c.hp<=0)return false;
  if(has(c,'Unbroken Soul')&&(st==='fear'||st==='cnf'))return false;
  if(has(c,'Holy Vessel')&&['brn','psn','bld','seal'].includes(st))return false;
  if(has(c,'Snow Reindeer')&&(st==='frz'||st==='chl'))return false;
  c.status=st;c.tox=0;c.frozen=0;if(st==='chl')c.chill=2;if(st==='slp')c.sleep=1+Math.floor(rnd(3));
  log(`${c.name} is afflicted with ${NAMES[st]}!`);return true;
}
function hurt(c,n,log){if(c.hp<=0)return;n=Number.isFinite(n)?n:1;c.hp=Math.max(0,c.hp-Math.max(1,Math.floor(n)));
  if(!c.hp){log(`${c.name} fainted!`);c.status=c.mod=null;return;}
  if(c.hp<c.max*0.75&&TITANS[c.ability]&&!c.form){   // Titan shift: once, the first time HP is below 75%; it stays until the battle ends, even after healing or switching
    c.form='titan';log(`${c.name} transforms into the ${c.ability}! ${SN[TITANS[c.ability]]} is now at its maximum (x2.5) until the battle ends.`);
  }
  if(c.hp<c.max/2){   // one-time triggers, checked after every loss of HP
    if(has(c,'Monster Point')&&!c.form){c.form='monster';log(`${c.name} activates Monster Point and becomes Monster Chopper! ATK x2.5 until the battle ends.`);}
    if(has(c,'Nine-Tails Chakra')&&!c.form){c.form='kurama';log(`${c.name} enters Kurama Mode! SPE and SPA x1.5.`);}
    if(has(c,'One-Tail Chakra')&&!c.form){c.form='shukaku';log(`${c.name} enters Shukaku Mode! SPE and SPD x1.5.`);}
    if(c.sub==='Master of the Sea'&&!c.mastered){c.mastered=true;log(`${c.name}: Master of the Sea awakens!`);setStage(c,'def',1,log);}
  }
}
// Nakama Bond shares a quarter of a heal once: the shared heal (shared=true) does not trigger another share.
function heal(c,n,log,shared){if(c.hp<=0)return;const h=Math.min(c.max-c.hp,Math.floor(n));if(h>0){c.hp+=h;log(`${c.name} restores ${h} HP.`);
  if(!shared&&has(c,'Nakama Bond')&&c.team){const m=c.team.filter(x=>x!==c&&x.hp>0&&x.hp<x.max).sort((p,q)=>p.hp/p.max-q.hp/q.max)[0];if(m)heal(m,h/4,log,true);}}}
const indirect=(c,d,log)=>{if(c.hp>0&&!has(c,'Spirit Ward'))hurt(c,d,log);};

function enter(side,i,foe,log,quiet){
  const old=side.team[side.active];
  if(old&&old.hp>0){old.mod=null;old.tox=0;old.ev=old.ac=old.trap=old.perish=0;old.shield=old.prot=old.sprung=old.flinch=false;old.intim=0;old.stacks=0;old.tired=old.infUsed=false;old.voided=0;old.types=chars[old.id].types;if(has(old,'Fresh Start'))old.status=null;}
  side.active=i;const c=side.team[i];c.guard=true;c.opening=true;c.flinch=false;c.switched=true;log(`${side.name} sends out ${c.name}.`);
  if(c.sub&&!c.subShown){c.subShown=true;log(`${c.name}'s Fish-Man Instinct awakens: ${c.sub}!`);}
  if(side.sand&&c.hp>0){log(`${c.name} is hit by the Sandstorm of Grain!`);indirect(c,c.max/8,log);}
  if(!quiet)entry(side,foe,log);
}
// On-entry abilities. Called right after a normal switch, and after BOTH sides are in place at battle start / double replacement,
// so neither side's entry ability is lost just because the other character was not on the field yet.
function entry(side,foe,log){
  const c=side.team[side.active],o=foe&&foe.team[foe.active];
  if(!c||c.hp<=0)return;
  if(o&&o.hp>0&&has(c,'Frozen Throne')){log(`${c.name}'s Frozen Throne chills the battlefield.`);boost(o,'spe',-1,log,true);}
  if(o&&o.hp>0&&has(c,'Conqueror Aura')){const n=change(o,'atk',-1,log,true);if(n<0){o.intim=2;log(`${o.name}: ATK -25% (2 turns).`);}else if(n>0)setStage(o,'atk',1,log);}
}
// Battle start: both leads enter, then both entry abilities fire.
function begin(b,log){const[x,y]=b.p;enter(x,0,null,log,true);enter(y,0,null,log,true);entry(x,y,log);entry(y,x,log);}

// Frostbite: non-damaging (status) moves cannot be used. i = move index (-1 = Last Stand, never blocked).
const blocked=(a,i)=>a.status==='chl'&&i>=0&&moves[a.moves[i]].cat==='X';
// Moves a character may pick right now: has PP and is not blocked by Frostbite.
const usable=a=>a.pp.map((n,i)=>n>0&&!blocked(a,i)?i:-1).filter(i=>i>=0);
// Default pick when nobody chose (timeout, bot): first usable move, or Last Stand (-1) when nothing is usable.
const fallback=a=>{const u=usable(a);return u.length?u[0]:-1;};

function instinct(c,log){if(c.hp>0&&has(c,'Ultra Instinct')&&!c.form){c.form='ultra';log(`${c.name} enters Ultra Instinct! His attacks now deal x2 damage.`);}}
// Burn, Bleed and Seal damage is dealt only once per turn, in endTurn (not after moves).
function attack(a,d,i,log,b,side){use(a,d,i,log,b,side);}
function use(a,d,i,log,b,side){
  const was=a.prot;a.prot=false;   // read first: a lost turn also ends the shield streak
  if(a.tired){a.tired=false;return log(`${a.name} is exhausted and can't move!`);}
  if(a.voided>0){a.voided--;return log(`${a.name} is overwhelmed by Unlimited Void and can't move!`);}
  // King Engine: before every move of the foe there is a 20% chance that it is frightened and loses the move (no PP spent)
  if(d&&d!==a&&d.hp>0&&has(d,'King Engine')&&chance(20)){
    if(has(a,'Unbroken Soul'))log(`${a.name} is unfazed by ${d.name}'s King Engine.`);
    else return log(`${a.name} is frightened by ${d.name}'s King Engine and loses its move!`);
  }
  // Flinch (Utsusemi, Vanishing Drive): set earlier this turn by a faster move; the character loses its move, no PP is spent.
  if(a.flinch){a.flinch=false;return log(`${a.name} flinched and couldn't move!`);}
  if(a.status==='slp'){if(--a.sleep<0){a.status=null;log(`${a.name} wakes up.`);}else if(!(i>=0&&['talk','snore'].includes(moves[a.moves[i]].fx)))return log(`${a.name} is fast asleep.`);}
  if(a.status==='frz'){if(a.frozen>=FRZ_MAX||chance(THAW)){a.status=null;log(`${a.name} thawed out.`);}else{a.frozen++;return log(`${a.name} is frozen solid.`);}}
  if(a.status==='par'&&chance(25))return log(`${a.name} is paralyzed and can't move.`);
  if(a.status==='cnf'&&chance(20)){log(`${a.name} hurt itself in confusion!`);return hurt(a,a.max/10,log);}
  if(blocked(a,i))return log(`${a.name} is frostbitten and can't use ${moves[a.moves[i]].name}: status moves are blocked.`);
  let m=i<0?{name:'Last Stand',type:'Neutral',cat:'P',power:40,acc:100,fx:''}:moves[a.moves[i]];
  if(i>=0)a.pp[i]--;
  const opening=a.opening;a.opening=false;   // Flashy Showman: only the first move after entering
  log(`${a.name} uses ${m.name}.`);
  let fx=m.fx.split(' ')[0];
  if(fx==='exhaust')a.tired=true;
  if(m.cat==='X'&&d!==a)instinct(d,log);
  if(fx==='talk'||fx==='snore'){
    if(a.status!=='slp')return log('It failed: the user is not asleep.'),m;
    if(fx==='talk'){const o=a.moves.map(n=>moves[n]).filter(x=>x.fx!=='talk');m=o[Math.floor(rnd(o.length))];fx=m.fx;log(`Sleeping Swordplay calls ${m.name}.`);}
  }
  if(has(a,'Celestial Queen')&&m.cat!=='X'){a.stacks=Math.min(STACK_CAP,(a.stacks||0)+1);log(`${a.name} gains a Celestial Stack (${a.stacks}).`);}
  if(fx==='shield'){if(was&&chance(67))return log('The shield failed.'),m;a.shield=a.prot=true;return log(`${a.name} protects itself.`),m;}
  if(m.acc){const acc=(m.acc+(has(a,'Deadeye')?10:0)-(a.status==='bln'?25:0)-(d!==a&&has(d,'Mistaken Legend')?10:0))*(1+0.15*Math.max(-3,Math.min(3,a.ac-(has(a,'Poker Face')?0:d.ev))));
    if(!chance(acc)){log('Missed!');
      if(d!==a)instinct(d,log);
      // Clown's Fortune: a missed attack on Buggy gives him maximum Speed (+3 stages; like every stage change it replaces another stat change)
      if(m.cat!=='X'&&d!==a&&d.hp>0&&has(d,"Clown's Fortune")&&!(d.mod&&d.mod.stat==='spe'&&d.mod.stage>=3))setStage(d,'spe',3,log);
      return m;}}
  if(fx==='sale'){a.bored=Math.min(3,a.bored+1);log(`${a.name}: Boredom ${a.bored}/3.`);return heal(a,a.max/4,log),m;}
  if(fx==='mana'){const k=a.moves.indexOf('Bakuretsu Mahou');if(k>=0)a.pp[k]=Math.min(moves['Bakuretsu Mahou'].pp,a.pp[k]+1);log(`${a.name} recovers one Explosion.`);return heal(a,a.max/4,log),m;}
  if(fx==='heal')return heal(a,a.max*(has(a,"Doctor's Orders")?0.75:0.5),log),m;
  // Ice-Make: Wall: heal 10% of max HP, then DEF +2 stages
  if(fx==='wall')return heal(a,a.max*0.1,log),boost(a,'def',2,log),m;
  if(fx==='lightfield'||fx==='darkfield'){
    b.arena={kind:fx==='lightfield'?'Light':'Dark',turns:5};
    log(`${b.arena.kind} Domain surrounds the battlefield for 5 turns!`);return m;
  }
  if(fx==='trickroom'){
    b.trickRoom=b.trickRoom>0?0:5;
    log(b.trickRoom>0?(m.name==='Mind Games'?'Mind Games twists the battlefield: Time Cage reverses Speed order for 5 turns!':'Time Cage reverses Speed order for 5 turns!'):'The distorted time field fades.');return m;
  }
  if(fx==='tailwind'){
    b.tailwind[side]=4;a.team.forEach(c=>c.tailwind=4);
    log(`${a.name}'s team is carried by Sky Current! Speed doubled for 4 turns.`);return m;
  }
  if(fx[0]==='+')return boost(a,fx.slice(1,-1),+fx.slice(-1),log),m;
  if(fx==='eva+1'){stage(a,'ev',1,log);return m;}
  if(fx==='smoke')stage(a,'ev',1,log);   // Smoke Bomb: own Evasion +1 first, then the foe is confused below (a shield or an existing status stops only the confusion)
  if(fx==='sand'){   // entry hazard on the foe's side (Mirror Counter sends it back); it never stacks
    const t=b.p[d.hp>0&&has(d,'Mirror Counter')?side:1-side];
    if(t.sand)log('It failed: the Sandstorm of Grain is already there.');
    else{t.sand=true;log(`A Sandstorm of Grain surrounds ${t.name}'s side of the field!`);}
    return m;}
  if(d.hp<=0)return log('No target.'),m;
  if(d.shield)return log(`${d.name} blocks the attack with a shield.`),m;
  if(m.cat==='X'){if(has(d,'Mirror Counter')){log('Mirror Counter reflects the move!');d=a;}
    const q=fx.match(/^(atk|def|spa|spd|spe|accu)-(\d)$/);
    if(q){if(q[1]==='accu')stage(d,'ac',-q[2],log,d!==a);else boost(d,q[1],-q[2],log,d!==a);}
    else if(fx==='trap'){d.trap=4;log(`${d.name} is trapped.`);}
    else if(fx==='smoke'){if(!inflict(d,'cnf',log))log('No effect.');}
    else if(fx==='sacbld'){   // Mission Accomplished: the foe bleeds and the user loses ALL its HP; if Bleed cannot land, nothing is sacrificed
      if(!inflict(d,'bld',log))log('It failed: the foe cannot be made to bleed.');
      else{log(`${a.name} gives everything to complete the mission!`);hurt(a,a.hp,log);}
    }
    else if(fx==='void'){d.voided=2;log(`${d.name} is trapped in Unlimited Void and loses its next 2 moves!`);}
    else if(fx==='perish'){d.perish=3;log(`${d.name} is marked by Death Mark! Switch out before the third end-of-turn countdown.`);}
    else{   // a status: "psn" always, "seal50" with a 50% chance (Grasp Heart used to set the nameless status "seal50" here)
      const st=fx.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear|bln)(\d*)$/);
      if(!st||(st[2]!==''&&!chance(+st[2]))||!inflict(d,st[1],log))log('No effect.');
    }
    return m;}
  // Anti-Magic (Asta): every special attack is negated completely: 0 damage and none of its side effects. Status moves and damage over time are not attacks and still work.
  if(m.cat==='S'&&has(d,'Anti-Magic'))return log(`${d.name}'s Anti-Magic nullifies ${m.name}!`),log('Damage: 0.'),m;
  if(m.cat==='P'&&has(d,'Infinity')){d.infUsed=!d.infUsed;if(d.infUsed)return log(`${d.name}'s Infinity stops ${m.name}!`),log('Damage: 0.'),m;}
  const guard=d.guard&&has(d,'Guardian Oath');d.guard=false;
  const phys=m.cat==='P';
  // effective power: some moves depend on the target's BASE HP stat (never on its current HP) or on the user's form
  let pw=m.power;const bh=fx.match(/^byhp(\d+)$/),first=fx.match(/^first(\d+)$/);
  if(bh)pw=Math.max(40,Math.min(125,Math.round(d.stats[0]*bh[1]/100)));
  else if(fx==='monster')pw=a.form==='monster'?120:80;
  else if(first)pw=!d.acted?+first[1]:m.power;   // firstN: power N when the user moves before the target (the target has not acted yet this turn, a foe that just switched in counts too)
  if(fx==='serious'){pw=m.power+40*a.bored;a.bored=0;}
  if(fx==='bored'){a.bored=Math.min(3,a.bored+1);log(`${a.name}: Boredom ${a.bored}/3.`);}
  const buried=fx==='burial'&&d.trap>0;
  let hits=1;const h=fx.match(/^hit(\d)-(\d)/);
  if(h)hits=has(a,'Endless Combo')?+h[2]:+h[1]+Math.floor(rnd(h[2]-h[1]+1));
  let e=eff(m.type,d);if(has(a,'Exorcist Eye')&&e<1)e=1;const arenaBoost=b.arena&&((b.arena.kind==='Light'&&['Divine','Light','Spirit','Nature','Water','Wind','Cosmic'].includes(m.type))||(b.arena.kind==='Dark'&&['Shadow','Demon','Poison','Fire','Psychic','Beast','Reality'].includes(m.type)))?1.5:1;let total=0,n=0;const trace=[],snap={status:d.status,mod:d.mod,intim:d.intim,perish:d.perish};   // trace: target HP after every single hit (the server plays them one by one)
  for(;n<hits&&d.hp>0;n++){
    let dmg;
    if(fx.startsWith('fix'))dmg=+fx.slice(3)*Math.max(0.8,Math.min(1.15,a.stats[phys?1:3]/100))*arenaBoost;
    else{
      const A=stat(a,phys?'atk':'spa',has(d,'Poker Face'));let D=stat(d,phys?'def':'spd',has(a,'Poker Face'));
      if(has(a,'Brute Impact'))D/=1.3;
      if(has(a,'Mastermind')&&d.acted)D/=1.3;
      if(has(a,'Weak Point'))D*=0.75;
      dmg=((DMGK*pw*A/D)/50+2)*e*arenaBoost*(0.85+rnd(0.15));
      if(a.types.includes(m.type))dmg*=STAB*(has(a,'Style Mastery')?1.25:1);
      if(has(a,'Plot Armor'))dmg*=1.2;
      if(has(a,'Celestial Queen'))dmg*=1+0.1*(a.stacks||0);
      if(has(a,'Sea Karate Mastery')&&m.type==='Water')dmg*=1.2;
      if(has(a,'Loyal Heart')&&a.team.some(x=>x.hp<=0))dmg*=1.25;
      if(has(a,'Gamer Reflex')&&prio(fx)>0)dmg*=1.5;
      if(opening&&has(a,'Flashy Showman'))dmg*=1.3;
      if(has(a,'Ruthless Pride')&&pw>=100)dmg*=1.25;
      if(has(a,'Precise Form')&&pw<=60)dmg*=1.5;
      if(has(a,'Last Resolve')&&a.hp<a.max/4)dmg*=1.3;
      if(!has(d,'Hero Hide')&&chance(a.crit+(has(a,'Hawk Vision')?20:0))){dmg*=a.critx+(has(a,'Fatal Edge')?0.25:0);log('Critical hit!');if(has(d,'Rage Awakening'))boost(d,'atk',1,log);}
    }
    if(a.form==='ultra')dmg*=2;
    if(buried)dmg*=2;
    if(d.trap>0&&has(a,'Desert Graveyard'))dmg*=1.3;
    if(phys&&has(d,'Absolute Defense'))dmg*=0.75;
    if(d.tired&&has(d,'Crimson Demon'))dmg*=0.5;
    if(a.sub==='Fish-Man Strength'&&phys)dmg*=1.25;
    if(guard&&n===0)dmg*=0.5;
    if(has(d,'Chop-Chop Immunity')&&pw>=100)dmg*=0.5;
    if(d.sub==="Ocean's Protection")dmg*=0.8;
    if(has(d,'Iron Body'))dmg*=0.8;
    if(has(d,'Thrill of Battle')&&d.hp<d.max/2)dmg*=0.75;
    if(has(d,'Limitless Veil')&&d.hp>d.max*0.75)dmg*=0.5;
    if(has(d,'Guts')&&d.hp===d.max&&dmg>=d.hp)dmg=d.hp-1;
    const before=d.hp;hurt(d,dmg,log);total+=before-d.hp;trace.push(d.hp);
  }
  if(trace.length>1&&b)b.trace={t:d,hp:trace,snap};
  if(d.hp&&total&&has(d,'Mimic Essence'))d.types=[m.type];
  if(total>0&&has(d,'Mirror Trap')&&!d.sprung&&a.hp>0){d.sprung=true;log(`${d.name}'s Mirror Trap reflects the attack!`);indirect(a,a.max/6,log);}
  if(hits>1)log(`Hits: ${n}.`);
  if(arenaBoost>1)log(`${m.type} is empowered by the ${b.arena.kind} Domain!`);
  if(!fx.startsWith('fix')&&e>1)log('Super effective!');
  if(e<1&&!fx.startsWith('fix'))log('Not very effective.');
  // Ice Devil Slayer Magic (Gray): the first attack that deals not very effective damage wakes the Devil Form (SPA at maximum until the battle ends)
  if(has(a,'Ice Devil Slayer Magic')&&e<1&&total>0&&a.hp>0&&!a.form&&!fx.startsWith('fix')){a.form='devil';a.moves=DEVIL_MOVES[a.ability];a.pp=a.moves.map(n=>moves[n].pp);log(`${a.name} awakens his Devil Form! ${SN[DEVILS[a.ability]]} is now at its maximum (x2.5) until the battle ends.`);}
  log(`Damage: ${total}.`);
  if(buried){d.trap=0;if(d.hp>0)log(`${d.name} is crushed by Sand Burial and breaks free of the trap.`);}
  if(fx==='coffin'&&d.hp>0&&!d.trap){d.trap=3;log(`${d.name} is trapped.`);}
  if(fx==='drain')heal(a,total/2,log);
  else if(fx==='drain25')heal(a,total/4,log);
  if(has(a,'Crimson Feast'))heal(a,total/4,log);
  // Fake-out style moves: if the target has not moved yet this turn it flinches (Unbroken Soul is immune). Needs a surviving target.
  if(fx==='fakeout'&&d.hp>0&&!d.acted&&!d.switched){   // a character that just switched in already used its turn: nothing to flinch
    if(has(d,'Unbroken Soul'))log(`${d.name}'s Unbroken Soul keeps it from flinching.`);
    else{d.flinch=true;log(`${d.name} flinched!`);}
  }
  const s=fx.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear)(\d+)/);
  if(s&&!has(a,'Brute Impact')&&chance(+s[2]))inflict(d,s[1],log);
  if(has(a,'Prominence Burn')&&m.type==='Fire'&&d.hp>0&&!d.status&&!has(a,'Brute Impact')&&chance(30))inflict(d,'brn',log);
  const db=fx.match(/^(atk|def|spa|spd|spe)-(\d):(\d+)/);
  if(db&&d.hp>0&&!has(a,'Brute Impact')&&chance(+db[3]))boost(d,db[1],-db[2],log,true);
  if(!d.hp){if(has(a,'Bloodlust'))boost(a,'atk',1,log);if(has(a,'Reclaimed Body'))heal(a,a.max/4,log);if(has(a,'Rising Spirit'))boost(a,'spe',1,log);if(has(d,'Final Curse'))indirect(a,a.max/4,log);}
  const rc=fx.match(/^recoil(\d+)$/);   // recoil: a share of the damage actually dealt comes back (indirect damage, so Spirit Ward blocks it)
  if(rc&&total>0&&a.hp>0){log(`${a.name} is hurt by recoil!`);indirect(a,total*rc[1]/100,log);}
  return m;
}

function endTurn(c,log){
  if(c.hp<=0)return;
  if(c.status==='psn'){c.tox=Math.min(TOX_CAP,c.tox+1);indirect(c,c.max*c.tox/16,log);}
  if(c.status==='bld'||c.status==='seal'||c.status==='brn')indirect(c,c.max/DOT,log);   // Burn, Bleed, Seal: 1/16 max HP at the end of every turn
  if(c.hp>0&&has(c,'Hollow Rebirth'))heal(c,c.max/16,log);
  c.flinch=false;
  if(c.intim>0)c.intim--;
  if(c.trap>0){c.trap--;indirect(c,c.max/16,log);}
  if(c.status==='chl'&&--c.chill<=0){c.status=null;log(`${c.name} warmed up.`);}
  c.shield=false;
  if(c.hp>0&&has(c,'Chaos Heart')&&!c.mod)setStage(c,Object.keys(IDX)[Math.floor(rnd(5))],1,log);
}
function exits(b,log){b.p.forEach((s,i)=>{const c=s.team[s.active];if(!has(c,'Tactical Retreat')||c.trap>0||c.exited||c.hp<=0||c.hp>=c.max/4)return;
  const n=s.team.map((x,j)=>j).filter(j=>j!==s.active&&s.team[j].hp>0).sort((p,q)=>s.team[q].hp-s.team[p].hp)[0];
  if(n!==undefined){c.exited=true;log(`${c.name}: Tactical Retreat!`);enter(s,n,b.p[1-i],log);}});}


// ---- one full round (used by the server and by sim.js) ----
const prio=fx=>fx==='shield'?4:fx==='fakeout'?1:+(/^pr(-?\d)/.exec(fx)||[0,0])[1];
// Master Spy (Loid): every status (non-damaging) move gets +2 priority on top of its own. Switching (7) still goes before everything.
const movePrio=(a,m)=>prio(m.fx)+(has(a,'Master Spy')&&m.cat==='X'?2:0);
const SWITCH_PRIO=7;
const left=s=>s.team.filter(c=>c.hp>0).length;
const hpFrac=s=>s.team.reduce((t,c)=>t+c.hp/c.max,0);
// Turn limit: more living characters wins, then more remaining HP%. Only a perfect tie is a draw.
function tiebreak(b,log){
  const [x,y]=b.p,lx=left(x),ly=left(y);
  log(`Turn limit reached! Alive: ${x.name} ${lx} - ${ly} ${y.name}.`);
  if(lx!==ly)return lx>ly?x:y;
  const fx=hpFrac(x),fy=hpFrac(y);
  log(`Remaining team HP: ${x.name} ${Math.round(fx/5*100)}% - ${Math.round(fy/5*100)}% ${y.name}.`);
  return Math.abs(fx-fy)<1e-6?'draw':fx>fy?x:y;
}
// onAction(): optional async hook after every action; return true to abort the round (match was left).
// Returns {logs,winner}; winner is a side, 'draw', or undefined while the match goes on. null = aborted.
async function step(b,onAction){
  const logs=[],log=m=>logs.push(m),[x,y]=b.p;
  if(b.forced){const ent=[];b.p.forEach((s,i)=>{const c=b.choice[i];if(c&&s.team[c.i]&&s.team[c.i].hp>0){enter(s,c.i,b.p[1-i],log,true);ent.push(i);}});ent.forEach(i=>entry(b.p[i],b.p[1-i],log));}
  else{
    log(`Turn ${b.turn}`);
    const acts=b.p.map((s,i)=>{const a=s.team[s.active],c=b.choice[i]||{kind:'move',i:fallback(a)};
      return {s,i,c,a,pr:c.kind==='switch'?SWITCH_PRIO:(c.i>=0?movePrio(a,moves[a.moves[c.i]]):0),spe:stat(a,'spe'),r:Math.random()};});
    b.p.forEach(s=>s.team.forEach(c=>{c.acted=false;c.flinch=false;c.switched=false;}));
    acts.sort((p,q)=>q.pr-p.pr||(b.trickRoom>0?p.spe-q.spe:q.spe-p.spe)||p.r-q.r);
    for(const t of acts){
      const foe=b.p[1-t.i];
      if(t.c.kind==='switch'){if(t.c.i!==t.s.active)enter(t.s,t.c.i,foe,log);}   // Tactical Retreat may already have brought that character in
      else if(t.a.hp>0&&t.s.team[t.s.active]===t.a){b.trace=null;attack(t.a,foe.team[foe.active],t.c.i,log,b,t.i);}
      t.a.acted=true;const tr=b.trace;b.trace=null;exits(b,log);
      if(onAction&&await onAction(logs,tr))return null;
    }
    b.p.forEach(s=>endTurn(s.team[s.active],log));
    // Countdown is checked after both actions; switching clears the mark before this point.
    const marked=b.p.map((s,i)=>({s,i,c:s.team[s.active]})).filter(x=>x.c.hp>0&&x.c.perish>0)
      .sort((a,z)=>b.trickRoom>0?stat(a.c,'spe')-stat(z.c,'spe'):stat(z.c,'spe')-stat(a.c,'spe'));
    for(const m of marked){m.c.perish--;log(`${m.c.name}: Death Mark countdown ${m.c.perish}.`);if(m.c.perish===0){log(`${m.c.name} is claimed by the Death Mark!`);hurt(m.c,m.c.hp,log);}}
    if(b.arena&&--b.arena.turns<=0){log(`${b.arena.kind} Domain fades.`);b.arena=null;}
    if(b.trickRoom>0&&--b.trickRoom===0)log('Time Cage fades.');
    b.p.forEach((s,i)=>{if(b.tailwind[i]>0&&--b.tailwind[i]===0){s.team.forEach(c=>c.tailwind=0);log(`${s.name}'s Sky Current fades.`);}});
    exits(b,log);
  }
  b.choice=[null,null];
  const alive=b.p.map(s=>s.team.some(c=>c.hp>0));
  if(!alive[0]||!alive[1])return {logs,winner:alive[0]?x:alive[1]?y:'draw'};
  const dead=b.p.map(s=>s.team[s.active].hp<=0);
  b.forced=dead.some(Boolean);
  if(!b.forced||!b.counted){b.turn+=b.counted?0:1;}
  if(b.forced){b.need=dead;b.counted=true;}
  else{b.counted=false;b.need=[true,true];}
  if(b.turn>MAXT)return {logs,winner:tiebreak(b,log)};
  return {logs};
}

module.exports={begin,entry,BURN_ATK,SEAL_SPA,DOT,blocked,usable,fallback,step,left,prio,movePrio,MAXT,IDX,setStage,NAMES,rnd,chance,has,make,stat,eff,change,boost,inflict,hurt,heal,enter,attack,use,endTurn,exits};
