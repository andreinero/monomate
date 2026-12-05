import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chess } from 'chess.js';
import { Board, type Arrow } from '../components/Board';
import { BoardFrame, Btn, PressSlab, SpeechBubble, Text } from '../components/ui';
import type { Mood } from '../components/Portrait';
import { getCoach } from '../engine/coaches';
import { findLesson, finishLesson, liveStreak, testOut, tx, type L, type Step } from '../lib/path';
import { lessonPuzzles } from '../lib/puzzles';
import { store } from '../lib/storage';
import { playSound } from '../lib/sound';
import { hush, playVoice } from '../lib/voice';
import { PATH_COACH, PATH_UI, pathVoiceKey } from '../lib/pathVoice';
import { buzz, tap } from '../lib/haptics';
import { B, C, HIGHLIGHT, themed } from '../lib/theme';
import { t } from '../lib/i18n';

type MoveStep = Extract<Step, { kind: 'move' }>;
/** One thing to do in the lesson. A puzzles step becomes one item per puzzle. */
type Item = { key: string; step: Exclude<Step, { kind: 'puzzles' }>; lastMove?: string; rating?: number; again?: boolean };
type Phase = 'doing' | 'right' | 'wrong';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const sq = (u: string) => ({ from: u.slice(0, 2), to: u.slice(2, 4) });
const arrowsOf = (a?: string[]): Arrow[] => (a ?? []).map(sq);
const sideOf = (fen: string) => (fen.split(' ')[1] === 'b' ? 'b' : 'w') as 'w' | 'b';
function loose(fen: string) {
  try {
    return new Chess(fen);
  } catch {
    return new Chess(fen, { skipValidation: true });
  }
}

/** Expand the lesson's steps: practice steps become real puzzles (picked now, at random). */
function buildItems(steps: Step[]): Item[] {
  const out: Item[] = [];
  steps.forEach((s, i) => {
    if (s.kind !== 'puzzles') return void out.push({ key: `s${i}`, step: s });
    lessonPuzzles(s.themes, s.min, s.max, s.count).forEach((p, k) => {
      const end = new Chess(p.fen);
      for (const u of p.solution) end.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      const step: MoveStep = { kind: 'move', text: s.text, fen: p.fen, line: p.solution, goal: end.isCheckmate() ? 'mate' : 'line' };
      out.push({ key: `s${i}p${k}`, step, lastMove: p.lastMove, rating: p.rating });
    });
  });
  return out;
}

/**
 * One lesson of the learning path: the coach explains, you move pieces, answer questions and
 * solve puzzles. Tasks you get wrong come back once at the end (not in tests). Finishing gives XP
 * and keeps the daily streak; a unit test has to be passed. `testout=1`: the test is taken early to
 * skip ahead — passing it marks everything up to it as done.
 */
export default function LessonScreen() {
  const { id, testout } = useLocalSearchParams<{ id: string; testout?: string }>();
  const found = findLesson(id ?? '');
  const lesson = found?.lesson;
  const insets = useSafeAreaInsets();
  // Coach Sage teaches every lesson (the lessons are recorded in Sage's voice).
  const coach = getCoach(PATH_COACH);
  const isTest = !!lesson?.test;

  const [items, setItems] = useState<Item[]>(() => (lesson ? buildItems(lesson.steps) : []));
  const tasks = useMemo(() => items.filter((x) => !x.again && x.step.kind !== 'learn').length, [items]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('doing');
  const [note, setNote] = useState<string>('');
  const missed = useRef(new Set<string>());
  const [result, setResult] = useState<{ right: number; total: number; passed: boolean; xp: number; streak: number } | null>(null);

  // Board state for move / collect items.
  const [fen, setFen] = useState('');
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [hintArrows, setHintArrows] = useState<Arrow[]>([]);
  const [busy, setBusy] = useState(false);
  const ply = useRef(0);
  const wrongs = useRef(0);
  const moves = useRef(0);
  const [moveCount, setMoveCount] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const alive = useRef(true);
  useEffect(
    () => () => {
      alive.current = false;
    },
    [],
  );

  const item = items[index];
  const step = item?.step;

  /** Set the board up for the current item. */
  const reset = useCallback(() => {
    if (!step) return;
    ply.current = 0;
    wrongs.current = 0;
    moves.current = 0;
    setMoveCount(0);
    setChosen(null);
    setHintArrows([]);
    setNote('');
    setPhase('doing');
    setBusy(false);
    if (step.kind === 'move' || step.kind === 'collect') setFen(step.fen);
    else setFen(step.fen ?? '');
    setLastMove(item?.lastMove ? sq(item.lastMove) : null);
  }, [step, item]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => reset(), [reset]);

  /** The coach says a lesson line (when it has a recording; voices can be off in Settings). */
  const say = (l?: L) => {
    if (l) playVoice(pathVoiceKey(l), { interrupt: true });
  };
  // Each new step: the coach reads it out. Leaving the lesson stops the voice.
  const stepKey = item?.key;
  useEffect(() => {
    if (step) say(step.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepKey]);
  useEffect(() => () => hush(), []);

  const succeed = (text?: L) => {
    setPhase('right');
    setNote(tx(text));
    playSound('promote');
    tap();
    say(text);
  };
  const fail = (text?: L) => {
    if (item) missed.current.add(item.key.replace(/^again:/, ''));
    setNote(tx(text) || tx(PATH_UI.notQuite));
    playSound('illegal');
    buzz();
    say(text ?? PATH_UI.notQuite);
  };

  const onMove = async (from: string, to: string, promotion?: string) => {
    if (!step || busy || phase === 'right') return;
    const uci = from + to + (promotion ?? '');
    if (step.kind === 'collect') {
      const c = loose(fen);
      const me = c.turn();
      let mv;
      try {
        mv = c.move({ from, to, promotion: promotion ?? 'q' });
      } catch {
        return;
      }
      playSound(mv.captured ? 'capture' : 'move');
      moves.current += 1;
      setMoveCount(moves.current);
      const parts = c.fen().split(' ');
      parts[1] = me;
      parts[3] = '-';
      const next = parts.join(' ');
      setFen(next);
      setLastMove({ from, to });
      const left = c.board().flat().filter((p) => p && p.color !== me && p.type !== 'k').length;
      if (left === 0) {
        if (moves.current > step.par) missed.current.add(item.key.replace(/^again:/, ''));
        succeed(moves.current <= step.par ? step.done ?? PATH_UI.perfect : { en: `Done in ${moves.current} moves. The best is ${step.par}.`, de: `Geschafft in ${moves.current} Zügen. Am besten geht es in ${step.par}.` });
      }
      return;
    }
    if (step.kind !== 'move') return;
    const i = ply.current;
    const c = new Chess(fen);
    let mv;
    try {
      mv = c.move({ from, to, promotion });
    } catch {
      return;
    }
    const want = step.line[i];
    const good = uci === want || (step.also?.[i] ?? []).includes(uci) || (step.goal === 'mate' && c.isCheckmate());
    if (!good) {
      wrongs.current += 1;
      fail(step.hint);
      // After two misses, show the way.
      if (wrongs.current >= 2) setHintArrows([sq(want)]);
      return;
    }
    playSound(mv.captured ? 'capture' : 'move');
    setFen(c.fen());
    setLastMove({ from, to });
    setHintArrows([]);
    setNote('');
    // Solved: the line is played out, or a mate ended it early.
    if (i + 1 >= step.line.length || c.isCheckmate()) return succeed(step.done ?? PATH_UI.correct);
    // The opponent answers.
    setBusy(true);
    await wait(500);
    if (!alive.current) return;
    const reply = step.line[i + 1];
    const r = c.move({ from: reply.slice(0, 2), to: reply.slice(2, 4), promotion: reply[4] });
    playSound(r.captured ? 'capture' : 'moveOpp');
    setFen(c.fen());
    setLastMove(sq(reply));
    ply.current = i + 2;
    setBusy(false);
  };

  const answer = (k: number) => {
    if (!step || step.kind !== 'quiz' || chosen !== null) return;
    setChosen(k);
    if (k === step.answer) succeed(step.why ?? PATH_UI.correct);
    else {
      fail(step.why);
      setPhase('wrong');
    }
  };

  const finish = async () => {
    if (!lesson) return;
    const right = tasks - missed.current.size;
    const passed = !isTest || right >= (lesson.test?.pass ?? 0);
    const base = await store.path();
    const { next, xp } = finishLesson(base, lesson, right, tasks, passed);
    const saved = passed && testout && found ? testOut(next, found.unitIndex) : next;
    await store.savePath(saved);
    playSound(passed ? 'end' : 'illegal');
    setResult({ right, total: tasks, passed, xp, streak: liveStreak(saved) });
  };

  const advance = () => {
    let list = items;
    // A task missed the first time comes back once at the end (not in tests).
    if (!isTest && item && !item.again && missed.current.has(item.key)) {
      list = [...items, { ...item, key: `again:${item.key}`, again: true }];
      setItems(list);
    }
    if (index + 1 >= list.length) {
      finish();
      return;
    }
    setIndex(index + 1);
  };

  if (!lesson || !found) {
    return (
      <View style={styles.center}>
        <Text>{t('Lesson not found.')}</Text>
      </View>
    );
  }

  const title = tx(lesson.title);
  const done = result ? 1 : Math.min(1, index / Math.max(1, items.length));

  if (result) {
    const need = lesson.test?.pass ?? 0;
    return (
      <View style={[styles.wrap, { paddingBottom: insets.bottom + 16 }]}>
        <Stack.Screen options={{ title: title.toUpperCase() }} />
        <View style={styles.endBox}>
          <Text style={styles.endBig}>{result.passed ? (isTest ? t('TEST PASSED') : t('LESSON COMPLETE')) : t('NOT PASSED YET')}</Text>
          <Text style={styles.endLine}>{t('{right} of {total} right the first time', { right: result.right, total: result.total })}</Text>
          {!result.passed && <Text style={styles.endLine}>{t('You need {n} to pass.', { n: need })}</Text>}
          {result.passed && (
            <View style={styles.endStats}>
              <View style={styles.stat}>
                <Text style={styles.statBig}>+{result.xp}</Text>
                <Text style={styles.statLabel}>XP</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statBig}>{result.streak}</Text>
                <Text style={styles.statLabel}>{t('DAY STREAK')}</Text>
              </View>
            </View>
          )}
        </View>
        {result.passed ? (
          <Btn title={t('Continue')} onPress={() => router.back()} />
        ) : (
          <View style={{ gap: 10 }}>
            <Btn
              title={t('Try again')}
              onPress={() => {
                missed.current.clear();
                setItems(buildItems(lesson.steps));
                setIndex(0);
                setResult(null);
              }}
            />
            <Btn kind="secondary" title={t('Back to the path')} onPress={() => router.back()} />
          </View>
        )}
      </View>
    );
  }

  if (!step) return null;
  const hasBoard = !!fen;
  const movable = (step.kind === 'move' || step.kind === 'collect') && phase !== 'right' && !busy ? sideOf(fen) : null;
  const orientation = ('orientation' in step ? step.orientation : undefined) ?? (step.kind === 'move' || step.kind === 'collect' ? sideOf(step.fen) : 'w');
  const marks: Record<string, string> = {};
  for (const m of 'marks' in step ? (step.marks ?? []) : []) marks[m] = HIGHLIGHT.selected;
  const arrows = [...(phase === 'right' ? [] : arrowsOf('arrows' in step ? step.arrows : undefined)), ...hintArrows];
  const mood: Mood = phase === 'right' ? 'happy' : note ? 'sad' : 'neutral';
  let text = tx(step.text);
  if (item.rating) text = `${text} · ${t('Puzzle, rated {r}', { r: item.rating })}`;
  // Say so when the player has the black pieces (the board is turned around).
  if (step.kind === 'move' && sideOf(step.fen) === 'b') text = `${text} ${t('(You play Black.)')}`;
  const quizRows = step.kind === 'quiz' ? step.options.length : 0;

  return (
    <View style={[styles.wrap, { paddingBottom: insets.bottom + 12 }]}>
      <Stack.Screen options={{ title: (isTest ? t('TEST') + ' · ' : '') + title.toUpperCase() }} />
      <View style={styles.bar}>
        <View style={[styles.barFill, { width: `${done * 100}%` }]} />
      </View>
      <SpeechBubble name={coach.name.toUpperCase()} text={text} who={coach.who} mood={mood} portraitSize={48} />
      {hasBoard ? (
        <BoardFrame reserved={quizRows ? quizRows * 52 + 8 : 0}>
          {(size) => (
            <View style={{ gap: 8, alignItems: 'center' }}>
              <Board
                fen={fen}
                size={quizRows ? Math.min(size, 280) : size}
                orientation={orientation}
                movable={movable}
                onMove={onMove}
                lastMove={lastMove}
                arrows={arrows}
                highlights={marks}
                hideLastMoveArrow
              />
              {step.kind === 'quiz' && <Options step={step} chosen={chosen} onPick={answer} />}
            </View>
          )}
        </BoardFrame>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 12 }}>
          {step.kind === 'quiz' && <Options step={step} chosen={chosen} onPick={answer} />}
        </ScrollView>
      )}
      {step.kind === 'collect' && phase === 'doing' && (
        <View style={styles.collectRow}>
          <Text style={styles.collectText}>{t('Moves: {n} · best: {par}', { n: moveCount, par: step.par })}</Text>
          {moveCount > 0 && <Btn small kind="secondary" title={t('Start over')} onPress={reset} />}
        </View>
      )}
      {note ? (
        <View style={[styles.note, { borderColor: phase === 'right' ? C.good : C.danger }]}>
          <Text style={[styles.noteHead, { color: phase === 'right' ? C.good : C.danger }]}>{phase === 'right' ? t('RIGHT!') : t('NOT QUITE')}</Text>
          <Text style={styles.noteText}>{note}</Text>
        </View>
      ) : null}
      {step.kind === 'learn' || phase !== 'doing' ? <Btn title={t('Continue')} onPress={advance} /> : null}
    </View>
  );
}

function Options({ step, chosen, onPick }: { step: Extract<Step, { kind: 'quiz' }>; chosen: number | null; onPick: (k: number) => void }) {
  return (
    <View style={{ gap: 8, alignSelf: 'stretch' }}>
      {step.options.map((o, k) => {
        const picked = chosen === k;
        const right = chosen !== null && k === step.answer;
        const bg = right ? C.good : picked ? C.danger : C.white;
        return (
          <PressSlab key={k} onPress={() => onPick(k)} disabled={chosen !== null && !picked && !right} style={[styles.option, { backgroundColor: bg }]} shadow={3}>
            <Text style={[styles.optionText, (right || picked) && { color: '#FFFFFF' }]}>{tx(o)}</Text>
          </PressSlab>
        );
      })}
    </View>
  );
}

const styles = themed(() =>
  StyleSheet.create({
    wrap: { flex: 1, padding: 16, gap: 12, backgroundColor: C.bg },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    bar: { height: 10, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white },
    barFill: { height: '100%', backgroundColor: C.accent },
    option: { paddingVertical: 11, paddingHorizontal: 14, backgroundColor: C.white },
    optionText: { fontSize: 15, fontWeight: '700' },
    note: { borderWidth: B.w, padding: 10, backgroundColor: C.white, gap: 2 },
    noteHead: { fontFamily: 'mono', fontWeight: '700', fontSize: 12, letterSpacing: 1.2 },
    noteText: { fontSize: 14 },
    collectRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    collectText: { fontFamily: 'mono', fontSize: 12, color: C.muted },
    endBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
    endBig: { fontSize: 30, fontWeight: '700', textAlign: 'center' },
    endLine: { fontFamily: 'mono', fontSize: 13, color: C.muted, textAlign: 'center' },
    endStats: { flexDirection: 'row', gap: 12, marginTop: 12 },
    stat: { borderWidth: B.w, borderColor: C.border, paddingVertical: 12, paddingHorizontal: 20, alignItems: 'center', backgroundColor: C.white },
    statBig: { fontSize: 28, fontWeight: '700' },
    statLabel: { fontFamily: 'mono', fontSize: 10, letterSpacing: 1.2, color: C.muted },
  }),
);
