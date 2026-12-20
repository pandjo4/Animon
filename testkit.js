// Helpers shared by the test files: tiny hand-made characters, a one-on-one battle and a fixed random generator.
const E=require('./engine'),{chars,moves,CHART}=require('./data');
const TYPES=Object.keys(CHART);

// Run fn() with Math.random always returning v. 0 = every chance/accuracy roll succeeds and every range takes its minimum;
// 0.9999 = every chance below 100 fails, every range takes its maximum (accuracy 100 still hits).
function withRandom(v,fn){const o=Math.random;Math.random=()=>v;try{return fn();}finally{Math.random=o;}}
async function withRandomAsync(v,fn){const o=Math.random;Math.random=()=>v;try{return await fn();}finally{Math.random=o;}}

// A character with the given types/stats/moves, no ability effects and no crits.
function mk({name='Test',types=['Neutral'],stats=[100,100,100,100,100,100],ability='None',moveNames=[],crit=0}={}){
  const c=E.make('goku:'+chars.goku.abilities[0]);
  const names=moveNames.length?moveNames:['Bored Jab'];
  Object.assign(c,{name,types:[...types],stats:[...stats],ability,crit,critx:1.5,moves:names,pp:names.map(n=>moves[n].pp),max:stats[0]+75,hp:stats[0]+75,sub:null});
  return c;
}
// A battle object like the server builds it (see start() in server.js).
function duel(a,d,extra={}){
  const p=[{name:'A',team:[a],active:0},{name:'B',team:[d],active:0}];
  p.forEach(s=>s.team.forEach(c=>{if(!Object.hasOwn(c,'team'))Object.defineProperty(c,'team',{value:s.team});}));
  return {p,turn:1,afk:[0,0],need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0],...extra};
}
// a defender type that takes exactly x1 / x2 from a move of this type
const neutralTypeFor=type=>TYPES.find(t=>E.eff(type,{types:[t]})===1);
const weakTypeFor=type=>TYPES.find(t=>E.eff(type,{types:[t]})===2);
// the move with accuracy forced to 100 (0 stays 0), so tests can use rolls of 0.9999 without missing
const sure=m=>({...m,acc:m.acc?100:0});
function withMove(name,patch,fn){const o=moves[name];moves[name]={...o,...patch};try{return fn();}finally{moves[name]=o;}}

// Use move number i of attacker a once against d (accuracy forced to 100 unless sureHit is false). Returns the log lines.
function useOnce(a,d,{rand=0,b,i=0,sureHit=true}={}){
  const log=[],bb=b||duel(a,d),name=a.moves[i],m=moves[name];
  const run=()=>withRandom(rand,()=>E.attack(a,d,i,l=>log.push(l),bb,0));
  if(sureHit)withMove(name,sure(m),run);else run();
  return log;
}

// tiny test runner
function runner(title){
  let n=0,fails=0;const bad=[];
  return {
    ok(cond,msg){n++;if(!cond){fails++;bad.push(msg);}},
    eq(a,b,msg){n++;const ok=typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:JSON.stringify(a)===JSON.stringify(b);if(!ok){fails++;bad.push(`${msg} (got ${JSON.stringify(a)}, expected ${JSON.stringify(b)})`);}},
    done(){
      console.log(`${title}: ${n} checks, ${fails} failed.`);
      if(fails){bad.slice(0,40).forEach(x=>console.error('  x '+x));if(bad.length>40)console.error(`  ... and ${bad.length-40} more`);}
      process.exit(fails?1:0);
    }
  };
}
module.exports={E,chars,moves,CHART,TYPES,withRandom,withRandomAsync,mk,duel,neutralTypeFor,weakTypeFor,sure,withMove,useOnce,runner};
