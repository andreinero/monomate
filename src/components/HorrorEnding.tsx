import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { GHOSTS } from '../assets/ghostPortraits';
import { PIECE_SVG } from '../assets/pieces';
import type { Who } from './Portrait';
import { FullScreen, squareCenter } from './MemeRage';
import { BOARD_THEMES } from '../lib/theme';
import { useSettings } from '../lib/storage';
import { Text } from './ui';

const PINK = '#DDA8DA';
/** The king you didn't mate, solid dusty pink with its black lines (the white king's drawing, recoloured). */
const PINK_KING = PIECE_SVG.wk.replace(/fill="#fff"/g, `fill="${PINK}"`);
/** The same shape drawn fat in pale pink behind it: the thin light edge around the pink king. */
const KING_EDGE = PIECE_SVG.wk.replace(/fill="#fff"/g, 'fill="#F3DDF1"').replace(/stroke="#000"/g, 'stroke="#F3DDF1"').replace(/stroke-width="1.5"/, 'stroke-width="4"');

/** How long the lights stay out (like the meme clip), then the result screen opens. */
export const HORROR_MS = 10000;

type Box = { x: number; y: number; size: number };

/**
 * The horror ending (Meme moments), when you had a checkmate in one against a bot and played
 * something else — like the meme clip: the lights go out at once and the whole screen stays where
 * it is, almost black. Only a few things still show: the bot's picture, now a warped ghost with
 * staring eyes (scripts/make-ghost-portraits.py); the king you didn't mate, solid pink; and a
 * pink cross on the square your piece went to. No words. Covers the whole screen; `board` and `face` are where the board and the
 * bot's picture are (window coordinates).
 */
export function HorrorEnding({
  board,
  face,
  orientation,
  kingSquare,
  markSquare,
  who,
}: {
  board: Box;
  face: Box | null;
  orientation: 'w' | 'b';
  kingSquare: string;
  /** The square your piece went to: it gets the pink cross. */
  markSquare: string;
  who?: Who;
}) {
  const settings = useSettings();
  const theme = BOARD_THEMES[settings.boardTheme as keyof typeof BOARD_THEMES] ?? BOARD_THEMES.mono;
  const sq = board.size / 8;
  const c = squareCenter(kingSquare, board.size, orientation);
  const light = (Math.floor(c.x / sq) + Math.floor(c.y / sq)) % 2 === 0;
  const king = { x: board.x + c.x, y: board.y + c.y };
  const mc = squareCenter(markSquare, board.size, orientation);
  // The cross sits on the top-right corner of that square, on a dark disc.
  const mark = { x: board.x + mc.x + sq / 2, y: board.y + mc.y - sq / 2 };
  const disc = sq * 0.46;
  const ghost = who && who in GHOSTS ? GHOSTS[who as keyof typeof GHOSTS] : null;

  return (
    <FullScreen>
      {/* The king's square without the red "check" tint (the clip has none), before the lights go out. */}
      <View style={{ position: 'absolute', left: king.x - sq / 2, top: king.y - sq / 2, width: sq, height: sq, backgroundColor: light ? theme.light : theme.dark }} />
      {/* The lights go out: everything is still there, just barely visible. */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000', opacity: 0.93 }]} />
      {/* The bot's picture, turned into a warped ghost floating in the dark (no frame). */}
      {face && ghost && <Image source={ghost} style={{ position: 'absolute', left: face.x, top: face.y, width: face.size, height: face.size, opacity: 0.4 }} resizeMode="contain" />}
      {/* The king you didn't mate, in pink. */}
      <View style={{ position: 'absolute', left: king.x - sq / 2, top: king.y - sq / 2, width: sq, height: sq }}>
        {/* Both layers positioned the same way, so the pink one is reliably drawn on top. */}
        <View style={StyleSheet.absoluteFill}>
          <SvgXml xml={KING_EDGE} width={sq} height={sq} />
        </View>
        <View style={StyleSheet.absoluteFill}>
          <SvgXml xml={PINK_KING} width={sq} height={sq} />
        </View>
      </View>
      {/* A pink cross on the square your piece went to. */}
      <View style={{ position: 'absolute', left: mark.x - disc / 2, top: mark.y - disc / 2, width: disc, height: disc, borderRadius: disc / 2, backgroundColor: '#0A0A0A', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: PINK, fontSize: disc * 0.72, lineHeight: disc, fontWeight: '900', textAlign: 'center' }}>✕</Text>
      </View>
    </FullScreen>
  );
}
