/**
 * Voices for the learning path. Coach Sage teaches every lesson, so each lesson text is recorded
 * once in Sage's voice, in English and German (scripts/export-voice-lines.ts → make-voices.py).
 * A clip's key comes from its text, so when a text changes it simply gets a new recording.
 */
import type { L } from '../data/path/types';
import { LESSONS } from './path';

/** The coach who teaches the path (face and voice). */
export const PATH_COACH = 'sage';

/** The lesson screen's own lines, recorded like the lesson texts. */
export const PATH_UI: Record<'correct' | 'perfect' | 'notQuite', L> = {
  correct: { en: 'Correct!', de: 'Richtig!' },
  perfect: { en: 'Perfect!', de: 'Perfekt!' },
  notQuite: { en: 'Not quite. Try again.', de: 'Nicht ganz. Versuch es noch einmal.' },
};

/** The clip key for a lesson text (same text, same clip). */
export function pathVoiceKey(l: L): string {
  let h = 5381;
  const s = `${l.en}|${l.de}`;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) + s.charCodeAt(i)) | 0;
  return `path-${(h >>> 0).toString(36)}`;
}

const PIECES = {
  en: { K: 'King', Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight' },
  // German texts write moves with German letters (Te1, Lxg6, Sf3, Dh5).
  de: { K: 'König', D: 'Dame', T: 'Turm', L: 'Läufer', S: 'Springer', Q: 'Dame', R: 'Turm', B: 'Läufer', N: 'Springer' },
} as const;

/**
 * The text as it should be spoken: chess notation in words ("Rxf6+" → "Rook takes f6, check"),
 * so the voice doesn't read out letters.
 */
export function spoken(text: string, lang: 'en' | 'de'): string {
  const w = lang === 'de'
    ? { takes: 'schlägt', check: 'Schach', mate: 'Matt', short: 'kurze Rochade', long: 'lange Rochade', promo: 'wird zur' }
    : { takes: 'takes', check: 'check', mate: 'checkmate', short: 'castles kingside', long: 'castles queenside', promo: 'promotes to a' };
  const P: Record<string, string> = PIECES[lang];
  const L = lang === 'de' ? 'KDTLSQRBN' : 'KQRBN';
  const move = new RegExp(`\\b(O-O-O|O-O|([${L}])([a-h]?[1-8]?)(x?)([a-h][1-8])|([a-h])x([a-h][1-8]))(?:=([${L}]))?([+#])?(?:!!|!\\?|\\?!|!|\\?)?`, 'g');
  return text
    .replace(new RegExp(`(^|[\\s(„"])(?:…|\\.\\.\\.)(?=[${L}a-hO])`, 'g'), '$1')
    .replace(new RegExp(`\\b(\\d+)\\.(?=[${L}a-hO])`, 'g'), '$1. ')
    .replace(new RegExp(`\\b([a-h][18])=([${L}])([+#])?`, 'g'), (_a, sq, promo, chk) => `${sq} ${w.promo} ${P[promo]}${chk === '+' ? `, ${w.check}` : chk === '#' ? `, ${w.mate}` : ''}`)
    .replace(move, (all, _m, piece, _dis, x, sq, pFile, pSq, promo, chk) => {
      let s: string;
      if (all.startsWith('O-O-O')) s = w.long;
      else if (all.startsWith('O-O')) s = w.short;
      else if (piece) s = `${P[piece]} ${x ? w.takes + ' ' : ''}${sq}`;
      else s = `${pFile} ${w.takes} ${pSq}`;
      if (promo) s += ` ${w.promo} ${P[promo]}`;
      if (chk === '+') s += `, ${w.check}`;
      if (chk === '#') s += `, ${w.mate}`;
      return s;
    });
}

/** Every lesson text to record: key, voice, and the English and German words to speak. */
export function allPathVoiceLines(): { key: string; who: string; text: string; de: string }[] {
  const out = new Map<string, { key: string; who: string; text: string; de: string }>();
  const add = (l?: L) => {
    if (!l) return;
    const key = pathVoiceKey(l);
    if (!out.has(key)) out.set(key, { key, who: PATH_COACH, text: spoken(l.en, 'en'), de: spoken(l.de, 'de') });
  };
  for (const { lesson } of LESSONS) {
    for (const s of lesson.steps) {
      add(s.text);
      if (s.kind === 'move' || s.kind === 'collect') add(s.done);
      if (s.kind === 'move') add(s.hint);
      if (s.kind === 'quiz') add(s.why);
    }
  }
  Object.values(PATH_UI).forEach(add);
  return [...out.values()];
}
