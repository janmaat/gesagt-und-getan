/**
 * Zählungen und Gruppen wie bei Beloftewijzer: „Endstand“, „Noch nicht fertig“, „Noch offen“.
 * Zwischenstände zählen nie als Erfolg oder Misserfolg.
 */
import { getCollection } from 'astro:content';
import type { Versprechen } from './daten';

export const ENDSTAND = ['nagekomen', 'deels', 'gebroken', 'geenakkoord'] as const;
export const NOCH_NICHT_FERTIG = ['uitvoering', 'vastgelopen'] as const;
export const BEWERTET = [...ENDSTAND, ...NOCH_NICHT_FERTIG] as const;

export interface Stand {
  /** Veröffentlichte, bewertete Versprechen. */
  bewertet: number;
  /** In Prüfung, noch nicht veröffentlicht (nur gezählt). */
  offen: number;
  status: Record<string, number>;
  endstand: number;
  nochNichtFertig: number;
}

export function stand(liste: Versprechen[], offen = 0): Stand {
  const status: Record<string, number> = {};
  for (const v of liste) if (v.data.status !== 'onderzoek') status[v.data.status] = (status[v.data.status] ?? 0) + 1;
  const summe = (keys: readonly string[]) => keys.reduce((n, k) => n + (status[k] ?? 0), 0);
  return {
    bewertet: summe(BEWERTET),
    offen,
    status,
    endstand: summe(ENDSTAND),
    nochNichtFertig: summe(NOCH_NICHT_FERTIG),
  };
}

/**
 * Anzahl der Versprechen, die noch geprüft werden, je Partei. Nur die Zahl wird veröffentlicht,
 * nie der Inhalt. Gilt in Live- und Vorschau-Fassung gleich.
 */
export async function offeneJePartei(): Promise<Map<string, number>> {
  const alle = await getCollection('versprechen');
  const m = new Map<string, number>();
  for (const v of alle) {
    if (v.data.status === 'onderzoek' || v.data.freigabe === null) m.set(v.data.partij.id, (m.get(v.data.partij.id) ?? 0) + 1);
  }
  return m;
}

/**
 * Prozent zeigen wir nur, wenn mindestens die Hälfte der verfolgten Versprechen bewertet ist
 * und (je Partei) mindestens zehn bewertet sind. Sonst nur Anzahlen.
 */
export function prozentErlaubt(s: Stand, mindestens = 10): boolean {
  const verfolgt = s.bewertet + s.offen;
  return verfolgt > 0 && s.bewertet * 2 >= verfolgt && s.bewertet >= mindestens;
}

export function prozent(teil: number, ganz: number): string {
  if (!ganz) return '0 Prozent';
  return `${Math.round((teil / ganz) * 100)} Prozent`;
}

/** „1 Versprechen“ / „3 Versprechen“ – im Deutschen gleich; für andere Wörter: */
export function mehrzahl(n: number, eins: string, viele: string): string {
  return `${n} ${n === 1 ? eins : viele}`;
}

/** Statuswechsel aller sichtbaren Versprechen, neueste zuerst. */
export function wechsel(liste: Versprechen[]) {
  return liste
    .flatMap((v) => v.data.geschiedenis.map((g) => ({ ...g, v })))
    .sort((a, b) => b.datum.localeCompare(a.datum));
}

/** Tage zwischen zwei ISO-Daten (b − a). */
export function tage(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}
