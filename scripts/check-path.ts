/**
 * Checks the learning path's lessons (src/data/path/unit*.ts) so every task is correct and fair:
 * - all text is there in English and German;
 * - every position loads, every move is legal, the opponent's replies too;
 * - `goal: 'mate'` lines really end in checkmate;
 * - `best: true` moves are Stockfish's clear best move (the next-best other move is clearly worse);
 * - "capture everything" drills can be done, in exactly `par` moves;
 * - quiz answers point at an option; practice puzzles exist for the themes and ratings asked for;
 * - lesson ids are unique.
 *
 * Run:  npx tsx scripts/check-path.ts                      (all units)
 *       npx tsx scripts/check-path.ts src/data/path/unit03.ts   (just some files)
 *       add --no-engine to skip the Stockfish checks (faster).
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { Chess } from 'chess.js';
import type { L, Lesson, Step, Unit } from '../src/data/path/types';

const require = createRequire(import.meta.url);
const PACK: [string, string, string, string, number, string][] = require('../src/data/puzzlePack.json');
const ALL_THEMES = new Set(PACK.flatMap((p) => p[5].split(' ')));

const args = process.argv.slice(2);
const useEngine = !args.includes('--no-engine');
const files = args.filter((a) => !a.startsWith('--'));
const DEPTH = 16;

let errors = 0;
let warnings = 0;
const err = (where: string, msg: string) => {
  errors++;
  console.log(`ERROR  ${where}: ${msg}`);
};
const warn = (where: string, msg: string) => {
  warnings++;
  console.log(`warn   ${where}: ${msg}`);
};

// ---------- Stockfish ----------
type Line = { move: string; cp: number | null; mate: number | null };
let sf: any = null;
let handler: ((l: string) => void) | null = null;
function engine() {
  if (!sf) {
    sf = require('stockfish/src/stockfish.asm.js')();
    sf.onmessage = (l: string) => handler?.(l);
    sf.postMessage('uci', true);
  }
  return sf;
}
/** Top `n` moves from the side to move's point of view. */
function analyse(fen: string, n: number): Promise<Line[]> {
  return new Promise((resolve) => {
    const lines = new Map<number, Line>();
    handler = (l) => {
      if (l.startsWith('info') && l.includes(' pv ') && l.includes(' depth ')) {
        const mpv = Number(/ multipv (\d+)/.exec(l)?.[1] ?? 1);
        const cp = / score cp (-?\d+)/.exec(l);
        const mate = / score mate (-?\d+)/.exec(l);
        const move = / pv (\S+)/.exec(l)![1];
        lines.set(mpv, { move, cp: cp ? Number(cp[1]) : null, mate: mate ? Number(mate[1]) : null });
      } else if (l.startsWith('bestmove')) {
        resolve([...lines.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]));
      }
    };
    const e = engine();
    // A clean engine for every position, so results don't depend on what was searched before.
    e.postMessage('ucinewgame', true);
    e.postMessage(`setoption name MultiPV value ${n}`, true);
    e.postMessage(`position fen ${fen}`, true);
    e.postMessage(`go depth ${DEPTH}`, true);
  });
}
/** A comparable score: mates are huge, faster mates bigger. */
const value = (x: Line) => (x.mate !== null ? (x.mate > 0 ? 100000 - x.mate * 100 : -100000 - x.mate * 100) : (x.cp ?? 0));

// ---------- helpers ----------
function text(where: string, l: L | undefined, required = true) {
  if (!l) {
    if (required) err(where, 'missing text');
    return;
  }
  if (!l.en?.trim()) err(where, 'English text is empty');
  if (!l.de?.trim()) err(where, 'German text is empty');
  if (l.en && l.en.length > 320) warn(where, `English text is long (${l.en.length} chars)`);
}
function load(fen: string, kingless = false): Chess | null {
  try {
    return new Chess(fen);
  } catch {
    if (!kingless) return null;
    try {
      return new Chess(fen, { skipValidation: true });
    } catch {
      return null;
    }
  }
}
function play(c: Chess, uci: string) {
  try {
    return c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch {
    return null;
  }
}
/** The side NOT to move is in check: an impossible position (chess.js doesn't catch it). */
function otherSideInCheck(fen: string): boolean {
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  try {
    return new Chess(parts.join(' '), { skipValidation: true }).inCheck();
  } catch {
    return false;
  }
}
const kings = (fen: string) => /k/.test(fen.split(' ')[0]) && /K/.test(fen.split(' ')[0]);
const squareRe = /^[a-h][1-8]$/;
function marks(where: string, m?: string[]) {
  for (const s of m ?? []) if (!squareRe.test(s)) err(where, `bad square "${s}"`);
}
function arrows(where: string, a?: string[]) {
  for (const s of a ?? []) if (!/^[a-h][1-8][a-h][1-8]$/.test(s)) err(where, `bad arrow "${s}"`);
}

/** Fewest moves to capture every enemy (non-king) piece, the enemy never moving. */
function collectPar(fen: string): number | null {
  const start = new Chess(fen, { skipValidation: true });
  const me = start.turn();
  const enemies = (c: Chess) => c.board().flat().filter((p) => p && p.color !== me && p.type !== 'k').length;
  const key = (c: Chess) => c.fen().split(' ')[0];
  let frontier = [start.fen()];
  const seen = new Set([key(start)]);
  for (let depth = 1; depth <= 14; depth++) {
    const next: string[] = [];
    for (const f of frontier) {
      const c = new Chess(f, { skipValidation: true });
      for (const m of c.moves({ verbose: true })) {
        const d = new Chess(f, { skipValidation: true });
        d.move(m);
        if (enemies(d) === 0) return depth;
        const parts = d.fen().split(' ');
        parts[1] = me;
        parts[3] = '-';
        const nf = parts.join(' ');
        const k = parts[0];
        if (seen.has(k)) continue;
        seen.add(k);
        next.push(nf);
      }
    }
    frontier = next;
    if (frontier.length > 400000) return null;
  }
  return null;
}

async function checkStep(where: string, s: Step) {
  text(where, s.text);
  switch (s.kind) {
    case 'learn': {
      if (s.fen && !load(s.fen, true)) err(where, `bad FEN ${s.fen}`);
      if (s.fen && kings(s.fen) && otherSideInCheck(s.fen)) err(where, 'the side not to move is in check (impossible position)');
      marks(where, s.marks);
      arrows(where, s.arrows);
      break;
    }
    case 'quiz': {
      if (s.options.length < 2 || s.options.length > 4) err(where, 'a quiz needs 2–4 options');
      s.options.forEach((o, i) => text(`${where} option ${i}`, o));
      if (!(s.answer >= 0 && s.answer < s.options.length)) err(where, 'answer is not one of the options');
      text(`${where} why`, s.why, false);
      if (s.fen && !load(s.fen, true)) err(where, `bad FEN ${s.fen}`);
      if (s.fen && kings(s.fen) && otherSideInCheck(s.fen)) err(where, 'the side not to move is in check (impossible position)');
      marks(where, s.marks);
      arrows(where, s.arrows);
      break;
    }
    case 'collect': {
      const c = load(s.fen, true);
      if (!c) return err(where, `bad FEN ${s.fen}`);
      text(`${where} done`, s.done, false);
      const par = collectPar(s.fen);
      if (par === null) err(where, 'cannot capture everything (or takes more than 14 moves)');
      else if (par !== s.par) err(where, `par is ${s.par} but it can be done in ${par}`);
      break;
    }
    case 'puzzles': {
      for (const t of s.themes) if (!ALL_THEMES.has(t)) err(where, `unknown puzzle theme "${t}"`);
      const n = PACK.filter((p) => p[4] >= s.min && p[4] <= s.max && p[5].split(' ').some((t) => s.themes.includes(t))).length;
      if (n < s.count * 3) err(where, `only ${n} puzzles for ${s.themes.join('/')} ${s.min}–${s.max} (want ≥ ${s.count * 3})`);
      if (s.count < 1 || s.count > 8) err(where, 'count should be 1–8');
      break;
    }
    case 'move': {
      const c = load(s.fen);
      if (!c) return err(where, `bad FEN (moves need a legal position with both kings) ${s.fen}`);
      if (otherSideInCheck(s.fen)) return err(where, 'the side not to move is in check (impossible position)');
      if (c.isGameOver()) return err(where, 'the position is already over');
      if (!s.line.length) return err(where, 'empty line');
      marks(where, s.marks);
      arrows(where, s.arrows);
      text(`${where} done`, s.done, false);
      text(`${where} hint`, s.hint, false);
      const fens: string[] = [];
      for (let i = 0; i < s.line.length; i++) {
        fens.push(c.fen());
        if (i % 2 === 0) {
          for (const alt of s.also?.[i] ?? []) {
            const d = new Chess(c.fen());
            if (!play(d, alt)) err(where, `also[${i}] ${alt} is not legal`);
          }
        }
        if (!play(c, s.line[i])) return err(where, `move ${i + 1} (${s.line[i]}) is not legal`);
        if (c.isGameOver() && i < s.line.length - 1) return err(where, `the game ends at move ${i + 1} but the line goes on`);
      }
      if (s.line.length % 2 === 0) err(where, 'the line should end with the player\'s move');
      if (s.goal === 'mate' && !c.isCheckmate()) err(where, 'goal is mate but the line does not end in checkmate');
      if (s.best && useEngine) {
        // The opponent's replies must be real defence (near the engine's best), not a blunder.
        for (let i = 1; i < s.line.length; i += 2) {
          const top = await analyse(fens[i], 1);
          if (!top.length || top[0].move === s.line[i]) continue;
          const d = new Chess(fens[i]);
          play(d, s.line[i]);
          const after = await analyse(d.fen(), 1);
          if (!after.length) continue;
          // Score of the reply for the side that played it = minus the opponent's best score after it.
          const replyValue = -value(after[0]);
          if (value(top[0]) - replyValue > 120 && !(top[0].mate !== null && top[0].mate < 0)) {
            err(where, `reply ${i + 1} (${s.line[i]}) is a weak defence; Stockfish plays ${top[0].move}`);
          }
        }
        for (let i = 0; i < s.line.length; i += 2) {
          const ok = new Set([s.line[i], ...(s.also?.[i] ?? [])]);
          const top = await analyse(fens[i], Math.min(ok.size + 2, 6));
          if (!top.length) continue;
          const best = top[0];
          if (!ok.has(best.move)) {
            // A mate in the same number of moves elsewhere is fine for mate goals.
            const mine = top.find((x) => ok.has(x.move));
            if (!(mine && value(mine) >= value(best) - (best.mate !== null ? 0 : 30))) {
              err(where, `move ${i + 1}: Stockfish prefers ${best.move} (${best.mate !== null ? '#' + best.mate : best.cp}) over ${s.line[i]}${mine ? ` (${mine.mate !== null ? '#' + mine.mate : mine.cp})` : ''}`);
              continue;
            }
          }
          const other = top.find((x) => !ok.has(x.move));
          if (other) {
            const gap = value(top.find((x) => ok.has(x.move)) ?? best) - value(other);
            const forcedMate = best.mate !== null && best.mate > 0;
            const otherMates = other.mate !== null && other.mate > 0;
            if (s.goal === 'mate' && forcedMate && otherMates && i === s.line.length - 1) {
              // Any mate counts for mate goals, the app accepts it.
            } else if (gap < 150 && !(forcedMate && !otherMates)) {
              err(where, `move ${i + 1}: not clearly best — ${other.move} is almost as good (gap ${gap}); add it to also[${i}] or pick another position`);
            }
          }
        }
      }
      break;
    }
    default:
      err(where, `unknown step kind ${(s as Step).kind}`);
  }
}

async function checkUnit(u: Unit, ids: Set<string>) {
  text(`${u.id} title`, u.title);
  text(`${u.id} about`, u.about);
  if (!u.lessons.length) err(u.id, 'no lessons');
  for (const lesson of u.lessons) {
    const w = `${u.id}/${lesson.id}`;
    if (ids.has(lesson.id)) err(w, 'duplicate lesson id');
    ids.add(lesson.id);
    text(`${w} title`, lesson.title);
    if (!lesson.steps.length) err(w, 'no steps');
    if (lesson.steps.length > 14) warn(w, `${lesson.steps.length} steps is a long lesson`);
    // Every task counts once; a practice step counts once per puzzle.
    const tasks = lesson.steps.reduce((n, s) => n + (s.kind === 'learn' ? 0 : s.kind === 'puzzles' ? s.count : 1), 0);
    if (lesson.test && lesson.test.pass > tasks) err(w, `test pass ${lesson.test.pass} > ${tasks} tasks`);
    for (let i = 0; i < lesson.steps.length; i++) await checkStep(`${w} step ${i + 1} (${lesson.steps[i].kind})`, lesson.steps[i]);
  }
}

(async () => {
  const list = files.length ? files : Array.from({ length: 10 }, (_, i) => `src/data/path/unit${String(i + 1).padStart(2, '0')}.ts`);
  const ids = new Set<string>();
  let lessons = 0;
  let steps = 0;
  for (const f of list) {
    const mod = await import(path.resolve(f));
    const u: Unit = mod.default ?? mod.UNIT;
    if (!u) {
      err(f, 'no default export');
      continue;
    }
    lessons += u.lessons.length;
    steps += u.lessons.reduce((n: number, l: Lesson) => n + l.steps.length, 0);
    await checkUnit(u, ids);
    console.log(`checked ${f}: ${u.lessons.length} lessons`);
  }
  console.log(`\n${lessons} lessons, ${steps} steps — ${errors} errors, ${warnings} warnings`);
  if (sf) sf.postMessage('quit', true);
  process.exit(errors ? 1 : 0);
})();
