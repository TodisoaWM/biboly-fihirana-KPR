/**
 * Ruban décoratif en haut d'une carte (sucre d'orge, confettis…), découpé
 * exactement sur les coins arrondis de la carte : il épouse la courbe au lieu
 * de déborder. Une ombre douce sous le ruban lui donne un léger relief.
 */
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export function CardEdge({
  radius,
  border = 1,
  height,
  children,
}: {
  /** Rayon des coins de la carte. */
  radius: number;
  /** Épaisseur de la bordure de la carte (le ruban se place à l'intérieur). */
  border?: number;
  /** Hauteur du ruban, pour placer l'ombre juste dessous. */
  height: number;
  children: React.ReactNode;
}) {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { borderRadius: Math.max(0, radius - border), overflow: 'hidden' }]}
    >
      <View style={styles.ribbon}>{children}</View>
      <LinearGradient
        colors={['rgba(0,0,0,0.10)', 'rgba(0,0,0,0)']}
        style={[styles.shade, { top: height }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ribbon: { position: 'absolute', top: 0, left: 0, right: 0 },
  shade: { position: 'absolute', left: 0, right: 0, height: 4 },
});
