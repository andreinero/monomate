import React, { useEffect, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { PORTRAITS } from '../assets/portraits';
import type { Who } from './Portrait';
import { PieceIcon } from './PieceIcon';
import { eyesOf, squareCenter } from './LaserEyes';
import { Text } from './ui';

const PINK = '#FF4FD8';
const RED = '#FF1A1A';

/**
 * The horror ending (Meme moments), after you checkmate a bot: the lights go out, the bot's face
 * turns dark with glowing red eyes, its beaten king glows pink with a cross, and it whispers a line.
 * Covers the whole game screen; `board` is where the board sits in it (top-left corner and size).
 */
export function HorrorEnding({
  board,
  orientation,
  kingSquare,
  kingColor,
  who,
  initial,
  line,
}: {
  board: { x: number; y: number; size: number };
  orientation: 'w' | 'b';
  kingSquare: string;
  kingColor: 'w' | 'b';
  who?: Who;
  initial: string;
  line?: string;
}) {
  const [dark] = useState(() => new Animated.Value(0));
  const [show] = useState(() => new Animated.Value(0));
  const [shake] = useState(() => new Animated.Value(0));
  const [pulse] = useState(() => new Animated.Value(0.6));
  useEffect(() => {
    const native = { useNativeDriver: true };
    // The lights flicker, then go out.
    Animated.sequence([
      Animated.timing(dark, { toValue: 0.9, duration: 90, ...native }),
      Animated.timing(dark, { toValue: 0.3, duration: 90, ...native }),
      Animated.timing(dark, { toValue: 0.95, duration: 90, ...native }),
      Animated.timing(dark, { toValue: 0.5, duration: 140, ...native }),
      Animated.timing(dark, { toValue: 0.96, duration: 400, ...native }),
    ]).start();
    Animated.sequence([Animated.delay(700), Animated.timing(show, { toValue: 1, duration: 900, easing: Easing.in(Easing.quad), ...native })]).start();
    // The face trembles and the eyes and king pulse, until the screen closes.
    const tremble = Animated.loop(
      Animated.sequence([-1, 1, -0.5, 0.8, 0].map((v) => Animated.timing(shake, { toValue: v, duration: 60, ...native }))),
    );
    const beat = Animated.loop(
      Animated.sequence([Animated.timing(pulse, { toValue: 1, duration: 450, ...native }), Animated.timing(pulse, { toValue: 0.55, duration: 650, ...native })]),
    );
    tremble.start();
    beat.start();
    return () => {
      tremble.stop();
      beat.stop();
    };
  }, [dark, show, shake, pulse]);

  const { size } = board;
  const sq = size / 8;
  const king = squareCenter(kingSquare, size, orientation);
  const face = Math.round(size * 0.4);
  const eyes = eyesOf(who);
  const glowDot = (d: number, color: string, opacity: number, x: number, y: number, key: string) => (
    <View key={key} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, backgroundColor: color, opacity }} />
  );

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { zIndex: 100 }]}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: dark }]} />
      <Animated.View style={{ position: 'absolute', left: board.x, top: board.y, width: size, height: size, opacity: show }}>
        {/* The beaten king, glowing pink. */}
        <Animated.View style={{ position: 'absolute', left: 0, top: 0, width: size, height: size, opacity: pulse }}>
          {glowDot(sq * 2.2, PINK, 0.12, king.x, king.y, 'g1')}
          {glowDot(sq * 1.5, PINK, 0.22, king.x, king.y, 'g2')}
          {glowDot(sq * 1.0, PINK, 0.35, king.x, king.y, 'g3')}
        </Animated.View>
        <View style={{ position: 'absolute', left: king.x - sq / 2, top: king.y - sq / 2 }}>
          <PieceIcon code={`${kingColor}k`} size={sq} />
        </View>
        <Text style={{ position: 'absolute', left: king.x - sq * 0.75, top: king.y - sq * 0.85, color: PINK, fontSize: sq * 0.45, fontWeight: '900' }}>✕</Text>
        {/* The bot's face, gone dark, with red eyes. */}
        <Animated.View
          style={{
            position: 'absolute',
            left: (size - face) / 2,
            // In the half of the board away from the king, so the glowing king stays in view.
            top: king.y < size / 2 ? size - face - sq * 0.4 : sq * 0.4,
            width: face,
            height: face,
            transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-3, 3] }) }],
          }}
        >
          {who ? <Image source={PORTRAITS[who].sad} style={{ width: face, height: face, opacity: 0.55 }} resizeMode="cover" /> : null}
          <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: who ? 0.7 : 1 }]} />
          {!who && <Text style={{ position: 'absolute', width: face, top: face * 0.1, textAlign: 'center', color: '#1A1A1A', fontSize: face * 0.6, fontWeight: '900' }}>{initial}</Text>}
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: pulse }]}>
            {[eyes.l, eyes.r].flatMap((ex) => [
              glowDot(face * 0.14, RED, 0.35, face * ex, face * eyes.y, `${ex}a`),
              glowDot(face * 0.06, RED, 1, face * ex, face * eyes.y, `${ex}b`),
            ])}
          </Animated.View>
        </Animated.View>
        {line ? (
          <Text style={{ position: 'absolute', left: 0, right: 0, top: size + 12, textAlign: 'center', color: RED, fontFamily: 'mono', fontSize: 15, letterSpacing: 1 }}>
            {line}
          </Text>
        ) : null}
      </Animated.View>
    </View>
  );
}
