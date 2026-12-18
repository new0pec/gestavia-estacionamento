// GET ?data=YYYY-MM-DD with "Authorization: Bearer <token>" -> the MyGestavia schedule for that day.
const { BASE, cors, forward } = require('./_lib');

module.exports = async (req, res) => {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método não permitido' });

  const auth = req.headers.authorization || '';
  if (!/^Bearer [\w.-]+$/.test(auth)) return res.status(401).json({ error: 'Sessão em falta' });

  const data = req.query.data;
  if (data !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    return res.status(400).json({ error: 'Data inválida' });
  }

  const url = `${BASE}/escala${data ? `?data=${data}` : ''}`;
  const { status, body } = await forward(url, { method: 'GET', headers: { Authorization: auth } });
  return res.status(status).json(body);
};
