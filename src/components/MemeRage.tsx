import React, { useEffect, useState } from 'react';
import { Animated, Easing, Modal, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Polygon, Polyline } from 'react-native-svg';
import type { Who } from './Portrait';
import { B } from '../lib/theme';
import { playSound } from '../lib/sound';

/** Where the eyes are in each portrait, as a share of its width/height. */
export function eyesOf(who: Who | undefined): { l: number; r: number; y: number } {
  return who === 'biscuit' ? { l: 0.355, r: 0.62, y: 0.52 } : { l: 0.48, r: 0.61, y: 0.52 };
}

/** Centre of a square on the board, in pixels from the board's top-left corner. */
export function squareCenter(square: string, size: number, orientation: 'w' | 'b'): { x: number; y: number } {
  const sq = size / 8;
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]);
  const col = orientation === 'w' ? file : 7 - file;
  const row = orientation === 'w' ? 8 - rank : rank - 1;
  return { x: (col + 0.5) * sq, y: (row + 0.5) * sq };
}

type Box = { x: number; y: number; size: number };
/** Where the board and the coach's portrait are on the screen (window coordinates). */
export type RageSpot = { board: Box; face: Box | null };
export type Measurable = React.ComponentRef<typeof View> | null;

export function measure(v: Measurable): Promise<{ x: number; y: number; w: number } | null> {
  return new Promise((resolve) => {
    if (!v) return resolve(null);
    try {
      v.measureInWindow((x, y, w) => resolve(w ? { x, y, w } : null));
    } catch {
      resolve(null);
    }
  });
}

export async function measureRage(board: Measurable, face: Measurable): Promise<RageSpot | null> {
  const [b, f] = await Promise.all([measure(board), measure(face)]);
  if (!b) return null;
  return { board: { x: b.x, y: b.y, size: b.w }, face: f ? { x: f.x, y: f.y, size: f.w } : null };
}

/**
 * A layer over the whole screen — the title bar and status bar too, like in the meme clips — for
 * the meme moments. Blocks touches while it's up.
 */
export function FullScreen({ children }: { children: React.ReactNode }) {
  return (
    <Modal transparent visible animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={() => {}}>
      <View style={StyleSheet.absoluteFill}>{children}</View>
    </Modal>
  );
}

/**
 * The timeline (ms after the coach starts screaming), after the meme clip: white flash, the
 * coach's eyes start glowing, lightning from its eyes blows up your piece, a last white flash
 * fading to black — then back to the game. (The clip's board full of rooks is left out.)
 */
/** The rage is a rare surprise: about 1 blunder in 5 sets it off. */
export const RAGE_CHANCE = 0.2;

/** Whether this blunder sets off the rage (coach games only). */
export function rollRage(): boolean {
  return Math.random() < RAGE_CHANCE;
}

export const RAGE = { flash1: 1100, laser: 3200, laserEnd: 4400, fireEnd: 5000, flash2: 5600, total: 7800 };
const { flash1: F1, laser: L, laserEnd: LE, fireEnd: FE, flash2: F2, total: END } = RAGE;

const YELLOW = '#FFE14D';
/** How often the lightning and fire are redrawn (ms): a jumpy, cheap-looking flicker. */
const TICK = 45;

type Pt = { x: number; y: number };

/** A tiny seeded random generator, so each frame is drawn the same way on every render. */
function rand(seed: number) {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a * 1103515245 + 12345) % 2147483648;
    return a / 2147483648;
  };
}

/** A jagged lightning bolt from `a` to `b`, as a list of points. */
function bolt(a: Pt, b: Pt, r: () => number, wild = 1): Pt[] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const n = 12;
  const pts = [a];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const off = (r() * 2 - 1) * Math.min(38, len * 0.08) * wild;
    pts.push({ x: a.x + dx * t + nx * off, y: a.y + dy * t + ny * off });
  }
  pts.push(b);
  return pts;
}

/** Side branches off a bolt: short jagged forks shooting out from random points along it. */
function forks(pts: Pt[], r: () => number, count: number): Pt[][] {
  const out: Pt[][] = [];
  for (let k = 0; k < count; k++) {
    const i = 1 + Math.floor(r() * (pts.length - 3));
    const a = pts[i];
    const next = pts[i + 1];
    const dir = Math.atan2(next.y - a.y, next.x - a.x) + (r() < 0.5 ? -1 : 1) * (0.4 + r() * 0.7);
    const len = 25 + r() * 60;
    out.push(bolt(a, { x: a.x + Math.cos(dir) * len, y: a.y + Math.sin(dir) * len }, r, 0.8));
  }
  return out;
}

const line = (pts: Pt[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

/**
 * The coach's blunder rage (Meme moments), drawn over the whole screen. Blocks touches while it
 * plays. `onBlank`: the speech bubble should go empty (first flash). `onHit`: the lightning hit —
 * hide the blown-up piece. `onDone`: it's over. Pass stable callbacks.
 *
 * Made to look like the meme clip's cheap stock effect on purpose: fat bundles of crackling
 * lightning from both eyes (with forks and stray strikes) and a big, ragged, flickering fireball
 * redrawn from random blobs every frame.
 */
export function MemeRage({
  spot,
  orientation,
  target,
  who,
  onBlank,
  onHit,
  onDone,
}: {
  spot: RageSpot;
  orientation: 'w' | 'b';
  target: string;
  who?: Who;
  onBlank?: () => void;
  onHit?: () => void;
  onDone: () => void;
}) {
  const [clock] = useState(() => new Animated.Value(0));
  const { width, height } = useWindowDimensions();
  // While the lightning and fire are on: a new random frame every TICK ms, and how long they've been going.
  const [tick, setTick] = useState({ n: 1, ms: 0 });

  useEffect(() => {
    Animated.timing(clock, { toValue: END, duration: END, easing: Easing.linear, useNativeDriver: true }).start();
    let zap: ReturnType<typeof setInterval> | undefined;
    const timers = [
      ...[F1, L, F2].map((ms) => setTimeout(() => playSound('boom'), ms)),
      setTimeout(() => onBlank?.(), F1 + 100),
      setTimeout(() => {
        const t0 = Date.now();
        setTick({ n: 2, ms: 0 });
        zap = setInterval(() => setTick((t) => ({ n: t.n + 1, ms: Date.now() - t0 })), TICK);
      }, L),
      setTimeout(() => onHit?.(), L + 120),
      setTimeout(() => {
        if (zap) clearInterval(zap);
        setTick({ n: 0, ms: FE - L });
      }, FE),
      setTimeout(onDone, END),
    ];
    return () => {
      timers.forEach(clearTimeout);
      if (zap) clearInterval(zap);
      clock.stopAnimation();
    };
  }, [clock, onBlank, onHit, onDone]);

  const at = (input: number[], output: number[]) => clock.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' });
  const white = at([F1 - 1, F1, F1 + 300, F1 + 1000, F2 - 1, F2, F2 + 300, F2 + 1100], [0, 1, 1, 0, 0, 1, 1, 0]);
  // Behind the last flash: black, which shows as the flash fades, then lifts off the game.
  const black = at([F2 - 1, F2, END - 500, END], [0, 1, 1, 0]);
  const eyeGlow = at([F1 + 150, F1 + 250], [0, 1]);

  const { board, face } = spot;
  const sq = board.size / 8;
  const c = squareCenter(target, board.size, orientation);
  const hit = { x: board.x + c.x, y: board.y + c.y };
  const eyes = eyesOf(who);
  const inner = face ? face.size - 2 * B.w : 0;
  const eyePts = face ? [eyes.l, eyes.r].map((ex) => ({ x: face.x + B.w + inner * ex, y: face.y + B.w + inner * eyes.y })) : [];

  // --- This frame's lightning and fire (nothing outside the laser window). ---
  const on = tick.n > 0;
  const zapping = on && tick.ms < LE - L;
  const r = rand(tick.n);
  const bolts: Pt[][] = [];
  if (zapping) {
    for (const e of eyePts) {
      for (let k = 0; k < 3; k++) {
        // Each bolt lands somewhere on the piece, not all on the exact centre.
        const end = { x: hit.x + (r() - 0.5) * sq * 0.5, y: hit.y + (r() - 0.5) * sq * 0.5 };
        const b = bolt(e, end, r);
        bolts.push(b, ...forks(b, r, 2));
      }
      // A stray strike or two: off to a random spot near the target, just because.
      if (r() < 0.7) bolts.push(bolt(e, { x: hit.x + (r() - 0.5) * sq * 3, y: hit.y + (r() - 0.5) * sq * 3 }, r, 1.3));
    }
  }
  // The fireball grows fast, then flickers at full size, then dies down at the end.
  const grow = Math.min(1, tick.ms / 250);
  const fade = tick.ms > FE - L - 400 ? Math.max(0, (FE - L - tick.ms) / 400) : 1;
  const R = sq * (0.5 + 0.9 * grow) * (0.85 + 0.3 * fade);
  type Blob = { x: number; y: number; r: number; fill: string; o: number };
  const blobs: Blob[] = [];
  /** Ragged flame tongues sticking out of the fireball (points, colour). */
  const flames: { pts: string; fill: string; o: number }[] = [];
  if (on) {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + r() * 0.3;
      const w = 0.18 + r() * 0.2;
      const tip = R * (1.0 + r() * 0.75);
      const base = R * 0.35;
      const p = (ang: number, d: number) => `${(hit.x + Math.cos(ang) * d).toFixed(1)},${(hit.y + Math.sin(ang) * d * 0.85).toFixed(1)}`;
      const fill = ['#C81E00', '#E8480A', '#FF7A00', '#FFB000'][Math.floor(r() * 4)];
      flames.push({ pts: `${p(a - w, base)} ${p(a - w * 0.3, tip * 0.7)} ${p(a + (r() - 0.5) * 0.15, tip)} ${p(a + w * 0.3, tip * 0.7)} ${p(a + w, base)}`, fill, o: 0.9 * fade });
    }
    const ring = (n: number, spread: number, size: [number, number], colors: string[], o: number) => {
      for (let i = 0; i < n; i++) {
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * R * spread;
        blobs.push({ x: hit.x + Math.cos(a) * d, y: hit.y + Math.sin(a) * d * 0.85, r: R * (size[0] + r() * (size[1] - size[0])), fill: colors[Math.floor(r() * colors.length)], o: o * fade });
      }
    };
    ring(7, 1.05, [0.18, 0.32], ['#2A1208', '#4A1E0A', '#5C2A10'], 0.55); // smoke at the edges
    ring(20, 0.85, [0.25, 0.45], ['#B31400', '#D42A00', '#E8480A'], 0.9); // red-orange flames
    ring(16, 0.55, [0.22, 0.4], ['#FF7A00', '#FF9A1A', '#FFB000'], 0.95); // orange
    ring(10, 0.3, [0.18, 0.32], ['#FFD21F', '#FFE14D', '#FFF2A0'], 1); // yellow
    ring(5, 0.12, [0.15, 0.26], ['#FFFFFF', '#FFFBE0'], 1); // white-hot core
    // Sparks flung out.
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2;
      const d = R * (0.9 + r() * 0.9);
      blobs.push({ x: hit.x + Math.cos(a) * d, y: hit.y + Math.sin(a) * d, r: 1.5 + r() * 3, fill: r() < 0.5 ? '#FFE14D' : '#FF7A00', o: fade });
    }
  }

  const glow = (x: number, y: number, d: number, color: string, opacity: number, key: string) => (
    <View key={key} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, backgroundColor: color, opacity }} />
  );

  return (
    <FullScreen>
      {/* The coach's eyes glow from the first flash on (brighter and bigger while it fires). */}
      {face && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: eyeGlow }]}>
          {eyePts.flatMap((e, i) => {
            const k = zapping ? 1.6 + r() * 0.6 : 1;
            return [glow(e.x, e.y, inner * 0.36 * k, YELLOW, 0.35, `a${i}`), glow(e.x, e.y, inner * 0.2 * k, '#FFF6B0', 0.9, `b${i}`), glow(e.x, e.y, inner * 0.1 * k, '#FFFFFF', 1, `c${i}`)];
          })}
        </Animated.View>
      )}
      {on && (
        <Svg pointerEvents="none" width={width} height={height} style={StyleSheet.absoluteFill}>
          {/* Fire under the lightning: flame tongues, then the blobs on top. */}
          {flames.map((f, i) => (
            <Polygon key={`t${i}`} points={f.pts} fill={f.fill} opacity={f.o} />
          ))}
          {blobs.map((b, i) => (
            <Circle key={`f${i}`} cx={b.x} cy={b.y} r={b.r} fill={b.fill} opacity={b.o} />
          ))}
          {/* Lightning: a wide soft glow, a fat yellow body and a white-hot core. */}
          {bolts.map((pts, i) => (
            <Polyline key={`g${i}`} points={line(pts)} fill="none" stroke="#FFB800" strokeOpacity={0.28} strokeWidth={i % 3 === 0 ? 20 : 12} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {bolts.map((pts, i) => (
            <Polyline key={`y${i}`} points={line(pts)} fill="none" stroke="#FFD21F" strokeWidth={i % 3 === 0 ? 6 : 3.5} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {bolts.map((pts, i) => (
            <Polyline key={`w${i}`} points={line(pts)} fill="none" stroke="#FFFFFF" strokeWidth={i % 3 === 0 ? 2.5 : 1.4} strokeLinejoin="round" strokeLinecap="round" />
          ))}
        </Svg>
      )}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: black }]} />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#FFFFFF', opacity: white }]} />
    </FullScreen>
  );
}
