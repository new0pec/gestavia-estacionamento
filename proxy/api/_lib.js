// Shared helpers. Files starting with "_" are not exposed as routes by Vercel.
const BASE = 'https://motoristas.mygestavia.com/api/mobile/horas-motorista';
const ALLOWED_ORIGINS = ['https://new0pec.github.io', 'http://localhost:8812'];

function cors(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  return false;
}

async function forward(url, options) {
  try {
    const upstream = await fetch(url, { ...options, headers: { Accept: 'application/json', ...options.headers } });
    const text = await upstream.text();
    let body;
    try { body = JSON.parse(text); } catch { body = { error: 'Resposta inválida do MyGestavia' }; }
    return { status: upstream.status, body };
  } catch {
    return { status: 502, body: { error: 'Não foi possível contactar o MyGestavia' } };
  }
}

module.exports = { BASE, cors, forward };
