import React, { useEffect, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { PORTRAITS } from '../assets/portraits';
import type { Who } from './Portrait';
import { B, BOARD_THEMES, C } from '../lib/theme';
import { useSettings } from '../lib/storage';
import { PieceIcon } from './PieceIcon';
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

/** When the explosion hits (ms after the start). The game plays the bot's move at this moment. */
export const LASER_HIT_MS = 1300;
/** Then the board fills up with rooks, square by square, and they stay for a moment. */
const ROOKS_FROM_MS = 1750;
const ROOKS_FILL_MS = 650;
const ROOKS_GONE_MS = 3500;
const TOTAL_MS = 3800;

const RED = '#FF1A1A';

/**
 * The bot's revenge (Meme moments): its face drops in over the board, its eyes glow red, two lasers
 * shoot at `target` and it explodes. Drawn over the board (pass the board's size); never blocks touches.
 */
export function LaserEyes({
  size,
  orientation,
  target,
  who,
  initial,
  rookColor,
  onDone,
}: {
  size: number;
  orientation: 'w' | 'b';
  target: string;
  who?: Who;
  initial: string;
  /** Colour of the rooks that fill the board at the end (yours). */
  rookColor: 'w' | 'b';
  onDone: () => void;
}) {
  const settings = useSettings();
  const theme = BOARD_THEMES[settings.boardTheme as keyof typeof BOARD_THEMES] ?? BOARD_THEMES.mono;
  const [rooks] = useState(() => new Animated.Value(0));
  // Each square gets its rook at a random moment while the board fills.
  const [order] = useState(() => Array.from({ length: 64 }, () => Math.random() * 0.85));
  const [drop] = useState(() => new Animated.Value(0));
  const [glow] = useState(() => new Animated.Value(0));
  const [beam] = useState(() => new Animated.Value(0));
  const [boom] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const native = { useNativeDriver: true };
    Animated.parallel([
      Animated.sequence([
        Animated.spring(drop, { toValue: 1, speed: 14, bounciness: 10, ...native }),
        Animated.delay(TOTAL_MS - 700),
        Animated.timing(drop, { toValue: 0, duration: 250, ...native }),
      ]),
      Animated.sequence([Animated.delay(300), Animated.timing(glow, { toValue: 1, duration: 250, ...native })]),
      // Laser on (flickering) until just after the hit.
      Animated.sequence([
        Animated.delay(600),
        Animated.timing(beam, { toValue: 1, duration: 60, ...native }),
        Animated.loop(Animated.sequence([Animated.timing(beam, { toValue: 0.55, duration: 50, ...native }), Animated.timing(beam, { toValue: 1, duration: 50, ...native })]), { iterations: 7 }),
        Animated.timing(beam, { toValue: 0, duration: 120, ...native }),
      ]),
      Animated.sequence([Animated.delay(LASER_HIT_MS), Animated.timing(boom, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), ...native })]),
      Animated.sequence([
        Animated.delay(ROOKS_FROM_MS),
        Animated.timing(rooks, { toValue: 1, duration: ROOKS_FILL_MS, easing: Easing.linear, ...native }),
        Animated.delay(ROOKS_GONE_MS - ROOKS_FROM_MS - ROOKS_FILL_MS),
        Animated.timing(rooks, { toValue: 2, duration: 250, ...native }),
      ]),
    ]).start();
    // Wooden clacks while the rooks land.
    const clacks = [0, 90, 170, 240, 310, 370, 430, 490, 550, 610].map((ms, i) => setTimeout(() => playSound(i % 3 === 2 ? 'capture' : 'move'), ROOKS_FROM_MS + ms));
    // The zaps start with the beams; the sound's bang lands on the hit.
    const zap = setTimeout(() => playSound('laser'), 580);
    const done = setTimeout(onDone, TOTAL_MS);
    return () => {
      clearTimeout(zap);
      clearTimeout(done);
      clacks.forEach(clearTimeout);
    };
  }, [drop, glow, beam, boom, rooks, onDone]);

  const face = Math.round(size * 0.36);
  const faceLeft = (size - face) / 2;
  const faceTop = 6;
  const eyes = eyesOf(who);
  const hit = squareCenter(target, size, orientation);
  const eyePts = [eyes.l, eyes.r].map((ex) => ({ x: faceLeft + face * ex, y: faceTop + face * eyes.y }));

  // A beam from an eye to the target: a bar centred on the midpoint, turned to the right angle.
  const laser = (from: { x: number; y: number }, i: number) => {
    const dx = hit.x - from.x;
    const dy = hit.y - from.y;
    const len = Math.hypot(dx, dy);
    const angle = `${Math.atan2(dy, dx)}rad`;
    const bar = (thick: number, color: string, opacity: number) => (
      <View
        style={{
          position: 'absolute',
          left: (from.x + hit.x) / 2 - len / 2,
          top: (from.y + hit.y) / 2 - thick / 2,
          width: len,
          height: thick,
          borderRadius: thick / 2,
          backgroundColor: color,
          opacity,
          transform: [{ rotate: angle }],
        }}
      />
    );
    return (
      <Animated.View key={i} style={[StyleSheet.absoluteFill, { opacity: beam }]}>
        {bar(16, RED, 0.3)}
        {bar(7, RED, 0.9)}
        {bar(2.5, '#FFFFFF', 1)}
      </Animated.View>
    );
  };

  const ring = (d: number, color: string, opacity: number, grow: number) => (
    <Animated.View
      style={{
        position: 'absolute',
        left: hit.x - d / 2,
        top: hit.y - d / 2,
        width: d,
        height: d,
        borderRadius: d / 2,
        backgroundColor: color,
        opacity: boom.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, opacity, 0] }),
        transform: [{ scale: boom.interpolate({ inputRange: [0, 1], outputRange: [0.3, grow] }) }],
      }}
    />
  );
  const sq = size / 8;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {/* Red flash over the whole board on impact. */}
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: RED, opacity: boom.interpolate({ inputRange: [0, 0.05, 0.5], outputRange: [0, 0.35, 0], extrapolate: 'clamp' }) }]} />
      {ring(sq * 1.6, '#FF8A00', 0.95, 2.2)}
      {ring(sq * 1.1, '#FFE600', 1, 1.8)}
      {ring(sq * 0.6, '#FFFFFF', 1, 1.5)}
      <Animated.View
        style={{
          position: 'absolute',
          left: faceLeft,
          top: faceTop,
          width: face,
          height: face,
          borderWidth: B.w,
          borderColor: C.ink,
          backgroundColor: who ? C.paper : C.ink,
          overflow: 'hidden',
          transform: [{ translateY: drop.interpolate({ inputRange: [0, 1], outputRange: [-face - 20, 0] }) }, { scale: drop.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }],
        }}
      >
        {who ? (
          <Image source={PORTRAITS[who].happy} style={{ width: face - 2 * B.w, height: face - 2 * B.w }} resizeMode="cover" />
        ) : (
          <Animated.Text style={{ color: C.white, fontSize: face * 0.5, fontWeight: '900', textAlign: 'center', lineHeight: face - 2 * B.w }}>{initial}</Animated.Text>
        )}
        {/* Glowing red eyes. */}
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: glow }]}>
          {[eyes.l, eyes.r].map((ex) => (
            <View key={ex}>
              {[face * 0.16, face * 0.08].map((d, k) => (
                <View
                  key={d}
                  style={{
                    position: 'absolute',
                    left: face * ex - B.w - d / 2,
                    top: face * eyes.y - B.w - d / 2,
                    width: d,
                    height: d,
                    borderRadius: d / 2,
                    backgroundColor: k === 0 ? RED : '#FFFFFF',
                    opacity: k === 0 ? 0.85 : 1,
                  }}
                />
              ))}
            </View>
          ))}
        </Animated.View>
      </Animated.View>
      {/* The rook flood: a rook pops onto every square (over the face too), then they all vanish. */}
      {order.map((at, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: col * sq,
              top: row * sq,
              width: sq,
              height: sq,
              backgroundColor: (col + row) % 2 === 0 ? theme.light : theme.dark,
              opacity: rooks.interpolate({ inputRange: [0, at, at + 0.04, 1, 2], outputRange: [0, 0, 1, 1, 0], extrapolate: 'clamp' }),
              transform: [{ scale: rooks.interpolate({ inputRange: [0, at, at + 0.08, at + 0.15, 2], outputRange: [0.2, 0.2, 1.25, 1, 1], extrapolate: 'clamp' }) }],
            }}
          >
            <PieceIcon code={`${rookColor}r`} size={sq} />
          </Animated.View>
        );
      })}
      {/* On top of the face, so the beams come out of its eyes. */}
      {eyePts.map(laser)}
    </View>
  );
}
