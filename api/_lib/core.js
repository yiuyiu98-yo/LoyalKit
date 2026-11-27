// Shared scan + storage helpers for Vercel Functions (files under api/_lib are not routes)
'use strict';
const dns = require('dns').promises;
const net = require('net');

const UA = 'TemplateColorEngine-Scanner/2.0 (+brand colour import)';
const LIMITS = { html: 2e6, css: 5e5, img: 5e6, upload: 3e6, sheets: 6, images: 24, timeout: 8000, redirects: 4 };

function httpErr(status, msg) { const e = new Error(msg); e.status = status; return e; }
function fail(res, e) {
  if (!e.status) console.error(e);
  res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error', code: e.code || undefined });
}

/* ---------- SSRF guard ---------- */
function isPrivate(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivate(v.slice(7));
  return v === '::' || v === '::1' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe80');
}
async function assertPublic(u) {
  if (!/^https?:$/.test(u.protocol)) throw httpErr(400, 'Only http(s) URLs are allowed');
  if (u.username || u.password) throw httpErr(400, 'Credentials in URL are not allowed');
  const host = u.hostname.replace(/^\[|\]$/g, '');
  const addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true }).catch(() => []);
  if (!addrs.length) throw httpErr(422, 'Host not found');
  if (addrs.some(a => isPrivate(a.address))) throw httpErr(403, 'Private or local addresses are not allowed');
}

/* ---------- safe fetch (manual redirects, size + time limits) ---------- */
async function safeFetch(url, { limit, accept }) {
  let u;
  try { u = new URL(url); } catch { throw httpErr(400, 'Invalid URL'); }
  for (let i = 0; i <= LIMITS.redirects; i++) {
    await assertPublic(u);
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), LIMITS.timeout);
    let res;
    try {
      res = await fetch(u, { redirect: 'manual', signal: ctl.signal, headers: { 'user-agent': UA, accept: accept || '*/*', 'accept-language': 'en-US,en;q=0.9,zh-TW;q=0.8,zh;q=0.7' } });
    } catch (e) { clearTimeout(t); const er = httpErr(504, 'Fetch failed or timed out'); er.code = 'timeout'; throw er; }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      clearTimeout(t); u = new URL(res.headers.get('location'), u); continue;
    }
    if (!res.ok) { clearTimeout(t); const e = httpErr(502, `Upstream responded ${res.status}`); if ([401, 403, 406, 429, 503].includes(res.status)) e.code = 'blocked'; throw e; }
    const len = +res.headers.get('content-length') || 0;
    if (len > limit) { clearTimeout(t); ctl.abort(); throw httpErr(413, 'Response too large'); }
    const chunks = []; let size = 0; const reader = res.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        size += value.length; if (size > limit) { ctl.abort(); throw httpErr(413, 'Response too large'); }
        chunks.push(value);
      }
    } finally { clearTimeout(t); }
    return { finalUrl: u.href, type: res.headers.get('content-type') || '', body: Buffer.concat(chunks) };
  }
  throw httpErr(508, 'Too many redirects');
}

/* ---------- image checks (by file signature, not by header) ---------- */
function sniffImage(b) {
  if (!b || b.length < 12) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'image/png';
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'image/jpeg';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (b.toString('ascii', 0, 3) === 'GIF') return 'image/gif';
  if (b.toString('ascii', 4, 8) === 'ftyp' && /avif|avis/.test(b.toString('ascii', 8, 12))) return 'image/avif';
  return null;
}
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' };
function parseDataUrl(s, limit) {
  const m = /^data:image\/[a-z0-9.+-]+;base64,([A-Za-z0-9+/=\s]+)$/i.exec(String(s || ''));
  if (!m) throw httpErr(400, 'Invalid image data');
  const buf = Buffer.from(m[1], 'base64');
  if (buf.length > limit) throw httpErr(413, 'Image too large');
  return buf;
}
const slugify = s => String(s || 'brand').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[/?#]/)[0]
  .replace(/[^a-z0-9.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'brand';

/* ---------- rate limit (Upstash Redis if configured, else per-instance memory) ---------- */
const mem = new Map();
async function limit(req, bucket, max) {
  const ip = (req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || '').split(',')[0].trim() || 'anon';
  const key = `tce:${bucket}:${ip}:${Math.floor(Date.now() / 60000)}`;
  const U = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const T = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  let n = NaN;
  if (U && T) {
    try {
      const r = await fetch(U.replace(/\/$/, '') + '/pipeline', {
        method: 'POST', headers: { authorization: 'Bearer ' + T, 'content-type': 'application/json' },
        body: JSON.stringify([['INCR', key], ['EXPIRE', key, '90']])
      });
      const j = await r.json(); n = +(j && j[0] && j[0].result);
    } catch (e) { /* fall back to memory */ }
  }
  if (isNaN(n)) { n = (mem.get(key) || 0) + 1; mem.set(key, n); if (mem.size > 5000) mem.clear(); }
  if (n > max) throw httpErr(429, 'Too many requests');
}

/* ---------- same-origin check for POST ---------- */
function originOk(req) {
  const o = req.headers.origin; if (!o) return;
  const allowed = (process.env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
  let host; try { host = new URL(o).host; } catch { throw httpErr(403, 'Bad origin'); }
  if (host === req.headers.host || allowed.includes('*') || allowed.includes(o)) return;
  throw httpErr(403, 'Origin not allowed');
}

/* ---------- HTML parsing (regex, tolerant) ---------- */
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? (m[2] ?? m[3] ?? m[4] ?? '').trim() : ''; };
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) || [];
const abs = (href, base) => { if (!href || !href.trim() || /^(data:|#|javascript:|about:)/i.test(href.trim())) return null; try { const u = new URL(href.replace(/&amp;/g, '&'), base); return /^https?:$/.test(u.protocol) ? u.href : null; } catch { return null; } };
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function parseHtml(html, base) {
  const metas = tags(html, 'meta'), links = tags(html, 'link'), imgs = tags(html, 'img');
  const meta = k => { const t = metas.find(m => [attr(m, 'name'), attr(m, 'property')].some(v => v.toLowerCase() === k)); return t ? decode(attr(t, 'content')) : ''; };
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '';
  const siteName = meta('og:site_name') || decode(title).split(/[|\-–—]/)[0].trim();
  const themeColor = meta('theme-color') || meta('msapplication-tilecolor');

  const logos = [];
  for (const l of links) {
    const rel = attr(l, 'rel').toLowerCase(); const href = abs(attr(l, 'href'), base); if (!href) continue;
    if (/apple-touch-icon|icon|mask-icon/.test(rel)) {
      const size = Math.max(0, ...(attr(l, 'sizes').match(/\d+/g) || ['0']).map(Number));
      logos.push({ url: href, source: rel, score: (rel.includes('apple') ? 300 : 100) + size });
    }
  }
  for (const t of imgs) {
    const blob = (attr(t, 'class') + ' ' + attr(t, 'id') + ' ' + attr(t, 'alt') + ' ' + attr(t, 'src')).toLowerCase();
    if (/logo/.test(blob)) { const href = abs(attr(t, 'src'), base); if (href) logos.push({ url: href, source: 'img[logo]', score: 600 }); }
  }
  logos.sort((a, b) => b.score - a.score);

  const seen = new Set(), images = [];
  const push = (url, alt, source) => {
    if (!url || seen.has(url) || images.length >= LIMITS.images) return;
    if (/\.(svg|ico|gif)(\?|$)/i.test(url) || /(pixel|tracking|spacer|blank|1x1)/i.test(url)) return;
    seen.add(url); images.push({ url, alt: decode(alt || ''), source });
  };
  push(abs(meta('og:image'), base), siteName, 'og:image');
  push(abs(meta('twitter:image'), base), siteName, 'twitter:image');
  for (const t of imgs) {
    const w = +attr(t, 'width') || 0, h = +attr(t, 'height') || 0;
    if ((w && w < 120) || (h && h < 120)) continue;
    const srcset = attr(t, 'srcset') || attr(t, 'data-srcset');
    const best = srcset ? srcset.split(',').map(s => s.trim().split(/\s+/)).sort((a, b) => (parseInt(b[1]) || 0) - (parseInt(a[1]) || 0))[0][0] : '';
    const src = best || attr(t, 'data-src') || attr(t, 'src');
    if (/logo/i.test(attr(t, 'class') + attr(t, 'alt') + src)) continue;
    push(abs(src, base), attr(t, 'alt'), 'img');
  }
  for (const m of html.matchAll(/background(?:-image)?\s*:\s*url\(\s*['"]?([^'")]+)['"]?\s*\)/gi)) push(abs(m[1], base), '', 'css-bg');

  const sheets = links.filter(l => /stylesheet/i.test(attr(l, 'rel'))).map(l => abs(attr(l, 'href'), base)).filter(Boolean).slice(0, LIMITS.sheets);
  const inlineCss = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n') +
    '\n' + [...html.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*?)\bstyle\s*=\s*"([^"]*)"/gi)].map(m => { const cls = (m[2].match(/\bclass\s*=\s*"([^"]*)"/i) || [, ''])[1].trim().split(/\s+/).filter(Boolean).map(c => '.' + c.replace(/[^\w-]/g, '')).join(''); return `${m[1].toLowerCase()}${cls}{${m[3]}}`; }).join('\n');
  const btnHints = collectButtons(html);
  btnHints.used = new Set(); for (const m of html.matchAll(/\bclass\s*=\s*["']([^"']*)["']/gi)) for (const c of m[1].split(/\s+/)) if (c) btnHints.used.add(c);
  return { siteName, themeColor, logo: logos[0] || null, images, sheets, inlineCss, btnHints };
}

/* ---------- colour extraction ---------- */
const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
const hex = (r, g, b) => '#' + [r, g, b].map(v => clamp(v).toString(16).padStart(2, '0')).join('').toUpperCase();
function toHex(s) {
  s = s.trim().toLowerCase();
  let m;
  if ((m = s.match(/^#([0-9a-f]{3,4})$/))) return hex(...m[1].slice(0, 3).split('').map(c => parseInt(c + c, 16)));
  if ((m = s.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/))) { if (m[2] && parseInt(m[2], 16) < 200) return null; return '#' + m[1].toUpperCase(); }
  if ((m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/))) {
    if (m[4] && parseFloat(m[4]) < (m[4].endsWith('%') ? 80 : 0.8)) return null; return hex(+m[1], +m[2], +m[3]);
  }
  if ((m = s.match(/^hsla?\(\s*([\d.]+)(?:deg)?[,\s]+([\d.]+)%[,\s]+([\d.]+)%/))) {
    const h = +m[1], sa = +m[2] / 100, l = +m[3] / 100, k = n => (n + h / 30) % 12, a = sa * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return hex(f(0) * 255, f(8) * 255, f(4) * 255);
  }
  return null;
}
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const sat = h => { const [r, g, b] = rgb(h).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1)); };
const dist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };

/* Elements that ARE buttons in the page markup: <button>, <input type=submit>, role="button",
   or links whose class/text looks like a call to action. Their classes (incl. Tailwind / hashed CSS-in-JS)
   and any inline / Tailwind arbitrary colours count as button colours. */
function collectButtons(html) {
  const CTA_TXT = /\b(shop|buy|add to (cart|bag|basket)|order|book|reserve|subscribe|sign ?up|register|join|get started|checkout|check out|learn more|discover|explore|view more|see more)\b|立即|購買|购买|加入購物車|加入购物车|訂購|订购|預約|预约|登記|登记|註冊|注册|選購|选购|了解更多|查看更多/i;
  const SKIP = /(close|toggle|menu|hamburger|burger|search|nav|navbar|carousel|slick|swiper|slider|arrow|prev|next|dot|pagination|icon-only|cookie|modal|popup|banner|promo|social|facebook|instagram|whatsapp|share|lang|locale|currency|accordion|tab\b|qty|quantity|wishlist|favorite)/i;
  const classes = new Map(), bg = [], fg = [];
  const take = (attrs, txt) => {
    const cls = (attrs.match(/\bclass\s*=\s*["']([^"']*)["']/i) || [, ''])[1];
    if (SKIP.test(cls) || SKIP.test(attrs.match(/\baria-label\s*=\s*["']([^"']*)["']/i)?.[1] || '')) return;
    for (const c of cls.split(/\s+/).filter(Boolean)) {
      classes.set(c, (classes.get(c) || 0) + 1);
      const tw = c.match(/^(bg|text|border)-\[(#[0-9a-f]{3,8}|rgba?\([^\]]*\))\]$/i);
      if (tw) (tw[1] === 'text' ? fg : bg).push(tw[2].replace(/_/g, ' '));
    }
    const st = (attrs.match(/\bstyle\s*=\s*["']([^"']*)["']/i) || [, ''])[1];
    const b = st.match(/background(?:-color)?\s*:\s*(#[0-9a-f]{3,8}|rgba?\([^)]*\))/i); if (b) bg.push(b[1]);
    const f = st.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-f]{3,8}|rgba?\([^)]*\))/i); if (f) fg.push(f[1]);
  };
  for (const m of html.matchAll(/<(button|a)\b([^>]*)>([\s\S]{0,400}?)<\/\1\s*>/gi)) {
    const attrs = m[2], text = m[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (m[1].toLowerCase() === 'button') { if (text || /aria-label/i.test(attrs)) take(attrs, text); continue; }
    const cls = (attrs.match(/\bclass\s*=\s*["']([^"']*)["']/i) || [, ''])[1];
    if (/role\s*=\s*["']?button/i.test(attrs) || /(btn|button|cta)/i.test(cls) || (cls && text.length <= 30 && CTA_TXT.test(text))) take(attrs, text);
  }
  for (const m of html.matchAll(/<input\b([^>]*)>/gi)) if (/type\s*=\s*["']?(submit|button)/i.test(m[1])) take(m[1], '');
  return { classes, bg, fg };
}

function extractColours(css, themeColor, hints) {
  hints = hints || { classes: new Map(), bg: [], fg: [] };
  const unesc = c => c.replace(/\\(.)/g, '$1');
  const used = hints.used && hints.used.size > 20 ? hints.used : null; // null = can't tell (JS-rendered page)
  const onPage = s => { if (!used) return true; const cs = [...s.matchAll(/\.((?:\\.|[\w-])+)/g)].map(m => unesc(m[1])); return !cs.length || cs.some(c => used.has(c)); };
  const why = new Map(); const note = (h, sel, w) => { if (!h) return; const a = why.get(h) || []; a.push({ sel: sel.slice(0, 80), w }); why.set(h, a); };
  const fromMarkup = s => { const m = s.match(/^\.((?:\\.|[\w-])+)$/); if (!m) return 0; const n = hints.classes.get(unesc(m[1])) || 0; return n ? Math.min(1, 0.5 + n * 0.25) : 0; };
  // Buttons decide Accent Color. Banner / promo / hero rules are down-weighted so campaign colours don't become the brand.
  const BTN = /(^|[\s>+~(])(button|input\[type=["']?(submit|button)["']?\])(?![\w-])|\[role=["']?button["']?\]|\[type=["']?submit["']?\]|[.#][\w-]*(btn|button|cta|submit|add-?to-?(cart|bag|basket)|add-?(cart|bag)|bag-?add|cart-?add|checkout|buy-?(now|it|button)?|shop-?now|order-?now|book-?(now|ing)|reserve|subscribe|sign-?up|register|get-?started|primary-?action|call-?to-?action|w-button|sqs-block-button|et_pb_button|wp-block-button|wp-element-button|elementor-button|shopify-payment|product-form__submit)(?![a-z])/i;
  const NOISE = /[.#][\w-]*(banner|promo|hero|slide|slider|swiper|carousel|campaign|popup|modal|announcement|marquee|countdown|sale|discount|badge|tag|label|social|facebook|instagram|whatsapp|cookie)/i;
  const STATE = /:(hover|focus|focus-visible|active|disabled|visited)|\.(disabled|is-disabled|loading)|\[disabled\]|::?(before|after|placeholder|selection)/i;
  const COLOR = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi;
  const score = new Map(), btnBg = new Map(), btnFg = new Map();
  const add = (h, w, src) => { if (!h || w <= 0) return; const e = score.get(h) || { hex: h, score: 0, bg: 0, fg: 0, sources: new Set() }; e.score += w; if (src === 'bg') e.bg += w; if (src === 'fg') e.fg += w; e.sources.add(src); score.set(h, e); };
  const addTo = (m, h, w) => { if (h) m.set(h, (m.get(h) || 0) + w); };
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const r of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = r[1].trim(); if (!sel || sel[0] === '@') continue;
    const parts = sel.split(',').map(s => s.trim());
    const markupW = Math.max(0, ...parts.map(s => STATE.test(s) ? 0 : fromMarkup(s)));
    const isBtn = markupW > 0 || parts.some(s => BTN.test(s) && !STATE.test(s));
    const noise = NOISE.test(sel);
    const liveSel = parts.some(p => onPage(p));
    const mult = (noise ? 0.15 : 1) * (liveSel ? 1 : 0.25);
    for (const decl of r[2].matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) {
      const prop = decl[1].toLowerCase(), val = decl[2];
      const kind = /^--/.test(prop) ? 'var' : /background|^bg/.test(prop) ? 'bg' : /^color$|fill|stroke/.test(prop) ? 'fg' : /border|outline|shadow/.test(prop) ? 'line' : 'other';
      const w = kind === 'var' ? (/(primary|brand|accent|main|theme)/.test(prop) ? 8 : 1) : kind === 'bg' ? 3 : kind === 'fg' ? 2 : 0.5;
      const cols = (val.match(COLOR) || []).map(toHex).filter(Boolean);
      for (const c of cols) add(c, w * mult, kind);
      if (kind === 'var' && /(btn|button|cta)/.test(prop) && !/(hover|active|focus|disabled|shadow|radius|border-width)/.test(prop)) {
        const tw = /primary|main|cta/.test(prop) ? 12 : /secondary|tertiary|ghost|outline|link/.test(prop) ? 1 : 4; for (const c of cols) { const isFg = /(text|fg|foreground|label|(^|-)on(-|$)|content|font|icon)/.test(prop); addTo(isFg ? btnFg : btnBg, c, isFg ? tw / 2 : tw); if (!isFg) note(c, prop, tw); }
      }
      if (isBtn && !/gradient/i.test(val)) {
        const live = parts.some(p => onPage(p));
        const bw = (noise ? 0.3 : 1) * (markupW && !parts.some(s => BTN.test(s)) ? markupW : 1) * (live || markupW ? 1 : 0.1);
        if (kind === 'bg') for (const c of cols) { const w2 = (lum(c) > 0.88 ? 0.3 : 3) * bw; addTo(btnBg, c, w2); note(c, sel, w2); }
        else if (kind === 'line' && /^border(-color)?$/.test(prop)) for (const c of cols) addTo(btnBg, c, (lum(c) > 0.88 ? 0.1 : 1) * bw);
        else if (prop === 'color') for (const c of cols) addTo(btnFg, c, 2 * bw);
      }
    }
  }
  const theme = toHex(themeColor || '');
  if (theme) add(theme, 40, 'theme-color');
  const mergeList = list => { const out = []; for (const c of list) { const t = out.find(m => dist(m.hex, c.hex) < 18); if (t) { t.score += c.score; t.bg += c.bg || 0; t.fg += c.fg || 0; (c.sources || []).forEach(s => t.sources.add(s)); } else out.push({ ...c, sources: new Set(c.sources || []) }); } return out; };
  const merged = mergeList([...score.values()].sort((a, b) => b.score - a.score));
  merged.forEach(c => { c.l = lum(c.hex); c.s = sat(c.hex); });
  const pick = (arr, fn) => arr.slice().sort((a, b) => fn(b) - fn(a))[0];
  const light = merged.filter(c => c.l > 0.7), dark = merged.filter(c => c.l < 0.12), vivid = merged.filter(c => c.s > 0.3 && c.l > 0.02 && c.l < 0.8);
  const background = (pick(light, c => c.bg * 2 + c.score) || { hex: '#FFFFFF' }).hex;
  const text = (pick(dark, c => c.fg * 3 + c.score * 0.3) || { hex: '#1F1F1F' }).hex;
  const brand = theme && sat(theme) > 0.2 ? theme : (pick(vivid, c => c.score * (0.5 + c.s)) || { hex: text }).hex;
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  for (const c of hints.bg.map(toHex).filter(Boolean)) addTo(btnBg, c, lum(c) > 0.88 ? 0.3 : 3);
  for (const c of hints.fg.map(toHex).filter(Boolean)) addTo(btnFg, c, 2);
  const buttons = mergeList([...btnBg].map(([hex, s]) => ({ hex, score: s })).sort((a, b) => b.score - a.score))
    .filter(c => dist(c.hex, background) > 24).sort((a, b) => b.score - a.score);
  let accent, accentOn, accentSource;
  if (buttons.length && buttons[0].score >= 2) {
    accent = buttons[0].hex; accentSource = 'button';
    const fg = [...btnFg].sort((a, b) => b[1] - a[1]).map(x => x[0]).find(h => ratio(h, accent) >= 3);
    accentOn = fg || (ratio('#FFFFFF', accent) >= ratio('#1F1F1F', accent) ? '#FFFFFF' : '#1F1F1F');
  } else {
    accent = (pick(vivid.filter(c => dist(c.hex, brand) > 70 && c.score >= 1), c => c.score * (0.5 + c.s)) || { hex: text }).hex; accentSource = 'guess';
    accentOn = ratio('#FFFFFF', accent) >= ratio('#1F1F1F', accent) ? '#FFFFFF' : '#1F1F1F';
  }
  const palette = merged.slice(0, 10).map(c => ({ hex: c.hex, score: +c.score.toFixed(1), sources: [...c.sources] }));
  const accentWhy = accent && why.get(accent) ? why.get(accent).sort((a, b) => b.w - a.w).slice(0, 3).map(x => x.sel) : [];
  return { brand, accent, accentOn, accentSource, accentWhy, buttons: buttons.slice(0, 3).map(c => c.hex), background, text, palette };
}

async function scan(target) {
  const page = await safeFetch(target, { limit: LIMITS.html, accept: 'text/html' });
  if (!/html/i.test(page.type)) throw httpErr(415, 'URL did not return an HTML page');
  const html = page.body.toString('utf8');
  if (/cf-chl|challenge-platform|<title>\s*(Just a moment|Attention Required|Access Denied|Pardon Our Interruption)|_Incapsula_Resource|px-captcha|captcha-delivery|perimeterx|datadome|Request unsuccessful\. Incapsula/i.test(html.slice(0, 20000))) { const e = httpErr(502, 'Website is protected by bot detection'); e.code = 'blocked'; throw e; }
  const p = parseHtml(html, page.finalUrl);
  const sheetCss = await Promise.all(p.sheets.map(s => safeFetch(s, { limit: LIMITS.css, accept: 'text/css' }).then(r => r.body.toString('utf8')).catch(() => '')));
  const colors = extractColours(p.inlineCss + '\n' + sheetCss.join('\n'), p.themeColor, p.btnHints);
  return {
    url: target, finalUrl: page.finalUrl, siteName: p.siteName, themeColor: toHex(p.themeColor || '') || null,
    colors, logo: p.logo ? { url: p.logo.url, source: p.logo.source } : null, images: p.images, fetchedAt: new Date().toISOString()
  };
}

module.exports = { LIMITS, EXT, httpErr, fail, safeFetch, sniffImage, parseDataUrl, slugify, limit, originOk, scan };
