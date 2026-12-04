import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { PORTRAITS } from '../assets/portraits';
import { PIECE_SVG } from '../assets/pieces';
import type { Who } from './Portrait';
import { FullScreen, eyesOf, squareCenter } from './MemeRage';
import { B, BOARD_THEMES } from '../lib/theme';
import { useSettings } from '../lib/storage';
import { Text } from './ui';

const PINK = '#F4A6F0';
/** The beaten king, drawn in pale pink (the white king's drawing, recoloured). */
const PINK_KING = PIECE_SVG.wk.replace(/fill="#fff"/g, 'fill="#FFE3FC"').replace(/stroke="#000"/g, 'stroke="#E58BDF"');

/** How long the lights stay out (like the meme clip), then the result screen opens. */
export const HORROR_MS = 10000;

type Box = { x: number; y: number; size: number };

/**
 * The horror ending (Meme moments), after you checkmate a bot — like the meme clip: the lights go
 * out at once and the whole screen stays where it is, almost black. Only a few things still show:
 * the bot's picture, now a dim ghost with pale glowing eyes, and its beaten king, glowing pink with
 * a pink cross. No words. Covers the whole screen; `board` and `face` are where the board and the
 * bot's picture are (window coordinates).
 */
export function HorrorEnding({
  board,
  face,
  orientation,
  kingSquare,
  who,
}: {
  board: Box;
  face: Box | null;
  orientation: 'w' | 'b';
  kingSquare: string;
  who?: Who;
}) {
  const settings = useSettings();
  const theme = BOARD_THEMES[settings.boardTheme as keyof typeof BOARD_THEMES] ?? BOARD_THEMES.mono;
  const sq = board.size / 8;
  const c = squareCenter(kingSquare, board.size, orientation);
  const light = (Math.floor(c.x / sq) + Math.floor(c.y / sq)) % 2 === 0;
  const king = { x: board.x + c.x, y: board.y + c.y };
  const eyes = eyesOf(who);
  const inner = face ? face.size - 2 * B.w : 0;
  const dot = (x: number, y: number, d: number, color: string, opacity: number, key: string) => (
    <View key={key} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, backgroundColor: color, opacity }} />
  );

  return (
    <FullScreen>
      {/* The king's square without the red "check" tint (the clip has none), before the lights go out. */}
      <View style={{ position: 'absolute', left: king.x - sq / 2, top: king.y - sq / 2, width: sq, height: sq, backgroundColor: light ? theme.light : theme.dark }} />
      {/* The lights go out: everything is still there, just barely visible. */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: 0.93 }]} />
      {/* The bot's picture, gone ghostly: a dim grey face with pale eyes. */}
      {face && who && (
        <View style={{ position: 'absolute', left: face.x + B.w, top: face.y + B.w, width: inner, height: inner, backgroundColor: '#000000', overflow: 'hidden' }}>
          <Image source={PORTRAITS[who].neutral} style={{ width: inner, height: inner, opacity: 0.2 }} resizeMode="cover" />
          {[eyes.l, eyes.r].flatMap((ex) => [
            dot(inner * ex, inner * eyes.y, inner * 0.14, '#FFFFFF', 0.12, `h${ex}`),
            dot(inner * ex, inner * eyes.y, inner * 0.07, '#FFFFFF', 0.4, `e${ex}`),
          ])}
        </View>
      )}
      {/* The beaten king glows pink, with a pink cross on its corner. */}
      <View style={{ position: 'absolute', left: king.x - sq / 2, top: king.y - sq / 2 }}>
        <SvgXml xml={PINK_KING} width={sq} height={sq} />
      </View>
      <Text style={{ position: 'absolute', left: king.x - sq * 0.72, top: king.y - sq * 0.86, width: sq * 0.4, textAlign: 'center', color: PINK, fontSize: sq * 0.34, fontWeight: '900' }}>✕</Text>
    </FullScreen>
  );
}
