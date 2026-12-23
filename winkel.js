// DE WINKEL (pagina Edities). Dit is de enige plek waar de prijzen staan: de website en de betaling gebruiken allebei deze lijst.
// Een stuk toevoegen of weghalen, of een prijs veranderen (in euro, incl. btw), doe je hier. De volgorde is de volgorde op de pagina.
// uniek: true  = er is er maar een; na betaling gaat het vanzelf uit de winkel.
// uniek: false = er zijn meerdere exemplaren; de klant kan een aantal kiezen (max per bestelling).
const WINKEL = {
  // posters
  "groen-l":  { naam: "Poster Groen, liggend", prijs: 450, uniek: false, max: 5 },
  "groen-s":  { naam: "Poster Groen, staand", prijs: 450, uniek: false, max: 5 },
  // juwelen
  "p20":      { naam: "Ring P-20", prijs: 1450, uniek: true },
  "pli":      { naam: "Ring Pli", prijs: 1280, uniek: true },
  "lune":     { naam: "Oorbellen Lune", prijs: 420, uniek: true },
  "ligne":    { naam: "Ring Ligne", prijs: 690, uniek: true },
  "hexa":     { naam: "Creolen Hexa", prijs: 540, uniek: true },
  "drape":    { naam: "Ring Drapé", prijs: 1650, uniek: true },
  // objecten
  "pli2":     { naam: "Bekers Pli", prijs: 380, uniek: true },
  "dentelle": { naam: "Beker Dentelle", prijs: 160, uniek: true },
  "sp-blauw": { naam: "Spiegel Cirkel, blauw", prijs: 290, uniek: true },
  "sp-rood":  { naam: "Spiegel Cirkel, rood", prijs: 290, uniek: true },
  "brisure":  { naam: "Schaal Brisure", prijs: 540, uniek: true },
  // kunstwerken
  "apogee":   { naam: "Apogee Morphogenesis", prijs: 7800, uniek: true },
  "horizon":  { naam: "Reversed Horizon", prijs: 4200, uniek: true },
  "drawn":    { naam: "Drawn Through Time", prijs: 5600, uniek: true },
  "pressure": { naam: "Between pressure and breath", prijs: 950, uniek: true },
  "unfolds":  { naam: "Time Unfolds Its Folds", prijs: 2400, uniek: true },
  "folds":    { naam: "A line that folds into structure", prijs: 1200, uniek: true },
  "wand":     { naam: "Wandobjecten", prijs: 3900, uniek: true }
};
// Verzendkosten per land, in euro per bestelling. Alleen naar deze landen wordt verzonden. Afhalen is altijd gratis.
const VERZENDING = { BE: 0, NL: 0 };
if (typeof module !== 'undefined') module.exports = { WINKEL, VERZENDING };
