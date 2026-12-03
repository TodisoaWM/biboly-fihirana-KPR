import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { Garland, SnowLayer } from '@/components/noel/Decor';
import { ConfettiLayer, Pennants } from '@/components/taombaovao/Decor';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  children: React.ReactNode;
  edges?: readonly Edge[];
  style?: ViewStyle;
};

export function Screen({ children, edges = ['top'], style }: Props) {
  const { theme, scheme, season } = useTheme();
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
  garland: { position: 'absolute', left: 0, top: -4 },
  pennants: { position: 'absolute', left: 0, top: -2 },
});
