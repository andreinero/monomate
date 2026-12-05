import type { Move } from 'chess.js';
import { DRAW_LINE, type Bot, type BotTalkKind } from './bots';
import { nextIndex } from './coaches';
import { voiceText } from '../lib/i18n';

/** The original single line for each kind (its voice key ends in `-0`, as before). */
const BASE: Partial<Record<BotTalkKind, { field: string; text: (b: Bot) => string }>> = {
  greeting: { field: 'greeting', text: (b) => b.greeting },
  win: { field: 'onWin', text: (b) => b.onWin },
  lose: { field: 'onLose', text: (b) => b.onLose },
  draw: { field: 'draw', text: () => DRAW_LINE },
};

/** Every line a bot can say for one kind, with its voice key. */
function pool(bot: Bot, kind: BotTalkKind): { text: string; voice: string }[] {
  const base = BASE[kind];
  const out = base ? [{ text: base.text(bot), voice: `${bot.id}-${base.field}-0` }] : [];
  (bot.talk?.[kind] ?? []).forEach((text, i) => out.push({ text, voice: `${bot.id}-talk.${kind}-${i}` }));
  return out;
}

/** A line for this moment — never the same one twice in a row, and all of them before any repeats. */
export function botSays(bot: Bot, kind: BotTalkKind): { text: string; voice: string } | null {
  const all = pool(bot, kind);
  if (!all.length) return null;
  const l = all[nextIndex(`bot:${bot.id}:${kind}`, all.length)];
  return { text: voiceText(l.voice, l.text), voice: l.voice };
}

/** How the game looks to the bot, in centipawns from its side: now, and at its previous move. */
export type BotView = { now: number; before?: number };

// Mates count as ±10000; cap them so "mate in 3" vs "mate in 5" isn't a big swing.
const cap = (cp: number) => Math.max(-2000, Math.min(2000, cp));

/**
 * Should the bot say something after its move? First it reacts to how the game is going:
 * it gloats when you just threw away a lot, and gets nervous (or stubbornly refuses to resign)
 * when you are winning. Chatty bots (Whiskas) also comment on checks and captures, and now and
 * then just muse. Apart from gloating, never more often than every other move.
 */
export function botReaction(bot: Bot, mv: Move, playerMove: Move | undefined, movesSinceTalk: number, view?: BotView, botPrev?: Move): BotTalkKind | null {
  const has = (k: BotTalkKind) => !!bot.talk?.[k]?.length;
  if (view) {
    const now = cap(view.now);
    // Your last move swung the game by 3+ pawns in the bot's favour: a blunder.
    if (view.before !== undefined && now - cap(view.before) >= 300 && has('gloat')) return 'gloat';
    if (movesSinceTalk >= 2) {
      if (now <= -800 && has('doomed') && Math.random() < 0.5) return 'doomed';
      if (now <= -250 && has('nervous') && Math.random() < 0.4) return 'nervous';
    }
  }
  if (movesSinceTalk < 2) return null;
  const piece = (p?: string) => !!p && p !== 'p';
  if (has('check') && mv.san.includes('+') && Math.random() < 0.5) return 'check';
  // A take-back in a trade is no triumph and no loss: no "got you!" and no "ouch" for it.
  const botTookBack = !!playerMove?.captured && playerMove.to === mv.to;
  const youTookBack = !!botPrev?.captured && !!playerMove && botPrev.to === playerMove.to;
  if (has('capture') && piece(mv.captured) && !botTookBack && Math.random() < 0.6) return 'capture';
  if (has('hurt') && piece(playerMove?.captured) && !youTookBack && Math.random() < 0.5) return 'hurt';
  if (has('move') && movesSinceTalk >= 4 && Math.random() < 0.35) return 'move';
  return null;
}

/** The bot's face for how the game is going (from its side, in centipawns). */
export function botFace(cp: number): 'happy' | 'surprised' | 'sad' {
  return cp <= -800 ? 'sad' : cp <= -250 ? 'surprised' : 'happy';
}

/** Every recordable bot line, for scripts/export-voice-lines.ts. */
export function allBotVoiceLines(bots: Bot[]): { key: string; who: string; text: string }[] {
  const kinds: BotTalkKind[] = ['greeting', 'win', 'lose', 'draw', 'move', 'capture', 'check', 'hurt', 'nervous', 'doomed', 'gloat'];
  return bots.flatMap((b) => kinds.flatMap((k) => pool(b, k).map((l) => ({ key: l.voice, who: b.id, text: l.text }))));
}
