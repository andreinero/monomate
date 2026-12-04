import React, { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

const CELLS = Array.from({ length: 64 }, (_, i) => ({ file: i % 8, rank: Math.floor(i / 8) }));
/** How wide the wave is (as a share of the 0..1 sweep). */
const WIDTH = 0.16;

/**
 * Played over the board when you beat a bot: a quick white flash, then a black wave runs
 * diagonally across the board twice, square by square. Purely visual; it never blocks touches.
 * (Plain overlays rather than a blend mode, so it looks the same on phones, Windows and the web.)
 */
export function WinShine({ size }: { size: number }) {
  const [sweep] = useState(() => new Animated.Value(0));
  const [flash] = useState(() => new Animated.Value(0.6));
  useEffect(() => {
    const pass = () => Animated.timing(sweep, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.quad), useNativeDriver: true });
    Animated.parallel([
      Animated.timing(flash, { toValue: 0, duration: 450, useNativeDriver: true }),
      Animated.sequence([pass(), Animated.timing(sweep, { toValue: 0, duration: 0, useNativeDriver: true }), Animated.delay(150), pass()]),
    ]).start();
  }, [sweep, flash]);

  const sq = size / 8;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#FFFFFF', opacity: flash }]} />
      {CELLS.map(({ file, rank }) => {
        // Where this square sits along the diagonal, from 0 (one corner) to 1 (the other),
        // padded so the wave starts and ends fully off the board.
        const d = WIDTH + ((file + rank) / 14) * (1 - 2 * WIDTH);
        return (
          <Animated.View
            key={`${file}${rank}`}
            style={{
              position: 'absolute',
              left: file * sq,
              top: rank * sq,
              width: sq,
              height: sq,
              backgroundColor: '#000000',
              opacity: sweep.interpolate({ inputRange: [d - WIDTH, d, d + WIDTH], outputRange: [0, 0.85, 0], extrapolate: 'clamp' }),
            }}
          />
        );
      })}
    </View>
  );
}
