/**
 * Zitate für „Wer hat das gesagt?“. Regeln (siehe /methode/#quiz):
 * - nur wörtliche Zitate aus veröffentlichten Inhalten (Vorschau: auch die Arbeitsliste der Kernregel);
 * - kein Zitat, das eine Partei oder eine führende Person nennt;
 * - mindestens 40 Zeichen, damit es ohne Zusammenhang verständlich ist.
 */
import { getCollection } from 'astro:content';
import { parteien, versprechen, VORSCHAU } from './daten';

export interface QuizZitat {
  text: string;
  partei: string;
  quelle: string;
  url: string;
}

export const MIN_ZEICHEN = 40;
export const MIN_ZITATE = 20;

const VERRAET = /\b(CDU|CSU|SPD|AfD|Grüne\w*|Bündnis 90|Linke\b|Die Linke|SSW|Union\b|Sozialdemokrat\w*|Christdemokrat\w*|Merz|Söder|Klingbeil|Esken|Bas\b|Weidel|Chrupalla|Habeck|Baerbock|Dröge|Haßelmann|Brantner|Banaszak|Reichinnek|van Aken|Schwerdtner|Seidler|Sydslesvigsk|Südschleswig\w*)\b/i;

export function erlaubt(text: string): boolean {
  return text.length >= MIN_ZEICHEN && !VERRAET.test(text);
}

export async function quizZitate(): Promise<QuizZitat[]> {
  const ps = await parteien();
  const pv = new Map(ps.map((p) => [p.id, p]));
  const aus: QuizZitat[] = [];
  const gesehen = new Set<string>();
  const add = (z: QuizZitat) => {
    if (!erlaubt(z.text) || gesehen.has(z.text)) return;
    gesehen.add(z.text);
    aus.push(z);
  };
  for (const v of await versprechen()) {
    const p = pv.get(v.data.partij.id)!;
    add({ text: v.data.citaat, partei: p.id, quelle: `${p.data.programma.titel}, S. ${v.data.programma.pagina}`, url: `/versprechen/${v.id}/` });
  }
  if (VORSCHAU) {
    for (const k of await getCollection('kernkandidaten')) {
      const p = pv.get(k.data.partij.id)!;
      for (const c of k.data.kandidaten) {
        add({ text: c.citaat, partei: p.id, quelle: `${p.data.programma.titel}, S. ${c.pagina}`, url: `${p.data.programma.url}#page=${c.pdfPagina ?? c.pagina + p.data.programma.paginaVerschuiving}` });
      }
    }
  }
  return aus;
}
