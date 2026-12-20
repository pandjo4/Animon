// `npm run test:search`: the stat filters of the lobby search (atk>100 spe<100 total>500) on the real character data.
const {chars,runner}=require('./testkit');
const S=require('./search');
const t=runner('Search test');
const all=Object.values(chars);
const ids=(q)=>{const p=S.parse(q);return all.filter(c=>S.passes(c,p.filters)).map(c=>c.id);};

{const p=S.parse('ATK>100');t.eq(p.filters,[{k:1,op:'>',n:100}],'ATK>100 is parsed (upper case)');t.eq(p.text.trim(),'','nothing is left as text');}
t.eq(S.parse('atk > 100').filters.length,1,'spaces around the operator are fine');
t.eq(S.parse('sp.atk>=90').filters,[{k:3,op:'>=',n:90}],'sp.atk is SPA');
t.eq(S.parse('hp<=80 def=70').filters.map(f=>f.k),[0,2],'several filters, HP and DEF');
t.eq(S.parse('spd>90').filters[0].k,4,'spd is Sp. Def (as on Showdown)');t.eq(S.parse('speed>90').filters[0].k,5,'speed is SPE');
t.eq(S.parse('bst>500').filters[0].k,'t','bst is the total');t.eq(S.parse('totalbase>500').filters[0].k,'t','totalbase is the total');
{const p=S.parse('naruto atk>100 fire');t.eq(p.filters.length,1,'words and filters mix');t.ok(/naruto/.test(p.text)&&/fire/.test(p.text)&&!/atk/.test(p.text),'the words stay as text, the filter is removed');}
{const p=S.parse('foo>5');t.eq(p.filters.length,0,'an unknown name is not a filter');t.ok(/foo/.test(p.text),'it stays plain text');}

// the example from the request: ATK>100, Spe<100, total>500
{const r=ids('ATK>100 Spe<100 totalbase>500');
  const expect=all.filter(c=>c.stats[1]>100&&c.stats[5]<100&&c.stats.reduce((a,b)=>a+b,0)>500).map(c=>c.id);
  t.ok(r.length>0,'the example finds characters ('+r.length+')');t.eq(r,expect,'exactly the characters with ATK>100, SPE<100 and total>500');
  t.ok(r.every(id=>chars[id].stats[1]>100&&chars[id].stats[5]<100),'every result obeys the limits');}
t.eq(ids('atk>100').length,all.filter(c=>c.stats[1]>100).length,'single filter');
t.ok(ids('atk>100').length>ids('atk>100 spe<100').length,'more filters never widen the result');
t.eq(ids('atk>=100').length-ids('atk>100').length,all.filter(c=>c.stats[1]===100).length,'>= includes the edge, > does not');
t.eq(ids('spe=120').length,all.filter(c=>c.stats[5]===120).length,'= matches the exact value');
t.eq(ids('atk>999'),[],'nothing matches: an empty list');
t.eq(ids('').length,all.length,'an empty search shows everybody');
t.ok(ids('spe>=120').includes('yoruichi'),'Yoruichi (SPE 120) is found by spe>=120');
t.done();
