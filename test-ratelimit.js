// `npm run test:ratelimit`: the per-IP limiter and the client IP detection (ratelimit.js).
const RL=require('./ratelimit'),{runner}=require('./testkit');
const t=runner('Rate-limit test');
let now=1000;const clock=()=>now;

// fixed window counter
{
  const l=RL.limiter(3,10000,clock);
  t.ok(l.take('1.1.1.1').ok&&l.take('1.1.1.1').ok&&l.take('1.1.1.1').ok,'first 3 requests pass');
  const r=l.take('1.1.1.1');t.ok(!r.ok,'4th request in the window is refused');t.eq(r.retry,10,'retry-after is the time left in the window (seconds)');
  t.ok(l.take('2.2.2.2').ok,'another IP has its own counter');
  now+=4000;t.eq(l.take('1.1.1.1').retry,6,'retry-after shrinks as time passes');
  now+=6000;t.ok(l.take('1.1.1.1').ok,'a new window starts after windowMs');
  now+=20000;l.sweep();t.eq(l.size,0,'sweep() forgets old windows (no memory leak)');
}
// open connections
{
  const c=RL.counter(2);
  t.ok(c.enter('a')&&c.enter('a'),'two connections allowed');t.ok(!c.enter('a'),'third one refused');t.ok(c.enter('b'),'other IP is independent');
  c.leave('a');t.ok(c.enter('a'),'a slot is free again after a connection closes');
  c.leave('a');c.leave('a');c.leave('b');t.eq(c.size,0,'counter forgets IPs with no open connections');
  c.leave('zzz');t.eq(c.count('zzz'),0,'leave() on an unknown IP does nothing');
}
// client IP
{
  const req=(xff,addr='10.0.0.1')=>({headers:xff===undefined?{}:{'x-forwarded-for':xff},socket:{remoteAddress:addr}});
  t.eq(RL.clientIp(req(undefined,'::ffff:5.6.7.8')),'5.6.7.8','no proxy header: socket address (IPv4-mapped form cleaned)');
  t.eq(RL.clientIp(req('9.9.9.9, 10.1.1.1')),'9.9.9.9','default: first address of X-Forwarded-For');
  t.eq(RL.clientIp(req('6.6.6.6, 9.9.9.9, 10.1.1.1'),1),'10.1.1.1','1 trusted proxy: the last address');
  t.eq(RL.clientIp(req('6.6.6.6, 9.9.9.9, 10.1.1.1'),2),'9.9.9.9','2 trusted proxies: second from the right');
  t.eq(RL.clientIp(req('9.9.9.9'),3),'9.9.9.9','more hops than addresses: the first one');
  t.ok(RL.clientIp(req('x'.repeat(500))).length<=64,'a long forged header is cut');
}
// settings from the environment
{
  const keep={...process.env};
  process.env.RATE_HTTP='5';process.env.RATE_LIMIT='off';process.env.TRUST_PROXY_HOPS='2';
  const L=RL.LIMITS();t.eq(L.http[0],5,'RATE_HTTP overrides the default');t.ok(L.off,'RATE_LIMIT=off switches limits off');t.eq(L.hops,2,'TRUST_PROXY_HOPS is read');
  process.env.RATE_HTTP='junk';t.eq(RL.LIMITS().http[0],300,'invalid values fall back to the default');
  for(const k of ['RATE_HTTP','RATE_LIMIT','TRUST_PROXY_HOPS'])if(keep[k]===undefined)delete process.env[k];else process.env[k]=keep[k];
}
t.done();
