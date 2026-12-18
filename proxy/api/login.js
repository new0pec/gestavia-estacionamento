// POST { email, password } -> { token }. Credentials are passed through, never stored or logged.
const { BASE, cors, forward } = require('./_lib');

module.exports = async (req, res) => {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });

  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ error: 'Email e password são obrigatórios' });
  }

  const { status, body } = await forward(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (status === 200 && body && body.token) return res.status(200).json({ token: body.token });
  return res.status(status === 200 ? 502 : status).json({ error: (body && (body.error || body.message)) || 'Login falhou' });
};
