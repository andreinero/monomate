import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Chess } from 'chess.js';
import { GHOSTS } from '../assets/ghostPortraits';
import type { PieceType } from '../lib/material';
import type { Who } from './Portrait';
import { FullScreen, squareCenter } from './MemeRage';
import { PieceIcon, PinkPieceIcon } from './PieceIcon';
import { CapturedRow, Text } from './ui';

/** How long the lights stay out (like the meme clip); then the game goes on. */
export const HORROR_MS = 10000;

/**
 * The horror moment also comes, rarely, after a blunder (in bot and coach games): about 1 blunder
 * in 10. A missed mate in one always brings it.
 */
export const HORROR_BLUNDER_CHANCE = 0.1;
export const rollHorror = () => Math.random() < HORROR_BLUNDER_CHANCE;

// Colours measured from the meme clip's dark frame.
const GLOW = '#DDB2D3'; // the cross (the bot's pieces are a dusty pink too, see PinkPieceIcon)
const LIGHT_SQ = '#0E0B0F'; // light squares: barely there, a little purple
const LABEL = '#413C40'; // board coordinates
const DISC = '#0E090D'; // the disc behind the cross
const FILES = 'abcdefgh';

type Box = { x: number; y: number; size: number };

/**
 * The horror moment (Meme moments), when you had a checkmate in one and played something else
 * (against a bot, in a coach game, or on that move in game review). Drawn to match the meme clip's dark frame: the lights cut out at once and the
 * screen is black. Only the bright things still show, glowing dusty pink: the bot's pieces (on the
 * board and in your row of captured pieces) and a cross on the square your piece went to. Your
 * own pieces, the light squares and the coordinates are barely visible, and the bot's picture is
 * a dim, warped ghost (scripts/make-ghost-portraits.py). No words, nothing moves.
 * Covers the whole screen; `board`, `face` and `captured` are where those sit (window coordinates).
 */
export function HorrorEnding({
  board,
  face,
  captured,
  orientation,
  fen,
  botColor,
  markSquare,
  who,
}: {
  board: Box;
  face: Box | null;
  /** Your row of captured pieces (the bot's pieces you took), if you have taken any. */
  captured: { x: number; y: number; pieces: PieceType[]; color: 'w' | 'b'; lead: number; size?: number } | null;
  orientation: 'w' | 'b';
  fen: string;
  botColor: 'w' | 'b';
  /** The square your piece went to: it gets the cross. */
  markSquare: string;
  who?: Who;
}) {
  const sq = board.size / 8;
  const mc = squareCenter(markSquare, board.size, orientation);
  // The cross sits on the top-right corner of that square, on a dark disc.
  const mark = { x: board.x + mc.x + sq / 2, y: board.y + mc.y - sq / 2 };
  const disc = sq * 0.46;
  const ghost = who && who in GHOSTS ? GHOSTS[who as keyof typeof GHOSTS] : null;
  const rows = new Chess(fen).board();

  const cells = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      // rows[0] is rank 8; from Black's side the board is turned around.
      const r = orientation === 'w' ? row : 7 - row;
      const f = orientation === 'w' ? col : 7 - col;
      const piece = rows[r][f];
      const light = (row + col) % 2 === 0;
      cells.push(
        <View key={row * 8 + col} style={{ position: 'absolute', left: col * sq, top: row * sq, width: sq, height: sq, backgroundColor: light ? LIGHT_SQ : '#000000' }}>
          {col === 0 && <Text style={[styles.rank, { fontSize: sq * 0.19 }]}>{8 - r}</Text>}
          {row === 7 && <Text style={[styles.file, { fontSize: sq * 0.19 }]}>{FILES[f]}</Text>}
          {piece &&
            (piece.color === botColor ? (
              <PinkPieceIcon type={piece.type} size={sq} />
            ) : (
              // Your pieces: just a faint outline in the dark.
              <View style={{ opacity: 0.12 }}>
                <PieceIcon code={'b' + piece.type} size={sq} />
              </View>
            ))}
        </View>,
      );
    }
  }

  return (
    <FullScreen>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <View style={{ position: 'absolute', left: board.x, top: board.y, width: board.size, height: board.size }}>{cells}</View>
      {/* The bot's picture, turned into a dim, warped ghost (no frame). */}
      {face && ghost && <Image source={ghost} style={{ position: 'absolute', left: face.x, top: face.y, width: face.size, height: face.size, opacity: 0.18 }} resizeMode="contain" />}
      {captured && (
        <View style={{ position: 'absolute', left: captured.x, top: captured.y }}>
          <CapturedRow pieces={captured.pieces} color={captured.color} lead={captured.lead} size={captured.size} pink />
        </View>
      )}
      <View style={{ position: 'absolute', left: mark.x - disc / 2, top: mark.y - disc / 2, width: disc, height: disc, borderRadius: disc / 2, backgroundColor: DISC, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: GLOW, fontSize: disc * 0.72, lineHeight: disc, fontWeight: '900', textAlign: 'center' }}>✕</Text>
      </View>
    </FullScreen>
  );
}

const styles = StyleSheet.create({
  rank: { position: 'absolute', left: 3, top: 1, fontFamily: 'mono', fontWeight: '700', color: LABEL },
  file: { position: 'absolute', right: 3, bottom: 0, fontFamily: 'mono', fontWeight: '700', color: LABEL },
});
