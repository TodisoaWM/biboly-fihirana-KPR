import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { seasonForDate, type Season } from '@/lib/season';

import {
  Accent,
  CONTRAST_DARK,
  CONTRAST_LIGHT,
  DARK,
  FONTS,
  GLASS_DARK,
  GLASS_LIGHT,
  LIGHT,
  type Look,
  NOEL_DARK,
  NOEL_LIGHT,
  onColorFor,
  Palette,
  SEPIA_DARK,
  SEPIA_LIGHT,
  TB_DARK,
  TB_LIGHT,
  ThemeName,
  type VerseFont,
} from './colors';
import { DATED_HERO_KEYS, HERO_KEYS, HERO_THEMES, NOEL_HERO_KEYS } from './heroThemes.generated';

/** 'auto' : sombre de 18 h 30 à 6 h (coucher et lever du soleil à Madagascar), clair le reste du temps. */
type Mode = 'light' | 'dark' | 'system' | 'auto';

const NIGHT_FROM = 18 * 60 + 30;
const NIGHT_TO = 6 * 60;
function isNight(d = new Date()): boolean {
  const m = d.getHours() * 60 + d.getMinutes();
  return m >= NIGHT_FROM || m < NIGHT_TO;
}

type ThemeContextValue = {
  theme: Palette;
  scheme: ThemeName;
  mode: Mode;
  /** Override manuel de la couleur primaire (« Loko fototra »). null = suit l'image. */
  accentOverride: Accent | null;
  fontScale: number;
  /** Style choisi dans les réglages : classique ou verre givré. */
  look: Look;
  /** Ambiance du jour (automatique, non modifiable par l'utilisateur). */
  heroKey: string | null;
  heroImage: number | null;
  heroBlur: string | undefined;
  heroLabel: string | undefined;
  /** Saison en cours (Noël en décembre, Taom-baovao en janvier), null le reste de l'année. */
  season: Season | null;
  /** Saison dont on dessine les ornements : null si l'utilisateur a coupé les décorations. */
  decorSeason: Season | null;
  /** Décorations de saison affichées (guirlandes, neige, confettis…). */
  decor: boolean;
  /** Mode « Lecture » (papier sépia) des écrans de lecture. */
  sepia: boolean;
  /** Contraste élevé. */
  contrast: boolean;
  /** Police des versets et des paroles de chants. */
  verseFont: VerseFont;
  verseFamily: string;
  verseItalicFamily: string;
  /** Palette des écrans de lecture (sépia si activé). */
  readingTheme: Palette;
  setMode: (m: Mode) => void;
  setAccentOverride: (a: Accent | null) => void;
  setFontScale: (s: number) => void;
  setLook: (l: Look) => void;
  setDecor: (v: boolean) => void;
  setSepia: (v: boolean) => void;
  setContrast: (v: boolean) => void;
  setVerseFont: (f: VerseFont) => void;
};

const STORAGE_KEY = 'mofonaina.prefs.v2';

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Ambiance du jour, déterministe par date :
 * 1. une image datée (nommée JJ-MM-AA dans le dossier Noël) ce jour-là précis ;
 * 2. en décembre, une image de Noël (rotation d'un jour à l'autre) ;
 * 3. sinon, rotation des images habituelles.
 */
function heroKeyForDate(d = new Date()): string | null {
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dated = DATED_HERO_KEYS[iso];
  if (dated) return dated;
  if (d.getMonth() === 11 && NOEL_HERO_KEYS.length) {
    return NOEL_HERO_KEYS[(d.getDate() - 1) % NOEL_HERO_KEYS.length];
  }
  if (!HERO_KEYS.length) return null;
  const start = new Date(d.getFullYear(), 0, 0).getTime();
  const day = Math.floor((d.getTime() - start) / 86400000);
  return HERO_KEYS[day % HERO_KEYS.length];
}

function buildTheme(
  scheme: ThemeName,
  heroKey: string | null,
  accentOverride: Accent | null,
  season: Season | null,
  look: Look,
  opts: { contrast?: boolean; sepia?: boolean } = {},
): Palette {
  const base = scheme === 'dark' ? DARK : LIGHT;
  const hero = heroKey ? HERO_THEMES[heroKey] : null;

  let out: Palette = { ...base };
  if (hero) {
    const amb = scheme === 'dark' ? hero.dark : hero.light;
    out = { ...out, ...amb, primary: hero.primary, accent: hero.accent, onPrimary: hero.onPrimary };
  }
  // Saison : sa palette passe devant l'ambiance de l'image du jour.
  if (season === 'noel') {
    out = { ...out, ...(scheme === 'dark' ? NOEL_DARK : NOEL_LIGHT) };
  } else if (season === 'taombaovao') {
    out = { ...out, ...(scheme === 'dark' ? TB_DARK : TB_LIGHT) };
  }
  // Verre givré : surfaces translucides, par-dessus la palette (saison comprise).
  if (look === 'glass') {
    out = { ...out, ...(scheme === 'dark' ? GLASS_DARK : GLASS_LIGHT) };
  }
  // Lecture : papier sépia opaque (ni verre ni couleur d'accent, pour une page calme).
  if (opts.sepia) {
    out = { ...out, ...(scheme === 'dark' ? SEPIA_DARK : SEPIA_LIGHT) };
  } else if (accentOverride) {
    out = { ...out, primary: accentOverride, onPrimary: onColorFor(accentOverride) };
  }
  if (opts.contrast) {
    out = { ...out, ...(scheme === 'dark' ? CONTRAST_DARK : CONTRAST_LIGHT) };
  }
  return out;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<Mode>('light');
  const [accentOverride, setAccentState] = useState<Accent | null>(null);
  const [fontScale, setFontScaleState] = useState(1);
  const [look, setLookState] = useState<Look>('normal');
  const [decor, setDecorState] = useState(true);
  const [sepia, setSepiaState] = useState(false);
  const [contrast, setContrastState] = useState(false);
  const [verseFont, setVerseFontState] = useState<VerseFont>('serif');
  const [night, setNight] = useState(() => isNight());
  // L'image héro n'est plus choisie par l'utilisateur : elle change chaque jour.
  const [heroKey, setHeroKey] = useState<string | null>(() => heroKeyForDate());
  const [season, setSeason] = useState<Season | null>(() => seasonForDate());

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          if (p.mode) setModeState(p.mode);
          if (p.accentOverride !== undefined) setAccentState(p.accentOverride);
          if (typeof p.fontScale === 'number') setFontScaleState(p.fontScale);
          if (p.look === 'glass' || p.look === 'normal') setLookState(p.look);
          if (typeof p.decor === 'boolean') setDecorState(p.decor);
          if (typeof p.sepia === 'boolean') setSepiaState(p.sepia);
          if (typeof p.contrast === 'boolean') setContrastState(p.contrast);
          if (p.verseFont === 'serif' || p.verseFont === 'sans') setVerseFontState(p.verseFont);
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  // Recalcule l'ambiance et la saison si l'app reste ouverte au changement de
  // date (vérifié chaque minute : la saison bascule juste après minuit).
  useEffect(() => {
    const id = setInterval(() => {
      setHeroKey(heroKeyForDate());
      setSeason(seasonForDate());
      setNight(isNight());
    }, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  type Prefs = {
    mode: Mode;
    accentOverride: Accent | null;
    fontScale: number;
    look: Look;
    decor: boolean;
    sepia: boolean;
    contrast: boolean;
    verseFont: VerseFont;
  };
  const persist = (next: Partial<Prefs>) => {
    const all: Prefs = { mode, accentOverride, fontScale, look, decor, sepia, contrast, verseFont, ...next };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(all)).catch(() => {});
  };

  const setMode = (m: Mode) => {
    setModeState(m);
    persist({ mode: m });
  };
  const setAccentOverride = (a: Accent | null) => {
    setAccentState(a);
    persist({ accentOverride: a });
  };
  const setFontScale = (s: number) => {
    setFontScaleState(s);
    persist({ fontScale: s });
  };
  const setLook = (l: Look) => {
    setLookState(l);
    persist({ look: l });
  };
  const setDecor = (v: boolean) => {
    setDecorState(v);
    persist({ decor: v });
  };
  const setSepia = (v: boolean) => {
    setSepiaState(v);
    persist({ sepia: v });
  };
  const setContrast = (v: boolean) => {
    setContrastState(v);
    persist({ contrast: v });
  };
  const setVerseFont = (f: VerseFont) => {
    setVerseFontState(f);
    persist({ verseFont: f });
  };

  const scheme: ThemeName =
    mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode === 'auto' ? (night ? 'dark' : 'light') : mode;

  const theme = useMemo(
    () => buildTheme(scheme, heroKey, accentOverride, season, look, { contrast }),
    [scheme, heroKey, accentOverride, season, look, contrast],
  );
  const readingTheme = useMemo(
    () => (sepia ? buildTheme(scheme, heroKey, accentOverride, season, 'normal', { contrast, sepia: true }) : theme),
    [sepia, theme, scheme, heroKey, accentOverride, season, contrast],
  );

  const hero = heroKey ? HERO_THEMES[heroKey] : null;

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      scheme,
      mode,
      accentOverride,
      fontScale,
      look,
      heroKey,
      heroImage: hero ? hero.image : null,
      heroBlur: hero ? hero.blur : undefined,
      heroLabel: hero ? hero.label : undefined,
      season,
      decorSeason: decor ? season : null,
      decor,
      sepia,
      contrast,
      verseFont,
      verseFamily: verseFont === 'sans' ? FONTS.sans : FONTS.serif,
      verseItalicFamily: verseFont === 'sans' ? FONTS.sans : FONTS.serifItalic,
      readingTheme,
      setMode,
      setAccentOverride,
      setFontScale,
      setLook,
      setDecor,
      setSepia,
      setContrast,
      setVerseFont,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, readingTheme, scheme, mode, accentOverride, fontScale, look, heroKey, season, decor, sepia, contrast, verseFont],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  return ctx;
}

/**
 * Écrans de lecture (Bible, chants, Mofon'aina, prières) : en mode « Lecture »,
 * tout ce qui est dessous voit la palette papier sépia, sans verre ni ornements.
 */
export function ReadingTheme({ children }: { children: React.ReactNode }) {
  const ctx = useTheme();
  const value = useMemo<ThemeContextValue>(
    () => (ctx.sepia ? { ...ctx, theme: ctx.readingTheme, look: 'normal', decorSeason: null } : ctx),
    [ctx],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
