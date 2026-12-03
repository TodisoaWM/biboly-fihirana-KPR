import { Dimensions } from 'react-native';

/**
 * Palette Mofon'aina — extraite des maquettes claire et sombre.
 * `primary` est surchargée par l'accent choisi dans les réglages (Loko fototra).
 */

export type ThemeName = 'light' | 'dark';

export type Palette = {
  /** Fond de l'écran (crème en clair, bleu nuit en sombre) */
  bg: string;
  /** Deuxième teinte du fond (dégradé bg → bg2) */
  bg2: string;
  /** Surfaces / cartes */
  surface: string;
  /** Surface légèrement plus foncée (barres, séparateurs de fond) */
  surfaceAlt: string;
  /** Puce teal (référence biblique) */
  chipBg: string;
  chipText: string;
  /** Onglet actif (pastille derrière l'icône) */
  tabActiveBg: string;
  text: string;
  textMuted: string;
  textFaint: string;
  /** Texte des versets (Lora) */
  verse: string;
  primary: string;
  onPrimary: string;
  accent: string;
  teal: string;
  gold: string;
  border: string;
  notch: string;
  /** Dégradés d'illustration */
  heroFrom: string;
  heroTo: string;
  cardPinkFrom: string;
  cardPinkTo: string;
  cardTealFrom: string;
  cardTealTo: string;
  shadow: string;
};

export const LIGHT: Palette = {
  bg: '#FFFDF0',
  bg2: '#F3EFDD',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F4F0',
  chipBg: '#DCEBEB',
  chipText: '#2F6076',
  tabActiveBg: '#CFE6E4',
  text: '#232020',
  textMuted: '#8A857D',
  textFaint: '#9AA79F',
  verse: '#7C766C',
  primary: '#3A718C',
  onPrimary: '#FFFDF0',
  accent: '#C77F86',
  teal: '#5EA3A6',
  gold: '#E7C86A',
  border: 'rgba(45,35,25,0.12)',
  notch: '#232020',
  heroFrom: '#F7DCDC',
  heroTo: '#E8F2F2',
  cardPinkFrom: '#F7DCDC',
  cardPinkTo: '#E8F2F2',
  cardTealFrom: '#E6F1F1',
  cardTealTo: '#EDF4F4',
  shadow: 'rgba(70,55,40,0.28)',
};

export const DARK: Palette = {
  bg: '#16252E',
  bg2: '#1D3440',
  surface: '#22333D',
  surfaceAlt: '#1E3138',
  chipBg: '#24414C',
  chipText: '#BFE0EA',
  tabActiveBg: '#24414C',
  text: '#F5F1E2',
  textMuted: '#9AA79F',
  textFaint: '#8FA09B',
  verse: '#B9C0B6',
  primary: '#3A718C',
  onPrimary: '#FFFDF0',
  accent: '#C77F86',
  teal: '#5EA3A6',
  gold: '#E7C86A',
  border: 'rgba(255,255,255,0.12)',
  notch: '#0B1419',
  heroFrom: '#38292F',
  heroTo: '#1E3138',
  cardPinkFrom: '#38292F',
  cardPinkTo: '#1E3138',
  cardTealFrom: '#1C2F36',
  cardTealTo: '#243742',
  shadow: 'rgba(0,0,0,0.45)',
};

/**
 * Thème de Noël (décembre) — remplace l'ambiance de l'image du jour.
 * Sapin pour les actions, cranberry pour les accents, or pour le décor.
 */
export const NOEL_LIGHT: Partial<Palette> = {
  bg: '#FBF5EA',
  bg2: '#F3EADB',
  surface: '#FFFFFF',
  surfaceAlt: '#F1EADF',
  chipBg: '#E8EFE9',
  chipText: '#1E4034',
  tabActiveBg: '#E8EFE9',
  text: '#1F1B16',
  textMuted: '#6B6257',
  textFaint: '#857A6C',
  verse: '#3B342C',
  primary: '#1E4034',
  onPrimary: '#FFFFFF',
  accent: '#A32638',
  teal: '#2E6B4F',
  gold: '#C9973A',
  border: '#EADFCB',
  heroFrom: '#DCEAE0', // clair : le texte sombre (carte profil) reste lisible
  heroTo: '#F4E6D2',
  cardPinkFrom: '#F6E1E3',
  cardPinkTo: '#F7EEE4',
  cardTealFrom: '#E8EFE9',
  cardTealTo: '#F4F1E6',
  shadow: 'rgba(60,40,20,0.22)',
};

export const NOEL_DARK: Partial<Palette> = {
  bg: '#0F1F18',
  bg2: '#162A21',
  surface: '#1B3329',
  surfaceAlt: '#173027',
  chipBg: '#24463A',
  chipText: '#CFE6D8',
  tabActiveBg: '#24463A',
  text: '#F7F0E2',
  textMuted: '#B8AE9C',
  textFaint: '#9C927F',
  verse: '#D9D0BF',
  primary: '#2E7A55',
  onPrimary: '#FFFFFF',
  accent: '#D9485C',
  teal: '#4E9C78',
  gold: '#E9C979',
  border: 'rgba(255,255,255,0.12)',
  heroFrom: '#2D5A47',
  heroTo: '#0C1E16',
  cardPinkFrom: '#3A2228',
  cardPinkTo: '#2A2420',
  cardTealFrom: '#1F3A2E',
  cardTealTo: '#22302A',
  shadow: 'rgba(0,0,0,0.5)',
};

/** Couleurs fixes des décorations de Noël (guirlandes, houx, boules…). */
export const NOEL = {
  pine: '#1E4034',
  pine2: '#2E6B4F',
  night: '#12291F',
  red: '#C8243A',
  cranberry: '#A32638',
  gold: '#E2B53E',
  goldSoft: '#E9C979',
  blue: '#5C9BD1',
  green: '#3C8C63',
  snow: '#FFFFFF',
  wood: '#5A3A22',
} as const;

/**
 * Thème Taom-baovao (janvier) — nuit indigo et or, comme la nuit du Nouvel An.
 * Indigo pour les actions, mena-maraina (corail foncé) pour les accents.
 */
export const TB_LIGHT: Partial<Palette> = {
  bg: '#FBF8F1',
  bg2: '#F3EEE3',
  surface: '#FFFFFF',
  surfaceAlt: '#F1ECE2',
  chipBg: '#E7EAF4',
  chipText: '#24305E',
  tabActiveBg: '#E7EAF4',
  text: '#1C1A22',
  textMuted: '#5E5866',
  textFaint: '#7A7482',
  verse: '#3E3A46',
  primary: '#24305E',
  onPrimary: '#FFFFFF',
  accent: '#B5462A',
  teal: '#2E8B8B',
  gold: '#D9A93A',
  border: '#E6DFD0',
  heroFrom: '#E2E6F4', // clair : le texte sombre (carte profil) reste lisible
  heroTo: '#F6EBDC',
  cardPinkFrom: '#F8E3DA',
  cardPinkTo: '#F7EFE4',
  cardTealFrom: '#E7EAF4',
  cardTealTo: '#F4F1E9',
  shadow: 'rgba(23,32,63,0.2)',
};

export const TB_DARK: Partial<Palette> = {
  bg: '#111833',
  bg2: '#17203F',
  surface: '#1E2850',
  surfaceAlt: '#1A2347',
  chipBg: '#2C3A6E',
  chipText: '#D5DCF2',
  tabActiveBg: '#2C3A6E',
  text: '#F5F1E8',
  textMuted: '#B9B6C6',
  textFaint: '#9C99AC',
  verse: '#DAD6E4',
  primary: '#4A5FA8',
  onPrimary: '#FFFFFF',
  accent: '#F07A55',
  teal: '#4FB0B0',
  gold: '#F0D28A',
  border: 'rgba(255,255,255,0.12)',
  heroFrom: '#34437A',
  heroTo: '#0B1026',
  cardPinkFrom: '#3A2630',
  cardPinkTo: '#272436',
  cardTealFrom: '#25305C',
  cardTealTo: '#222A48',
  shadow: 'rgba(0,0,0,0.5)',
};

/** Couleurs fixes des décorations du Nouvel An (feux d'artifice, confettis…). */
export const TB = {
  night: '#17203F',
  deep: '#0B1026',
  indigo: '#24305E',
  indigo2: '#34437A',
  gold: '#D9A93A',
  champagne: '#F0D28A',
  cream: '#FFF8E6',
  coral: '#E0643E',
  coralDark: '#B5462A',
  sky: '#6FA8DC',
  teal: '#2E8B8B',
} as const;

/** Style de l'app (« Endrika ») : classique (cartes pleines) ou verre givré. */
export type Look = 'normal' | 'glass';

/**
 * Verre givré : cartes et barres translucides, liseré clair, ombres douces.
 * Le fond d'écran devient l'image du jour floutée (voir Screen).
 */
export const GLASS_LIGHT: Partial<Palette> = {
  surface: 'rgba(255,255,255,0.62)',
  surfaceAlt: 'rgba(255,255,255,0.45)',
  border: 'rgba(255,255,255,0.75)',
  shadow: 'rgba(20,30,40,0.14)',
  // Fond flouté plus contrasté qu'un aplat : textes secondaires un peu plus foncés.
  textMuted: '#4F483F',
  textFaint: '#5F574D',
};
export const GLASS_DARK: Partial<Palette> = {
  surface: 'rgba(24,30,42,0.52)',
  surfaceAlt: 'rgba(255,255,255,0.08)',
  border: 'rgba(255,255,255,0.16)',
  shadow: 'rgba(0,0,0,0.35)',
  textMuted: '#CFC8BA',
  textFaint: '#B8B0A2',
};

/** Mode « Lecture » (papier sépia) des écrans de lecture : Bible, chants, Mofon'aina, prières. */
export const SEPIA_LIGHT: Partial<Palette> = {
  bg: '#F4ECD8',
  bg2: '#EEE3CA',
  surface: '#FBF6EA',
  surfaceAlt: '#EDE2C9',
  chipBg: '#E9DCBF',
  chipText: '#5A4630',
  tabActiveBg: '#E9DCBF',
  text: '#3B2F22',
  textMuted: '#6A5A45',
  textFaint: '#7A6A52',
  verse: '#3B2F22',
  primary: '#7A5230',
  onPrimary: '#FFFFFF',
  accent: '#9A4A2A',
  teal: '#5E6B45',
  gold: '#B08A3E',
  border: '#E2D4B6',
  shadow: 'rgba(80,60,30,0.16)',
};
export const SEPIA_DARK: Partial<Palette> = {
  bg: '#1C1813',
  bg2: '#221D17',
  surface: '#2A241C',
  surfaceAlt: '#251F18',
  chipBg: '#3A3125',
  chipText: '#E3D2B0',
  tabActiveBg: '#3A3125',
  text: '#EADFC8',
  textMuted: '#C4B79E',
  textFaint: '#A89A80',
  verse: '#E3D6BC',
  primary: '#B98A55',
  onPrimary: '#1C1813',
  accent: '#D2875A',
  teal: '#A3B07F',
  gold: '#D8B46A',
  border: 'rgba(234,223,200,0.14)',
  shadow: 'rgba(0,0,0,0.5)',
};

/** Contraste élevé : textes plus foncés (ou plus clairs en sombre), bordures marquées. */
export const CONTRAST_LIGHT: Partial<Palette> = {
  text: '#0F0D0B',
  textMuted: '#2E2A25',
  textFaint: '#3D3832',
  verse: '#14110E',
  border: 'rgba(0,0,0,0.38)',
};
export const CONTRAST_DARK: Partial<Palette> = {
  text: '#FFFFFF',
  textMuted: '#EDE8DE',
  textFaint: '#DAD3C6',
  verse: '#FBF7EF',
  border: 'rgba(255,255,255,0.5)',
};

/** Police des versets et des paroles : avec empattements (Lora) ou sans (Nunito Sans). */
export type VerseFont = 'serif' | 'sans';

/** '#RRGGBB' → 'rgba(r,g,b,a)' (renvoie la couleur telle quelle si elle n'est pas en hexadécimal). */
export function withAlpha(color: string, alpha: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(color);
  if (!m) return color;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** Accents proposés dans « Loko fototra » (réglages). */
export const ACCENTS = ['#3A718C', '#5EA3A6', '#F0BEBE', '#C77F86', '#E7C86A'] as const;
export type Accent = (typeof ACCENTS)[number];

/** Texte lisible (crème/sombre) au-dessus d'une couleur de fond donnée. */
export function onColorFor(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return lum < 0.5 ? '#FFFDF0' : '#232020';
}

export const RADII = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 30,
  pill: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

/**
 * Métriques des en-têtes d'écran, resserrées sur les petits téléphones.
 * Certains en-têtes portent jusqu'à cinq boutons de 40 px : à 360 dp de large,
 * le titre central n'avait plus de place et se coupait lettre par lettre.
 * L'app est verrouillée en portrait (app.json), une mesure au chargement suffit.
 */
const SCREEN_W = Dimensions.get('window').width;
export const COMPACT_HEADER = SCREEN_W < 380;

export const HEADER = {
  /** Côté des boutons carrés de l'en-tête. */
  btn: COMPACT_HEADER ? 36 : 40,
  /** Écart entre boutons d'un même groupe. */
  gap: COMPACT_HEADER ? 6 : 8,
  /** Marge horizontale de la barre d'en-tête. */
  pad: COMPACT_HEADER ? SPACING.lg : SPACING.xl,
  /** Taille du titre central. */
  title: COMPACT_HEADER ? 18 : 21,
} as const;

export const FONTS = {
  display: 'DMSans_600SemiBold',
  displayMedium: 'DMSans_500Medium',
  displayBold: 'DMSans_700Bold',
  /** Écriture manuscrite (verset du héros) */
  hand: 'EduVICWANTHand_500Medium',
  sans: 'NunitoSans_400Regular',
  sansSemi: 'NunitoSans_600SemiBold',
  sansBold: 'NunitoSans_700Bold',
  sansExtra: 'NunitoSans_800ExtraBold',
  serif: 'Lora_400Regular',
  serifItalic: 'Lora_400Regular_Italic',
  serifMedium: 'Lora_500Medium',
} as const;
