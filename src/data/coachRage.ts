/**
 * Meme moments: what each coach screams when you blunder, just before the laser eyes fire
 * (in coach games and in game review). Recorded in the coach's furious voice ("<id>-angry"),
 * keys `<coach>-memerage-<i>`. Plain swear words only. German versions are in
 * src/i18n/de/voice.json under the same keys.
 */
export const COACH_RAGE: Record<string, string[]> = {
  sage: ['Fuck you!', 'Oh, fuck you, my friend!'],
  bolt: ['Fuck you! What was that?!', 'Fuck you!'],
  nova: ['Fuck you! Seriously?!', 'Fuck you!'],
  knox: ['Fuck you, soldier!', 'Fuck you!'],
};
