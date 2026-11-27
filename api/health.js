module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ok: true, version: '2.0', storage: !!process.env.BLOB_READ_WRITE_TOKEN });
};
