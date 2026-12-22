// Geeft de betaallinks terug die al betaald zijn, zodat de website unieke stukken automatisch als verkocht toont.
// Nodig: de omgevingsvariabele MOLLIE_API_KEY in Vercel (de live API-sleutel van Mollie, begint met live_).
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
  const key = process.env.MOLLIE_API_KEY;
  if (!key) { res.status(200).send(JSON.stringify({ paid: [], configured: false })); return; }
  const paid = [];
  let url = 'https://api.mollie.com/v2/payment-links?limit=250';
  try {
    for (let page = 0; url && page < 10; page++) {
      const r = await fetch(url, { headers: { Authorization: 'Bearer ' + key } });
      if (!r.ok) throw new Error('Mollie ' + r.status);
      const j = await r.json();
      for (const l of (j._embedded && j._embedded.payment_links) || []) {
        if (l.paidAt && !l.reusable && l._links && l._links.paymentLink) paid.push(l._links.paymentLink.href);
      }
      url = j._links && j._links.next ? j._links.next.href : null;
    }
    res.status(200).send(JSON.stringify({ paid, configured: true }));
  } catch (e) {
    res.status(200).send(JSON.stringify({ paid: [], configured: true, error: 'mollie_unreachable' }));
  }
};
