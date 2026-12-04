import React, { useEffect, useState } from 'react';
import { Animated, Easing, Image, Modal, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';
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

/** The rage is a rare surprise: about 1 blunder in 5 sets it off. */
export const RAGE_CHANCE = 0.2;

/** Whether this blunder sets off the rage (coach games only). */
export function rollRage(): boolean {
  return Math.random() < RAGE_CHANCE;
}

/**
 * The timeline (ms after the coach's "Fuck you." starts), measured from the meme clip: white flash
 * at 0.86 s and the coach's eyes start glowing, lightning from its eyes blows up your piece at
 * 2.96 s, a last white flash at 5.33 s fading to black — then back to the game. (The clip's board
 * full of rooks in between is left out.)
 */
export const RAGE = { flash1: 860, laser: 2960, laserEnd: 3860, flash2: 5330, total: 7800 };
const { flash1: F1, laser: L, laserEnd: LE, flash2: F2, total: END } = RAGE;

/** How often the lightning and the explosion get a new frame (ms), about the clip's 30 fps. */
const TICK = 33;

/** The explosion animation (scripts/make-explosion.py), played once over the piece. */
const EXPLOSION = [
  require('../../assets/explosion/0.png'),
  require('../../assets/explosion/1.png'),
  require('../../assets/explosion/2.png'),
  require('../../assets/explosion/3.png'),
  require('../../assets/explosion/4.png'),
  require('../../assets/explosion/5.png'),
  require('../../assets/explosion/6.png'),
  require('../../assets/explosion/7.png'),
  require('../../assets/explosion/8.png'),
  require('../../assets/explosion/9.png'),
  require('../../assets/explosion/10.png'),
  require('../../assets/explosion/11.png'),
  require('../../assets/explosion/12.png'),
  require('../../assets/explosion/13.png'),
];

type Pt = { x: number; y: number };

/** A tiny seeded random generator, so each frame is drawn the same way on every render. */
function rand(seed: number) {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a * 1103515245 + 12345) % 2147483648;
    return a / 2147483648;
  };
}

/** A thin, jittery lightning strand from `a` to `b`, as a list of points. */
function bolt(a: Pt, b: Pt, r: () => number): Pt[] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const n = 16;
  const pts = [a];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const off = (r() * 2 - 1) * Math.min(9, len * 0.025);
    pts.push({ x: a.x + dx * t + nx * off, y: a.y + dy * t + ny * off });
  }
  pts.push(b);
  return pts;
}

const line = (pts: Pt[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

/**
 * The coach's blunder rage (Meme moments), drawn over the whole screen. Blocks touches while it
 * plays. `onBlank`: the speech bubble should go empty (first flash). `onHit`: the lightning hit —
 * hide the blown-up piece. `onDone`: it's over. Pass stable callbacks.
 *
 * Matched to the meme clip frame by frame: thin yellow lightning strands from both eyes (strong
 * for a third of a second, then fading out) and a stock-looking explosion on the piece, both gone
 * after 0.9 s.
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
  // While the lightning is on: a new frame every TICK ms (0 = not on).
  const [tick, setTick] = useState(0);

  useEffect(() => {
    Animated.timing(clock, { toValue: END, duration: END, easing: Easing.linear, useNativeDriver: true }).start();
    let zap: ReturnType<typeof setInterval> | undefined;
    const timers = [
      ...[F1, L, F2].map((ms) => setTimeout(() => playSound('boom'), ms)),
      setTimeout(() => onBlank?.(), F1 + 30),
      setTimeout(() => {
        setTick(1);
        zap = setInterval(() => setTick((t) => t + 1), TICK);
      }, L),
      setTimeout(() => onHit?.(), L + 20),
      setTimeout(() => {
        if (zap) clearInterval(zap);
        setTick(0);
      }, LE),
      setTimeout(onDone, END),
    ];
    return () => {
      timers.forEach(clearTimeout);
      if (zap) clearInterval(zap);
      clock.stopAnimation();
    };
  }, [clock, onBlank, onHit, onDone]);

  const at = (input: number[], output: number[]) => clock.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' });
  // The flashes: full white for a quarter of a second, then fading out over about 0.75 s.
  const white = at([F1 - 1, F1, F1 + 270, F1 + 1000, F2 - 1, F2, F2 + 230, F2 + 980], [0, 1, 1, 0, 0, 1, 1, 0]);
  // Behind the last flash: black, which shows as the flash fades, then lifts off the game.
  const black = at([F2 - 1, F2, END - 500, END], [0, 1, 1, 0]);
  const eyeGlow = at([F1 + 100, F1 + 200], [0, 1]);
  // Lightning and explosion: full for the first third of a second, then fading out.
  const zapFade = at([L - 1, L, L + 330, LE], [0, 1, 1, 0]);
  const boomFade = at([L - 1, L, L + 400, LE], [0, 1, 1, 0]);

  const { board, face } = spot;
  const sq = board.size / 8;
  const c = squareCenter(target, board.size, orientation);
  const hit = { x: board.x + c.x, y: board.y + c.y };
  const eyes = eyesOf(who);
  const inner = face ? face.size - 2 * B.w : 0;
  const eyePts = face ? [eyes.l, eyes.r].map((ex) => ({ x: face.x + B.w + inner * ex, y: face.y + B.w + inner * eyes.y })) : [];

  const r = rand(tick);
  // Two strands from each eye, landing on the piece.
  const bolts = tick > 0 ? eyePts.flatMap((e) => [0, 1].map(() => bolt(e, { x: hit.x + (r() - 0.5) * sq * 0.4, y: hit.y + (r() - 0.5) * sq * 0.3 }, r))) : [];
  const frame = Math.min(EXPLOSION.length - 1, Math.floor(((tick - 1) * TICK * EXPLOSION.length) / (LE - L)));
  const boomSize = sq * 2.3;

  const glow = (x: number, y: number, d: number, color: string, opacity: number, key: string) => (
    <View key={key} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, backgroundColor: color, opacity }} />
  );
  const k = tick > 0 ? 1.25 : 1;

  return (
    <FullScreen>
      {/* The coach's eyes glow white from the first flash on (a bit brighter while it fires). */}
      {face && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: eyeGlow }]}>
          {eyePts.flatMap((e, i) => [
            glow(e.x, e.y, inner * 0.34 * k, '#FFF8D8', 0.35, `a${i}`),
            glow(e.x, e.y, inner * 0.19 * k, '#FFFDF0', 0.85, `b${i}`),
            glow(e.x, e.y, inner * 0.1 * k, '#FFFFFF', 1, `c${i}`),
          ])}
        </Animated.View>
      )}
      {/* The explosion on the piece: every frame is mounted (so none has to load mid-way), only the current one shows. */}
      <Animated.View pointerEvents="none" style={{ position: 'absolute', left: hit.x - boomSize / 2, top: hit.y - boomSize / 2, width: boomSize, height: boomSize, opacity: boomFade }}>
        {EXPLOSION.map((src, i) => (
          <Image key={i} source={src} style={[StyleSheet.absoluteFill, { width: boomSize, height: boomSize, opacity: tick > 0 && i === frame ? 1 : 0 }]} />
        ))}
      </Animated.View>
      {/* Lightning from both eyes: a soft glow, a yellow body and a white core. */}
      {tick > 0 && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: zapFade }]}>
          <Svg width={width} height={height}>
            {bolts.map((pts, i) => (
              <Polyline key={`g${i}`} points={line(pts)} fill="none" stroke="#FFC400" strokeOpacity={0.45} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {bolts.map((pts, i) => (
              <Polyline key={`y${i}`} points={line(pts)} fill="none" stroke="#FFD400" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {bolts.map((pts, i) => (
              <Polyline key={`w${i}`} points={line(pts)} fill="none" stroke="#FFFDE0" strokeWidth={1.2} strokeLinejoin="round" strokeLinecap="round" />
            ))}
          </Svg>
        </Animated.View>
      )}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: black }]} />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#FFFFFF', opacity: white }]} />
    </FullScreen>
  );
}
