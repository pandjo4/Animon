// Startup / CI check for data.js. Run it alone with `npm run check`; server.js runs it before listening.
// Errors stop the server (so a typo fails the Render deploy instead of breaking a match later).
// Warnings are only printed.
const FX=[/^(exhaust|void|serious|bored|sale|mana)$/,/^wall$/,
  /^$/,/^pr-?\d$/,/^\+(atk|def|spa|spd|spe)\d$/,/^hit[1-9]-[1-9]$/,/^fix\d+$/,
  /^(atk|def|spa|spd|spe|accu)-\d$/,/^(atk|def|spa|spd|spe)-\d:\d+$/,
  /^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear|bln)(\d+)?$/,
  /^(heal|talk|snore|shield|trap|perish|lightfield|darkfield|trickroom|tailwind|eva\+1|coffin|burial|sand|monster|smoke|sacbld)$/,
  /^drain\d*$/,/^recoil\d+$/,/^byhp\d+$/,/^first\d+$/,/^fakeout$/
];
function checkData({chars,moves,CHART,INFO,ISSUES=[],INSTINCTS=[],TITANS={},ANIME=null,DEVIL_MOVES={}}){
  const errors=[...ISSUES],warnings=[];
  const types=Object.keys(CHART),isType=t=>types.includes(t);

  // type chart
  for(const [t,row] of Object.entries(CHART)){
    if(!Array.isArray(row)||row.length!==2){errors.push(`CHART "${t}": needs [strong, weak] lists.`);continue;}
    const [s,w]=row.map(x=>x.split(' ').filter(Boolean));
    for(const d of [...s,...w])if(!isType(d))errors.push(`CHART "${t}": unknown type "${d}".`);
    for(const d of s)if(w.includes(d))errors.push(`CHART "${t}": "${d}" is both strong and weak.`);
  }

  // titan abilities
  for(const [a,k] of Object.entries(TITANS)){
    if(!INFO[a])errors.push(`TITANS "${a}": no description in INFO.`);
    if(!['atk','def','spa','spd','spe'].includes(k))errors.push(`TITANS "${a}": "${k}" is not a stat.`);
    if(!Object.values(chars).some(c=>c.abilities.includes(a)))warnings.push(`Titan ability "${a}" is not available to any character.`);
  }

  // moves
  for(const m of Object.values(moves)){
    const w=`Move "${m.name}"`;
    if(!m.name)errors.push('A move has an empty name.');
    if(!isType(m.type))errors.push(`${w}: unknown type "${m.type}".`);
    if(!['P','S','X'].includes(m.cat))errors.push(`${w}: category must be P, S or X (got "${m.cat}").`);
    for(const k of ['power','acc','pp'])if(!Number.isFinite(m[k])||m[k]<0)errors.push(`${w}: ${k} is not a valid number.`);
    if(m.acc>100)errors.push(`${w}: accuracy above 100.`);
    if(m.pp<1)errors.push(`${w}: PP must be at least 1.`);
    if(m.cat!=='X'&&!(m.power>0)&&!/^fix\d+$/.test(m.fx||''))errors.push(`${w}: damaging move without power.`);
    const fx=m.fx||'';
    if(/\s/.test(fx))errors.push(`${w}: effect "${fx}" has a space; the engine only reads the first word.`);
    else if(!FX.some(r=>r.test(fx)))errors.push(`${w}: effect "${fx}" is not understood by the engine.`);
    const h=/^hit(\d)-(\d)$/.exec(fx);if(h&&+h[1]>+h[2])errors.push(`${w}: effect "${fx}" has min above max.`);
  }

  // characters
  const names=new Map(),used=new Map();
  for(const c of Object.values(chars)){
    const w=`Character "${c.id}"`;
    if(!/^[a-z0-9_]+$/.test(c.id))errors.push(`${w}: id may only contain a-z, 0-9 and _.`);
    if(!c.name)errors.push(`${w}: empty name.`);
    const key=(c.name||'').toLowerCase();
    if(names.has(key))errors.push(`${w}: name "${c.name}" is already used by "${names.get(key)}".`);else names.set(key,c.id);
    if(!c.types.length||c.types.length>2||!c.types.every(isType))errors.push(`${w}: types must be 1-2 known types (got "${c.types.join('/')}").`);
    if(c.types.length===2&&c.types[0]===c.types[1])errors.push(`${w}: both types are the same.`);
    if(c.stats.length!==6||c.stats.some(v=>!Number.isFinite(v)||v<=0))errors.push(`${w}: needs 6 positive stats (HP,ATK,DEF,SPA,SPD,SPE).`);
    if(c.moves.length!==4)errors.push(`${w}: has ${c.moves.length} moves, needs exactly 4.`);
    if(new Set(c.moves).size!==c.moves.length)errors.push(`${w}: lists the same move twice.`);
    for(const n of c.moves){
      if(n==='')errors.push(`${w}: empty move name (stray ";"?).`);
      else if(!Object.hasOwn(moves,n))errors.push(`${w}: move "${n}" does not exist.`);
      else{const u=used.get(n);if(u)warnings.push(`Move "${n}" is used by both "${u}" and "${c.id}".`);else used.set(n,c.id);}
    }
    if(!Array.isArray(c.tags)||!c.tags.length||c.tags.some(t=>typeof t!=='string'||!t.trim()))errors.push(`${w}: needs at least one hidden anime tag (add its id to ANIME_RAW in data.js).`);
    if(c.stats.some(v=>v>200))warnings.push(`${w}: a base stat above 200 looks like a typo.`);
    if(c.abilities.length!==3||new Set(c.abilities).size!==3)errors.push(`${w}: needs 3 different abilities (has: ${c.abilities.join(', ')}).`);
    for(const a of c.abilities)if(!a||!INFO[a])errors.push(`${w}: ability "${a}" has no description in INFO.`);
  }
  for(const [a,list] of Object.entries(DEVIL_MOVES)){
    if(list.length!==4)errors.push(`Devil moves of "${a}": needs exactly 4.`);
    for(const n of list){if(!Object.hasOwn(moves,n))errors.push(`Devil move "${n}" does not exist.`);used.set(n,a);}
  }
  for(const n of Object.keys(moves))if(!used.has(n))warnings.push(`Move "${n}" is not used by any character.`);
  if(ANIME)for(const id of Object.keys(ANIME))if(!Object.hasOwn(chars,id))errors.push(`ANIME_RAW: unknown character id "${id}".`);
  const allAb=new Set([...Object.values(chars).flatMap(c=>c.abilities),...INSTINCTS]);
  for(const a of Object.keys(INFO))if(!allAb.has(a))warnings.push(`Ability "${a}" has a description but no character uses it.`);
  return {errors,warnings};
}
function assertData(data,log=console){
  const {errors,warnings}=checkData(data);
  warnings.forEach(w=>log.warn('  warning: '+w));
  if(errors.length){
    log.error(`\nData check FAILED (${errors.length} problem${errors.length===1?'':'s'}):`);
    errors.forEach(e=>log.error('  x '+e));
    log.error('\nFix data.js and start again.\n');
    return false;
  }
  log.log(`Data check OK: ${Object.keys(chars(data)).length} characters, ${Object.keys(data.moves).length} moves.`);
  return true;
}
const chars=d=>d.chars;
module.exports={checkData,assertData};
if(require.main===module)process.exit(assertData(require('./data'))?0:1);
