// Compares the bots with real people: how much their moves cost, how often they blunder, how often
// they take a free piece. Both are judged by the same engine (depth 10).
//   npx tsx scripts/bot-calibration.ts bot pip [games]          the bot against itself
//   npx tsx scripts/bot-calibration.ts human games.json 600     [{m: ["e4", "e5", …]}, …] per rating
// Reference numbers from Lichess's open database (rapid, November 2026) are in src/engine/bots.ts.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { Chess } from 'chess.js';
import { parseInfo } from '../src/engine/uci';
import { chooseBotMove, getBot, obviousCaptures } from '../src/engine/bots';
const sf = createRequire(import.meta.url)('stockfish/src/stockfish.asm.js')();
let h: ((l: string) => void) | null = null;
sf.onmessage = (l: string) => h?.(l);
const send = (c: string) => sf.postMessage(c, true);
const analyze = (fen: string, o: any = {}) =>
  new Promise<any>((res) => {
    const L = new Map();
    const w = fen.split(' ')[1] === 'w';
    h = (l) => {
      if (l.startsWith('info') && l.includes(' pv ')) {
        const p = parseInfo(l, w);
        if (p) L.set(p.multipv, p);
      } else if (l.startsWith('bestmove')) {
        const b = l.split(' ')[1];
        res({ fen, bestmove: b === '(none)' ? null : b, lines: [...L.values()].sort((a: any, b: any) => a.multipv - b.multipv) });
      }
    };
    send(`setoption name MultiPV value ${o.multipv ?? 1}`);
    send(`position fen ${fen}`);
    send(`go depth ${o.depth ?? 10}`);
  });
/** Score for the side to move, in centipawns. */
async function evalFor(c: Chess): Promise<number> {
  if (c.isCheckmate()) return -10000;
  if (c.isGameOver()) return 0;
  const cp = (await analyze(c.fen(), { depth: 10 })).lines[0].score.cp;
  return c.turn() === 'w' ? cp : -cp;
}
async function botGame(id: string, opponent = id, flip = false): Promise<string[]> {
  const c = new Chess();
  while (!c.isGameOver() && c.history().length < 110) {
    const who = (c.turn() === 'w') === flip ? opponent : id;
    const u = (await chooseBotMove(analyze as any, c.fen(), getBot(who), 'c'))!;
    c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  }
  return c.history();
}
(async () => {
  send('uci');
  const [mode, a, b] = process.argv.slice(2);
  const games: string[][] = [];
  if (mode === 'bot') for (let i = 0; i < Number(b ?? 16); i++) games.push(await botGame(a));
  else games.push(...JSON.parse(fs.readFileSync(a, 'utf8'))[b].slice(0, 40).map((g: any) => g.m));
  let n = 0, loss = 0, inacc = 0, blunder = 0, free = 0, took = 0, hung = 0, plies = 0;
  for (const g of games) {
    const c = new Chess();
    let now: number | null = null;
    for (let i = 0; i < g.length && i < 90; i++) {
      // Skip the opening moves (learned by heart) and positions that are already decided.
      const judge = i >= 8 && c.moves().length > 1;
      const before = i >= 8 ? (now ?? (await evalFor(c))) : 0;
      const grabs = judge ? obviousCaptures(c) : [];
      const m = c.move(g[i]);
      plies++;
      if (i < 7) continue;
      const after = -(await evalFor(c));
      now = -after;
      if (!judge || Math.abs(before) > 600) continue;
      const l = Math.max(0, Math.min(800, before - after));
      n++; loss += l;
      if (l >= 100) inacc++;
      if (l >= 300) blunder++;
      // Left something the opponent can simply take, and it really costs that much.
      if (l >= 200 && obviousCaptures(c).length) hung++;
      const good = grabs.filter((x) => x.gain >= 3);
      if (good.length) { free++; if (good.some((x) => x.uci === m.from + m.to + (m.promotion ?? ''))) took++; }
    }
  }
  console.log(`${mode} ${mode === 'bot' ? `${getBot(a).name} ${getBot(a).rating}` : b}`.padEnd(18), `moves ${String(n).padStart(4)} | average loss ${(loss / n).toFixed(0).padStart(3)} | loses a pawn+ ${(100 * inacc / n).toFixed(0).padStart(2)}% | blunders a piece+ ${(100 * blunder / n).toFixed(1).padStart(4)}% | leaves a piece hanging ${(100 * hung / n).toFixed(1).padStart(4)}% | takes a free piece ${free ? Math.round((100 * took) / free) : 0}% (${free}) | plies ${(plies / games.length).toFixed(0)}`);
  process.exit(0);
})();
