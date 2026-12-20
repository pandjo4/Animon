// `npm test`: data check + engine stress test (random battles with random moves AND random switching).
// Invariants checked after every round: HP is a finite number in 0..max, a fainted character never comes back,
// stat stages stay in -3..3, and every battle ends.
const {assertData}=require('./validate-data'),data=require('./data');
if(!assertData(data,{log:console.log,warn:()=>{},error:console.error}))process.exit(1);
const E=require('./engine'),{chars}=data,IDS=Object.keys(chars);
const pick=n=>IDS.slice().sort(()=>Math.random()-0.5).slice(0,n);
const N=+process.argv[2]||3000;let fails=0,rounds=0,ends=0;
function build(ids,name){const side={name,team:ids.map(id=>{const c=chars[id];return id+':'+c.abilities[Math.floor(Math.random()*3)];}).map(E.make),active:0};
  side.team.forEach(c=>Object.defineProperty(c,'team',{value:side.team}));return side;}
function choose(s,forced){
  const a=s.team[s.active],alive=s.team.map((c,i)=>i).filter(i=>i!==s.active&&s.team[i].hp>0);
  if(a.hp<=0)return{kind:'switch',i:alive[0]};
  if(!forced&&alive.length&&!(a.trap>0)&&Math.random()<0.15)return{kind:'switch',i:alive[Math.floor(Math.random()*alive.length)]};
  const ok=E.usable(a);   // like the server: no PP and Frostbite-blocked status moves are not offered
  return{kind:'move',i:ok.length?ok[Math.floor(Math.random()*ok.length)]:-1};
}
(async()=>{
  for(let g=0;g<N;g++){
    const p=[build(pick(5),'A'),build(pick(5),'B')];
    const b={p,turn:1,afk:[0,0],need:[true,true],choice:[null,null],forced:false,over:false,arena:null,trickRoom:0,tailwind:[0,0]};
    E.begin(b,()=>{});const dead=new Set();let r,guard=0;
    try{
      while(guard++<300){
        b.choice=b.p.map((s,i)=>b.need[i]?choose(s,b.forced):null);
        r=await E.step(b);rounds++;
        for(const s of b.p)for(const c of s.team){
          const key=s.name+c.id;
          if(!Number.isFinite(c.hp)||c.hp<0||c.hp>c.max)throw Error(`bad HP ${c.hp}/${c.max} on ${c.name}`);
          if(dead.has(key)&&c.hp>0)throw Error(`${c.name} came back from the dead`);
          if(c.hp===0)dead.add(key);
          if(c.mod&&(Math.abs(c.mod.stage)>3||!c.mod.stage))throw Error(`bad stage on ${c.name}`);
          if(c.ev>3||c.ev<-3||c.ac>3||c.ac<-3)throw Error(`bad evasion/accuracy on ${c.name}`);
        }
        if(r.winner){ends++;break;}
      }
      if(!r.winner)throw Error('battle did not end in 300 rounds');
    }catch(e){fails++;if(fails<=5)console.error('FAIL game',g,e.message);}
  }
  console.log(`Engine test: ${N} battles, ${rounds} rounds, ${ends} finished, ${fails} failures.`);
  process.exit(fails?1:0);
})();
