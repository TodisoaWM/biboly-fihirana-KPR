import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { Garland, SnowLayer } from '@/components/noel/Decor';
import { ConfettiLayer, Pennants } from '@/components/taombaovao/Decor';
import { withAlpha } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  children: React.ReactNode;
  edges?: readonly Edge[];
  style?: ViewStyle;
};

export function Screen({ children, edges = ['top'], style }: Props) {
  // Ornements de saison : seulement si l'utilisateur ne les a pas coupés.
  const { theme, scheme, decorSeason: season, look, heroImage } = useTheme();
  const glass = look === 'glass';
  const { width, height } = useWindowDimensions();
  const noel = season === 'noel';
  const tb = season === 'taombaovao';
  return (
    <View style={styles.root}>
      {/* Fond dégradé qui suit l'ambiance (bg → bg2) */}
      <LinearGradient
        colors={[theme.bg, theme.bg2]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Verre givré : l'image du jour, très floutée, sert de fond (sinon des halos de couleur) */}
      {glass &&
        (heroImage ? (
          <Image source={heroImage} blurRadius={45} contentFit="cover" style={StyleSheet.absoluteFill} />
        ) : (
          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <View style={[styles.blob, { backgroundColor: withAlpha(theme.primary, 0.35), top: -80, left: -60 }]} />
            <View style={[styles.blob, { backgroundColor: withAlpha(theme.accent, 0.3), top: height * 0.35, right: -90 }]} />
            <View style={[styles.blob, { backgroundColor: withAlpha(theme.gold, 0.3), bottom: -90, left: -40 }]} />
          </View>
        ))}
      {glass && (
        <LinearGradient
          colors={[withAlpha(theme.bg, scheme === 'dark' ? 0.45 : 0.22), withAlpha(theme.bg2, scheme === 'dark' ? 0.6 : 0.4)]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      )}
      {/* Noël : neige sur tout l'écran, derrière le contenu */}
      {noel && <SnowLayer width={width} height={height} color={theme.gold} opacity={scheme === 'dark' ? 0.4 : 0.35} />}
      {/* Taom-baovao : confettis sur les bords de l'écran */}
      {tb && <ConfettiLayer width={width} height={height} opacity={scheme === 'dark' ? 0.55 : 0.6} />}
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <SafeAreaView style={[styles.safe, style]} edges={edges}>
        {/* Noël : guirlande lumineuse en haut de chaque écran */}
        {noel && (
          <View style={styles.garlandStrip} pointerEvents="none">
            <Garland width={width} style={styles.garland} />
          </View>
        )}
        {/* Taom-baovao : fanions et serpentins en haut de chaque écran */}
        {tb && (
          <View style={styles.garlandStrip} pointerEvents="none">
            <Pennants width={width} style={styles.pennants} />
          </View>
        )}
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  garlandStrip: { height: 20, zIndex: 10 },
  blob: { position: 'absolute', width: 320, height: 320, borderRadius: 160 },
  garland: { position: 'absolute', left: 0, top: -4 },
  pennants: { position: 'absolute', left: 0, top: -2 },
});
