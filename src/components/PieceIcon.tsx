import { memo } from 'react';
import { SvgAst, SvgXml, parse, type JsxAST } from 'react-native-svg';
import { PIECE_SVG } from '../assets/pieces';

/** Each piece's SVG, parsed once for the whole app (not again every time a piece appears). */
const PIECE_AST = new Map<string, JsxAST | null>();
const pieceAst = (code: string) => {
  if (!PIECE_AST.has(code)) PIECE_AST.set(code, parse(PIECE_SVG[code]));
  return PIECE_AST.get(code)!;
};

/**
 * A piece glowing dusty pink in the dark (the horror ending; colour measured from the meme clip):
 * the white piece's drawing with its white parts turned pink. `type`: "p", "n", "b", "r", "q" or "k".
 */
export const PinkPieceIcon = memo(function PinkPieceIcon({ type, size }: { type: string; size: number }) {
  const xml = PIECE_SVG['w' + type].replace(/fill="#fff"/g, 'fill="#C194B3"').replace(/fill="#ececec"/g, 'fill="#B38AA6"');
  return <SvgXml xml={xml} width={size} height={size} />;
});

/** One chess piece drawing. `code`: color + piece, e.g. "wp", "bq". */
export const PieceIcon = memo(function PieceIcon({ code, size }: { code: string; size: number }) {
  return <SvgAst ast={pieceAst(code)} override={{ width: size, height: size }} />;
});
