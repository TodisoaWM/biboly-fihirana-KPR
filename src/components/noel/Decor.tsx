/**
 * Décorations de Noël (react-native-svg), reprises de la maquette « Noely ».
 * Purement décoratives : jamais cliquables (pointerEvents="none" côté appelant
 * pour les calques) et masquées aux lecteurs d'écran.
 */
import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Animated, Easing, Platform, StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, Polygon, RadialGradient, Rect, Stop } from 'react-native-svg';

import { NOEL } from '@/theme/colors';

type Pos = { style?: StyleProp<ViewStyle> };
/**
 * Sur le web, la page est pré-rendue sans connaître la taille de l'écran :
 * les décors qui dépendent de la largeur ne sont dessinés qu'après le montage,
 * pour que le rendu client corresponde au HTML statique (hydratation).
 */
const noSubscribe = () => () => {};
export function useCanDraw(width: number) {
  // false pendant le pré-rendu et l'hydratation, true ensuite (et toujours en natif).
  const client = useSyncExternalStore(noSubscribe, () => true, () => false);
  return client && width > 0;
}

export const hidden = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

// ───────────────────────────── motifs de base ─────────────────────────────

const STAR_PATH = 'M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8Z';
const FLAKE_ARMS =
  'M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M12 5.5l-2.2-2.2M12 5.5l2.2-2.2M12 18.5l-2.2 2.2M12 18.5l2.2 2.2' +
  'M6.4 8.8l-3-.6M6.4 8.8l-1 2.9M17.6 15.2l3 .6M17.6 15.2l1-2.9M6.4 15.2l-1-2.9M6.4 15.2l-3 .6M17.6 8.8l1 2.9M17.6 8.8l3-.6';

export function Star({ size = 16, color = NOEL.gold, style }: { size?: number; color?: string } & Pos) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={style} {...hidden}>
      <Path d={STAR_PATH} fill={color} />
    </Svg>
  );
}

export function Snowflake({ size = 16, color = NOEL.gold, opacity = 1, style }: { size?: number; color?: string; opacity?: number } & Pos) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={style} opacity={opacity} {...hidden}>
      <Path d={FLAKE_ARMS} stroke={color} strokeWidth={1.6} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

/** Branche de houx (2 feuilles + 3 baies), ratio 3:2. */
export function Holly({ width = 48, style }: { width?: number } & Pos) {
  return (
    <Svg width={width} height={(width * 32) / 48} viewBox="0 0 48 32" style={style} {...hidden}>
      <Path d="M24 18 C18 8 8 6 2 10 C6 11 6 15 4 17 C8 16 10 19 9 22 C14 18 20 20 24 18Z" fill={NOEL.pine2} />
      <Path d="M24 18 C30 8 40 6 46 10 C42 11 42 15 44 17 C40 16 38 19 39 22 C34 18 28 20 24 18Z" fill={NOEL.pine} />
      <Circle cx={20.5} cy={19.5} r={3.6} fill={NOEL.red} />
      <Circle cx={27.5} cy={19.5} r={3.6} fill={NOEL.cranberry} />
      <Circle cx={24} cy={14.5} r={3.6} fill="#D63A4E" />
      <Circle cx={23} cy={13.4} r={1} fill="#FFFFFF" opacity={0.6} />
    </Svg>
  );
}

function BaubleShape({ x, y, w, color }: { x: number; y: number; w: number; color: string }) {
  const k = w / 24;
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Rect x={9} y={3} width={6} height={5} rx={1} fill={NOEL.gold} />
      <Circle cx={12} cy={20} r={11} fill={color} />
      <Path d="M5 17 C6 12 9 10 12 10" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M1.5 20 C8 23.5 16 17 22.5 20" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.4} fill="none" />
    </G>
  );
}

export function Bauble({ size = 22, color = NOEL.cranberry, style }: { size?: number; color?: string } & Pos) {
  return (
    <Svg width={size} height={(size * 34) / 24} viewBox="0 0 24 34" style={style} {...hidden}>
      <BaubleShape x={0} y={0} w={24} color={color} />
    </Svg>
  );
}

/** Boules suspendues à des fils : [décalage x, longueur du fil, taille, couleur]. */
export function HangingBaubles({
  items,
  style,
}: { items: [number, number, number, string][] } & Pos) {
  const width = Math.max(...items.map(([x, , s]) => x + s)) + 2;
  const height = Math.max(...items.map(([, l, s]) => l + (s * 34) / 24)) + 2;
  return (
    <Svg width={width} height={height} style={style} {...hidden}>
      {items.map(([x, len, s, color], i) => (
        <G key={i}>
          <Line x1={x + s / 2} y1={0} x2={x + s / 2} y2={len + 2} stroke={NOEL.gold} strokeWidth={1.2} />
          <BaubleShape x={x} y={len} w={s} color={color} />
        </G>
      ))}
    </Svg>
  );
}

/** Nœud de cadeau rouge, ratio 48:34. */
export function Bow({ width = 48, style }: { width?: number } & Pos) {
  return (
    <Svg width={width} height={(width * 34) / 48} viewBox="0 0 48 34" style={style} {...hidden}>
      <Path d="M24 14 C16 1 3 4 6 14 C8 22 18 18 24 14Z" fill={NOEL.red} />
      <Path d="M24 14 C32 1 45 4 42 14 C40 22 30 18 24 14Z" fill={NOEL.red} />
      <Path d="M22 15 L13 32 L18 30 L20 34 L24 17Z M26 15 L35 32 L30 30 L28 34 L24 17Z" fill="#8A1E2E" />
      <Circle cx={24} cy={15} r={4.2} fill={NOEL.cranberry} />
    </Svg>
  );
}

function TreeShape({ x, y, w, color }: { x: number; y: number; w: number; color: string }) {
  const k = w / 40;
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d="M20 3 L31 18 H25.5 L35 32 H27.5 L38 47 H2 L12.5 32 H5 L14.5 18 H9 Z" fill={color} />
      <Path d="M9 18 H31 M5 32 H35" stroke="#FFFFFF" strokeOpacity={0.85} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={17} y={47} width={6} height={8} fill={NOEL.wood} />
    </G>
  );
}

// ───────────────────────────── compositions ─────────────────────────────

const BULB_COLORS: string[] = [NOEL.gold, NOEL.red, NOEL.green, NOEL.blue];

/** Guirlande lumineuse sur toute la largeur (sapin + ampoules colorées). */
export function Garland({ width, style }: { width: number } & Pos) {
  // Largeur encore inconnue au premier rendu (rendu statique web) : rien à dessiner.
  if (!useCanDraw(width)) return null;
  const period = 98;
  const waves = Math.ceil((width + 20) / period) + 1;
  let d = 'M-10 4 Q39 32 88 6';
  for (let i = 1; i < waves; i++) d += ` T${88 + i * period} 6`;
  const bulbs: { x: number; y: number; c: string }[] = [];
  let ci = 0;
  for (let i = 0; i < waves; i++) {
    for (const [dx, dy] of [
      [14, 13],
      [39, 17],
      [64, 13],
    ]) {
      const x = dx + i * period;
      if (x < width) bulbs.push({ x, y: dy, c: BULB_COLORS[ci++ % BULB_COLORS.length] });
    }
  }
  return (
    <Svg width={width} height={34} style={style} {...hidden}>
      <Path d={d} fill="none" stroke={NOEL.pine} strokeWidth={7} strokeLinecap="round" />
      <Path d={d} fill="none" stroke={NOEL.pine2} strokeWidth={3} strokeDasharray="2 4" strokeLinecap="round" />
      {bulbs.map((b, i) => (
        <G key={i}>
          <Circle cx={b.x} cy={b.y + 7} r={6} fill={b.c} opacity={0.25} />
          <Rect x={b.x - 2} y={b.y - 2} width={4} height={4.5} rx={1} fill="#4A4A40" />
          <Ellipse cx={b.x} cy={b.y + 6} rx={3.6} ry={5.4} fill={b.c} />
          <Ellipse cx={b.x - 1.2} cy={b.y + 4} rx={1} ry={1.8} fill="#FFFFFF" opacity={0.6} />
        </G>
      ))}
    </Svg>
  );
}

/** Fine guirlande de perles (bord de la barre d'onglets / barre du bas). */
export function BeadGarland({ width, style }: { width: number } & Pos) {
  // Largeur encore inconnue au premier rendu (rendu statique web) : rien à dessiner.
  if (!useCanDraw(width)) return null;
  const period = 82;
  const n = Math.ceil(width / period) + 1;
  let d = 'M0 2 Q41 14 82 2';
  for (let i = 1; i < n; i++) d += ` T${82 + i * period} 2`;
  const beads: { x: number; y: number; c: string }[] = [];
  let ci = 0;
  for (let i = 0; i < n; i++) {
    for (const [dx, dy] of [
      [20, 7],
      [41, 8.5],
      [62, 7],
    ]) {
      const x = dx + i * period;
      if (x < width) beads.push({ x, y: dy, c: BULB_COLORS[ci++ % BULB_COLORS.length] });
    }
  }
  return (
    <Svg width={width} height={14} style={style} {...hidden}>
      <Path d={d} fill="none" stroke={NOEL.pine} strokeWidth={2} />
      {beads.map((b, i) => (
        <Circle key={i} cx={b.x} cy={b.y} r={3} fill={b.c} />
      ))}
    </Svg>
  );
}

/** Position d'un bouton de la barre d'onglets (en px, depuis le bord gauche de la barre). */
export type TabSpan = { x: number; width: number };

/** Hauteur totale de la guirlande d'onglets (fil + ampoules + halo). */
export const TAB_GARLAND_H = 40;
const WIRE_TOP = 6; // hauteur du fil aux points d'attache
const WIRE_DIP = 9; // creux du feston
const BULB_T = [0.22, 0.5, 0.78];
const GLOW_COLORS: Record<string, string> = {
  [NOEL.gold]: '#FFD45C',
  [NOEL.red]: '#FF4D5E',
  [NOEL.green]: '#4FD18B',
  [NOEL.blue]: '#6DB8FF',
};

/**
 * Vague du fil sur un feston : deux demi-courbes à tangentes horizontales,
 * pour que les festons s'enchaînent sans angle.
 */
function swagPath(x0: number, x1: number) {
  const w = x1 - x0;
  const m = (x0 + x1) / 2;
  const lo = WIRE_TOP + WIRE_DIP;
  return `M${x0} ${WIRE_TOP} C${x0 + w * 0.22} ${WIRE_TOP} ${m - w * 0.22} ${lo} ${m} ${lo} C${m + w * 0.22} ${lo} ${x1 - w * 0.22} ${WIRE_TOP} ${x1} ${WIRE_TOP}`;
}

/** Hauteur du fil à l'abscisse relative t (0 → 1) d'un feston (approximation en cosinus, fidèle à la courbe). */
function wireY(t: number) {
  return WIRE_TOP + (WIRE_DIP * (1 - Math.cos(2 * Math.PI * t))) / 2;
}

type Bulb = { x: number; y: number; c: string; tilt: number };

/** Dégradés des halos (à placer dans chaque <Svg> qui les utilise : obligatoire en natif). */
function GlowDefs() {
  return (
    <Defs>
      {BULB_COLORS.map((c, i) => (
        <RadialGradient key={c} id={`tg-glow-${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={GLOW_COLORS[c] ?? c} stopOpacity={0.9} />
          <Stop offset="0.45" stopColor={GLOW_COLORS[c] ?? c} stopOpacity={0.42} />
          <Stop offset="1" stopColor={GLOW_COLORS[c] ?? c} stopOpacity={0} />
        </RadialGradient>
      ))}
    </Defs>
  );
}

function BulbShape({ b, lit, offGlass }: { b: Bulb; lit: boolean; offGlass: string }) {
  return (
    <G transform={`rotate(${b.tilt} ${b.x} ${b.y})`}>
      {/* culot */}
      <Rect x={b.x - 2.2} y={b.y - 1} width={4.4} height={4} rx={1} fill="#3E3A33" />
      {/* verre : éteint = verre terne teinté, allumé = couleur vive */}
      <Ellipse cx={b.x} cy={b.y + 8} rx={4.2} ry={5.8} fill={lit ? GLOW_COLORS[b.c] ?? b.c : offGlass} />
      {!lit && <Ellipse cx={b.x} cy={b.y + 8} rx={4.2} ry={5.8} fill={b.c} opacity={0.24} />}
      <Ellipse cx={b.x - 1.4} cy={b.y + 6} rx={1.2} ry={2} fill="#FFFFFF" opacity={lit ? 0.95 : 0.4} />
    </G>
  );
}

/**
 * Guirlande de la barre d'onglets : un feston au-dessus de chaque bouton.
 * Les ampoules du feston de l'onglet choisi s'allument (halo, lueur sur la
 * barre, scintillement en alternance) ; les autres restent éteintes.
 */
export function TabGarland({
  width,
  spans,
  active,
  dark = false,
}: {
  width: number;
  spans: TabSpan[];
  active: number;
  dark?: boolean;
}) {
  const [glow] = useState(() => new Animated.Value(1));
  const [on] = useState(() => new Animated.Value(0));
  const native = Platform.OS !== 'web';

  // Scintillement continu : deux groupes d'ampoules en opposition de phase.
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 0, duration: 1100, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
        Animated.timing(glow, { toValue: 1, duration: 1100, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [glow, native]);

  // Changement d'onglet : les nouvelles ampoules s'allument en fondu.
  useEffect(() => {
    on.setValue(0);
    Animated.timing(on, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: native }).start();
  }, [active, on, native]);

  if (!useCanDraw(width) || !spans.length) return null;

  // Chaque feston s'étend jusqu'à mi-chemin des boutons voisins : la guirlande reste continue.
  const bounds = spans.map((sp, i) => {
    const prev = spans[i - 1];
    const next = spans[i + 1];
    const x0 = prev ? (prev.x + prev.width + sp.x) / 2 : Math.max(2, sp.x - 10);
    const x1 = next ? (sp.x + sp.width + next.x) / 2 : Math.min(width - 2, sp.x + sp.width + 10);
    return { x0, x1 };
  });
  const wire = bounds.map(({ x0, x1 }) => swagPath(x0, x1)).join(' ');
  const bulbs: Bulb[][] = bounds.map(({ x0, x1 }, i) =>
    BULB_T.map((t, k) => ({
      x: x0 + (x1 - x0) * t,
      y: wireY(t),
      c: BULB_COLORS[(i * 3 + k) % BULB_COLORS.length],
      tilt: k === 0 ? 14 : k === 2 ? -14 : 0,
    })),
  );
  const lit = bulbs[active] ?? [];
  const activeBounds = bounds[active];
  const offGlass = dark ? '#43524B' : '#DDD6CA';
  const H = TAB_GARLAND_H;
  const twinkleA = Animated.multiply(on, glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }));
  const twinkleB = Animated.multiply(on, glow.interpolate({ inputRange: [0, 1], outputRange: [1, 0.55] }));

  const halo = (b: Bulb, k: number) => (
    <G key={k} transform={`rotate(${b.tilt} ${b.x} ${b.y})`}>
      <Circle cx={b.x} cy={b.y + 8} r={17} fill={`url(#tg-glow-${BULB_COLORS.indexOf(b.c)})`} />
    </G>
  );

  return (
    <View pointerEvents="none" style={{ width, height: H }} {...hidden}>
      {/* Lueur douce sur la barre, sous le feston allumé */}
      {activeBounds && (
        <Animated.View style={{ position: 'absolute', left: 0, top: 0, opacity: on }}>
          <Svg width={width} height={H}>
            <Defs>
              <RadialGradient id="tg-pool" cx="50%" cy="50%" rx="50%" ry="50%">
                <Stop offset="0" stopColor="#FFD45C" stopOpacity={dark ? 0.28 : 0.38} />
                <Stop offset="1" stopColor="#FFD45C" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Ellipse
              cx={(activeBounds.x0 + activeBounds.x1) / 2}
              cy={WIRE_TOP + WIRE_DIP + 10}
              rx={(activeBounds.x1 - activeBounds.x0) * 0.55}
              ry={16}
              fill="url(#tg-pool)"
            />
          </Svg>
        </Animated.View>
      )}

      {/* Fil (deux brins torsadés) et ampoules éteintes */}
      <Svg width={width} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Path d={wire} fill="none" stroke={NOEL.pine} strokeWidth={2.6} strokeLinecap="round" />
        <Path d={wire} fill="none" stroke={NOEL.pine2} strokeWidth={1.2} strokeDasharray="3 4" strokeLinecap="round" />
        {bulbs.map((row, i) => (i === active ? null : row.map((b, k) => <BulbShape key={`${i}-${k}`} b={b} lit={false} offGlass={offGlass} />)))}
      </Svg>

      {/* Ampoules allumées : halos qui scintillent en alternance, puis les ampoules vives */}
      <Animated.View style={{ position: 'absolute', left: 0, top: 0, opacity: twinkleA }}>
        <Svg width={width} height={H}>
          <GlowDefs />
          {lit.filter((_, k) => k !== 1).map(halo)}
        </Svg>
      </Animated.View>
      <Animated.View style={{ position: 'absolute', left: 0, top: 0, opacity: twinkleB }}>
        <Svg width={width} height={H}>
          <GlowDefs />
          {lit.filter((_, k) => k === 1).map(halo)}
        </Svg>
      </Animated.View>
      <Animated.View style={{ position: 'absolute', left: 0, top: 0, opacity: on }}>
        <Svg width={width} height={H}>
          {lit.map((b, k) => (
            <BulbShape key={k} b={b} lit offGlass={offGlass} />
          ))}
        </Svg>
      </Animated.View>
      {/* Pendant le fondu, les ampoules éteintes du feston actif restent dessous */}
      <Animated.View
        style={{ position: 'absolute', left: 0, top: 0, opacity: on.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }}
      >
        <Svg width={width} height={H}>
          {lit.map((b, k) => (
            <BulbShape key={k} b={b} lit={false} offGlass={offGlass} />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

/** Pseudo-aléatoire stable (mêmes flocons à chaque rendu). */
export function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/** Calque de neige (flocons + petites étoiles) sur une zone donnée. */
export function SnowLayer({
  width,
  height,
  color = NOEL.gold,
  density = 1,
  opacity = 0.35,
  style,
}: { width: number; height: number; color?: string; density?: number; opacity?: number } & Pos) {
  // Largeur encore inconnue au premier rendu (rendu statique web) : rien à dessiner.
  if (!useCanDraw(width)) return null;
  const count = Math.round(((width * height) / 9000) * density);
  const items = Array.from({ length: count }, (_, i) => {
    // Surtout sur les bords, pour ne pas gêner la lecture au centre.
    const edge = rand(i + 1) < 0.75;
    const side = rand(i + 7) < 0.5;
    const x = edge ? (side ? rand(i + 3) * 26 : width - 26 + rand(i + 3) * 22) : rand(i + 3) * width;
    return { x, y: rand(i + 11) * height, s: 9 + rand(i + 5) * 10, star: rand(i + 13) < 0.3 };
  });
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 0, width, height }, style]} {...hidden}>
      <Svg width={width} height={height} opacity={opacity}>
        {items.map((it, i) =>
          it.star ? (
            <Path key={i} d={STAR_PATH} fill={color} transform={`translate(${it.x} ${it.y}) scale(${(it.s * 0.6) / 24})`} />
          ) : (
            <Path
              key={i}
              d={FLAKE_ARMS}
              stroke={color}
              strokeWidth={1.6}
              strokeLinecap="round"
              fill="none"
              transform={`translate(${it.x} ${it.y}) scale(${it.s / 24})`}
            />
          ),
        )}
      </Svg>
    </View>
  );
}

/** Bande « sucre d'orge » (rayures diagonales). */
export function CandyStripe({
  width,
  height = 6,
  colors = [NOEL.cranberry, '#FFFFFF'],
  style,
}: { width: number; height?: number; colors?: string[] } & Pos) {
  // Largeur encore inconnue au premier rendu (rendu statique web) : rien à dessiner.
  if (!useCanDraw(width)) return null;
  const band = 8;
  const polys: React.ReactNode[] = [];
  for (let x = -height, i = 0; x < width + height; x += band, i++) {
    polys.push(
      <Polygon
        key={i}
        points={`${x},${height} ${x + height},0 ${x + height + band},0 ${x + band},${height}`}
        fill={colors[i % colors.length]}
      />,
    );
  }
  return (
    <Svg width={width} height={height} style={style} {...hidden}>
      {polys}
    </Svg>
  );
}

/** Séparateur ★ ✦ ★. */
export function StarDivider({ color = NOEL.cranberry, line }: { color?: string; line: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }} {...hidden}>
      <View style={{ flex: 1, height: 1, backgroundColor: line }} />
      <Star size={8} color={NOEL.gold} />
      <Star size={16} color={color} />
      <Star size={8} color={NOEL.gold} />
      <View style={{ flex: 1, height: 1, backgroundColor: line }} />
    </View>
  );
}

/** Couronne de l'Avent : 4 bougies (les `lit` premières allumées) sur du feuillage. */
export function AdventWreath({ lit }: { lit: number }) {
  const xs = [2, 30, 56, 82];
  return (
    <Svg width={96} height={50} viewBox="0 0 96 50" {...hidden}>
      {xs.map((x, i) => (
        <G key={i}>
          {i < lit && (
            <>
              <Circle cx={x + 5} cy={12} r={6} fill="#F3B23A" opacity={0.25} />
              <Path d={`M${x + 5} 5 C${x + 8} 9 ${x + 8} 12 ${x + 5} 14 C${x + 2} 12 ${x + 2} 9 ${x + 5} 5Z`} fill="#F3B23A" />
            </>
          )}
          <Rect x={x} y={16} width={10} height={25} rx={2} fill={i < lit ? NOEL.cranberry : '#E6D3D6'} />
        </G>
      ))}
      <Ellipse cx={48} cy={44} rx={48} ry={6} fill={NOEL.pine} />
      <Path d="M10 42 C14 36 22 36 26 42 M60 42 C64 36 72 36 76 42" stroke={NOEL.pine2} strokeWidth={4} strokeLinecap="round" fill="none" />
      <Circle cx={18} cy={42} r={2.6} fill={NOEL.red} />
      <Circle cx={44} cy={45} r={2.6} fill={NOEL.red} />
      <Circle cx={52} cy={44} r={2.6} fill={NOEL.gold} />
      <Circle cx={70} cy={42} r={2.6} fill={NOEL.red} />
    </Svg>
  );
}

/** Petite forêt enneigée avec cadeaux (bas de l'accueil). */
export function SnowyForest({ width }: { width: number }) {
  // Largeur encore inconnue au premier rendu (rendu statique web) : rien à dessiner.
  if (!useCanDraw(width)) return null;
  const h = 110;
  const cx = width / 2;
  return (
    <Svg width={width} height={h} {...hidden}>
      <Path
        d={`M0 80 C${width * 0.2} 62 ${width * 0.41} 74 ${width * 0.62} 70 C${width * 0.77} 66 ${width * 0.9} 72 ${width} 68 L${width} ${h} L0 ${h} Z`}
        fill="#FFFFFF"
      />
      <TreeShape x={20} y={22} w={40} color={NOEL.pine} />
      <TreeShape x={58} y={40} w={28} color={NOEL.pine2} />
      <TreeShape x={width - 90} y={30} w={34} color={NOEL.pine2} />
      <TreeShape x={width - 58} y={16} w={44} color={NOEL.pine} />
      <Path d={STAR_PATH} fill={NOEL.gold} transform={`translate(33 14) scale(${14 / 24})`} />
      <Path d={STAR_PATH} fill={NOEL.gold} transform={`translate(${width - 43} 8) scale(${14 / 24})`} />
      <Circle cx={34} cy={50} r={2.6} fill={NOEL.red} />
      <Circle cx={48} cy={62} r={2.6} fill={NOEL.gold} />
      <Circle cx={width - 40} cy={44} r={2.6} fill={NOEL.red} />
      <Circle cx={width - 30} cy={60} r={2.6} fill={NOEL.gold} />
      <Rect x={cx - 35} y={54} width={30} height={20} rx={3} fill={NOEL.cranberry} />
      <Rect x={cx - 23} y={54} width={6} height={20} fill={NOEL.goldSoft} />
      <Rect x={cx + 1} y={60} width={24} height={14} rx={3} fill={NOEL.pine} />
      <Rect x={cx + 10} y={60} width={5} height={14} fill={NOEL.goldSoft} />
      <G transform={`translate(${cx - 33} 40) scale(${26 / 48})`}>
        <Path d="M24 14 C16 1 3 4 6 14 C8 22 18 18 24 14Z" fill={NOEL.red} />
        <Path d="M24 14 C32 1 45 4 42 14 C40 22 30 18 24 14Z" fill={NOEL.red} />
        <Circle cx={24} cy={15} r={4.2} fill={NOEL.cranberry} />
      </G>
    </Svg>
  );
}
