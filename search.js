// Stat filters for the lobby search, e.g. `atk>100 spe<100 total>500` (the Pokemon Showdown way).
// Shared by the browser (window.Search) and by the tests (require('./search')).
// Stats are in the order of c.stats: HP, ATK, DEF, SPA, SPD, SPE. 'total' is the base stat total.
(function(root){
const STAT={hp:0,atk:1,attack:1,def:2,defense:2,spa:3,spatk:3,satk:3,spatt:3,spattack:3,spd:4,spdef:4,sdef:4,spdefense:4,spe:5,speed:5,
  total:'t',totalbase:'t',basetotal:'t',bst:'t',tot:'t'};
const OPS={'>':(a,b)=>a>b,'<':(a,b)=>a<b,'>=':(a,b)=>a>=b,'<=':(a,b)=>a<=b,'=':(a,b)=>a===b,'==':(a,b)=>a===b};
// "ATK > 100", "sp.atk>=90", "Spe<100": spaces around the operator and dots in the name are fine; a word that is not a stat name stays plain text
const RE=/([a-z][a-z.]*)\s*(>=|<=|==|>|<|=)\s*(\d+)/gi;
function parse(q){
  const filters=[];
  const text=String(q).replace(RE,(all,name,op,n)=>{
    const k=STAT[name.toLowerCase().replace(/\./g,'')];
    if(k===undefined)return all;
    filters.push({k,op,n:+n});return ' ';
  });
  return{filters,text};
}
const total=c=>c.stats.reduce((a,b)=>a+b,0);
const statOf=(c,k)=>k==='t'?total(c):c.stats[k];
const passes=(c,filters)=>filters.every(f=>OPS[f.op](statOf(c,f.k),f.n));   // every filter must hold
const api={parse,passes,statOf,total};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Search=api;
})(typeof window!=='undefined'?window:globalThis);
