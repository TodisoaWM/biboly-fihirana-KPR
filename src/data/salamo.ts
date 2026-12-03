/**
 * Salamo atolotra — un Psaume proposé chaque jour (comme la proposition de chant).
 *
 * Algorithme : les 150 Psaumes défilent par cycles de 150 jours, SANS répétition
 * dans un cycle. L'ordre est mélangé (saut de 61, premier avec 150, donc chaque
 * Psaume passe exactement une fois) et décalé à chaque cycle pour ne pas
 * reprendre la même suite. Déterministe : même date → même Psaume, sur tous
 * les appareils, sans rien stocker.
 */
import { getBook, getChapter } from '@/data/bible';

export const PSALM_BOOK = 'Sal';
const COUNT = getBook(PSALM_BOOK)?.chapters ?? 150;
const STEP = 61; // pgcd(61, 150) = 1 → permutation complète de 0..149
const CYCLE_SHIFT = 17;

/** Numéro de jour local (stable dans la journée, change à minuit). */
function dayNumber(d: Date): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

/** Numéro du Psaume (1..150) proposé pour une date. */
export function psalmNumberForDate(d: Date = new Date()): number {
  const day = dayNumber(d);
  const cycle = Math.floor(day / COUNT);
  const pos = day % COUNT;
  return ((STEP * pos + CYCLE_SHIFT * cycle) % COUNT) + 1;
}

export type DailyPsalm = { chapter: number; verseCount: number; preview: string };

/** Psaume du jour + premier verset (aperçu de la carte d'accueil). */
export function getDailyPsalm(d: Date = new Date()): DailyPsalm {
  const chapter = psalmNumberForDate(d);
  const { verses } = getChapter(PSALM_BOOK, chapter);
  return { chapter, verseCount: verses.length, preview: verses[0]?.text ?? '' };
}
