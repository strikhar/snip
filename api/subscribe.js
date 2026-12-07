// POST /api/subscribe  {email, source?, website?}  -> adds the email to a Buttondown list.
// Env: BUTTONDOWN_API_KEY (required). The Mac app can POST here too (CORS is open, no auth, optional signup).
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
module.exports = async (req, res) => {
  Object.entries(CORS).forEach(([k, v]) => res.setHeader(k, v));
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (body.website) return res.status(200).json({ ok: true }); // honeypot: pretend success
  const email = String(body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return res.status(400).json({ error: 'invalid email' });
  const source = ['web', 'app'].includes(body.source) ? body.source : 'web';
  if (!process.env.BUTTONDOWN_API_KEY) return res.status(500).json({ error: 'not configured' });
  const r = await fetch('https://api.buttondown.com/v1/subscribers', {
    method: 'POST',
    headers: { Authorization: `Token ${process.env.BUTTONDOWN_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email_address: email, tags: ['snip', source] }),
  });
  if (r.ok || r.status === 409 || r.status === 400 && (await r.text()).includes('already')) return res.status(200).json({ ok: true });
  return res.status(502).json({ error: 'upstream' });
};
