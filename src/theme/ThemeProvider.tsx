import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { seasonForDate, type Season } from '@/lib/season';

import {
  Accent,
  DARK,
  GLASS_DARK,
  GLASS_LIGHT,
  LIGHT,
  type Look,
  NOEL_DARK,
  NOEL_LIGHT,
  onColorFor,
  Palette,
  TB_DARK,
  TB_LIGHT,
  ThemeName,
} from './colors';
import { DATED_HERO_KEYS, HERO_KEYS, HERO_THEMES, NOEL_HERO_KEYS } from './heroThemes.generated';

type Mode = 'light' | 'dark' | 'system';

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
  setMode: (m: Mode) => void;
  setAccentOverride: (a: Accent | null) => void;
  setFontScale: (s: number) => void;
  setLook: (l: Look) => void;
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
  if (accentOverride) {
    out = { ...out, primary: accentOverride, onPrimary: onColorFor(accentOverride) };
  }
  return out;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<Mode>('light');
  const [accentOverride, setAccentState] = useState<Accent | null>(null);
  const [fontScale, setFontScaleState] = useState(1);
  const [look, setLookState] = useState<Look>('normal');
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
    }, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const persist = (next: Partial<{ mode: Mode; accentOverride: Accent | null; fontScale: number; look: Look }>) => {
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ mode, accentOverride, fontScale, look, ...next }),
    ).catch(() => {});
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

  const scheme: ThemeName = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;

  const theme = useMemo(
    () => buildTheme(scheme, heroKey, accentOverride, season, look),
    [scheme, heroKey, accentOverride, season, look],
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
      setMode,
      setAccentOverride,
      setFontScale,
      setLook,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, scheme, mode, accentOverride, fontScale, look, heroKey, season],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  return ctx;
}
