// `npm run test:forms`: Gray (Ice Devil Slayer Magic, Devil Form), Lucy (Celestial Queen) and the Titan forms.
const {E,chars,moves,withRandom,mk,duel,useOnce,runner}=require('./testkit');
const D=require('./data'),I=require('./info');
const t=runner('Forms test');
const gray=chars.gray,lucy=chars.lucy;

// ---- data ----
t.ok(!!gray&&gray.name==='Gray Fullbuster','Gray exists');
t.eq(gray.types,['Ice','Demon'],'Gray is Ice/Demon');
t.ok(gray.stats[3]>110,'Gray SPA is above 110');
t.eq(gray.abilities[0],'Ice Devil Slayer Magic','Ice Devil Slayer Magic is his default ability');
t.eq(gray.moves.map(n=>moves[n].type),['Weapon','Ice','Martial','Ice'],'basic move types');
t.eq(D.DEVIL_MOVES['Ice Devil Slayer Magic'].length,4,'four Devil moves');
t.ok(!!D.INFO['Ice Devil Slayer Magic']&&!!D.INFO['Celestial Queen'],'both new abilities have a description');
t.eq(D.DEVILS,{'Ice Devil Slayer Magic':'spa'},'the Devil table points at SPA');
t.ok(!!lucy&&lucy.name==='Lucy Heartfilia','Lucy exists');
t.eq(lucy.types,['Spirit','Divine'],'Lucy is Spirit/Divine');
t.eq(lucy.abilities[0],'Celestial Queen','Celestial Queen is her default ability');
t.eq(lucy.moves,['Urano Metria','Star Dress','Aqua Metria','Lion Brilliance'],'her four moves');
t.eq(lucy.moves.map(n=>moves[n].type),['Cosmic','Spirit','Water','Light'],'Cosmic, Spirit (no Fairy type exists), Water, Light');
t.ok(lucy.moves.every(n=>moves[n].cat==='S'),'all four are special attacks');
t.ok(gray.tags.includes('Fairy Tail')&&lucy.tags.includes('Fairy Tail'),'both are found by the Fairy Tail tag');
t.ok(I.EFFECT_CARDS.some(c=>c.n==='Devil Form')&&I.EFFECT_CARDS.some(c=>c.n==='Celestial Stack'),'the Statuses sheet explains Devil Form and Celestial Stack');

// ---- Devil Form ----
const g=(over={})=>mk({name:'Gray',types:['Ice','Demon'],ability:'Ice Devil Slayer Magic',moveNames:['Ice-Make: Floor',"Ice Devil's Laughter",'Ice-Make: Knuckle','Ice-Make: Wall'],...over});
const foe=(types)=>mk({name:'Foe',types,stats:[500,100,100,100,100,100]});
{const a=g(),d=foe(['Fire']);useOnce(a,d);t.eq(a.form,'devil','an Ice move on a Fire foe (not very effective) starts the Devil Form');}
{const a=g(),d=foe(['Neutral']);useOnce(a,d);t.eq(a.form,null,'a neutral hit does not');}
{const a=g(),d=foe(['Wind']);useOnce(a,d);t.eq(a.form,null,'a super effective hit does not');}
{const a=g(),d=foe(['Divine']);useOnce(a,d,{i:1});t.eq(a.form,'devil','a Demon move on a Divine foe (not very effective) works for any of his attacks');}
{const a=g(),d=foe(['Fire']);const b=E.stat(a,'spa');useOnce(a,d);t.eq(E.stat(a,'spa'),b*2.5,'Devil Form: SPA x2.5');t.eq(E.stat(a,'atk'),a.stats[1]+20,'ATK is unchanged');}
{const a=g(),d=foe(['Fire']);useOnce(a,d);E.boost(a,'spa',-3,()=>{},false);t.eq(E.stat(a,'spa'),(a.stats[3]+20)*2.5,'a stage on SPA no longer counts in Devil Form');}
{const a=g(),d=foe(['Fire']),log=[];useOnce(a,d);const bb=duel(a,d);E.enter(bb.p[0],0,bb.p[1],()=>{});t.eq(a.form,'devil','the form survives a switch');}
{const a=g({ability:'Holy Vessel'}),d=foe(['Fire']);useOnce(a,d);t.eq(a.form,null,'without the ability nothing happens');}
{const a=g(),d=foe(['Fire']);const l1=useOnce(a,d);t.ok(l1.some(x=>/Devil Form/.test(x)),'the log announces it');const l2=useOnce(a,d);t.ok(!l2.some(x=>/awakens/.test(x)),'only once');}
{const a=g(),d=foe(['Fire']);d.hp=1;useOnce(a,d);t.eq(a.form,'devil','a hit that knocks the foe out still counts when the damage was not very effective');}
{const a=mk({name:'Gray',types:['Ice','Demon'],ability:'Ice Devil Slayer Magic',moveNames:['Serious Series Punch']}),d=foe(['Divine']);useOnce(a,d);t.eq(a.form,null,'fixed-damage moves have no effectiveness, so they never trigger it');}

// ---- Celestial Queen ----
const lc=(ab='Celestial Queen',names=['Aqua Metria'])=>mk({name:'Lucy',types:['Neutral'],ability:ab,moveNames:names,stats:[100,100,100,100,100,100]});
const dmg=(a,d)=>{const h=d.hp;useOnce(a,d,{rand:0});return h-d.hp;};
{const a=lc(),b=lc('None'),soft=()=>mk({name:'Foe',types:['Neutral'],stats:[900,100,100,100,10,100]}),d1=soft(),d2=soft();   // low SPD: big damage, so rounding is negligible
  const x1=dmg(a,d1),y=dmg(b,d2);t.ok(Math.abs(x1/y-1.1)<0.02,`first attack: +10% (${(x1/y).toFixed(3)})`);t.eq(a.stacks,1,'one stack after one attack');
  const x2=dmg(a,d1),y2=dmg(b,d2);t.ok(Math.abs(x2/y2-1.2)<0.02,`second attack: +20% (${(x2/y2).toFixed(3)})`);t.eq(a.stacks,2,'two stacks');
  const x3=dmg(a,d1),y3=dmg(b,d2);t.ok(Math.abs(x3/y3-1.3)<0.02,'third attack: +30%');}
{const a=lc('Celestial Queen',['Time Cage','Aqua Metria']),d=foe(['Neutral']);useOnce(a,d,{i:0,b:duel(a,d)});t.eq(a.stacks,0,'a status move gives no stack');}
{const a=lc(),d=foe(['Neutral']);d.hp=d.max=100000;for(let k=0;k<15;k++)useOnce(a,d,{rand:0});t.eq(a.stacks,D.STACK_CAP,'stacks stop at the cap (10)');}
{const a=lc(),d=foe(['Neutral']);useOnce(a,d);useOnce(a,d);const bb=duel(a,d);E.enter(bb.p[0],0,bb.p[1],()=>{});t.eq(a.stacks,0,'switching out removes the stacks');}
{const a=lc('None'),d=foe(['Neutral']);useOnce(a,d);t.eq(a.stacks||0,0,'other abilities never gain stacks');}
{const a=lc(),d=foe(['Neutral']),l=useOnce(a,d);t.ok(l.some(x=>/Celestial Stack \(1\)/.test(x)),'the log shows the stack');}
{const a=lc('Celestial Queen',['Aqua Metria']),d=foe(['Neutral']);a.status='slp';a.sleep=2;useOnce(a,d);t.eq(a.stacks,0,'an attack that never happens (asleep) gives no stack');}
{const a=E.make('lucy:Celestial Queen');t.eq(a.stacks,0,'a new battle starts at zero');}

// ---- Titan form (Attack Titan ... Colossal Titan) ----
for(const [id,ab,k] of [['eren','Attack Titan','atk'],['reiner','Armored Titan','def'],['annie','Female Titan','spa'],['ymir','Jaw Titan','spe'],['armin','Colossal Titan','spd']]){
  const c=E.make(`${id}:${ab}`);c.team=[c];const base=E.stat(c,k);
  E.hurt(c,Math.floor(c.max*0.2),()=>{});t.eq(c.form,null,`${ab}: still human at 80%`);
  E.hurt(c,Math.floor(c.max*0.1),()=>{});t.eq(c.form,'titan',`${ab}: transforms below 75%`);
  t.eq(E.stat(c,k),base*2.5,`${ab}: ${k.toUpperCase()} x2.5`);
}
{const c=E.make('eren:Guts');c.team=[c];E.hurt(c,Math.floor(c.max*0.5),()=>{});t.eq(c.form,null,'Eren with Guts does not transform');}

// ---- Devil moves and Ice-Make: Wall ----
{const a=g(),d=foe(['Fire']);useOnce(a,d);t.eq(a.moves,D.DEVIL_MOVES['Ice Devil Slayer Magic'],'Devil Form swaps the moves');t.eq(a.pp,a.moves.map(n=>moves[n].pp),'with fresh PP');}
{const a=g({moveNames:['Ice-Make: Wall']});a.hp=10;useOnce(a,foe(['Neutral']));t.eq(a.hp,10+Math.floor(a.max*0.1),'Wall heals 10%');t.eq(a.mod,{stat:'def',stage:2},'and gives DEF +2');}
// ---- Gray's Devil moves (v33 numbers) ----
{const m=moves;
 t.eq([m['Glittering Ice'].power,m['Glittering Ice'].type],[110,'Ice'],'Glittering Ice: Ice, power 110');
 t.eq([m["Ice Devil's Zeroth Destruction Bow"].type,m["Ice Devil's Zeroth Destruction Bow"].power,m["Ice Devil's Zeroth Destruction Bow"].fx],['Ice',80,'frz100'],'Zeroth Destruction Bow: Ice, power 80, inflicts Freeze');
 t.eq([m["Ice Devil's Zeroth Destruction Fist"].type,m["Ice Devil's Zeroth Destruction Fist"].power,m["Ice Devil's Zeroth Destruction Fist"].fx],['Martial',25,'hit2-5'],'Zeroth Destruction Fist: Martial, power 25, 2 to 5 hits');
 t.eq(m["Ice Devil's Laughter"].power,80,"Ice Devil's Laughter: power 80");}
{const a=mk({name:'Gray',types:['Ice'],moveNames:["Ice Devil's Zeroth Destruction Bow"]}),d=mk({name:'Foe',types:['Neutral'],stats:[900,100,100,100,100,100]});useOnce(a,d);t.eq(d.status,'frz','the Bow freezes the target');}
{const a=mk({name:'Gray',types:['Martial'],moveNames:["Ice Devil's Zeroth Destruction Fist"]}),d=mk({name:'Foe',stats:[900,100,100,100,100,100]}),l=useOnce(a,d);const n=+/Hits: (\d)/.exec(l.join('|'))[1];t.ok(n>=2&&n<=5,'the Fist hits 2 to 5 times');}

// ---- Anti-Magic (Asta) ----
t.eq(chars.asta.abilities,['Iron Body','Brute Impact','Anti-Magic'],'Asta: Iron Body, Brute Impact, Anti-Magic');
t.ok(!!D.INFO['Anti-Magic'],'Anti-Magic has a description');
const am=(ab='Anti-Magic')=>mk({name:'Asta',types:['Weapon'],ability:ab,stats:[300,100,100,100,100,100]});
const sp=(names,over={})=>mk({name:'Mage',types:['Neutral'],moveNames:names,...over});
{const a=sp(['Aqua Metria']),d=am(),l=useOnce(a,d);t.eq(d.hp,d.max,'a special attack does 0 damage');t.ok(l.some(x=>/Anti-Magic/.test(x)),'the log says why');}
{const a=sp(['Aqua Metria']),d=am('Iron Body');useOnce(a,d);t.ok(d.hp<d.max,'without the ability the same attack hurts');}
{const a=sp(['Bored Jab']),d=am();useOnce(a,d);t.ok(d.hp<d.max,'a physical attack still hurts');}
{const a=sp(['Star Dress']),d=am();useOnce(a,d);t.eq([d.hp,d.mod],[d.max,null],'side effects of a negated special attack (SPD drop) do nothing');}
{const a=sp(['Ice Devil\'s Zeroth Destruction Bow']),d=am();useOnce(a,d);t.eq([d.hp,d.status],[d.max,null],'a negated special attack does not freeze either');}
{const a=sp(['Ice Devil\'s Zeroth Destruction Fist']),d=am();useOnce(a,d);t.eq(d.hp,d.max,'every hit of a multi-hit special move is negated');}
{const a=sp(['Time Cage']),d=am(),bb=duel(a,d);useOnce(a,d,{b:bb});t.ok(bb.trickRoom>0,'status moves are not attacks and still work');}
{const d=am();d.status='brn';E.endTurn(d,()=>{});t.ok(d.hp<d.max,'damage over time still hurts');}
{const d=am();d.status='psn';E.endTurn(d,()=>{});t.ok(d.hp<d.max,'poison still hurts');}

t.done();
