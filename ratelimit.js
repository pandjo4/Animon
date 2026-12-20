// Per-IP rate limiting (no dependencies). server.js uses it for HTTP requests, WebSocket connections,
// WebSocket messages and match-starting actions. Limits can be changed with environment variables on Render
// (see LIMITS below) or switched off completely with RATE_LIMIT=off.

// Fixed-window counter per key. take(key) returns {ok, retry} where retry is the number of seconds until the window resets.
function limiter(max, windowMs, now = Date.now) {
  const hits = new Map();
  return {
    max, windowMs,
    take(key) {
      const t = now();
      let h = hits.get(key);
      if (!h || t >= h.reset) { h = { n: 0, reset: t + windowMs }; hits.set(key, h); }
      h.n++;
      return { ok: h.n <= max, retry: Math.max(1, Math.ceil((h.reset - t) / 1000)), left: Math.max(0, max - h.n) };
    },
    sweep() { const t = now(); for (const [k, h] of hits) if (t >= h.reset) hits.delete(k); },
    get size() { return hits.size; },
    reset() { hits.clear(); }
  };
}

// Counts how many things (open sockets) an IP holds at the same time.
function counter(max) {
  const open = new Map();
  return {
    max,
    enter(key) { const n = (open.get(key) || 0); if (n >= max) return false; open.set(key, n + 1); return true; },
    leave(key) { const n = (open.get(key) || 0) - 1; if (n > 0) open.set(key, n); else open.delete(key); },
    count(key) { return open.get(key) || 0; },
    get size() { return open.size; }
  };
}

// The client's IP. Behind Render's proxy the socket address is the proxy, so the X-Forwarded-For header is used.
// hops = 0 (default): the first address in the header (what Express calls "trust proxy: true").
// hops = N > 0: the address added by the Nth proxy from the right, which cannot be forged by the client (set TRUST_PROXY_HOPS).
function clientIp(req, hops = 0) {
  const xff = String(req.headers['x-forwarded-for'] || '').split(',').map(s => s.trim()).filter(Boolean);
  let ip = '';
  if (xff.length) ip = hops > 0 ? xff[Math.max(0, xff.length - hops)] : xff[0];
  if (!ip) ip = (req.socket && req.socket.remoteAddress) || 'unknown';
  return ip.replace(/^::ffff:/, '').slice(0, 64);
}

const num = (name, def) => { const v = Number(process.env[name]); return Number.isFinite(v) && v > 0 ? v : def; };
const LIMITS = () => ({
  off: String(process.env.RATE_LIMIT || '').toLowerCase() === 'off',
  hops: Math.max(0, Math.floor(Number(process.env.TRUST_PROXY_HOPS) || 0)),
  http: [num('RATE_HTTP', 300), 60000],        // HTTP requests per IP per minute (one page load is about 15)
  connect: [num('RATE_WS_CONNECT', 30), 60000], // new WebSocket connections per IP per minute
  open: num('RATE_WS_OPEN', 10),                // WebSocket connections open at the same time per IP
  msg: [num('RATE_WS_MSG', 300), 10000],        // WebSocket messages per IP per 10 s
  start: [num('RATE_START', 30), 60000]         // search / create / join / bot actions per IP per minute
});

module.exports = { limiter, counter, clientIp, LIMITS };
