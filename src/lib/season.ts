/**
 * Saisons de l'app (thèmes datés), revenant CHAQUE ANNÉE sans mise à jour :
 *  - décembre  → « noel » (décors, palette sapin/cranberry/or, hymnes de Noël)
 *  - janvier   → « taombaovao » (Nouvel An : feux d'artifice, palette indigo/or)
 *  - le reste de l'année → aucune saison : l'app est comme d'habitude.
 * Le changement se fait à minuit, heure locale du téléphone.
 */
export type Season = 'noel' | 'taombaovao';

/** Thèmes réellement disponibles dans cette version de l'app. */
const AVAILABLE: Record<Season, boolean> = {
  noel: true,
  taombaovao: true,
};

export function seasonForDate(d: Date = new Date()): Season | null {
  const month = d.getMonth();
  const s: Season | null = month === 11 ? 'noel' : month === 0 ? 'taombaovao' : null;
  return s && AVAILABLE[s] ? s : null;
}

const DAY = 86_400_000;

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Jours restants avant le 25 décembre de l'année de `d` (0 le jour même, négatif après). */
export function daysUntilChristmas(d: Date = new Date()): number {
  return Math.round((new Date(d.getFullYear(), 11, 25).getTime() - startOfDay(d)) / DAY);
}

/**
 * Semaine de l'Avent (1 à 4) : l'Avent commence le 4e dimanche avant Noël.
 * 0 avant le premier dimanche de l'Avent, null à partir du 25 décembre.
 */
export function adventWeek(d: Date = new Date()): number | null {
  const year = d.getFullYear();
  const christmas = new Date(year, 11, 25);
  if (startOfDay(d) >= christmas.getTime()) return null;
  const diff = Math.floor((startOfDay(d) - adventSunday(year, 1).getTime()) / DAY);
  if (diff < 0) return 0;
  return Math.min(4, Math.floor(diff / 7) + 1);
}

/** Date du n-ième dimanche de l'Avent (1 à 4) de l'année donnée. */
export function adventSunday(year: number, n: number): Date {
  // 4e dimanche de l'Avent = dernier dimanche strictement avant Noël.
  const christmas = new Date(year, 11, 25);
  const back = christmas.getDay() === 0 ? 7 : christmas.getDay();
  return new Date(year, 11, 25 - back - 7 * (4 - n));
}

/** Numéro du jour dans l'année (1 le 1er janvier) et nombre de jours de l'année. */
export function dayOfYear(d: Date = new Date()): { day: number; total: number } {
  const year = d.getFullYear();
  const day = Math.round((startOfDay(d) - new Date(year, 0, 1).getTime()) / DAY) + 1;
  const total = Math.round((new Date(year + 1, 0, 1).getTime() - new Date(year, 0, 1).getTime()) / DAY);
  return { day, total };
}
