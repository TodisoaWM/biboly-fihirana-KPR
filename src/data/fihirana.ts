/**
 * Fihirana — données réelles (usage privé/familial).
 * Généré par `npm run fihirana:build` → src/data/fihirana.data.json
 *   - Protestanta : FFPM (814) + Fanampiny (54) + Antema (24)
 *   - Katolika    : 7 recueils (Dera, Hasina, Vavaka sy Hira, Vaovao,
 *                   Ankalazao ny Tompo, Karine Dera, Antsao ny Tompo)
 * Sources : github Rohan29-AN/Fihirana-FFPM et heriniaina/fihirana-katolika.
 */

export type Tradition = 'protestanta' | 'katolika';

/** Strophe. `n` = numéro d'andininy ; `r` = fiverenany (refrain). */
export type Verse = { t: string; n?: number; r?: 1 };

/** Appartenance à un recueil (numéro FFPM ou page katolika). */
export type Place = { c: string; p: number };

export type Hymn = {
  id: string;
  tradition: Tradition;
  title: string;
  places: Place[];
  verses: Verse[];
};

export type Collection = { key: string; tradition: Tradition; name: string; count: number };

type FihiranaData = { collections: Collection[]; hymns: Hymn[] };

const DATA = require('./fihirana.data.json') as FihiranaData;

export const COLLECTIONS: Collection[] = DATA.collections;
const HYMNS: Hymn[] = DATA.hymns;

const BY_ID: Record<string, Hymn> = {};
HYMNS.forEach((h) => (BY_ID[h.id] = h));

const COLL_NAME: Record<string, string> = {};
COLLECTIONS.forEach((c) => (COLL_NAME[c.key] = c.name));

export function collectionName(key: string): string {
  return COLL_NAME[key] ?? key;
}

export function getCollection(key: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.key === key);
}

export function getHymn(id: string): Hymn | undefined {
  return BY_ID[id];
}

/** Page/numéro d'un chant dans un recueil donné (ou le 1er si non précisé). */
export function placeIn(h: Hymn, collectionKey?: string): Place {
  if (collectionKey) {
    const p = h.places.find((pl) => pl.c === collectionKey);
    if (p) return p;
  }
  return h.places[0];
}

export type HymnListItem = { id: string; title: string; page: number; index: number; tradition: Tradition };

/**
 * Chants d'un recueil, triés par page/numéro, avec un index séquentiel (1,2,3…).
 * Un même chant peut apparaître à plusieurs pages du recueil (katolika) → une
 * entrée par (chant, page), jamais dédupliqué.
 */
export function getHymnsByCollection(key: string): HymnListItem[] {
  const items: HymnListItem[] = [];
  for (const h of HYMNS) {
    for (const pl of h.places) {
      if (pl.c === key) items.push({ id: h.id, title: h.title, page: pl.p, index: 0, tradition: h.tradition });
    }
  }
  items.sort((a, b) => a.page - b.page || a.title.localeCompare(b.title));
  items.forEach((it, i) => (it.index = i + 1));
  return items;
}

/**
 * Libellé de référence d'un chant :
 *  - protestanta : « FFPM 753 » (vrai numéro) ;
 *  - katolika    : « Fihirana Dera · pejy 40 » (page physique), ou juste le
 *    recueil si la page est inconnue (0).
 */
export function hymnRef(tradition: Tradition, collectionKey: string, page: number): string {
  const name = collectionName(collectionKey);
  if (tradition === 'protestanta') return `${name} ${page}`;
  return page > 0 ? `${name} · pejy ${page}` : name;
}

export type HymnHit = {
  id: string;
  title: string;
  tradition: Tradition;
  collectionKey: string;
  page: number;
};

/** Recherche par numéro (« 3 », « FFPM 3 ») ou par titre. */
export function searchHymns(query: string, limit = 20): HymnHit[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const numMatch = q.match(/(\d+)/);
  const num = numMatch ? parseInt(numMatch[1], 10) : null;
  // indice de recueil dans la requête (ex. « ffpm », « hasina »)
  const collHint = COLLECTIONS.find((c) => q.includes(c.key) || q.includes(c.name.toLowerCase()));
  const hits: HymnHit[] = [];

  for (const h of HYMNS) {
    let place: Place | undefined;
    if (num != null) {
      place = h.places.find((p) => p.p === num && (!collHint || p.c === collHint.key));
    }
    const titleMatch = h.title.toLowerCase().includes(q);
    if (!place && !titleMatch) continue;
    const pl = place ?? (collHint ? h.places.find((p) => p.c === collHint.key) : undefined) ?? h.places[0];
    if (collHint && pl.c !== collHint.key && num != null) continue;
    hits.push({ id: h.id, title: h.title, tradition: h.tradition, collectionKey: pl.c, page: pl.p });
    if (hits.length >= limit) break;
  }
  return hits;
}

export function stanzaPreview(h: Hymn): string {
  const first = h.verses.find((v) => !v.r) ?? h.verses[0];
  return (first?.t || '').split('\n').slice(0, 3).join('\n');
}

/** Dernier chant ouvert (mis en avant sur l'écran Fihirana). */
export const RECENT_HYMN_ID = 'p-ffpm-1';

export type HymnSuggestion = { id: string; title: string; page: number; collectionKey: string; tradition: Tradition };

/** Graine stable par jour (les propositions changent chaque jour). */
function daySeed(d = new Date()): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

/** Choisit un chant d'une tradition donnée, de façon déterministe (graine). */
function pickSuggestion(tradition: Tradition, seed: number, allowKeys?: string[]): HymnSuggestion | undefined {
  let colls = COLLECTIONS.filter((c) => c.tradition === tradition && c.count > 0);
  if (allowKeys) colls = colls.filter((c) => allowKeys.includes(c.key));
  if (!colls.length) return undefined;
  const coll = colls[seed % colls.length];
  const items = getHymnsByCollection(coll.key);
  if (!items.length) return undefined;
  const it = items[(seed * 7 + 3) % items.length];
  return { id: it.id, title: it.title, page: it.page, collectionKey: coll.key, tradition };
}

/**
 * Proposition du jour : un chant protestant + un chant catholique.
 * Rotation quotidienne (stable dans la journée). Passer une graine pour varier.
 * Côté protestant : uniquement FFPM et Fihirana Fanampiny (pas Antema).
 */
export function suggestHymns(seed = daySeed()): { protestanta?: HymnSuggestion; katolika?: HymnSuggestion } {
  return {
    protestanta: pickSuggestion('protestanta', seed, ['ffpm', 'fanampiny']),
    katolika: pickSuggestion('katolika', seed + 13),
  };
}

// ─────────────────────────── Noël ───────────────────────────

/** Section « Noely » du FFPM (fahaterahan'i Jesosy). */
const FFPM_NOEL = { from: 57, to: 82 };
/** Mots-clés de Noël (titre ou début de la 1re strophe), pour les recueils sans section. */
const NOEL_RE = /\b(noely|betlehema|betilehema|mesia)\b|alina masina|tranon'omby|tonga zazakely/i;

function isChristmasHymn(h: Hymn): boolean {
  if (h.title.startsWith('(')) return false; // chant sans paroles (ex. « (Maintimolaly) »)
  if (h.tradition === 'protestanta') {
    return h.places.some((p) => p.c === 'ffpm' && p.p >= FFPM_NOEL.from && p.p <= FFPM_NOEL.to);
  }
  const start = (h.verses[0]?.t ?? '').split('\n').slice(0, 2).join(' ');
  return NOEL_RE.test(h.title) || NOEL_RE.test(start);
}

let NOEL_POOL: Record<Tradition, HymnSuggestion[]> | null = null;

function christmasPool(): Record<Tradition, HymnSuggestion[]> {
  if (NOEL_POOL) return NOEL_POOL;
  const pool: Record<Tradition, HymnSuggestion[]> = { protestanta: [], katolika: [] };
  for (const h of HYMNS) {
    if (!isChristmasHymn(h)) continue;
    // Côté protestant, comme la proposition habituelle : FFPM et Fanampiny seulement.
    const pl = h.tradition === 'protestanta' ? h.places.find((p) => p.c === 'ffpm') : h.places[0];
    if (!pl) continue;
    pool[h.tradition].push({ id: h.id, title: h.title, page: pl.p, collectionKey: pl.c, tradition: h.tradition });
  }
  pool.protestanta.sort((a, b) => a.page - b.page);
  NOEL_POOL = pool;
  return pool;
}

/** Chants de Noël d'une tradition (FFPM par numéro). */
export function christmasHymns(tradition: Tradition): HymnSuggestion[] {
  return christmasPool()[tradition];
}

/** Proposition du jour en décembre : un chant de Noël protestant + un catholique. */
export function suggestChristmasHymns(seed = daySeed()): { protestanta?: HymnSuggestion; katolika?: HymnSuggestion } {
  const { protestanta, katolika } = christmasPool();
  return {
    protestanta: protestanta.length ? protestanta[seed % protestanta.length] : undefined,
    katolika: katolika.length ? katolika[(seed * 7 + 3) % katolika.length] : undefined,
  };
}

// ─────────────────────────── Taom-baovao ───────────────────────────

/** Section « Taom-baovao » du FFPM, et les chants de fin d'année juste avant. */
const FFPM_TAOMBAOVAO = { from: 746, to: 751 };
const FFPM_FAMARANANA = { from: 743, to: 745 };
/**
 * Les recueils catholiques n'ont pas de chants du Nouvel An : on y propose
 * les chants d'action de grâce (« Isaorana… », « Misaotra… »).
 */
const FISAORANA_RE = /^(isaorana|isaoranay|misaotra|lsaoranay|fisaorana)/i;

type NewYearPool = { taombaovao: HymnSuggestion[]; famaranana: HymnSuggestion[]; katolika: HymnSuggestion[] };
let TB_POOL: NewYearPool | null = null;

function newYearPool(): NewYearPool {
  if (TB_POOL) return TB_POOL;
  const pool: NewYearPool = { taombaovao: [], famaranana: [], katolika: [] };
  for (const h of HYMNS) {
    if (h.title.startsWith('(')) continue;
    if (h.tradition === 'protestanta') {
      const pl = h.places.find((p) => p.c === 'ffpm');
      if (!pl) continue;
      const s: HymnSuggestion = { id: h.id, title: h.title, page: pl.p, collectionKey: pl.c, tradition: h.tradition };
      if (pl.p >= FFPM_TAOMBAOVAO.from && pl.p <= FFPM_TAOMBAOVAO.to) pool.taombaovao.push(s);
      else if (pl.p >= FFPM_FAMARANANA.from && pl.p <= FFPM_FAMARANANA.to) pool.famaranana.push(s);
    } else if (FISAORANA_RE.test(h.title.trim()) && !/h[oô]stia/i.test(h.title)) {
      const pl = h.places[0];
      if (pl) pool.katolika.push({ id: h.id, title: h.title, page: pl.p, collectionKey: pl.c, tradition: h.tradition });
    }
  }
  pool.taombaovao.sort((a, b) => a.page - b.page);
  pool.famaranana.sort((a, b) => a.page - b.page);
  TB_POOL = pool;
  return pool;
}

/** Chants du Nouvel An (FFPM 746–751), de fin d'année (FFPM 743–745) ou d'action de grâce (catholiques). */
export function newYearHymns(kind: keyof NewYearPool): HymnSuggestion[] {
  return newYearPool()[kind];
}

/** Proposition du jour en janvier : un chant du Nouvel An + un chant catholique d'action de grâce. */
export function suggestNewYearHymns(seed = daySeed()): { protestanta?: HymnSuggestion; katolika?: HymnSuggestion } {
  const { taombaovao, katolika } = newYearPool();
  return {
    protestanta: taombaovao.length ? taombaovao[seed % taombaovao.length] : undefined,
    katolika: katolika.length ? katolika[(seed * 7 + 3) % katolika.length] : undefined,
  };
}
