// `npm run test:icons`: every icon the game refers to exists as a real, transparent PNG of the right size,
// in both sizes, and nothing in the code points at a missing file.
const fs=require('fs'),path=require('path');
const {runner}=require('./testkit'),Info=require('./info');
const t=runner('Icon test');
const dir=n=>path.join(__dirname,'icons',n);
const EXPECT={
  status:['burn','poison','freeze','paralysis','sleep','bleed','seal','confusion','frostbite','blind','fear','intimidated','trapped','death-mark','shield','titan-form','flinch'],
  log:['move','damage','super-effective','not-very-effective','critical','faint','miss','multi-hit','heal','status-afflicted','stat-change','field','switch','match-end','monster-point','sea-instinct','king-engine','recoil','stat-stages','accuracy-evasion','last-events'],
  field:['light-domain','dark-domain','time-cage','sky-current','arena'],
  move:['physical','special','status'],
  ui:['install','lead']};
// tiny PNG header reader: width, height, colour type (6 = RGBA)
function head(f){const b=fs.readFileSync(f);if(b.toString('latin1',1,4)!=='PNG')return null;return {w:b.readUInt32BE(16),h:b.readUInt32BE(20),ct:b[25],size:b.length};}
let total=0;
for(const [g,names] of Object.entries(EXPECT)){
  t.eq(fs.readdirSync(dir(g)).filter(f=>f.endsWith('.png')).length,names.length*2,`icons/${g}: ${names.length} icons in two sizes`);
  for(const n of names){
    const a=head(path.join(dir(g),n+'.png')),b=head(path.join(dir(g),n+'-s.png'));
    t.ok(a&&a.w===128&&a.h===128&&a.ct===6,`${g}/${n}.png is 128x128 RGBA`);
    t.ok(b&&b.w===48&&b.h===48&&b.ct===6,`${g}/${n}-s.png is 48x48 RGBA`);
    if(a&&b)total+=a.size+b.size;
  }
}
t.ok(total<1500*1024,`all icons together stay small (${Math.round(total/1024)} KB)`);
// the keys the code uses all exist
const has=k=>{const[g,n]=k.split('/');return !!EXPECT[g]&&EXPECT[g].includes(n);};
const cards=[...Info.STATUS_CARDS,...Info.EFFECT_CARDS];
for(const c of cards)if(c.i.includes('/'))t.ok(has(c.i),`card "${c.n}" uses an existing icon (${c.i})`);
const app=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const used=new Set();
for(const m of app.matchAll(/icon\('([a-z]+\/[a-z-]+)'/g))used.add(m[1]);   // icon('ui/lead',16), icon('move/physical',px)
for(const m of app.matchAll(/\bic\('([a-z-]+)'/g))used.add('status/'+m[1]);
for(const m of app.matchAll(/\bicLog\('([a-z-]+)'/g))used.add('log/'+m[1]);
for(const m of app.matchAll(/\bicField\('([a-z-]+)'/g))used.add('field/'+m[1]);
for(const m of app.matchAll(/\[\/.*?\/,'[a-z]+','([a-z-]+)'\]/g))used.add('log/'+m[1]);   // RULES
for(const m of app.matchAll(/i:'((?:light|dark)-domain)'/g))used.add('field/'+m[1]);
for(const m of app.matchAll(/SI=\{([^}]*)\}/g))for(const x of m[1].matchAll(/:'([a-z-]+)'/g))used.add('status/'+x[1]);
t.ok(used.size>=30,`app.js refers to ${used.size} icons`);
for(const k of used)t.ok(has(k),`app.js icon ${k} exists`);
// no emoji left for the things that now have an icon
for(const e of ['🔥','☠️','🧊','⚡','💤','🩸','🔒','💫','🥶','🙈','😱','🔻','🪤','🛡️','☀️','🌙','⏳','🌪️','🌬️','👹','💨','💚','🔄','⏱','💀','💥','💢','🎯','▲','★'])
  t.ok(!app.includes(e),'app.js no longer uses '+e);
// index.html: static icons (Install button, Last events) use versioned URLs of existing files
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
for(const m of html.matchAll(/\/icons\/([a-z]+)\/([a-z-]+)\.png\?v=\{\{icons\/\1\/\2\.png\}\}/g))t.ok(fs.existsSync(dir(m[1]+'/'+m[2]+'.png')),`index.html icon ${m[1]}/${m[2]} exists`);
t.ok(!/📜|⬇/.test(html),'index.html has no 📜 or ⬇ left');
t.done();
