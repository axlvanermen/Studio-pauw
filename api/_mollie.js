// Gedeelde hulp voor Mollie. Nodig in Vercel: de omgevingsvariabele MOLLIE_API_KEY.
const { WINKEL } = require('../winkel.js');
const API = 'https://api.mollie.com/v2/';
const mollie = async (path, body) => {
  const r = await fetch(path.startsWith('https://api.mollie.com/') ? path : API + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + process.env.MOLLIE_API_KEY, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!r.ok) { const e = new Error('Mollie ' + r.status); e.status = r.status; throw e; }
  return r.json();
};
// codes van unieke stukken die betaald zijn (volledig terugbetaald = weer te koop)
const verkocht = async () => {
  const ids = new Set();
  let url = 'payments?limit=250';
  for (let page = 0; url && page < 20; page++) {
    const j = await mollie(url);
    for (const p of (j._embedded && j._embedded.payments) || []) {
      const id = p.metadata && p.metadata.stuk;
      if (p.status !== 'paid' || !Object.hasOwn(WINKEL, id || '') || !WINKEL[id].uniek) continue;
      if (p.amountRefunded && Number(p.amountRefunded.value) >= Number(p.amount.value)) continue;
      ids.add(id);
    }
    url = j._links && j._links.next ? j._links.next.href : null;
  }
  return [...ids];
};
module.exports = { mollie, verkocht };
