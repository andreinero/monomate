/**
 * The learning path (Learn tab): ten units of short lessons, from how the pieces move to
 * grandmaster ideas. The lessons are in src/data/path/unit01.ts … unit10.ts (checked by
 * scripts/check-path.ts). Lessons unlock one after the other; each unit ends with a test, and a
 * unit's test can also be taken early to jump ahead ("test out").
 */
import type { L, Lesson, Unit } from '../data/path/types';
import u1 from '../data/path/unit01';
import u2 from '../data/path/unit02';
import u3 from '../data/path/unit03';
import u4 from '../data/path/unit04';
import u5 from '../data/path/unit05';
import u6 from '../data/path/unit06';
import u7 from '../data/path/unit07';
import u8 from '../data/path/unit08';
import u9 from '../data/path/unit09';
import u10 from '../data/path/unit10';
import { lang } from './i18n';
import type { PathProgress } from './storage';

export type { L, Lesson, Step, Unit } from '../data/path/types';

/** The units that have lessons, in order. */
export const UNITS: Unit[] = [u1, u2, u3, u4, u5, u6, u7, u8, u9, u10].filter((u) => u.lessons.length > 0);

/** Every lesson in path order, with its unit. */
export const LESSONS: { lesson: Lesson; unit: Unit; unitIndex: number }[] = UNITS.flatMap((unit, unitIndex) => unit.lessons.map((lesson) => ({ lesson, unit, unitIndex })));

/** A lesson text in the app's language. */
export const tx = (l: L | undefined): string => (l ? (lang() === 'de' ? l.de : l.en) : '');

export function findLesson(id: string) {
  return LESSONS.find((x) => x.lesson.id === id);
}

/** XP for finishing a lesson: 10, +5 for no mistakes; a passed test gives 30. */
export function xpFor(lesson: Lesson, right: number, total: number): number {
  if (lesson.test) return 30;
  return 10 + (total > 0 && right === total ? 5 : 0);
}

/** The first lesson not done yet (null when the whole path is done). */
export function currentLessonId(p: PathProgress): string | null {
  return LESSONS.find((x) => !p.done[x.lesson.id])?.lesson.id ?? null;
}

/** A lesson is open when it's done or it's the next one. */
export function isOpen(p: PathProgress, id: string): boolean {
  return !!p.done[id] || currentLessonId(p) === id;
}

/** Local calendar day, YYYY-MM-DD. */
export function today(d = new Date()): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

/** The streak as it stands today: it's broken if the last lesson was before yesterday. */
export function liveStreak(p: PathProgress): number {
  const last = p.streak.last;
  if (!last) return 0;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return last === today() || last === today(y) ? p.streak.days : 0;
}

/**
 * The progress after finishing a lesson. A test only counts as done when passed; any finished
 * lesson keeps the streak going. Doing a lesson again gives XP again (a bit less).
 */
export function finishLesson(p: PathProgress, lesson: Lesson, right: number, total: number, passed: boolean): { next: PathProgress; xp: number } {
  const again = !!p.done[lesson.id];
  const xp = passed ? (again ? 5 : xpFor(lesson, right, total)) : 0;
  const t = today();
  const days = p.streak.last === t ? p.streak.days : liveStreak(p) + 1;
  const done = passed ? { ...p.done, [lesson.id]: { at: Date.now(), right, total } } : p.done;
  return { next: { done, xp: p.xp + xp, streak: { days, last: t } }, xp };
}

/**
 * After passing unit `unitIndex`'s test early: everything up to and including that unit is done.
 */
export function testOut(p: PathProgress, unitIndex: number): PathProgress {
  const done = { ...p.done };
  for (const x of LESSONS) if (x.unitIndex <= unitIndex && !done[x.lesson.id]) done[x.lesson.id] = { at: Date.now(), right: 0, total: 0 };
  return { ...p, done };
}

/** Lessons done out of all, for the header. */
export function pathCounts(p: PathProgress): { done: number; total: number } {
  return { done: LESSONS.filter((x) => p.done[x.lesson.id]).length, total: LESSONS.length };
}
