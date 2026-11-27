// POST /api/asset  { slot, site, url }  or  { slot, site, dataUrl }
// Downloads (or receives) one image, checks it is a real raster image, stores it in Vercel Blob.
const { put } = require('@vercel/blob');
const { safeFetch, sniffImage, parseDataUrl, slugify, httpErr, fail, limit, originOk, LIMITS, EXT } = require('./_lib/core');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') throw httpErr(405, 'Method not allowed');
    originOk(req);
    if (!process.env.BLOB_READ_WRITE_TOKEN) throw httpErr(501, 'Storage not configured');
    await limit(req, 'asset', +process.env.ASSET_RATE_MAX || 60);
    const b = req.body || {};
    const slot = String(b.slot || 'img').replace(/[^a-z0-9-]/gi, '').slice(0, 20) || 'img';
    const site = slugify(b.site);
    let buf, source;
    if (b.url) { const r = await safeFetch(String(b.url), { limit: LIMITS.img, accept: 'image/*' }); buf = r.body; source = r.finalUrl; }
    else if (b.dataUrl) { buf = parseDataUrl(b.dataUrl, LIMITS.upload); source = 'upload'; }
    else throw httpErr(400, 'Missing url or dataUrl');
    const type = sniffImage(buf);
    if (!type) throw httpErr(415, 'Not a supported image (PNG, JPEG, WebP, GIF or AVIF)');
    const blob = await put(`brands/${site}/assets/${slot}.${EXT[type]}`, buf, {
      access: 'public', contentType: type, addRandomSuffix: true, cacheControlMaxAge: 31536000
    });
    res.status(200).json({ slot, url: blob.url, type, bytes: buf.length, source });
  } catch (e) { fail(res, e); }
};
