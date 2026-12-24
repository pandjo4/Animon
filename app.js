const {SN,STN,fxText,STATUS_CARDS,EFFECT_CARDS}=Info;   // shared with the tests: see info.js
const $=id=>document.getElementById(id);
let D,team=[];const pend={};
// storage can be blocked (private mode) or hold garbage from an old version: every read/write is guarded
const lsGet=k=>{try{return localStorage.getItem(k);}catch{return null;}},lsSet=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
const ssGet=k=>{try{return sessionStorage.getItem(k);}catch{return null;}},ssSet=(k,v)=>{try{sessionStorage.setItem(k,v);}catch{}},ssDel=k=>{try{sessionStorage.removeItem(k);}catch{}};
const jsonArr=k=>{try{const v=JSON.parse(lsGet(k));return Array.isArray(v)?v:[];}catch{return [];}};
team=jsonArr('team').filter(x=>typeof x==='string').slice(0,5);
let ws,token=ssGet('token');
const TC={Martial:'#9a3412',Weapon:'#94a3b8',Fire:'#ef4444',Water:'#3b82f6',Earth:'#854d0e',Wind:'#86efac',Lightning:'#facc15',Ice:'#bfdbfe',Nature:'#16a34a',Poison:'#a855f7',Beast:'#d97706',Psychic:'#ec4899',Spirit:'#818cf8',Demon:'#9f1239',Divine:'#fde68a',Cosmic:'#4338ca',Space:'#7c3aed',Time:'#0d9488',Sound:'#fb923c',Light:'#fef08a',Shadow:'#475569',Tech:'#22d3ee',Energy:'#e879f9',Reality:'#f43f5e',Neutral:'#9ca3af'};
const ink=h=>{const n=parseInt(h.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)>150?'#16122e':'#fff'};
const pill=t=>`<span class="tp" style="--t:${TC[t]};--ink2:${ink(TC[t])}">${t}</span>`;
const E=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const tid=e=>e.split(':')[0],SL=['HP','ATK','DEF','SPA','SPD','SPE'];
const CAT={P:'Physical',S:'Special',X:'Status'};
const cols=c=>`--c1:${TC[c.types[0]]};--c2:${TC[c.types[1]||c.types[0]]}`;
const bars=c=>c.stats.map((v,i)=>`<div class="st"><b>${SL[i]}</b><span class="bar"><i style="width:${Math.min(100,v/1.4)}%;background:hsl(${Math.min(v,140)},80%,52%)"></i></span><em>${v}</em></div>`).join('');
const powVar=m=>/^byhp/.test(m.fx||'')?'Power varies':m.fx==='monster'?'Power 80 / 120':/^first\d+$/.test(m.fx||'')?`Power ${m.power} / ${m.fx.slice(5)}`:null;
const mvStat=m=>`${powVar(m)||(m.power?'Power '+m.power:m.fx&&m.fx.startsWith('fix')?'Fixed dmg':'Power -')} · Acc ${m.acc||'-'} · PP ${m.pp}`;
const IMG={};
function blank(id){const c=D.chars[id],t=c.name.split(' ').map(w=>w[0]).join('').slice(0,2);
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="76" height="104"><rect width="76" height="104" fill="${TC[c.types[0]]}"/><text x="38" y="63" font-size="30" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="${ink(TC[c.types[0]])}">${t}</text></svg>`);}

const FORM={ultra:['#dbeafe','#64748b','ULTRA INSTINCT'],kurama:['#fbbf24','#c2410c','KURAMA MODE'],shukaku:['#fde68a','#92400e','SHUKAKU MODE']};
const formArt=f=>FORM[f]?'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 408"><rect width="300" height="408" fill="${FORM[f][1]}"/><path d="M150 20L190 120L270 80L235 190L290 260L220 270L240 380L150 320L60 380L80 270L10 260L65 190L30 80L110 120Z" fill="${FORM[f][0]}"/><text x="150" y="232" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="25" fill="#111">${FORM[f][2]}</text></svg>`):'';
const imgUrl=(id,form)=>(form&&(IMG[id+'_'+form]||(form==='titan'?titanArt(id):form==='devil'?devilArt(id):formArt(form))))||IMG[id]||'';
function face(id,form){const i=document.createElement('img');i.dataset.id=id;if(form)i.dataset.form=form;i.alt=D.chars[id].name;i.loading='lazy';i.referrerPolicy='no-referrer';
  i.onerror=()=>{i.onerror=null;i.src=blank(id);};i.src=imgUrl(id,form)||blank(id);return i;}
const paint=()=>document.querySelectorAll('img[data-id]').forEach(i=>{const u=imgUrl(i.dataset.id,i.dataset.form);if(u&&i.getAttribute('src')!==u){i.onerror=()=>{i.onerror=null;i.src=blank(i.dataset.id);};i.src=u;}});
let ac;
function beep(f,t=.12,type='square'){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.06,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t);}catch{}}
addEventListener('click',e=>{if(e.target.closest('button'))beep(440,.05,'sine');});
const prev={},out=o=>!!ws&&ws.readyState===1&&(ws.send(JSON.stringify(o)),true);
let toastT;
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true;},4500);}
const say=t=>{$('msg').textContent=t;if(document.body.classList.contains('fight'))toast(t);};   // #msg is hidden during a fight, so show a toast instead
function problems(t){
  t=t||team;
  if(t.length!==5)return `Pick ${5-t.length} more character${5-t.length===1?'':'s'} - a team needs exactly 5.`;
  const ids=t.map(tid);
  if(ids.some(i=>!Object.hasOwn(D.chars,i)))return 'Unknown character on the team.';
  if(new Set(ids).size!==5)return 'The same character cannot appear twice.';
  if(new Set(ids.map(i=>D.chars[i].name.toLowerCase())).size!==5)return 'Two characters share the same name.';
  for(const e of t){const[i,ab]=e.split(':'),c=D.chars[i];if(ab&&!c.abilities.includes(ab))return `${c.name} has an invalid ability.`;}
  return '';
}
/* ---------- saved teams + battle gate ---------- */
const MAXSAVED=10;
let saved=[],active=-1,status={mode:'idle'},lob={online:0,rooms:[]},myCode=null,tick=null;
saved=jsonArr('animonTeams');{const a=parseInt(lsGet('animonActive'),10);active=Number.isInteger(a)?a:-1;}
const persist=()=>{lsSet('animonTeams',JSON.stringify(saved));lsSet('animonActive',String(active));};
const isValid=()=>!!D&&!problems();
const isSaved=()=>isValid()&&active>=0&&!!saved[active]&&saved[active].team.join('|')===team.join('|');
const myName=()=>{let n=$('name').value.trim();if(!n){n='Player'+(100+Math.floor(Math.random()*900));$('name').value=n;}lsSet('animonName',n);return n;};
const fmt=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const link=code=>location.origin+location.pathname+'?room='+code;
function copy(text,ok){
  const done=()=>say(ok);
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,()=>prompt('Copy this:',text));
  else prompt('Copy this:',text);
}
const fill=(id,key,make)=>{const el=$(id),k=JSON.stringify(key);if(el.dataset.k!==k){el.dataset.k=k;el.replaceChildren(...make());}};
function ui(){
  if(!D)return;
  const p=problems(),sv=isSaved(),busy=status.mode!=='idle',conn=!!ws&&ws.readyState===1;
  const bd=$('badge');
  const n=team.length;
  if(p&&n<5){bd.className='badge info';bd.textContent=n?`Choose ${5-n} more character${5-n===1?'':'s'} to complete your team (${n}/5).`:'Choose 5 characters to build your team.';}   // neutral, not an error
  else if(p){bd.className='badge bad';bd.textContent='✖ '+p;}
  else if(!sv){bd.className='badge warn';bd.textContent='● Valid team - press "Save team" to unlock battles.';}
  else{bd.className='badge ok';bd.textContent='✔ Team "'+saved[active].name+'" is saved and ready.';}
  $('save').disabled=!!p;$('hint').hidden=!n;
  const can=sv&&conn&&!busy;
  for(const id of['search','bot','create'])$(id).disabled=!can;
  $('join').disabled=!can||$('code').value.trim().length<4;
  const full=!!lob.specFull,cb=$('spec');cb.disabled=full||busy;if(full&&!busy)cb.checked=false;
  $('pub').disabled=busy;
  $('pubTxt').textContent=$('pub').checked?'Listed in Open rooms':'Join by code only';
  $('specTxt').textContent=full&&!busy?`Limit reached (${lob.maxSpec}/${lob.maxSpec})`:cb.checked?'Shown in Watch live':'Nobody can watch';
  const ms=lob.matches||[];$('liveCount').textContent=`${ms.length}/${lob.maxSpec||10}`;
  fill('live',[ms,conn,busy],()=>ms.length?ms.map(x=>{
    const d=E('div','rm','<div><b></b><small></small></div><button>Watch</button>');
    d.querySelector('b').textContent=x.names.join(' vs ');d.querySelector('small').textContent='Turn '+x.turn;
    const j=d.querySelector('button');j.disabled=!conn||busy;j.onclick=()=>{if(out({t:'watch',id:x.id}))watchId=x.id;};
    return d;}):[E('div','nothing','No matches to watch right now.')]);
  $('online').textContent=conn?`${lob.online||1} online`:'offline';
  $('nsaved').textContent=saved.length;
  fill('savedList',[saved,active,sv],()=>saved.length?saved.map((t,i)=>{
    const d=E('div','sv'+(i===active&&sv?' cur':''),'<div><b></b><small></small></div><button>Load</button><button title="Delete">✕</button>');
    d.querySelector('b').textContent=t.name;
    d.querySelector('small').textContent=t.team.map(e=>D.chars[tid(e)].name).join(', ');
    const[l,x]=d.querySelectorAll('button');
    l.onclick=()=>{team=[...t.team];active=i;$('tname').value=t.name;persist();save();say('Loaded team "'+t.name+'".');};
    x.onclick=()=>{if(!confirm('Delete team "'+t.name+'"?'))return;saved.splice(i,1);if(active===i)active=-1;else if(active>i)active--;persist();ui();};
    return d;}):[E('div','nothing','No saved teams yet. Build 5 characters and press "Save team".')]);
  const rl=(lob.rooms||[]).filter(r=>!(status.mode==='room'&&r.code===myCode));
  fill('rooms',[rl,can],()=>rl.length?rl.map(r=>{
    const d=E('div','rm','<div><b></b><small></small></div><button>Join</button>');
    d.querySelector('b').textContent=r.name;d.querySelector('small').textContent='Room '+r.code+(r.spec?' · spectators allowed':'');
    const j=d.querySelector('button');j.disabled=!can;j.onclick=()=>{$('code').value=r.code;go('join');};
    return d;}):[E('div','nothing','No public rooms right now. Create one!')]);
}
function setStatus(st){
  status=st;if(tick){clearInterval(tick);tick=null;}
  const w=$('wait');w.hidden=st.mode==='idle';
  if(st.mode==='room'){
    myCode=st.code;$('roomBox').hidden=false;$('roomCode').textContent=st.code;
    $('waitTitle').textContent=st.pub?'Public room open - waiting for an opponent...':'Private room open - send the code or link to your friend.';
    say('Room '+st.code+' is open. Waiting for an opponent...');
  }else if(st.mode==='searching'){
    myCode=null;$('roomBox').hidden=true;const t0=Date.now(),f=()=>$('waitTitle').textContent='Searching for an opponent... '+fmt(Date.now()-t0);f();tick=setInterval(f,1000);
    say('Searching for an opponent...');
  }else myCode=null;
  ui();
}
/* ---------- team helpers ---------- */
const inTeam=id=>team.findIndex(t=>tid(t)===id);
const abOf=id=>{const n=inTeam(id);return(n>=0&&team[n].split(':')[1])||pend[id]||D.chars[id].ability;};
function toggle(id){const n=inTeam(id);if(n>=0)team.splice(n,1);else if(team.length<5)team.push(id+':'+abOf(id));else say('Your team is full (5/5).');save();}
function setAb(id,ab){const n=inTeam(id);if(n>=0)team[n]=id+':'+ab;else pend[id]=ab;save();openDet(id);}
function save(){lsSet('team',JSON.stringify(team));roster();if(!$('modal').hidden&&det)openDet(det,true);}
const fixAb=e=>{const[id,ab]=e.split(':'),c=D.chars[id];return id+':'+(c.abilities.includes(ab)?ab:c.ability);};
/* ---------- lobby ---------- */
const total=Search.total;
// Search text of a character: name, types, abilities, moves and the HIDDEN anime tags (never displayed, only searchable).
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const hay=c=>c._h||(c._h=' '+norm([c.name,...c.types,...c.abilities,...c.moves,...(c.tags||[])].join(' '))+' ');
// every word of the query must match: short words (1-2 letters, like "op" or "dn") only at the start of a word, longer ones anywhere
function matches(c,words){const h=hay(c);return words.every(w=>w.length<=2?h.includes(' '+w):h.includes(w));}
let sortRev=false;   // false: the sort's natural order (stats high to low, A-Z); true: reversed
function sortUi(){const k=$('sort').value,b=$('dir'),az=k==='az';b.disabled=!k;b.textContent=!k?'↕':az?(sortRev?'Z → A':'A → Z'):(sortRev?'Low → High':'High → Low');b.title=k?'Click to reverse the order':'Choose a sort first';}
function roster(){
  const q=Search.parse($('q').value),words=norm(q.text).split(' ').filter(Boolean),k=$('sort').value,val=c=>Search.statOf(c,k),dir=sortRev?-1:1;
  sortUi();
  $('roster').replaceChildren(...Object.values(D.chars).filter(c=>Search.passes(c,q.filters)&&matches(c,words)).sort((a,b)=>!k?0:dir*(k==='az'?a.name.localeCompare(b.name):val(b)-val(a))).map(c=>{
    const on=inTeam(c.id)>=0,d=E('div','char'+(on?' on':''),`<div class="ph"></div><div><h3>${c.name}</h3><div class="tps">${c.types.map(pill).join('')}</div>${bars(c)}<div class="ab">Total: <b>${total(c)}</b></div><div class="ab">Ability: <b>${abOf(c.id)}</b></div></div><button class="add">${on?'✓ In team':'+ Add'}</button>`);
    d.style.cssText=cols(c);d.querySelector('.ph').append(face(c.id));
    d.querySelector('.add').onclick=e=>{e.stopPropagation();toggle(c.id);};
    d.onclick=()=>openDet(c.id);keyOpen(d);return d;
  }));
  if(!$('roster').children.length)$('roster').append(E('div','nothing','No characters match your search.'));
  $('count').textContent=`(${team.length}/5)`;
  $('slots').replaceChildren(...Array.from({length:5},(_,n)=>{
    const t=team[n];
    if(!t){const e=E('div','slot empty',`<b>+</b><span>Slot ${n+1}</span>`);e.onclick=()=>$('q').scrollIntoView({behavior:'smooth',block:'center'});return e;}
    const id=tid(t),c=D.chars[id],ab=abOf(id),s=E('div','slot',`${n?'':`<span class="lead">${icon('ui/lead',16)} Lead</span>`}<div class="ph"></div><div class="sinfo"><b></b><div class="tps">${c.types.map(pill).join('')}</div><button class="abchip">${ab} ▾</button></div><div class="sc"><button class="up" title="Move toward the lead" aria-label="Move toward the lead">‹</button><button title="Remove" aria-label="Remove">✕</button></div>`);
    s.style.cssText=cols(c);s.querySelector('.ph').append(face(id));s.querySelector('b').textContent=c.name;
    const[b1,b2,b3]=s.querySelectorAll('button');b1.title=D.info[ab]||'Change ability';b2.disabled=!n;
    s.onclick=()=>openDet(id);keyOpen(s);b1.onclick=e=>{e.stopPropagation();openDet(id);};
    b2.onclick=e=>{e.stopPropagation();if(n){[team[n-1],team[n]]=[team[n],team[n-1]];save();}};b3.onclick=e=>{e.stopPropagation();toggle(id);};
    return s;
  }));
  ui();
}
// Enter / Space work like a tap on clickable cards (the buttons inside them keep their own behaviour)
function keyOpen(el){el.tabIndex=0;el.onkeydown=e=>{if(e.target===el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();el.click();}};}
// keys 1-4 pick a move during a battle
addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||!/^[1-4]$/.test(e.key))return;
  if(!document.body.classList.contains('fight')||!$('modal').hidden||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  const b=$('moves').children[e.key-1];if(b&&!b.disabled)b.click();
});
/* ---------- modal ---------- */
let det=null;
function modal(cls){$('sheet').className=cls||'';$('modal').hidden=false;document.body.style.overflow='hidden';}
function closeModal(){$('modal').hidden=true;det=null;logOpen=false;document.body.style.overflow='';}
$('modal').onclick=e=>{if(e.target.id==='modal'||e.target.closest('.x'))closeModal();};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeModal();});
function openDet(id,keep){
  det=id;const c=D.chars[id],cur=abOf(id),on=inTeam(id)>=0,bst=c.stats.reduce((a,b)=>a+b,0);
  modal('det');const sh=$('sheet');
  sh.innerHTML=`<button class="x">✕</button>
  <div class="dh" style="${cols(c)}"><div class="ph"></div><div><h2>${c.name}</h2><div class="tps" style="margin-bottom:10px">${c.types.map(pill).join('')}</div>${bars(c)}<div class="sub" style="margin:6px 0 0">Base stat total: <b>${bst}</b></div></div></div>
  <div class="row"><button class="pri" id="dadd" ${!on&&team.length>=5?'disabled':''}>${on?'Remove from team':team.length>=5?'Team is full':'Add to team'}</button>${on&&inTeam(id)>0?`<button id="dlead">${icon('ui/lead',20)} Make lead</button>`:''}</div>
  <h4>Abilities: pick one for this character</h4><div class="abl">${c.abilities.map(a=>`<label class="abc${a===cur?' sel':''}" data-a="${a}"><b>${a}</b>${a===c.ability?'<small>Default</small>':''}<span>${D.info[a]||''}</span></label>`).join('')}</div>
  <h4>Moves</h4><div class="mvl">${[...c.moves,...((D.devilMoves||{})[cur]||[])].map(n=>{const m=D.moves[n];return `<div class="mvi" style="--t:${TC[m.type]}"><div class="r1">${pill(m.type)}<strong>${n}</strong>${c.moves.includes(n)?'':'<small>Devil Form</small>'}<span class="tp cat" style="--t:#ffffff22;--ink2:#ddd">${catIc(m.cat)}${CAT[m.cat]}</span><span class="n">${mvStat(m)}</span></div>${fxText(m)?`<div class="fx">${fxText(m)}</div>`:''}</div>`;}).join('')}</div>`;
  sh.querySelector('.dh .ph').append(Object.assign(face(id),{}));
  $('dadd').onclick=()=>toggle(id);
  if($('dlead'))$('dlead').onclick=()=>{const n=inTeam(id);team.unshift(team.splice(n,1)[0]);save();};
  sh.querySelectorAll('.abc').forEach(l=>{l.onclick=()=>setAb(id,l.dataset.a);keyOpen(l);});
  if(keep)return;
}

/* ---------- statuses and battle effects sheet ---------- */
function openStatus(){
  det=null;logOpen=false;modal('stsheet');
  const card=x=>`<div class="stc" style="--t:${x.c};--ink2:${ink(x.c)}"><div class="sth"><span class="sti">${icon(x.i,36,'',true)}</span><span class="stn">${x.n}</span></div><p>${x.d}</p><div class="stt">${x.t.map(t=>`<span>${t}</span>`).join('')}</div>${x.im?`<small>Immune: ${x.im}</small>`:''}</div>`;
  $('sheet').innerHTML=`<button class="x">✕</button><h2>Statuses</h2><p class="sub">A character can hold only one status at a time. A status stays when the character switches out, unless its ability is Fresh Start.</p>
  <h4>Status conditions</h4><div class="stg">${STATUS_CARDS.map(card).join('')}</div>
  <h4>Battle effects</h4><div class="stg">${EFFECT_CARDS.map(card).join('')}</div>`;
}
function openChart(foeTypes=[],myTypes=[]){
  det=null;logOpen=false;const T=Object.keys(D.chart);modal();
  const strong=(a,d)=>D.chart[a][0].split(' ').includes(d),weak=(a,d)=>D.chart[a][1].split(' ').includes(d);
  const battle=foeTypes.length>0;
  $('sheet').innerHTML=`<button class="x">✕</button><h2>Type Chart</h2><p class="sub">Rows are the <b>attacking</b> move type, columns are the <b>defending</b> type. Dual-type defenders multiply both columns (x4, x1, x0.25 are possible).${battle?' <b>White outlines</b> mark the opponent\'s type (columns) and your active character\'s type (rows).':''}</p>
  <div class="tcw"><table class="tc"><thead><tr><th class="corner rh">ATTACK ↓<br>DEFENSE →</th>${T.map(t=>`<th><span class="ch${foeTypes.includes(t)?' foe':''}" style="--t:${TC[t]};--ink2:${ink(TC[t])}">${t}</span></th>`).join('')}</tr></thead><tbody>${T.map(a=>`<tr><th class="rh"><span class="rt${myTypes.includes(a)?' me':''}" style="--t:${TC[a]};--ink2:${ink(TC[a])}">${a}</span></th>${T.map((d,i)=>`<td data-c="${i}" class="${strong(a,d)?'a':weak(a,d)?'b':''}${foeTypes.includes(d)?' foe':''}" title="${a} → ${d}">${strong(a,d)?'2×':weak(a,d)?'½':''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="legend"><span><i style="background:#4ade8033;color:#86efac;box-shadow:inset 0 0 0 1px #4ade8088">2×</i>Super effective (x2)</span><span><i style="background:#fb5b7833;color:#fda4af;box-shadow:inset 0 0 0 1px #fb5b7888">½</i>Not very effective (x0.5)</span><span><i style="background:#ffffff0d"></i>Neutral (x1)</span></div>`;
  const tb=$('sheet').querySelector('tbody');
  tb.onmouseover=e=>{const td=e.target.closest('td');tb.querySelectorAll('.hc').forEach(x=>x.classList.remove('hc'));if(td)tb.querySelectorAll(`td[data-c="${td.dataset.c}"]`).forEach(x=>x.classList.add('hc'));};
}
$('tc').onclick=()=>D&&openChart();
$('stx').onclick=()=>D&&openStatus();
$('bstat').onclick=()=>D&&openStatus();
$('bchart').onclick=()=>D&&foeNow&&openChart(foeNow.types,meNow.types);
$('fullLog').onclick=e=>{e.stopPropagation();openLog();};
$('recent').onclick=()=>{recentOpen=!recentOpen;renderRecent();};
$('noticeX').onclick=()=>{$('notice').hidden=true;};
/* ---------- battle ---------- */
const hpColor=p=>p>50?'#4ade80':p>20?'#ffcf3f':'#fb5b78';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- icons: /icons/<folder>/<name>.png (128 px) and <name>-s.png (48 px) ----------
   ICONV is filled in by server.js with the content hash of every icon file, so a new picture gets a new URL (?v=...). */
const ICONV=/*ICONVER*/{};
// icon('status/burn',36) -> <img>. Up to 24 px the small 48 px file is used (log, chips), above that the 128 px one.
// A key without a picture (a plain emoji) is shown as text, so a missing icon never breaks the page.
function icon(key,px,cls,lazy){
  const small=px<=24,f=small?key+'-s':key,v=ICONV[f];
  if(!v)return `<span class="ic-fb">${esc(key)}</span>`;
  return `<img class="ic${cls?' '+cls:''}" src="/icons/${f}.png?v=${v}" alt="${esc(key.split('/')[1].replace(/-/g,' '))}" width="${px}" height="${px}"${lazy?' loading="lazy"':''} decoding="async" draggable="false">`;
}
const ic=(name,px=16,cls)=>icon('status/'+name,px,cls),icLog=(name,px=20,cls)=>icon('log/'+name,px,cls),icField=(name,px=24,cls)=>icon('field/'+name,px,cls);
const SI={brn:'burn',psn:'poison',frz:'freeze',par:'paralysis',slp:'sleep',bld:'bleed',seal:'seal',cnf:'confusion',chl:'frostbite',bln:'blind',fear:'fear'};
const catIc=(cat,px=16)=>({P:icon('move/physical',px),S:icon('move/special',px),X:icon('move/status',px)}[cat]||'');   // move category: Physical / Special / Status
const siIcon=(s,px=16)=>SI[s]?ic(SI[s],px):'●';
// same maths as eff() in engine.js: x2 per super-effective type, x0.5 per resisted type
const effMult=(type,defTypes)=>defTypes.reduce((m,d)=>{const r=D.chart[type];return r?m*(r[0].split(' ').includes(d)?2:r[1].split(' ').includes(d)?.5:1):m;},1);
const EFL={4:'×4',2:'×2',.5:'×½',.25:'×¼'};
const efBadge=(m,foe,atk)=>{
  if(m&&m.cat==='S'&&foe.ability==='Anti-Magic')return `<span class="ef q" title="Anti-Magic: special attacks do 0 damage to ${esc(foe.name)}">×0</span>`;
  if(!m||m.cat==='X'||(m.fx||'').startsWith('fix'))return '';     // no damage formula, no type multiplier
  let e=effMult(m.type,foe.types);if(atk&&atk.ability==='Exorcist Eye'&&e<1)e=1;   // same rule as the engine
  if(e===1||!EFL[e])return '';
  return `<span class="ef ${e>=4?'x4':e>1?'x2':e<=.25?'q':'h'}" title="${e>1?'Super effective':'Not very effective'} against ${esc(foe.name)}">${EFL[e]}</span>`;
};
const chipsHtml=c=>
  (c.form==='ultra'?'<span class="chip up">Ultra Instinct · DMG ×2</span>':'')+
  (c.form==='shukaku'?'<span class="chip up">Shukaku Mode · SPE/SPD ×1.5</span>':'')+
  (c.form==='kurama'?'<span class="chip up">Kurama Mode · SPE/SPA ×1.5</span>':'')+
  (c.tired?'<span class="chip bad">Exhausted</span>':'')+
  (c.voided>0?`<span class="chip bad">Unlimited Void (${c.voided})</span>`:'')+
  (c.bored>0?`<span class="chip up">Boredom ${c.bored}/3</span>`:'')+
  (c.form==='monster'?`<span class="chip bad">${icLog('monster-point',16)} Monster Point · ATK ×2.5</span>`:'')+
  (c.form==='titan'&&D.titans&&D.titans[c.ability]?`<span class="chip bad">${ic('titan-form')} ${esc(c.ability)} · ${SN[D.titans[c.ability]]} MAX</span>`:'')+
  (c.form==='devil'&&D.devils&&D.devils[c.ability]?`<span class="chip bad">${ic('titan-form')} Devil Form · ${SN[D.devils[c.ability]]} MAX</span>`:'')+
  (c.ability==='Celestial Queen'&&c.stacks>0?`<span class="chip up">${icLog('stat-stages',16)} Celestial Stack ×${c.stacks} (+${c.stacks*10}%)</span>`:'')+
  (c.status?`<span class="chip bad">${siIcon(c.status)} ${STN[c.status]}</span>`:'')+
  (c.mod?`<span class="chip ${c.mod.stage>0?'up':'bad'}">${c.mod.stage>0?icLog('stat-stages',16):'▼'} ${SN[c.mod.stat]} ${c.mod.stage>0?'+':''}${c.mod.stage}</span>`:'')+
  (c.intim>0?`<span class="chip bad">${ic('intimidated')} ATK -25% (${c.intim})</span>`:'')+
  (c.perish>0?`<span class="chip bad">${ic('death-mark')} Death Mark ${c.perish}</span>`:'');
let fnI=0;const FN_X=[0,-30,26,-14,32,-26];
function floatNum(host,n){const e=E('div','dmg'+(n>0?' heal':''),(n>0?'+':'-')+Math.abs(n));e.style.marginLeft=FN_X[fnI++%FN_X.length]+'px';host.append(e);setTimeout(()=>e.remove(),1200);}
const pipsMine=(team,active)=>team.map((c,i)=>`<i class="pip${c.hp>0?'':' out'}${i===active?' cur':''}" title="${esc(c.name)}"></i>`).join('');
const pipsFoe=left=>Array.from({length:5},(_,i)=>`<i class="pip${i<left?'':' out'}"></i>`).join('');
function fighter(side,c,title,pips){
  const root=$(side==='me'?'me':'foe');let p=prev[side],d=root.firstElementChild;
  const now=Math.max(0,c.hp/c.max*100),fresh=!d||!p||p.id!==c.id;
  if(fresh){
    d=E('div','fighter enter '+side,`<div class="ph"></div><div class="fi"><span class="who"></span><h3>${c.name}</h3> <span class="tps"></span><div class="hpt"><span>HP</span><span class="chips"></span><span class="num"></span></div><div class="hp"><i></i></div><div class="ab"></div><div class="pips"></div></div>`);
    d.querySelector('.ph').append(face(c.id,c.form));root.replaceChildren(d);
  }
  d.style.cssText=cols(c);d.querySelector('.who').textContent=title;
  d.querySelector('.tps').innerHTML=c.types.map(pill).join('');
  d.querySelector('.num').textContent=`${c.hp} / ${c.max}`;
  d.querySelector('.chips').innerHTML=chipsHtml(c);
  d.querySelector('.ab').innerHTML=`<b>${c.ability}</b>: ${D.info[c.ability]||''}`+(c.sub?`<br><b>${c.sub}</b>: ${D.info[c.sub]||''}`:'');
  d.classList.toggle('form',!!c.form);
  if(!fresh&&(p.form||null)!==(c.form||null)){   // transformation: swap the portrait right now
    const im=d.querySelector('.ph img');if(c.form)im.dataset.form=c.form;else delete im.dataset.form;
    const u=imgUrl(c.id,c.form);if(u)im.src=u;
    im.animate([{filter:'brightness(3)',transform:'scale(1.25)'},{filter:'none',transform:'scale(1)'}],{duration:700});
  }
  if(pips!==undefined)d.querySelector('.pips').innerHTML=pips;
  const fill=d.querySelector('.hp i');
  if(fresh){fill.style.transition='none';fill.style.width=now+'%';fill.offsetWidth;fill.style.transition='';}
  else fill.style.width=now+'%';
  fill.style.background=hpColor(now);
  // damage / heal number over the portrait, plus one short blink on damage
  if(!fresh&&c.hp!==p.hp){
    floatNum(d.querySelector('.ph'),c.hp-p.hp);
    if(c.hp<p.hp){d.querySelector('.ph img').animate([{opacity:1},{opacity:.25},{opacity:1}],{duration:280});beep(110,.2,'sawtooth');}
  }
  prev[side]={id:c.id,hp:c.hp,form:c.form||null};
}
function showFighters(m,s){
  fighter('foe',m.foe.c,`${m.foe.name} · ${m.foe.left} left`,s?pipsFoe(m.foe.left):undefined);
  fighter('me',m.you,'You',s?pipsMine(s.you.team,s.you.active):undefined);
}

/* ---- battle zones: Sky Current wind, Light / Dark domains; both sides see both players' effects ---- */
const ZK={Light:{c:'light',i:'light-domain',n:'Light Domain',h:'<i class="l-rays"></i><i class="l-spark"></i><i class="l-spark"></i><i class="l-spark"></i><i class="l-spark"></i><i class="l-spark"></i>'},
  Dark:{c:'dark',i:'dark-domain',n:'Dark Domain',h:'<i class="d-stars"></i><i class="d-stars b"></i><i class="d-cloud"></i><i class="d-cloud b"></i><i class="d-moon"></i><i class="d-shoot"></i>'}};
/* Time Cage (Hit, Shikamaru): reverse Speed order. Unlike Light/Dark it can run together with a domain and with Sky Current, so it is its own layer drawn on top: counter-clockwise clock, rewind arrows */
const TIME='<i class="tm"><i class="t-flash"></i><i class="t-face"></i><i class="t-face b"></i><i class="t-hand"></i><i class="t-hand h"></i><i class="t-rew" style="--y:14%">«««</i><i class="t-rew" style="--y:46%;animation-delay:-2.1s">«««</i><i class="t-rew" style="--y:78%;animation-delay:-4.2s">«««</i></i>';
// Sandstorm of Grain: a light layer (two dunes, a few gusts and grains; only transform/opacity animate), drawn above domains and Time Cage
const SAND='<i class="sd"><i class="sd-dune"></i><i class="sd-gust"></i><i class="sd-gust b"></i>'+Array.from({length:10},(_,n)=>`<i class="sd-grain" style="top:${8+(n*37)%84}%;animation-delay:-${(n*.53).toFixed(2)}s;animation-duration:${(2.6+n%4*.5).toFixed(1)}s"></i>`).join('')+'</i>';
const WIND='<svg class="wind-svg" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
 ['M-20 40 C80 5 140 90 240 45 S380 5 470 45 S570 85 640 35 c25-25-10-38-22-15','M-20 95 C60 70 150 130 250 92 S400 60 500 100 S590 125 640 90','M-20 150 C90 120 130 185 250 148 S390 115 480 150 S580 170 640 140 c22-22-12-34-22-14','M-20 195 C70 170 170 215 270 190 S420 160 520 192 S600 205 640 180','M-20 120 C100 100 170 150 290 118 S420 96 520 122 S610 140 640 118'].map(p=>`<path pathLength="500" d="${p}"/>`).join('')+'</svg>';
function fxLayers(s){
  const f=s.field&&ZK[s.field.kind]?s.field:null,tr=s.trickRoom>0?s.trickRoom:0;
  let any=false;
  for(const [z,t,tw,sd] of [['zoneFoe','tabFoe',s.foeTailwind,s.foeSand],['zoneMe','tabMe',s.tailwind,s.sand]]){
    const zone=$(z),tab=$(t);if(!zone)continue;
    const wind=tw>0,sig=(f?f.kind:'')+(wind?'W':'')+(tr?'T':'')+(sd?'S':'');
    if(zone.dataset.sig!==sig){
      zone.dataset.sig=sig;zone.classList.remove('on','windy','light','dark','time','sand');void zone.offsetWidth;
      zone.innerHTML=(wind?WIND:'')+(f?ZK[f.kind].h:'')+(tr?TIME:'')+(sd?SAND:'');
      if(sig)zone.classList.add('on');if(wind)zone.classList.add('windy');if(f)zone.classList.add(ZK[f.kind].c);if(tr)zone.classList.add('time');if(sd)zone.classList.add('sand');
    }
    const tabSig=sig+'|'+(f?f.turns:'')+'|'+(wind?tw:'')+'|'+(tr||'');
    if(tab.dataset.sig!==tabSig){tab.dataset.sig=tabSig;
      tab.innerHTML=(wind?`<b class="wind">${icField('sky-current')} Sky Current · <em>${tw}</em></b>`:'')+(f?`<b class="${ZK[f.kind].c}">${icField(ZK[f.kind].i)} ${ZK[f.kind].n} · <em>${f.turns}</em></b>`:'')+(tr?`<b class="time">${icField('time-cage')} Time Cage · <em>${tr}</em></b>`:'')+(sd?'<b class="sand">Sandstorm of Grain</b>':'');}
    any=any||!!sig;
  }
  $('arena').classList.toggle('fxon',any);$('arena').classList.toggle('dk',!!f&&f.kind==='Dark');
}
/* team trackers in the free corners of the arena (desktop); phones use the pips inside each card */
function teams(s){
  $('foeTeam').innerHTML=`<h4>${esc(s.foe.name)}</h4><div class="big">${s.foe.left}<small style="font-size:14px;letter-spacing:0"> of 5 left</small></div><div class="pips">${pipsFoe(s.foe.left)}</div>`;
  const box=E('div','mates');
  s.you.team.forEach((c,i)=>{
    const m=E('div','mate'+(i===s.you.active?' cur':'')+(c.hp>0?'':' out'),`<span></span><div class="mini-hp"><i></i></div><small></small>`);
    m.prepend(face(c.id,c.form));m.querySelector('span').textContent=c.name.split(' ')[0];
    const pct=Math.max(0,c.hp/c.max*100),f=m.querySelector('i');f.style.width=pct+'%';f.style.background=hpColor(pct);
    m.querySelector('small').innerHTML=c.status?siIcon(c.status,14):'';m.title=`${c.name}: ${c.hp}/${c.max} HP`;
    box.append(m);
  });
  $('meTeam').replaceChildren(E('h4','','Your team'),box);
}
/* ---- turn timer ---- */
let dl=0,tmax=60000,tmr=null;
function tickTimer(){
  const t=$('timer'),left=Math.max(0,dl-Date.now()),sec=Math.ceil(left/1000);
  $('timerBar').style.width=(left/tmax*100)+'%';$('timerNum').textContent=sec+' s';
  t.classList.toggle('low',sec<=10);t.classList.toggle('mid',sec>10&&sec<=20);
  if(!left)clearInterval(tmr);
}
function startTimer(ms,tot){
  clearInterval(tmr);const t=$('timer');
  if(!ms){t.classList.add('off');return;}
  t.classList.remove('off');dl=Date.now()+ms;tmax=Math.max(tot||60000,ms);tmr=setInterval(tickTimer,250);tickTimer();
}
/* ---- battle log: kept per turn, rendered with icons; last 3 lines under the fighters ---- */
let logGroups=[],lastSig='',logOpen=false;
const RULES=[   // [pattern, CSS class, icon in /icons/log/]
  [/Monster Point/,'crit','monster-point'],[/Fish-Man Instinct|Master of the Sea/,'field','sea-instinct'],[/King Engine|frightened/,'stat','king-engine'],[/hurt by recoil/,'dmgn','recoil'],
  [/^Super effective!/,'sup','super-effective'],[/^Not very effective/,'res','not-very-effective'],[/^Critical hit/,'crit','critical'],
  [/fainted!$|claimed by the Death Mark/,'ko','faint'],
  [/^Missed!|^No effect|^No target|failed/,'miss','miss'],
  [/^Damage: \d+/,'dmgn','damage'],[/^Hits: \d+/,'dmgn','multi-hit'],
  [/restores \d+ HP|thawed out|wakes up/,'heal','heal'],
  [/afflicted with|is frozen|is paralyzed|fast asleep|frostbitten|hurt itself|Mirror Trap|Death Mark|is trapped|hit by the Sandstorm|Fear|ATK -25%/,'stat','status-afflicted'],
  [/: (ATK|DEF|SPA|SPD|SPE|Evasion|Accuracy) [+-]?\d|replaced|Calm Flow/,'stat','stat-change'],
  [/Domain|Arena|Sky Current|Time Cage|empowered/,'field','field'],
  [/sends out|Tactical Retreat/,'sys','switch'],
  [/Turn limit|Remaining team HP|forfeit|left the match|inactive/,'end','match-end'],
];
function lineRow(l){
  let m=/^(.+) uses (.+)\.$/.exec(l);
  if(m){const mv=D.moves[m[2]];return `<div class="lr move" style="--t:${mv?TC[mv.type]:'#8b8bd8'}"><i>${icLog('move')}</i><span><em>${esc(m[1])}</em> uses <em>${esc(m[2])}</em></span></div>`;}
  const r=RULES.find(x=>x[0].test(l));
  return `<div class="lr ${r?r[1]:'sys'}"><i>${r?icLog(r[2]):'•'}</i><span>${esc(l)}</span></div>`;
}
function addLog(lines){
  const sig=JSON.stringify(lines);if(sig===lastSig)return;lastSig=sig;   // a resumed connection replays the last state
  for(const l of lines){
    const t=/^Turn (\d+)$/.exec(l);
    if(t){logGroups.push({title:'Turn '+t[1],rows:[]});continue;}
    if(!logGroups.length)logGroups.push({title:'Battle start',rows:[]});
    logGroups[logGroups.length-1].rows.push(l);
  }
}
let recentOpen=false;
function renderRecent(){
  const g=logGroups[logGroups.length-1];
  $('recentTurn').textContent=g?g.title:'';
  const rows=g?g.rows:[];
  $('recentLines').innerHTML=rows.length?(recentOpen?rows:rows.slice(-3)).map(lineRow).join(''):'<div class="nothing">Nothing has happened yet.</div>';
  $('recent').classList.toggle('open',recentOpen);
  if(logOpen)openLog();
}
function openLog(){
  logOpen=true;modal('logsheet');det=null;
  $('sheet').innerHTML=`<button class="x">✕</button><h2>Battle log</h2><p class="sub">Every turn of this match.</p><div id="logFull">${logGroups.map(g=>`<div class="lt">${esc(g.title)}</div>${g.rows.map(lineRow).join('')}`).join('')}</div>`;
  const f=$('logFull');f.scrollTop=f.scrollHeight;
}
/* ---- render one state message ---- */
let foeNow=null,meNow=null;
// power shown on a move button: resolves 'depends on the foe's base HP' and the Monster Point form the same way the engine does
function powBattle(m,foe,a){
  const bh=/^byhp(\d+)$/.exec(m.fx||'');
  if(bh&&D.chars[foe.id])return 'Pow '+Math.max(40,Math.min(125,Math.round(D.chars[foe.id].stats[0]*bh[1]/100)));
  if(m.fx==='serious')return 'Pow '+(m.power+40*(a.bored||0));
  if(m.fx==='monster')return 'Pow '+(a.form==='monster'?120:80);
  if(/^first\d+$/.test(m.fx||''))return `Pow ${m.power}/${m.fx.slice(5)}`;   // the second number applies when this move goes before the foe's
  return m.power?'Pow '+m.power:'Pow -';
}
function render(s){
  const a=s.you.team[s.you.active],foe=s.foe.c;foeNow=foe;meNow=a;
  showFighters({foe:s.foe,you:a},s);teams(s);fxLayers(s);
  const act=(kind,i)=>{out({t:'choice',kind,i});lock();};
  // Frostbite: status moves cannot be used. When nothing is left to use (no PP, or only blocked status moves) Last Stand takes over.
  const can=s.need&&!s.result,forced=a.hp<=0||!s.need,frost=a.status==='chl';
  const isBlk=n=>frost&&D.moves[n]&&D.moves[n].cat==='X';
  const none=a.moves.every((n,i)=>a.pp[i]<=0||isBlk(n)),noPP=a.pp.every(n=>n<=0);
  $('moves').replaceChildren(...(none?['Last Stand']:a.moves).map((n,i)=>{
    const m=D.moves[n],blk=!none&&isBlk(n),b=E('button','mv2'+(blk?' blk':''),m?`<div class="r1"><strong>${n}</strong><span>${efBadge(m,foe,a)}${pill(m.type)}</span></div><div class="r2">${catIc(m.cat)} ${CAT[m.cat]} · ${powBattle(m,foe,a)} · Acc ${m.acc||'-'} · PP ${a.pp[i]}/${m.pp}</div><div class="r3">${blk?ic('frostbite',16)+' Blocked by Frostbite (status moves cannot be used)':fxText(m)}</div>`:`<div class="r1"><strong>Last Stand</strong>${pill('Neutral')}</div><div class="r2">${noPP?'No PP left':'No usable moves (Frostbite)'}</div>`);
    if(m)b.style.setProperty('--t',TC[m.type]);
    b.disabled=!can||forced||(!none&&(a.pp[i]<=0||blk));b.onclick=()=>act('move',none?-1:i);return b;
  }));
  $('bench').replaceChildren(...s.you.team.map((c,i)=>{
    const b=E('button','bn',`<span class="ph"></span><span><b></b><small>${c.hp}/${c.max} HP ${c.status?'· '+STN[c.status]:''}</small></span>`);
    b.querySelector('b').textContent=c.name;b.querySelector('.ph').append(face(c.id,c.form));b.style.borderColor=TC[c.types[0]];
    b.disabled=!can||(a.hp>0&&a.trap>0)||i===s.you.active||c.hp<=0;b.onclick=()=>act('switch',i);return b;
  }));
  const fx=[s.field?`${s.field.kind} Domain · ${s.field.turns} turns`:null,s.trickRoom>0?`Time Cage · ${s.trickRoom} turns`:null,s.tailwind>0?`Your Sky Current · ${s.tailwind} turns`:null,s.foeTailwind>0?`Their Sky Current · ${s.foeTailwind} turns`:null,s.sand?'Sandstorm of Grain on your side':null,s.foeSand?'Sandstorm of Grain on their side':null].filter(Boolean);
  $('fieldFx').innerHTML=fx.map(x=>`<span>${esc(x)}</span>`).join('');
  $('turnTxt').textContent=s.result?'Match over':`Turn ${s.turn}`;
  const who=$('turnWho');who.textContent=s.result||(s.need?'Your move':'Waiting for opponent...');who.className=s.need&&!s.result?'mine':'';
  startTimer(s.result?0:s.ms,s.tot);
  $('again').hidden=!s.result;if(s.result)beep(s.result==='Victory!'?880:180,.6,'triangle');
  addLog(s.log);renderRecent();
  battleOver=!!s.result;
  s.result?ssDel('inMatch'):ssSet('inMatch','1');
}
let battleOver=false;
function lock(){document.querySelectorAll('#moves button,#bench button').forEach(b=>b.disabled=true);}
/* ---------- spectating: a read-only view with public information only ---------- */
let watchId=null,wRows=[];
function watchView(on){
  document.body.classList.toggle('watching',on);$('watch').hidden=!on;
  if(on){$('battle').hidden=true;$('lobby').hidden=true;document.body.classList.remove('fight');}
}
function wDraw(m){
  $('wSides').replaceChildren(...m.p.map(s=>{
    const c=s.c,now=Math.max(0,c.hp/c.max*100);
    const d=E('div','wf',`<span class="ph"></span><div><small></small><h3></h3><div>${c.types.map(pill).join('')}</div><div>HP ${c.hp} / ${c.max} <span class="chips">${chipsHtml(c)}</span></div><div class="hp"><i></i></div></div>`);
    d.style.cssText=cols(c);d.querySelector('.ph').append(face(c.id,c.form));
    d.querySelector('small').textContent=`${s.name} · ${s.left} of 5 left`;d.querySelector('h3').textContent=c.name;
    const f=d.querySelector('.hp i');f.style.width=now+'%';f.style.background=hpColor(now);
    return d;}));
  const fx=[m.field?`${m.field.kind} Domain · ${m.field.turns} turns`:null,m.trickRoom>0?`Time Cage · ${m.trickRoom} turns`:null,...m.p.map((s,i)=>m.tailwind[i]>0?`${s.name}: Sky Current · ${m.tailwind[i]} turns`:null),...m.p.map((s,i)=>m.sand&&m.sand[i]?`${s.name}: Sandstorm of Grain`:null)].filter(Boolean);
  $('wFx').innerHTML=fx.map(x=>`<span>${esc(x)}</span>`).join('');
}
function wState(m){
  if(m.full){watchId=m.id;wRows=[];closeModal();watchView(true);scrollTo(0,0);}
  else if(m.id!==watchId)return;   // late message for a match we already left
  wDraw(m);wRows.push(...m.log);
  const box=$('wLog');box.innerHTML=wRows.map(l=>/^Turn \d+$/.test(l)?`<div class="lt">${esc(l)}</div>`:lineRow(l)).join('');box.scrollTop=box.scrollHeight;
  $('wTurn').textContent=m.result?'Match over':'Turn '+m.turn;
  $('wWho').textContent=m.result||'Spectating';
  if(m.full)say('You are watching a live match.');
}
function stopWatch(){watchId=null;watchView(false);show(false);ui();}
$('wBack').onclick=()=>{out({t:'unwatch'});stopWatch();};

function show(fight){
  watchId=null;watchView(false);
  document.body.classList.toggle('fight',fight);$('battle').hidden=!fight;$('lobby').hidden=fight;
  if(!fight){clearInterval(tmr);$('toast').hidden=true;}
}
function resetBattle(){
  $('me').replaceChildren();$('foe').replaceChildren();['zoneFoe','zoneMe','tabFoe','tabMe'].forEach(i=>{$(i).dataset.sig='';$(i).className=i[0]=='z'?'zone':'ztab';$(i).innerHTML='';});logGroups=[];lastSig='';recentOpen=false;logOpen=false;battleOver=false;
  closeModal();setStatus({mode:'idle'});$('notice').hidden=true;show(true);
}

/* ---------- data (plain HTTP, cached by the browser) + socket (session and battles only) ---------- */
let lastBoot=null,restarted=false,lostWait='idle',firstHello=true;
lastBoot=ssGet('boot');
function showNotice(t){$('noticeTxt').textContent=t;$('notice').hidden=false;}
const getJSON=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r.json();});
async function loadData(){const[d,i]=await Promise.all([getJSON('/api/data'),getJSON('/api/images')]);D=d;Object.assign(IMG,i.images);}
function initData(){   // runs once, right after the data arrived
  team=team.filter(i=>Object.hasOwn(D.chars,tid(i))).map(fixAb).filter((e,n,a)=>a.findIndex(x=>tid(x)===tid(e))===n).slice(0,5);
  const an=saved[active]&&saved[active].name;
  saved=saved.slice(0,MAXSAVED).filter(t=>t&&typeof t.name==='string'&&Array.isArray(t.team)&&t.team.every(e=>typeof e==='string'&&Object.hasOwn(D.chars,tid(e)))).map(t=>({name:t.name,team:t.team.map(fixAb)})).filter(t=>!problems(t.team));
  active=an?saved.findIndex(t=>t.name===an):-1;
  if(!saved.length&&!problems()){saved=[{name:'My Team',team:[...team]}];active=0;}   // keep existing players unblocked
  persist();
  if(active>=0&&!$('tname').value)$('tname').value=saved[active].name;
  roster();
}
let rcT=null,backoff=1000;
function connect(){
clearTimeout(rcT);
if(ws&&ws.readyState<2)return;   // already open or opening: never run two sockets
const sock=ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host);
sock.onopen=()=>{backoff=1000;};
sock.onerror=()=>{try{sock.close();}catch{}};
sock.onmessage=e=>{
  if(sock!==ws)return;
  let m;try{m=JSON.parse(e.data);}catch{return;}
  if(!m||typeof m!=='object')return;
  try{
  if(m.t==='hello'){
    restarted=!!lastBoot&&lastBoot!==m.boot;lastBoot=m.boot;ssSet('boot',m.boot);
    fresh=m.token;
    if(token)out({t:'resume',token});else ssSet('token',token=m.token);
    setStatus({mode:'idle'});
    if(!firstHello)getJSON('/api/images').then(i=>{Object.assign(IMG,i.images);paint();}).catch(()=>{});
    firstHello=false;
    if(restarted&&lostWait!=='idle')showNotice(`The server was restarted, so your ${lostWait==='room'?'room was closed':'search was cancelled'}. Create a room or search again.`);
    lostWait='idle';
    if(!$('battle').hidden){/* resumed inside a match: server will send the state */}
    else if(invite){$('code').value=invite;ui();say('Invite to room '+invite+(isSaved()?' - press "Join room".':' - build and save a team first, then press "Join room".'));invite=null;}
    else say(isSaved()?'Team ready. Pick a battle mode!':'Build a team of 5 characters and save it.');
    ui();}
  else if(m.t==='resumed'){token=m.token;ssSet('token',token);}
  else if(m.t==='gone'){
    // the server does not know this session: it restarted (deploy, or the free plan woke up) or the 60 s reconnect window ran out
    let wasIn=!$('battle').hidden;wasIn=wasIn||ssGet('inMatch')==='1';ssDel('inMatch');
    ssSet('token',token=fresh);show(false);setStatus({mode:'idle'});
    if(wasIn)showNotice(restarted?'The server was restarted, so your match was lost. Start a new match.':'Your match ended while you were disconnected. Start a new match.');
    say(isSaved()?'Team ready. Pick a battle mode!':'Build a team of 5 characters and save it.');}
  else if(m.t==='status')setStatus(m);
  else if(m.t==='spec')wState(m);
  else if(m.t==='specAnim'){if(m.id===watchId)wDraw(m);}
  else if(m.t==='specEnd'){stopWatch();say(m.msg);}
  else if(m.t==='lobby'){lob=m;ui();}
  else if(m.t==='anim'){showFighters(m);fxLayers(m);}
  else if(m.t==='images'){Object.assign(IMG,m.images);paint();}
  else if(m.t==='state'){if($('battle').hidden||(battleOver&&!m.result))resetBattle();render(m);}
  else if(m.t==='wait'){const w=$('turnWho');w.textContent='Waiting for opponent...';w.className='';lock();}   // also after a reconnect: the choice is already in
  else if(m.t==='error'){say('⚠ '+m.msg);}
  else if(m.msg)say(m.msg);
  }catch(err){console.error('message handler:',err);}   // one bad message must not break the rest of the session
};
sock.onclose=()=>{
  if(sock!==ws)return;
  lostWait=status.mode==='room'?'room':status.mode==='searching'?'search':'idle';
  say('Connection lost, reconnecting...');lock();setStatus({mode:'idle'});
  clearTimeout(rcT);rcT=setTimeout(connect,backoff);backoff=Math.min(8000,Math.round(backoff*1.7));   // 1s, 1.7s, 2.9s ... max 8s
};
}
// phones freeze sockets in the background: reconnect the moment the tab is visible / the network is back
const wake=()=>{if(D&&(!ws||ws.readyState>1)){backoff=1000;connect();}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});
addEventListener('online',wake);addEventListener('pageshow',wake);
async function start(){
  say('Loading...');
  while(!D){try{await loadData();}catch{say('Could not load the game data, retrying...');await new Promise(r=>setTimeout(r,2000));}}
  initData();connect();
}
let fresh,invite=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5)||null;
if(invite)try{history.replaceState(null,'',location.pathname);}catch{}
$('name').value=(lsGet('animonName')||'').slice(0,20);
for(const id of['pub','spec']){const c=$(id);c.checked=lsGet('animon_'+id)==='1';c.onchange=()=>{lsSet('animon_'+id,c.checked?'1':'0');ui();};}
start();
$('again').onclick=()=>out({t:'rematch'});
const go=t=>{
  if(!D||!ws||ws.readyState!==1)return say('Not connected yet - please wait a moment.');
  const p=problems();if(p)return say('⚠ '+p);
  if(!isSaved())return say('⚠ Save your team first (button "Save team").');
  if(status.mode!=='idle')return say('You are already searching or in a room. Cancel first.');
  if(t==='join'&&$('code').value.trim().length<4)return say('⚠ Enter the room code first.');
  out({t,team,name:myName(),code:$('code').value,pub:$('pub').checked,spec:$('spec').checked&&!$('spec').disabled});
};
for(const t of['search','create','join','bot'])$(t).onclick=()=>go(t);
let qT=null;
$('q').oninput=()=>{clearTimeout(qT);qT=setTimeout(()=>D&&roster(),120);};   // no full re-render on every keystroke
$('sort').onchange=()=>{sortRev=false;D&&roster();};
$('dir').onclick=()=>{if($('sort').value){sortRev=!sortRev;D&&roster();}};
$('stop').onclick=()=>{out({t:'leave'});setStatus({mode:'idle'});say('Cancelled.');};
$('back').onclick=()=>{
  if($('again').hidden&&!confirm('Leave the match? You will forfeit.'))return;
  out({t:'leave'});ssDel('inMatch');setStatus({mode:'idle'});show(false);say(isSaved()?'Team ready. Pick a battle mode!':'Build a team of 5 characters and save it.');
};
$('save').onclick=()=>{
  const p=problems();if(p)return say('⚠ '+p);
  const n=$('tname').value.trim().slice(0,20)||('Team '+(saved.length+1)),i=saved.findIndex(t=>t.name.toLowerCase()===n.toLowerCase());
  if(i>=0){saved[i]={name:n,team:[...team]};active=i;}
  else{if(saved.length>=MAXSAVED)return say('⚠ You can keep up to '+MAXSAVED+' saved teams - delete one first.');saved.push({name:n,team:[...team]});active=saved.length-1;}
  $('tname').value=n;persist();ui();say('Team "'+n+'" saved. Choose Find match, Create room or Join room.');
};
$('copyCode').onclick=()=>myCode&&copy(myCode,'Room code copied.');
$('copyLink').onclick=()=>myCode&&copy(link(myCode),'Invite link copied - send it to your friend.');
$('code').oninput=()=>{const c=$('code');c.value=c.value.toUpperCase().replace(/[^A-Z0-9]/g,'');ui();};
$('code').onkeydown=e=>{if(e.key==='Enter'&&!$('join').disabled)go('join');};
$('name').onchange=()=>{if($('name').value.trim())myName();};
function exportText(){
  const payload={format:'ANIMON_TEAM',version:1,team:team.map(entry=>{const [id,ability]=entry.split(':');return {id,ability:ability||D.chars[id].ability};})};
  return 'ANIMON TEAM EXPORT\n'+JSON.stringify(payload,null,2)+'\n';
}
function importText(raw){
  let t;
  try{
    const clean=raw.trim().replace(/^ANIMON TEAM EXPORT\s*/i,'');
    if(clean.startsWith('{')){const obj=JSON.parse(clean);if(obj.format!=='ANIMON_TEAM'||!Array.isArray(obj.team))throw Error('Unknown export format');t=obj.team.map(x=>`${x.id}:${x.ability||D.chars[x.id]?.ability||''}`);}
    else t=clean.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean);
  }catch(e){say('Could not read this team file: '+e.message);return;}
  const bad=problems(t);if(bad)return say('Invalid team: '+bad);
  team=t;save();say('Team imported successfully.');
}
$('exp').onclick=()=>{if(team.length!==5)return say('Build a full team before exporting.');const blob=new Blob([exportText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='animon-team.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);$('io').value=exportText();say('Team export downloaded.');};
$('imp').onclick=()=>importText($('io').value);
$('pickfile').onclick=()=>$('filein').click();
$('filein').onchange=async e=>{const f=e.target.files?.[0];if(f){importText(await f.text());e.target.value='';}};
$('random').onclick=()=>{
  if(!D)return;
  const all=Object.values(D.chars);for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
  const names=new Set(),pool=all.filter(c=>{const n=c.name.toLowerCase();return !names.has(n)&&names.add(n);}).slice(0,5);
  team=pool.map(c=>c.id+':'+c.abilities[Math.floor(Math.random()*c.abilities.length)]);
  save();say('Random team generated. Five characters, random abilities.');
};

/* ---------- layout helpers: accordions, mobile action bar ---------- */
const mq=matchMedia('(max-width:900px)');
function accs(){document.querySelectorAll('details.acc').forEach(d=>{d.open=mq.matches?d.id==='battleBox':d.id!=='ioBox';});}
accs();mq.addEventListener('change',accs);
const _setStatus=setStatus;setStatus=function(st){_setStatus(st);if(st.mode!=='idle')$('battleBox').open=true;};
let mba='add';
function mbar(){
  if(!D)return;
  const b=$('mbarBtn'),p=problems(),sv=isSaved();
  $('mbarTxt').textContent=`Team ${team.length}/5`;
  if(status.mode==='searching'){mba='cancel';$('mbarSub').textContent='Searching for an opponent...';b.textContent='Cancel';}
  else if(status.mode==='room'){mba='cancel';$('mbarSub').textContent='Room '+myCode+' is open';b.textContent='Cancel';}
  else if(p){mba='add';$('mbarSub').textContent=team.length<5?`Pick ${5-team.length} more`:p;b.textContent='Add';}
  else if(!sv){mba='save';$('mbarSub').textContent='Valid team, save it to battle';b.textContent='Save team';}
  else{mba='battle';$('mbarSub').textContent='Team ready';b.textContent='⚔ Battle';}
}
const _ui=ui;ui=function(){_ui();mbar();};
$('mbarBtn').onclick=()=>{
  if(mba==='cancel')$('stop').click();
  else if(mba==='save')$('save').click();
  else if(mba==='battle'){const bx=$('battleBox');bx.open=true;bx.scrollIntoView({behavior:'smooth',block:'start'});}
  else $('q').scrollIntoView({behavior:'smooth',block:'center'});
};
mbar();
