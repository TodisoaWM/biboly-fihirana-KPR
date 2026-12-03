/**
 * Décorations du Nouvel An (react-native-svg), reprises de la maquette
 * « Taom-baovao » : feux d'artifice, confettis, fanions, serpentins.
 * Purement décoratives : jamais cliquables et masquées aux lecteurs d'écran.
 */
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { hidden, rand, Star, useCanDraw } from '@/components/noel/Decor';
import { FONTS, TB } from '@/theme/colors';

type Pos = { style?: StyleProp<ViewStyle> };

/** Étincelle à quatre branches (même dessin que l'étoile de Noël). */
export const Spark = Star;

const CONFETTI_COLORS = [TB.gold, TB.coral, TB.indigo, TB.sky, TB.teal];

// Gerbe d'un feu d'artifice (12 rayons + points), dessinée une fois dans un carré 60×60.
const BURST = (() => {
  const c = 30;
  let rays = '';
  const dots: [number, number, number][] = [];
  for (let i = 0; i < 12; i++) {
    const a = (2 * Math.PI * i) / 12;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    rays += `M${(c + 7 * cos).toFixed(1)} ${(c + 7 * sin).toFixed(1)}L${(c + 23 * cos).toFixed(1)} ${(c + 23 * sin).toFixed(1)}`;
    dots.push([c + 27 * cos, c + 27 * sin, 1.8]);
    const b = (2 * Math.PI * (i + 0.5)) / 12;
    dots.push([c + 15 * Math.cos(b), c + 15 * Math.sin(b), 1.2]);
  }
  dots.push([c, c, 2.4]);
  return { rays, dots };
})();

/** Gerbe placée dans un dessin plus grand (coin haut-gauche x, y ; taille en px). */
function BurstAt({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${size / 60})`}>
      <Path d={BURST.rays} stroke={color} strokeWidth={2} strokeLinecap="round" fill="none" />
      {BURST.dots.map(([cx, cy, r], i) => (
        <Circle key={i} cx={cx} cy={cy} r={r} fill={color} />
      ))}
    </G>
  );
}

export function Firework({
  size = 40,
  color = TB.gold,
  opacity = 1,
  style,
}: { size?: number; color?: string; opacity?: number } & Pos) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60" style={style} opacity={opacity} {...hidden}>
      <Path d={BURST.rays} stroke={color} strokeWidth={2} strokeLinecap="round" fill="none" />
      {BURST.dots.map(([x, y, r], i) => (
        <Circle key={i} cx={x} cy={y} r={r} fill={color} />
      ))}
    </Svg>
  );
}

/** Serpentin enroulé. */
export function Curl({ size = 30, color = TB.coral, style }: { size?: number; color?: string } & Pos) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" style={style} {...hidden}>
      <Path
        d="M4 36 C10 20 22 34 22 22 C22 10 8 14 14 6 C18 1 26 4 34 2"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Horloge à minuit. */
export function MidnightClock({ size = 46, face = '#FFFFFF' }: { size?: number; face?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" {...hidden}>
      <Circle cx={24} cy={24} r={21} fill={face} stroke={TB.gold} strokeWidth={3} />
      <Path d="M24 6v4M24 38v4M6 24h4M38 24h4" stroke={TB.indigo} strokeWidth={2} strokeLinecap="round" />
      <Path d="M24 24 L24 11" stroke={TB.indigo} strokeWidth={3} strokeLinecap="round" />
      <Path d="M24 24 L23 13" stroke={TB.coralDark} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={24} cy={24} r={2.6} fill={TB.gold} />
    </Svg>
  );
}

/** Étiquette dorée « 2027 », suspendue à un fil. */
export function YearTag({ year, width = 64, style }: { year: number; width?: number } & Pos) {
  return (
    <View style={[{ alignItems: 'center' }, style]} pointerEvents="none" {...hidden}>
      <View style={{ width: 1.4, height: 22, backgroundColor: TB.coralDark }} />
      <Svg width={width} height={(width * 34) / 64} viewBox="0 0 64 34" style={{ transform: [{ rotate: '-12deg' }], marginTop: -2 }}>
        <Path d="M12 2 H60 a2 2 0 0 1 2 2 V30 a2 2 0 0 1 -2 2 H12 L2 17 Z" fill={TB.gold} />
        <Circle cx={12} cy={17} r={3} fill="#FBF8F1" />
        <SvgText x={38} y={23} textAnchor="middle" fontFamily={FONTS.display} fontSize={16} fontWeight="700" fill={TB.night}>
          {String(year)}
        </SvgText>
      </Svg>
    </View>
  );
}

/** Fanions colorés sur un fil (haut d'écran). */
export function Pennants({ width, style }: { width: number } & Pos) {
  if (!useCanDraw(width)) return null;
  const step = 30;
  const n = Math.ceil(width / step) + 1;
  const flags: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = 10 + i * step;
    const y = 8 + 6 * Math.sin((x / width) * Math.PI * 3);
    flags.push(<Path key={i} d={`M${x} ${y} L${x + 16} ${y + 2} L${x + 7} ${y + 20} Z`} fill={CONFETTI_COLORS[i % CONFETTI_COLORS.length]} />);
  }
  let d = `M-6 6`;
  for (let x = 0; x <= width + 12; x += 12) d += ` L${x} ${(7 + 6 * Math.sin((x / width) * Math.PI * 3)).toFixed(1)}`;
  return (
    <Svg width={width} height={40} style={style} {...hidden}>
      <Path d={d} fill="none" stroke={TB.indigo} strokeWidth={1.6} />
      {flags}
    </Svg>
  );
}

/** Calque de confettis (surtout sur les bords, pour ne pas gêner la lecture). */
export function ConfettiLayer({
  width,
  height,
  density = 1,
  opacity = 0.6,
  edge = true,
  colors = CONFETTI_COLORS,
  style,
}: {
  width: number;
  height: number;
  density?: number;
  opacity?: number;
  edge?: boolean;
  colors?: readonly string[];
} & Pos) {
  if (!useCanDraw(width)) return null;
  const count = Math.round(((width * height) / 9000) * density);
  const items = Array.from({ length: count }, (_, i) => {
    const onEdge = edge && rand(i + 1) < 0.8;
    const side = rand(i + 7) < 0.5;
    const x = onEdge ? (side ? 4 + rand(i + 3) * 24 : width - 28 + rand(i + 3) * 22) : rand(i + 3) * (width - 8);
    return { x, y: rand(i + 11) * height, k: rand(i + 13), rot: Math.round(rand(i + 17) * 170), c: colors[Math.floor(rand(i + 19) * colors.length)] };
  });
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 0, width, height }, style]} {...hidden}>
      <Svg width={width} height={height} opacity={opacity}>
        {items.map((it, i) =>
          it.k < 0.55 ? (
            <Rect key={i} x={it.x} y={it.y} width={7} height={3.2} rx={1} fill={it.c} transform={`rotate(${it.rot} ${it.x} ${it.y})`} />
          ) : it.k < 0.8 ? (
            <Circle key={i} cx={it.x} cy={it.y} r={2.2} fill={it.c} />
          ) : (
            <Path
              key={i}
              d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8Z"
              fill={it.c}
              transform={`translate(${it.x} ${it.y}) scale(${9 / 24})`}
            />
          ),
        )}
      </Svg>
    </View>
  );
}

/** Rangée de confettis (bord supérieur de la barre d'onglets). */
export function ConfettiLine({ width, style }: { width: number } & Pos) {
  return <ConfettiLayer width={width} height={12} density={7} opacity={0.9} edge={false} style={style} />;
}

/** Bande de confettis : segments colorés séparés de blanc. */
export function ConfettiStripe({
  width,
  height = 6,
  colors = [TB.gold, TB.coral, TB.indigo, TB.sky],
  style,
}: { width: number; height?: number; colors?: readonly string[] } & Pos) {
  if (!useCanDraw(width)) return null;
  const seg = 14;
  const gap = 4;
  const rects: React.ReactNode[] = [];
  for (let x = 0, i = 0; x < width; x += seg + gap, i++) {
    rects.push(<Rect key={i} x={x} y={0} width={seg} height={height} fill={colors[i % colors.length]} />);
  }
  return (
    <Svg width={width} height={height} style={style} {...hidden}>
      <Rect x={0} y={0} width={width} height={height} fill="#FFFFFF" />
      {rects}
    </Svg>
  );
}

/** Séparateur ✦ feu d'artifice ✦. */
export function FireworkDivider({ color = TB.coral, line }: { color?: string; line: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }} {...hidden}>
      <View style={{ flex: 1, height: 1, backgroundColor: line }} />
      <Spark size={8} color={TB.gold} />
      <Firework size={22} color={color} />
      <Spark size={8} color={TB.gold} />
      <View style={{ flex: 1, height: 1, backgroundColor: line }} />
    </View>
  );
}

/** Bas de l'accueil : feux d'artifice au-dessus des maisons. */
export function CityFireworks({ width, color = TB.indigo }: { width: number; color?: string }) {
  if (!useCanDraw(width)) return null;
  const h = 120;
  const house = (x: number, y: number, w: number, lit: string[]) => (
    <G key={x}>
      <Rect x={x} y={y} width={w} height={h - y - 22} fill={color} />
      <Path d={`M${x - 4} ${y + 2} L${x + w / 2} ${y - 12} L${x + w + 4} ${y + 2} Z`} fill={color} />
      {lit.map((c, i) => (
        <Rect key={i} x={x + 7 + i * 10} y={y + 6} width={6} height={7} fill={c} />
      ))}
    </G>
  );
  return (
    <Svg width={width} height={h} {...hidden}>
      <BurstAt x={40} y={0} size={46} color={TB.gold} />
      <BurstAt x={width - 90} y={6} size={54} color={TB.coral} />
      <BurstAt x={width / 2 - 15} y={14} size={30} color={TB.sky} />
      <Path
        d={`M0 96 C${width * 0.18} 80 ${width * 0.36} 90 ${width * 0.54} 86 C${width * 0.72} 82 ${width * 0.87} 90 ${width} 84 L${width} ${h} L0 ${h} Z`}
        fill={color}
      />
      {house(30, 72, 26, [TB.champagne])}
      {house(64, 80, 20, [TB.champagne])}
      {house(width - 70, 70, 28, [TB.champagne, TB.coral])}
    </Svg>
  );
}
