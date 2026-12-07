/**
 * Sitzverteilung im Bundestag nach dem Bundeswahlgesetz in der Fassung von 2023
 * (630 Sitze, Divisorverfahren mit Standardrundung nach Sainte-Laguë/Schepers).
 * Die Grundmandatsklausel (drei Wahlkreise) gilt nach dem Urteil des Bundesverfassungsgerichts
 * vom 30. Juli 2024 (2 BvF 1/23) fort. Parteien nationaler Minderheiten sind von der Sperrklausel befreit.
 *
 * Diese Datei läuft im Browser (Rechner) und beim Bauen (Probe gegen das amtliche Ergebnis 2025).
 */
export interface ParteiEingabe {
  name: string;
  stimmen: number;
  /** Gewonnene Wahlkreise (nur für die Grundmandatsklausel). */
  wahlkreise?: number;
  /** Partei einer nationalen Minderheit (z. B. SSW). */
  minderheit?: boolean;
}

export interface ParteiErgebnis extends ParteiEingabe {
  anteil: number;
  beruecksichtigt: boolean;
  grund: 'huerde' | 'grundmandat' | 'minderheit' | 'unter-huerde';
  sitze: number;
}

export interface Ergebnis {
  sitze: number;
  gueltig: number;
  beruecksichtigteStimmen: number;
  divisor: number;
  parteien: ParteiErgebnis[];
  mehrheit: number;
}

/** Standardrundung: ab ,5 aufrunden. */
const runden = (x: number) => Math.floor(x + 0.5);

export function verteile(parteien: ParteiEingabe[], sitze = 630, huerde = 0.05): Ergebnis {
  const gueltig = parteien.reduce((n, p) => n + Math.max(0, p.stimmen), 0);
  const liste: ParteiErgebnis[] = parteien.map((p) => {
    const anteil = gueltig ? p.stimmen / gueltig : 0;
    let grund: ParteiErgebnis['grund'] = 'unter-huerde';
    if (anteil >= huerde) grund = 'huerde';
    else if ((p.wahlkreise ?? 0) >= 3) grund = 'grundmandat';
    else if (p.minderheit) grund = 'minderheit';
    return { ...p, anteil, beruecksichtigt: grund !== 'unter-huerde' && p.stimmen > 0, grund, sitze: 0 };
  });
  const mit = liste.filter((p) => p.beruecksichtigt);
  const summe = mit.reduce((n, p) => n + p.stimmen, 0);
  if (summe === 0 || sitze <= 0) return { sitze, gueltig, beruecksichtigteStimmen: summe, divisor: 0, parteien: liste, mehrheit: Math.floor(sitze / 2) + 1 };

  // Divisor suchen, bei dem die gerundeten Quotienten genau die Sitzzahl ergeben.
  let divisor = summe / sitze;
  const zaehle = (d: number) => mit.reduce((n, p) => n + runden(p.stimmen / d), 0);
  for (let i = 0; i < 200 && zaehle(divisor) !== sitze; i++) {
    const z = zaehle(divisor);
    if (z > sitze) {
      // nächstgrößerer Divisor, an dem eine Partei einen Sitz verliert
      divisor = Math.min(...mit.map((p) => { const s = runden(p.stimmen / divisor); return s > 0 ? p.stimmen / (s - 0.5) : Infinity; })) * (1 + 1e-12);
    } else {
      divisor = Math.max(...mit.map((p) => p.stimmen / (runden(p.stimmen / divisor) + 0.5))) * (1 - 1e-12);
    }
  }
  for (const p of mit) p.sitze = runden(p.stimmen / divisor);
  return { sitze, gueltig, beruecksichtigteStimmen: summe, divisor, parteien: liste, mehrheit: Math.floor(sitze / 2) + 1 };
}

/**
 * Amtliches Endergebnis der Bundestagswahl vom 23. Februar 2025, Zweitstimmen.
 * Quelle: Die Bundeswahlleiterin, https://www.bundeswahlleiterin.de/bundestagswahlen/2025/ergebnisse/bund-99.html
 * (abgerufen am 7. Dezember 2026). Parteien unter 0,1 Prozent sind zu „Andere“ zusammengefasst.
 */
export const WAHL_2025: { quelle: string; abgerufen: string; gueltig: number; sitzeAmtlich: Record<string, number>; parteien: ParteiEingabe[] } = {
  quelle: 'https://www.bundeswahlleiterin.de/bundestagswahlen/2025/ergebnisse/bund-99.html',
  abgerufen: '2026-12-07',
  gueltig: 49_649_512,
  sitzeAmtlich: { CDU: 164, AfD: 152, SPD: 120, Grüne: 85, Linke: 64, CSU: 44, SSW: 1 },
  parteien: [
    { name: 'CDU', stimmen: 11_196_374 },
    { name: 'AfD', stimmen: 10_328_780 },
    { name: 'SPD', stimmen: 8_149_124 },
    { name: 'Grüne', stimmen: 5_762_380 },
    { name: 'Linke', stimmen: 4_356_532 },
    { name: 'CSU', stimmen: 2_964_028 },
    { name: 'BSW', stimmen: 2_472_947 },
    { name: 'FDP', stimmen: 2_148_757 },
    { name: 'Freie Wähler', stimmen: 769_279 },
    { name: 'Tierschutzpartei', stimmen: 482_201 },
    { name: 'Volt', stimmen: 355_262 },
    { name: 'Die PARTEI', stimmen: 242_741 },
    { name: 'dieBasis', stimmen: 85_373 },
    { name: 'Bündnis Deutschland', stimmen: 76_372 },
    { name: 'SSW', stimmen: 76_138, minderheit: true },
    { name: 'ÖDP', stimmen: 49_764 },
    // PIRATEN, Team Todenhöfer, MERA25, WerteUnion, MENSCHLICHE WELT, PdF, MLPD, BüSo, BP, Bündnis C, PdH, SGP, Verjüngungsforschung
    { name: 'Andere', stimmen: 13_800 + 24_553 + 6_994 + 6_736 + 694 + 21_388 + 19_551 + 676 + 12_278 + 11_768 + 14_294 + 425 + 303 },
  ],
};
