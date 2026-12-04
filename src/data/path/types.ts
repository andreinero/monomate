/**
 * The learning path (Learn tab): units of short lessons from "how the pieces move" to grandmaster
 * level. Every unit lives in its own file (unit01.ts …) and is checked by scripts/check-path.ts:
 * positions are legal, moves are legal, "mate" goals really mate, "best move" tasks really are the
 * engine's clear best move, and practice puzzles exist for the themes asked for.
 *
 * All text is original, in English and German. Keep it short: one or two sentences per step, said
 * by the player's coach.
 */

/** A text in both languages. */
export type L = { en: string; de: string };

/** Squares to mark on the board: "e4" (the app's highlight colour). */
export type Marks = string[];
/** Arrows on the board: "e2e4" (from+to). */
export type Arrows = string[];

export type Step =
  /** The coach explains something; optionally with a board to look at. Tap CONTINUE. */
  | { kind: 'learn'; text: L; fen?: string; arrows?: Arrows; marks?: Marks; orientation?: 'w' | 'b' }
  /**
   * Play a move (or a line) on the board. `line` is UCI, the player's moves and the opponent's
   * replies alternating, player first (the replies are played for them). The player's move must
   * match `line[i]`, or be one of `also[i]` (other moves that are just as good), or — with
   * `goal: 'mate'` — any move that gives checkmate. `best: true` asks the checker to confirm with
   * Stockfish that the first move is clearly the best (so the task is fair).
   */
  | {
      kind: 'move';
      text: L;
      fen: string;
      line: string[];
      also?: Record<number, string[]>;
      goal?: 'line' | 'mate';
      best?: boolean;
      /** Said when it's solved. */
      done?: L;
      /** Shown after a wrong try (the right move's arrow is shown after two). */
      hint?: L;
      arrows?: Arrows;
      marks?: Marks;
      orientation?: 'w' | 'b';
    }
  /**
   * Mini-game: capture every enemy piece on the board (the enemy never moves; only the player's
   * side moves, every turn). Good for learning how a piece moves. `par` is the fewest moves needed.
   */
  | { kind: 'collect'; text: L; fen: string; par: number; done?: L }
  /** A multiple-choice question, with an optional board. */
  | { kind: 'quiz'; text: L; options: L[]; answer: number; why?: L; fen?: string; arrows?: Arrows; marks?: Marks; orientation?: 'w' | 'b' }
  /**
   * Practice puzzles from the bundled Lichess puzzles (src/data/puzzlePack.json, CC0): `count`
   * puzzles with any of `themes`, rated `min`–`max`.
   */
  | { kind: 'puzzles'; text: L; themes: string[]; min: number; max: number; count: number };

export type Lesson = {
  id: string;
  title: L;
  /** A chess glyph for the path node: ♔ ♕ ♖ ♗ ♘ ♙ (or ★ for a test). */
  icon: string;
  steps: Step[];
  /** The unit test (last node of a unit): to pass, get at least `pass` of the tasks right first time. */
  test?: { pass: number };
};

export type Unit = {
  id: string;
  title: L;
  /** One line about what you learn. */
  about: L;
  /** The playing strength this unit is for, e.g. "400–600". */
  rating: string;
  lessons: Lesson[];
};
