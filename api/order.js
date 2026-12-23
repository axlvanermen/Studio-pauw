// POST: maakt een bestelling en geeft de betaalpagina van Mollie terug. GET ?id=tr_...: geeft alleen de status van de betaling.
const { WINKEL, VERZENDING } = require('../winkel.js');
const { mollie, verkocht } = require('./_mollie.js');
const tekst = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const send = (code, o) => res.status(code).send(JSON.stringify(o));
  if (!process.env.MOLLIE_API_KEY) return send(503, { fout: 'niet_actief' });
  try {
    if (req.method === 'GET') {
      const id = String((req.query && req.query.id) || '');
      if (!/^tr_[A-Za-z0-9]{4,40}$/.test(id)) return send(400, { fout: 'gegevens' });
      return send(200, { status: (await mollie('payments/' + id)).status });
    }
    if (req.method !== 'POST') return send(405, { fout: 'methode' });
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b || '{}'); b = b || {};
    const id = String(b.stuk || '');
    if (!Object.hasOwn(WINKEL, id)) return send(400, { fout: 'stuk' });
    const w = WINKEL[id], aantal = w.uniek ? 1 : Number(b.aantal);
    if (!Number.isInteger(aantal) || aantal < 1 || aantal > (w.uniek ? 1 : w.max)) return send(400, { fout: 'gegevens' });
    const naam = tekst(b.naam, 80), email = tekst(b.email, 100), afhalen = b.levering === 'afhalen';
    if (!naam || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { fout: 'gegevens' });
    const adres = { streetAndNumber: tekst(b.straat, 90), postalCode: tekst(b.postcode, 12), city: tekst(b.gemeente, 60), country: String(b.land || '') };
    if (!afhalen && (!adres.streetAndNumber || !adres.postalCode || !adres.city || !Object.hasOwn(VERZENDING, adres.country))) return send(400, { fout: 'gegevens' });
    if (w.uniek && (await verkocht()).includes(id)) return send(409, { fout: 'verkocht' });
    const totaal = w.prijs * aantal + (afhalen ? 0 : VERZENDING[adres.country]);
    const terug = 'https://' + (req.headers['x-forwarded-host'] || req.headers.host) + '/edities.html?bestelling=terug';
    const p = await mollie('payments', {
      amount: { currency: 'EUR', value: totaal.toFixed(2) },
      description: `${w.naam}${aantal > 1 ? ' x' + aantal : ''}, ${naam}`.slice(0, 140),
      redirectUrl: terug,
      locale: b.taal === 'en' ? 'en_GB' : 'nl_BE',
      metadata: { stuk: id, aantal, naam, email, levering: afhalen ? 'afhalen in Hasselt' : `${adres.streetAndNumber}, ${adres.postalCode} ${adres.city}, ${adres.country}`, opmerking: tekst(b.opmerking, 250) }
    });
    send(200, { id: p.id, url: p._links.checkout.href });
  } catch (e) {
    console.error(e.message);
    send(502, { fout: 'mollie' });
  }
};
