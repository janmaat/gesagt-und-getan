import { getCollection, type CollectionEntry } from 'astro:content';
import { VORSCHAU } from './daten';

export type Pruefung = CollectionEntry<'pruefungen'>;

/** Wie bei Versprechen: live nur mit menschlicher Freigabe. */
export async function pruefungen(): Promise<Pruefung[]> {
  const alle = await getCollection('pruefungen');
  return alle
    .filter((p) => VORSCHAU || p.data.freigabe !== null)
    .sort((a, b) => b.data.kontext.datum.localeCompare(a.data.kontext.datum));
}
