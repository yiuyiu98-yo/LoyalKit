// GET /api/img?u=<image url>  → preview proxy (not stored). Raster images only.
const { safeFetch, sniffImage, httpErr, fail, limit, LIMITS } = require('./_lib/core');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'GET') throw httpErr(405, 'Method not allowed');
    const u = req.query && req.query.u; if (!u) throw httpErr(400, 'Missing u');
    await limit(req, 'img', +process.env.IMG_RATE_MAX || 240);
    const r = await safeFetch(String(u), { limit: LIMITS.img, accept: 'image/*' });
    const type = sniffImage(r.body); if (!type) throw httpErr(415, 'Not a supported image');
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    res.setHeader('Content-Security-Policy', "default-src 'none'");
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.statusCode = 200; res.end(r.body);
  } catch (e) { fail(res, e); }
};
