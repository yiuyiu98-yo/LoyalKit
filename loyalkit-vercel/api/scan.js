// GET /api/scan?url=https://brand.com  → colours, logo, images (cached at the edge for 10 min)
const { scan, httpErr, fail, limit } = require('./_lib/core');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'POST') throw httpErr(405, 'Method not allowed');
    await limit(req, 'scan', +process.env.RATE_MAX || 30);
    let target = (req.query && req.query.url) || (req.body && req.body.url);
    if (!target) throw httpErr(400, 'Missing url');
    target = String(target).trim();
    if (!/^https?:\/\//i.test(target)) target = 'https://' + target;
    let href; try { href = new URL(target).href; } catch { throw httpErr(400, 'Invalid URL'); }
    const v = await scan(href);
    if (req.method === 'GET') res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=60');
    res.status(200).json(v);
  } catch (e) { fail(res, e); }
};
