// POST /api/brand  { site, siteName, colors, assets: { slot: blobUrl }, consent: { agreed, text } }
// Saves the brand record (4 colour pairs + stored image links + consent) as JSON in Vercel Blob.
const crypto = require('crypto');
const { put } = require('@vercel/blob');
const { slugify, httpErr, fail, limit, originOk } = require('./_lib/core');

const HEX = /^#[0-9A-F]{6}$/i;
const BLOB = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i;
const PAIRS = { brand: ['bg', 'on'], accent: ['bg', 'on'], content: ['bg', 'text'], home_header: ['bg', 'on'] };

function cleanColors(c) {
  if (!c || typeof c !== 'object') throw httpErr(400, 'Missing colors');
  const out = {};
  for (const [k, keys] of Object.entries(PAIRS)) {
    const p = c[k];
    if (p == null) { if (k === 'brand') throw httpErr(400, 'brand is required'); out[k] = null; continue; }
    out[k] = {};
    for (const f of keys) { if (!HEX.test(p[f] || '')) throw httpErr(400, `Invalid ${k}.${f}`); out[k][f] = p[f].toUpperCase(); }
  }
  return out;
}

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') throw httpErr(405, 'Method not allowed');
    originOk(req);
    if (!process.env.BLOB_READ_WRITE_TOKEN) throw httpErr(501, 'Storage not configured');
    await limit(req, 'brand', +process.env.BRAND_RATE_MAX || 20);
    const b = req.body || {};
    const colors = cleanColors(b.colors);
    const assets = {};
    for (const [slot, url] of Object.entries(b.assets || {})) {
      const k = String(slot).replace(/[^a-z0-9-]/gi, '').slice(0, 20);
      if (!k || !BLOB.test(String(url))) throw httpErr(400, `Asset ${slot} is not a stored image`);
      assets[k] = String(url);
    }
    if (Object.keys(assets).length && !(b.consent && b.consent.agreed === true)) throw httpErr(400, 'Image permission not confirmed');
    const site = slugify(b.site), id = crypto.randomUUID(), now = new Date().toISOString();
    const record = {
      id, createdAt: now,
      source: { site, url: typeof b.site === 'string' && /^https?:\/\//.test(b.site) ? b.site : null, siteName: String(b.siteName || '').slice(0, 120) },
      colors, assets,
      consent: Object.keys(assets).length ? { agreed: true, text: String(b.consent.text || '').slice(0, 400), at: now } : null
    };
    const blob = await put(`brands/${site}/${id}.json`, JSON.stringify(record, null, 2), {
      access: 'public', contentType: 'application/json', addRandomSuffix: false
    });
    res.status(200).json({ id, url: blob.url });
  } catch (e) { fail(res, e); }
};
