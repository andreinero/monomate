import { Chess } from 'chess.js';

/** The side to move in `fen` has a checkmate in one. */
export function hadMateInOne(fen: string): boolean {
  const c = new Chess(fen);
  return c.moves({ verbose: true }).some((m) => {
    c.move(m);
    const mate = c.isCheckmate();
    c.undo();
    return mate;
  });
}

/** The move from `before` to `after` let a checkmate in one slip (the horror moment, Meme moments). */
export function missedMateInOne(before: string, after: string): boolean {
  return hadMateInOne(before) && !new Chess(after).isCheckmate();
}
