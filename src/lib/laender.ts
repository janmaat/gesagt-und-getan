/**
 * Die 16 Länder. Stimmen im Bundesrat nach Art. 51 Abs. 2 GG (Stand: Einwohnerzahlen,
 * zuletzt unverändert seit 1990/1996). Zusammensetzung der Landesregierungen ändert sich nach
 * Landtagswahlen; wir verlinken deshalb auf die amtliche Übersicht des Bundesrats statt sie hier zu pflegen.
 */
export interface Land {
  id: string;
  name: string;
  hauptstadt: string;
  bundesratStimmen: number;
  portal: string;
}

export const LAENDER: Land[] = [
  { id: 'baden-wuerttemberg', name: 'Baden-Württemberg', hauptstadt: 'Stuttgart', bundesratStimmen: 6, portal: 'https://www.baden-wuerttemberg.de/' },
  { id: 'bayern', name: 'Bayern', hauptstadt: 'München', bundesratStimmen: 6, portal: 'https://www.bayern.de/' },
  { id: 'berlin', name: 'Berlin', hauptstadt: 'Berlin', bundesratStimmen: 4, portal: 'https://www.berlin.de/' },
  { id: 'brandenburg', name: 'Brandenburg', hauptstadt: 'Potsdam', bundesratStimmen: 4, portal: 'https://www.brandenburg.de/' },
  { id: 'bremen', name: 'Bremen', hauptstadt: 'Bremen', bundesratStimmen: 3, portal: 'https://www.bremen.de/' },
  { id: 'hamburg', name: 'Hamburg', hauptstadt: 'Hamburg', bundesratStimmen: 3, portal: 'https://www.hamburg.de/' },
  { id: 'hessen', name: 'Hessen', hauptstadt: 'Wiesbaden', bundesratStimmen: 5, portal: 'https://www.hessen.de/' },
  { id: 'mecklenburg-vorpommern', name: 'Mecklenburg-Vorpommern', hauptstadt: 'Schwerin', bundesratStimmen: 3, portal: 'https://www.regierung-mv.de/' },
  { id: 'niedersachsen', name: 'Niedersachsen', hauptstadt: 'Hannover', bundesratStimmen: 6, portal: 'https://www.niedersachsen.de/' },
  { id: 'nordrhein-westfalen', name: 'Nordrhein-Westfalen', hauptstadt: 'Düsseldorf', bundesratStimmen: 6, portal: 'https://www.land.nrw/' },
  { id: 'rheinland-pfalz', name: 'Rheinland-Pfalz', hauptstadt: 'Mainz', bundesratStimmen: 4, portal: 'https://www.rlp.de/' },
  { id: 'saarland', name: 'Saarland', hauptstadt: 'Saarbrücken', bundesratStimmen: 3, portal: 'https://www.saarland.de/' },
  { id: 'sachsen', name: 'Sachsen', hauptstadt: 'Dresden', bundesratStimmen: 4, portal: 'https://www.sachsen.de/' },
  { id: 'sachsen-anhalt', name: 'Sachsen-Anhalt', hauptstadt: 'Magdeburg', bundesratStimmen: 4, portal: 'https://www.sachsen-anhalt.de/' },
  { id: 'schleswig-holstein', name: 'Schleswig-Holstein', hauptstadt: 'Kiel', bundesratStimmen: 4, portal: 'https://www.schleswig-holstein.de/' },
  { id: 'thueringen', name: 'Thüringen', hauptstadt: 'Erfurt', bundesratStimmen: 4, portal: 'https://thueringen.de/' },
];

export const LAENDER_IDS = LAENDER.map((l) => l.id) as [string, ...string[]];
export const BUNDESRAT_STIMMEN = LAENDER.reduce((n, l) => n + l.bundesratStimmen, 0); // 69
export const BUNDESRAT_MEHRHEIT = Math.floor(BUNDESRAT_STIMMEN / 2) + 1; // 35
export const BUNDESRAT_ZUSAMMENSETZUNG = 'https://www.bundesrat.de/DE/bundesrat/verteilung/verteilung-node.html';
export const landVon = new Map(LAENDER.map((l) => [l.id, l]));
