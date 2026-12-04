import React, { useEffect, useState } from 'react';
import { Animated, Easing, Modal, StyleSheet, View } from 'react-native';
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

export const RAGE = { flash1: 1100, laser: 3200, laserEnd: 3900, flash2: 5600, total: 7800 };
const { flash1: F1, laser: L, laserEnd: LE, flash2: F2, total: END } = RAGE;

const YELLOW = '#FFE14D';

/** A tiny seeded random generator, so each lightning frame is drawn the same way on every render. */
function rand(seed: number) {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a * 1103515245 + 12345) % 2147483648;
    return a / 2147483648;
  };
}

/** A jagged lightning bolt from `a` to `b`, as a list of points. */
function bolt(a: { x: number; y: number }, b: { x: number; y: number }, r: () => number): { x: number; y: number }[] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const n = 9;
  const pts = [a];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const off = (r() * 2 - 1) * Math.min(26, len * 0.045);
    pts.push({ x: a.x + dx * t + nx * off, y: a.y + dy * t + ny * off });
  }
  pts.push(b);
  return pts;
}

/** A straight bar between two points (one piece of a bolt). */
function segment(a: { x: number; y: number }, b: { x: number; y: number }, thick: number, color: string, opacity: number, key: string) {
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  return (
    <View
      key={key}
      style={{
        position: 'absolute',
        left: (a.x + b.x) / 2 - len / 2,
        top: (a.y + b.y) / 2 - thick / 2,
        width: len,
        height: thick,
        borderRadius: thick / 2,
        backgroundColor: color,
        opacity,
        transform: [{ rotate: `${Math.atan2(b.y - a.y, b.x - a.x)}rad` }],
      }}
    />
  );
}

/**
 * The coach's blunder rage (Meme moments), drawn over the whole screen. Blocks touches while it
 * plays. `onBlank`: the speech bubble should go empty (first flash). `onHit`: the lightning hit —
 * hide the blown-up piece. `onDone`: it's over. Pass stable callbacks.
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
  // Changes every few frames while the lightning is on, so the bolts crackle.
  const [crackle, setCrackle] = useState(1);
  const [sparks] = useState(() => Array.from({ length: 12 }, (_, i) => ({ angle: (i / 12) * Math.PI * 2 + Math.random() * 0.4, dist: 0.6 + Math.random() * 0.7, size: 0.25 + Math.random() * 0.25 })));

  useEffect(() => {
    Animated.timing(clock, { toValue: END, duration: END, easing: Easing.linear, useNativeDriver: true }).start();
    let zap: ReturnType<typeof setInterval> | undefined;
    const timers = [
      ...[F1, L, F2].map((ms) => setTimeout(() => playSound('boom'), ms)),
      setTimeout(() => onBlank?.(), F1 + 100),
      setTimeout(() => {
        zap = setInterval(() => setCrackle((c) => c + 1), 55);
      }, L),
      setTimeout(() => onHit?.(), L + 150),
      setTimeout(() => zap && clearInterval(zap), LE),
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
  const beam = at([L - 1, L, LE - 150, LE], [0, 1, 1, 0]);
  const boom = at([L, L + 800], [0, 1]);

  const { board, face } = spot;
  const sq = board.size / 8;
  const c = squareCenter(target, board.size, orientation);
  const hit = { x: board.x + c.x, y: board.y + c.y };
  const eyes = eyesOf(who);
  const inner = face ? face.size - 2 * B.w : 0;
  const eyePts = face ? [eyes.l, eyes.r].map((ex) => ({ x: face.x + B.w + inner * ex, y: face.y + B.w + inner * eyes.y })) : [];

  const r = rand(crackle);
  const bolts = eyePts.flatMap((e) => [bolt(e, hit, r), bolt(e, hit, r)]);

  const glow = (x: number, y: number, d: number, color: string, opacity: number, key: string) => (
    <View key={key} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, backgroundColor: color, opacity }} />
  );

  return (
    <FullScreen>
      {/* The coach's eyes glow from the first flash on. */}
      {face && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: eyeGlow }]}>
          {eyePts.flatMap((e, i) => [glow(e.x, e.y, inner * 0.36, YELLOW, 0.35, `a${i}`), glow(e.x, e.y, inner * 0.2, '#FFF6B0', 0.9, `b${i}`), glow(e.x, e.y, inner * 0.1, '#FFFFFF', 1, `c${i}`)])}
        </Animated.View>
      )}
      {/* Lightning from both eyes to your piece. */}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: beam }]}>
        {bolts.flatMap((pts, b) =>
          pts.slice(1).flatMap((p, i) => [
            segment(pts[i], p, 10, YELLOW, 0.3, `g${b}-${i}`),
            segment(pts[i], p, 3.5, '#FFD21F', 1, `y${b}-${i}`),
            segment(pts[i], p, 1.4, '#FFFFFF', 1, `w${b}-${i}`),
          ]),
        )}
      </Animated.View>
      {/* The explosion. */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {[
          { d: sq * 1.5, color: '#C81E00', o: 0.75, grow: 1.6 },
          { d: sq * 1.2, color: '#FF7A00', o: 0.95, grow: 1.5 },
          { d: sq * 0.85, color: '#FFD21F', o: 1, grow: 1.4 },
          { d: sq * 0.45, color: '#FFFFFF', o: 1, grow: 1.3 },
        ].map(({ d, color, o, grow }) => (
          <Animated.View
            key={color}
            style={{
              position: 'absolute',
              left: hit.x - d / 2,
              top: hit.y - d / 2,
              width: d,
              height: d,
              borderRadius: d / 2,
              backgroundColor: color,
              opacity: boom.interpolate({ inputRange: [0, 0.04, 0.5, 1], outputRange: [0, o, o * 0.6, 0] }),
              transform: [{ scale: boom.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0.3, 1, grow] }) }],
            }}
          />
        ))}
        {sparks.map((s, i) => {
          const d = sq * s.size;
          return (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                left: hit.x - d / 2,
                top: hit.y - d / 2,
                width: d,
                height: d,
                borderRadius: d / 2,
                backgroundColor: i % 3 === 0 ? '#FFD21F' : i % 3 === 1 ? '#FF7A00' : '#C81E00',
                opacity: boom.interpolate({ inputRange: [0, 0.04, 1], outputRange: [0, 1, 0] }),
                transform: [
                  { translateX: boom.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(s.angle) * sq * s.dist] }) },
                  { translateY: boom.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(s.angle) * sq * s.dist] }) },
                  { scale: boom.interpolate({ inputRange: [0, 1], outputRange: [1, 0.3] }) },
                ],
              }}
            />
          );
        })}
      </View>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: black }]} />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#FFFFFF', opacity: white }]} />
    </FullScreen>
  );
}
