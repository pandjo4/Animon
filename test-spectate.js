// Spectator mode against the real server: consent rules, the 10-match limit, privacy, cleanup.
const {spawn}=require('child_process'),WebSocket=require('ws');
const {runner}=require('./testkit'),{chars}=require('./data');
const t=runner('Spectate test'),PORT=20000+Math.floor(Math.random()*20000),team=Object.keys(chars).slice(0,5);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function client(){
  const w=new WebSocket('ws://127.0.0.1:'+PORT),c={w,msgs:[]};
  w.on('message',r=>c.msgs.push(JSON.parse(r)));await new Promise(r=>w.once('open',r));
  c.send=o=>w.send(JSON.stringify(o));c.go=(type,extra={})=>c.send({t:type,team,name:'P',...extra});
  c.last=type=>[...c.msgs].reverse().find(m=>m.t===type);return c;
}
(async()=>{
  const proc=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT,IMAGE_LOOKUP:'off',RATE_LIMIT:'off'},stdio:'ignore'});
  try{
    for(let i=0;i<60;i++){try{if((await fetch(`http://127.0.0.1:${PORT}/health`)).ok)break;}catch{}await wait(100);}
    const viewer=await client(),lob=()=>viewer.last('lobby');
    const pair=async(a,b)=>{const x=await client(),y=await client();x.go('search',{spec:a});await wait(30);y.go('search',{spec:b});await wait(350);return [x,y];};
    for(const [a,b] of [[false,false],[true,false],[false,true]]){const [x]=await pair(a,b);t.eq(lob().matches.length,0,`find match ${a}/${b} is private`);x.send({t:'leave'});await wait(350);}
    const [x,y]=await pair(true,true);t.eq(lob().matches.length,1,'both allow: listed');
    const id=lob().matches[0].id;viewer.send({t:'watch',id});await wait(100);
    const s=viewer.last('spec');t.ok(s&&s.full&&s.p.length===2,'viewer gets the match');
    t.ok(!/"team"|"pp"|"moves"/.test(JSON.stringify(s)),'no hidden information is sent');
    viewer.send({t:'choice',kind:'move',i:0});
    x.send({t:'choice',kind:'move',i:0});y.send({t:'choice',kind:'move',i:0});await wait(3500);
    t.ok(viewer.msgs.some(m=>m.t==='specAnim'),'live HP updates');t.ok(viewer.last('spec').turn>1,'turn advances');
    x.send({t:'leave'});await wait(350);
    t.ok(/wins/.test(viewer.last('spec').result),'viewer sees the result');t.eq(lob().matches.length,0,'finished match frees its slot');
    // limit: 9 running matches + 1 open room = 10 slots
    const all=[];for(let i=0;i<9;i++)all.push(await pair(true,true));
    const host=await client();host.go('create',{spec:true});await wait(350);
    t.eq(lob().specFull,true,'open room reserves the 10th slot');
    for(const type of['create','search']){const c=await client();c.go(type,{spec:true});await wait(80);t.ok(/limit/.test(c.last('error')?.msg||''),`11th ${type} with spectators is refused`);}
    const plain=await client();plain.go('create',{spec:false});await wait(80);t.eq(plain.last('status')?.mode,'room','a private room still works');
    const guest=await client();guest.go('join',{code:host.last('status').code});await wait(350);
    t.eq(lob().matches.length,10,'the reserved room becomes the 10th match');
    all[0][0].w.close();all[0][1].send({t:'leave'});await wait(350);
    t.eq(lob().matches.length,9,'slot is free again');t.eq(lob().specFull,false,'spectating can be allowed again');
  }catch(e){t.ok(false,e.stack);}
  proc.kill();t.done?t.done():t.end?.();
})();
