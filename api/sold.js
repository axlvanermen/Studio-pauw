// Zegt welke unieke stukken al betaald zijn, zodat ze vanzelf uit de winkel gaan, en of online betalen actief is.
const { verkocht } = require('./_mollie.js');
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  const send = o => res.status(200).send(JSON.stringify(o));
  if (!process.env.MOLLIE_API_KEY) { res.setHeader('Cache-Control', 'no-store'); return send({ actief: false, verkocht: [] }); }
  try {
    const v = await verkocht();
    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=120');
    send({ actief: true, verkocht: v });
  } catch (e) {
    console.error(e.message);
    res.setHeader('Cache-Control', 'no-store');
    send({ actief: true, fout: true });
  }
};
