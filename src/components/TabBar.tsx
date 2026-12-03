import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useI18n } from '@/lib/i18n';
import { FONTS, RADII } from '@/theme/colors';
import { cardShadow } from '@/theme/elevation';
import { useTheme } from '@/theme/ThemeProvider';
import { Icon, IconName } from './Icon';
import { Star, TabGarland, type TabSpan } from './noel/Decor';
import { ConfettiLine } from './taombaovao/Decor';

/** Hauteur de la pilule de l'onglet actif (sert aussi a calculer son rayon). */
const PILL_H = 34;

const TABS: Record<string, { key: string; icon: IconName }> = {
  index: { key: 'tab_today', icon: 'sun' },
  baiboly: { key: 'tab_bible', icon: 'book' },
  fihirana: { key: 'tab_hymnal', icon: 'music' },
  vavaka: { key: 'tab_prayer', icon: 'pray' },
  tiana: { key: 'tab_favorites', icon: 'heart' },
};

type TabRoute = { key: string; name: string };
type TabBarProps = {
  state: { index: number; routes: TabRoute[] };
  navigation: {
    emit: (e: { type: 'tabPress'; target: string; canPreventDefault: boolean }) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
};

/**
 * Barre pleine largeur, plaquée en bas (aucun cadre visible autour), coins
 * arrondis en haut seulement. L'onglet actif prend une pilule colorée (taille
 * fixe, indépendante de la hauteur de la barre) ; le changement d'onglet
 * déclenche une LayoutAnimation native (légère, pas de lib d'animation dédiée).
 */
export function TabBar({ state, navigation }: TabBarProps) {
  const { theme, decorSeason: season, scheme, look } = useTheme();
  const noel = season === 'noel';
  const tb = season === 'taombaovao';
  const { width } = useWindowDimensions();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const bottomGap = Math.max(insets.bottom, Platform.OS === 'web' ? 14 : 10);
  // Noël : position réelle de chaque bouton, pour caler un feston de guirlande au-dessus.
  const [spans, setSpans] = useState<Record<string, TabSpan>>({});
  const [barW, setBarW] = useState(0);
  const visible = state.routes.filter((r) => TABS[r.name]);
  const orderedSpans = visible.map((r) => spans[r.key]).filter(Boolean) as TabSpan[];
  const activeVisible = visible.findIndex((r) => r.key === state.routes[state.index]?.key);

  return (
    <View
      onLayout={noel ? (e) => setBarW(e.nativeEvent.layout.width) : undefined}
      style={[
        styles.bar,
        {
          // Verre givré : barre plus opaque que les cartes, pour rester lisible au-dessus du contenu.
          backgroundColor: look === 'glass' ? (scheme === 'dark' ? 'rgba(24,30,42,0.82)' : 'rgba(255,255,255,0.8)') : theme.surface,
          borderColor: theme.border,
          paddingBottom: bottomGap,
          // Noël : un peu plus d'air en haut pour les ampoules suspendues.
          ...(noel ? { paddingTop: 26 } : null),
          ...cardShadow(theme.shadow, 'md'),
        },
      ]}
    >
      {/* Noël : un feston par bouton ; celui de l'onglet choisi s'allume */}
      {noel && orderedSpans.length === visible.length && (
        <View pointerEvents="none" style={styles.garland}>
          <TabGarland width={barW || width} spans={orderedSpans} active={activeVisible} dark={scheme === 'dark'} />
        </View>
      )}
      {/* Taom-baovao : confettis le long du bord supérieur */}
      {tb && (
        <View pointerEvents="none" style={styles.beads}>
          <ConfettiLine width={width - 60} />
        </View>
      )}
      {state.routes.map((route: TabRoute, index: number) => {
        const cfg = TABS[route.name];
        if (!cfg) return null;
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLayout={
              noel
                ? (e) => {
                    const { x, width: w } = e.nativeEvent.layout;
                    setSpans((prev) =>
                      prev[route.key]?.x === x && prev[route.key]?.width === w ? prev : { ...prev, [route.key]: { x, width: w } },
                    );
                  }
                : undefined
            }
            style={styles.item}
            accessibilityRole="button"
            accessibilityLabel={t(cfg.key)}
            accessibilityState={{ selected: focused }}
          >
            {/* backgroundColor toujours defini (transparent au repos) : voir styles.pill. */}
            <View style={[styles.pill, { backgroundColor: focused ? theme.primary : 'transparent' }]}>
              {(noel || tb) && focused && route.name === 'index' ? (
                <Star size={17} color={theme.gold} />
              ) : (
                <Icon
                  name={cfg.icon}
                  size={18}
                  color={focused ? theme.onPrimary : theme.textFaint}
                  strokeWidth={1.8}
                />
              )}
              {focused && (
                <Text
                  numberOfLines={1}
                  style={[styles.pillLabel, { color: theme.onPrimary, fontFamily: FONTS.sansExtra }]}
                >
                  {t(cfg.key)}
                </Text>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    paddingTop: 16,
    borderTopLeftRadius: RADII.xxl,
    borderTopRightRadius: RADII.xxl,
    borderTopWidth: 1,
  },
  item: { alignItems: 'center', justifyContent: 'center' },
  beads: { position: 'absolute', left: 30, top: -2 },
  garland: { position: 'absolute', left: 0, top: -4 },
  // La pilule garde un backgroundColor en permanence ('transparent' au repos).
  // Sans lui, Android n'a pas de drawable de fond au montage : la couleur ajoutee
  // plus tard, quand l'onglet devient actif, arrivait sur un drawable neuf sans
  // l'arrondi — l'onglet actif au lancement etait rond, tous les suivants carres.
  // Le rayon vaut la moitie exacte de la hauteur (RADII.pill = 999 est mal
  // arrondi par Android des qu'une elevation entre en jeu), et la pilule n'est
  // ni animee ni ombree : LayoutAnimation n'est plus supporte par Fabric.
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minWidth: PILL_H,
    height: PILL_H,
    paddingHorizontal: 10,
    borderRadius: PILL_H / 2,
  },
  pillLabel: { fontSize: 11, maxWidth: 84 },
});
