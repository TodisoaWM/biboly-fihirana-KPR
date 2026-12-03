/**
 * Carte de l'Avent (décembre, jusqu'au 24) : couronne aux quatre bougies,
 * thème de la semaine et frise des quatre dimanches.
 */
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, G, LinearGradient as SvgLinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import { useI18n } from '@/lib/i18n';
import { adventSunday } from '@/lib/season';
import { FONTS, NOEL, RADII } from '@/theme/colors';

const hidden = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
const CREAM = '#FFF6E3';
const ROMAN = ['I', 'II', 'III', 'IV'];
const CANDLES = [19, 43, 67, 91]; // centre de chaque bougie (viewBox 112 × 72)

/** Feuilles de la couronne, réparties sur une ellipse (arrière puis avant des bougies). */
const LEAVES = Array.from({ length: 22 }, (_, i) => {
  const a = (2 * Math.PI * i) / 22;
  return {
    x: 56 + 50 * Math.cos(a),
    y: 58 + 8 * Math.sin(a),
    rot: (a * 180) / Math.PI + 90 + (i % 2 ? 18 : -18),
    c: i % 3 === 0 ? NOEL.pine2 : i % 3 === 1 ? '#3F8A63' : NOEL.pine,
    front: Math.sin(a) > -0.15,
  };
});
const BERRIES = [
  [16, 63, NOEL.red],
  [34, 66, NOEL.gold],
  [56, 67, NOEL.red],
  [62, 66, NOEL.red],
  [80, 66, NOEL.gold],
  [97, 62, NOEL.red],
] as const;

function Wreath({ part }: { part: 'back' | 'front' }) {
  return (
    <G>
      {LEAVES.filter((l) => l.front === (part === 'front')).map((l, i) => (
        <Ellipse key={i} cx={l.x} cy={l.y} rx={7} ry={2.8} fill={l.c} transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
      ))}
      {part === 'front' && BERRIES.map(([x, y, c], i) => <Ellipse key={`b${i}`} cx={x} cy={y} rx={2.4} ry={2.4} fill={c} />)}
    </G>
  );
}

function Candles({ lit }: { lit: number }) {
  const [flicker] = useState(() => new Animated.Value(1));
  useEffect(() => {
    const native = Platform.OS !== 'web';
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(flicker, { toValue: 0.6, duration: 650, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
        Animated.timing(flicker, { toValue: 1, duration: 850, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [flicker]);

  return (
    <View style={styles.candles} {...hidden}>
      {/* Halo des flammes, qui vacille */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: flicker }]}>
        <Svg width={112} height={72} viewBox="0 0 112 72">
          <Defs>
            <RadialGradient id="adv-glow" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor="#FFD27A" stopOpacity={0.75} />
              <Stop offset="0.5" stopColor="#FFB547" stopOpacity={0.25} />
              <Stop offset="1" stopColor="#FFB547" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          {CANDLES.slice(0, lit).map((cx) => (
            <Ellipse key={cx} cx={cx} cy={14} rx={13} ry={15} fill="url(#adv-glow)" />
          ))}
        </Svg>
      </Animated.View>
      <Svg width={112} height={72} viewBox="0 0 112 72">
        <Defs>
          <SvgLinearGradient id="adv-wax" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#E6D5B4" />
            <Stop offset="0.45" stopColor={CREAM} />
            <Stop offset="1" stopColor="#D9C49C" />
          </SvgLinearGradient>
          {/* cire des bougies pas encore allumées : ivoire plus mat */}
          <SvgLinearGradient id="adv-wax-off" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#C9BB9C" />
            <Stop offset="0.45" stopColor="#E6DCC6" />
            <Stop offset="1" stopColor="#B8A783" />
          </SvgLinearGradient>
        </Defs>
        <Wreath part="back" />
        {CANDLES.map((cx, i) => {
          const on = i < lit;
          return (
            <G key={cx}>
              <Rect x={cx - 5} y={24} width={10} height={33} rx={2.5} fill={on ? 'url(#adv-wax)' : 'url(#adv-wax-off)'} />
              <Rect x={cx - 5} y={48} width={10} height={2.4} fill={NOEL.goldSoft} />
              {/* mèche, puis flamme si allumée */}
              <Path d={`M${cx} 24 L${cx} 20`} stroke="#3E2A1A" strokeWidth={1.2} strokeLinecap="round" />
              {on && (
                <>
                  <Path d={`M${cx} 7 C${cx + 4.5} 12 ${cx + 4} 18 ${cx} 20 C${cx - 4} 18 ${cx - 4.5} 12 ${cx} 7Z`} fill="#FFB547" />
                  <Path d={`M${cx} 12 C${cx + 2.2} 14.5 ${cx + 2} 18 ${cx} 19 C${cx - 2} 18 ${cx - 2.2} 14.5 ${cx} 12Z`} fill="#FFF3C4" />
                </>
              )}
            </G>
          );
        })}
        <Wreath part="front" />
      </Svg>
    </View>
  );
}

export function AdventCard({ week }: { week: number }) {
  const { t, dayLabel } = useI18n();
  const year = new Date().getFullYear();
  // « Herinandro voalohany · Fanantenana » → ordinal + thème de la semaine.
  const parts = (n: number) => {
    const [ordinal, theme] = t(`advent_week_${n}`).split(' · ');
    return { ordinal, theme: theme ?? ordinal };
  };
  const current = parts(week);
  const sunday = adventSunday(year, week);
  const iso = `${year}-${String(sunday.getMonth() + 1).padStart(2, '0')}-${String(sunday.getDate()).padStart(2, '0')}`;

  return (
    <LinearGradient colors={['#2A5443', NOEL.pine, NOEL.night]} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }} style={styles.card}>
      <View style={styles.row}>
        <Candles lit={week} />
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>
            {t('advent')} {year}
          </Text>
          <Text style={styles.theme} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            {current.theme}
          </Text>
          <Text style={styles.ordinal} numberOfLines={1}>
            {current.ordinal}
          </Text>
          <Text style={styles.since} numberOfLines={1}>
            {t('advent_since').replace('{d}', dayLabel(iso))}
          </Text>
        </View>
      </View>

      {/* Frise des quatre dimanches */}
      <View style={styles.steps}>
        <View style={styles.rail} />
        {[1, 2, 3, 4].map((n) => {
          const state = n < week ? 'done' : n === week ? 'now' : 'next';
          return (
            <View key={n} style={styles.step}>
              <View
                style={[
                  styles.dot,
                  state === 'done' && styles.dotDone,
                  state === 'now' && styles.dotNow,
                  state === 'next' && styles.dotNext,
                ]}
              >
                <Text style={[styles.roman, { color: state === 'next' ? 'rgba(255,246,227,0.55)' : NOEL.night }]}>{ROMAN[n - 1]}</Text>
              </View>
              <Text
                numberOfLines={1}
                style={[
                  styles.stepLabel,
                  { color: state === 'now' ? CREAM : state === 'done' ? 'rgba(255,246,227,0.75)' : 'rgba(255,246,227,0.45)' },
                  state === 'now' && { fontFamily: FONTS.sansExtra },
                ]}
              >
                {parts(n).theme}
              </Text>
            </View>
          );
        })}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    borderRadius: RADII.xl,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(233,201,121,0.35)',
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  candles: { width: 112, height: 72 },
  eyebrow: { fontFamily: FONTS.sansExtra, fontSize: 10.5, letterSpacing: 1.4, color: NOEL.goldSoft },
  theme: { fontFamily: FONTS.display, fontSize: 24, lineHeight: 29, color: CREAM, marginTop: 4 },
  ordinal: { fontFamily: FONTS.sansBold, fontSize: 12.5, color: 'rgba(255,246,227,0.85)', marginTop: 2 },
  since: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: 'rgba(255,246,227,0.6)', marginTop: 1 },
  steps: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(233,201,121,0.3)',
  },
  rail: {
    position: 'absolute',
    left: '12.5%',
    right: '12.5%',
    top: 14 + 11,
    height: 1,
    backgroundColor: 'rgba(233,201,121,0.35)',
  },
  step: { flex: 1, alignItems: 'center', gap: 6 },
  dot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  dotDone: { backgroundColor: NOEL.goldSoft },
  dotNow: {
    backgroundColor: NOEL.goldSoft,
    borderWidth: 2,
    borderColor: CREAM,
    shadowColor: '#FFD27A',
    shadowOpacity: 0.8,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  dotNext: { backgroundColor: NOEL.night, borderWidth: 1, borderColor: 'rgba(233,201,121,0.45)' },
  roman: { fontFamily: FONTS.sansExtra, fontSize: 9.5, letterSpacing: 0.3 },
  stepLabel: { fontFamily: FONTS.sansBold, fontSize: 10.5 },
});
