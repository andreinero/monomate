import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chess } from 'chess.js';
import { B, BOARD_THEMES, C, themed } from '../../lib/theme';
import Svg, { Path } from 'react-native-svg';
import { EMPTY_PATH, store, useSettings, useStored, type PuzzleStats } from '../../lib/storage';
import { DEFAULT_TIME_CONTROL } from '../../lib/clock';
import { PieceIcon } from '../../components/PieceIcon';
import { SettingsButton } from '../../components/SettingsButton';
import { Pressable } from '../../components/Press';
import { PressSlab, Rise, Text, useWide } from '../../components/ui';
import { useMyRating } from '../../lib/rating';
import { LESSONS, currentLessonId, liveStreak, tx } from '../../lib/path';
import { dailyPuzzle, themeLabel, type Puzzle } from '../../lib/puzzles';
import { t } from '../../lib/i18n';

const STATS0: PuzzleStats = { rating: 1200, solved: 0, failed: 0, streak: 0, bestStreak: 0, seen: [] };

/** Where every button on the home screen goes. */
const go = {
  online: () => router.push('/online'),
  bots: () => router.push({ pathname: '/bots', params: { mode: 'bot' } }),
  coach: () => router.push({ pathname: '/bots', params: { mode: 'coach' } }),
  local: () => router.push({ pathname: '/game', params: { mode: 'local', tc: DEFAULT_TIME_CONTROL } }),
  clock: () => router.push('/chess-clock'),
  chesscom: () => router.push('/chesscom-games'),
  daily: () => router.push({ pathname: '/puzzle', params: { mode: 'daily' } }),
};

/**
 * Home: the streak, your rating, the learning path and the daily puzzle (the things to come back
 * for every day), then the ways to play — Play Online first. On a phone it fills the screen above
 * the tab bar (the two cards take the room that's left); on wide screens it's two columns: play
 * on the left, learning path and daily puzzle on the right.
 */
export default function Home() {
  const wide = useWide();
  // No title bar on the home screen (the big MonoMate title is the header): keep clear of the notch.
  const top = useSafeAreaInsets().top;
  const myRating = useMyRating();
  const [stats] = useStored(store.puzzleStats, STATS0);
  const [progress] = useStored(store.path, EMPTY_PATH);
  const streak = liveStreak(progress);

  const head = (
    <>
      <View style={styles.headRow}>
        <Text style={styles.hero} numberOfLines={1}>
          MonoMate
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={styles.streak}>
          <Svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <Path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 2-5 5-5 8 0 4 3 7 7 7z" />
          </Svg>
          <Text style={styles.streakText}>{streak === 1 ? t('1 DAY') : t('{n} DAYS', { n: streak })}</Text>
        </View>
        <SettingsButton />
        </View>
      </View>
      <PressSlab onPress={() => router.push('/profile')} style={styles.ratingBar}>
        <View style={styles.ratingLeft}>
          <Text style={styles.ratingNum}>{myRating.value ?? '—'}</Text>
          <Text style={styles.ratingLabel}>{myRating.label}</Text>
        </View>
        <Text style={styles.ratingLabel}>
          {t('PUZZLES')} {stats.rating}
        </Text>
      </PressSlab>
    </>
  );

  if (wide) {
    const modes = [
      { title: t('PLAY BOTS'), sub: t('10 opponents · 100 to 2700'), onPress: go.bots },
      { title: t('PLAY WITH COACH'), sub: t('Live tips and explanations'), onPress: go.coach },
      { title: t('PASS & PLAY'), sub: t('Two players · 10 min each'), onPress: go.local },
      { title: t('CHESS CLOCK'), sub: t('For games on a real board'), onPress: go.clock },
      { title: t('CHESS.COM REVIEW'), sub: t('Link your username · review your games'), onPress: go.chesscom },
    ];
    return (
      <ScrollView contentContainerStyle={[styles.wideWrap, { paddingTop: top + 20 }]}>
        {head}
        <View style={styles.wideCols}>
          <View style={styles.wideCol}>
            <OnlineButton />
            <View style={styles.rule} />
            {modes.map((m, i) => (
              <PressSlab key={m.title} onPress={m.onPress} style={styles.modeRow}>
                <Text style={styles.modeNum}>{String(i + 1).padStart(2, '0')}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.modeTitle}>{m.title}</Text>
                  <Text style={styles.sub}>{m.sub}</Text>
                </View>
                <Text style={styles.arrow}>→</Text>
              </PressSlab>
            ))}
          </View>
          <View style={styles.divider} />
          <View style={[styles.wideCol, { gap: 18 }]}>
            <LearnCard wide />
            <View style={{ flex: 1, minHeight: 260 }}>
              <PuzzleCard stats={stats} wide />
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { paddingTop: top + 14 }]}>
      <Rise index={0} style={{ gap: 12 }}>
        {head}
      </Rise>
      <Rise index={1} style={styles.cards}>
        <View style={{ flex: 0.85 }}>
          <LearnCard />
        </View>
        <View style={{ flex: 1.15 }}>
          <PuzzleCard stats={stats} />
        </View>
      </Rise>
      <Rise index={2}>
        <OnlineButton />
      </Rise>
      <Rise index={3} style={styles.pair}>
        <PressSlab onPress={go.bots} outerStyle={{ flex: 1 }} style={styles.tile}>
          <Text style={styles.tileTitle}>{t('PLAY BOTS')}</Text>
          <Text style={styles.sub}>{t('10 bots · 100 to 2700')}</Text>
        </PressSlab>
        <PressSlab onPress={go.coach} outerStyle={{ flex: 1 }} style={styles.tile}>
          <Text style={styles.tileTitle}>{t('PLAY WITH COACH')}</Text>
          <Text style={styles.sub}>{t('Tips as you play')}</Text>
        </PressSlab>
      </Rise>
      <Rise index={4} style={styles.trio}>
        {[
          { title: t('PASS & PLAY'), onPress: go.local },
          { title: t('CHESS CLOCK'), onPress: go.clock },
          { title: t('CHESS.COM REVIEW'), onPress: go.chesscom },
        ].map((x) => (
          <PressSlab key={x.title} onPress={x.onPress} outerStyle={{ flex: 1 }} style={styles.small} shadow={3}>
            <Text style={styles.smallText}>{x.title}</Text>
          </PressSlab>
        ))}
      </Rise>
    </ScrollView>
  );
}

/** The big filled button: online play comes first. */
function OnlineButton() {
  return (
    <Pressable onPress={go.online} style={({ pressed }) => [styles.online, pressed && { transform: [{ translateX: 4 }, { translateY: 4 }] }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.onlineTitle}>{t('PLAY ONLINE')}</Text>
        <Text style={styles.onlineSub}>{t('Real opponents · via Lichess')}</Text>
      </View>
      <Text style={[styles.arrow, { color: C.onAccent }]}>→</Text>
    </Pressable>
  );
}

/** The learning path card: the unit, the next lesson, its lessons as icons and CONTINUE. */
function LearnCard({ wide }: { wide?: boolean }) {
  const [progress] = useStored(store.path, EMPTY_PATH);
  const current = currentLessonId(progress);
  const here = LESSONS.find((x) => x.lesson.id === current);
  const openPath = () => router.push('/learn');
  if (!here) {
    return (
      <PressSlab onPress={openPath} outerStyle={{ flex: 1 }} style={styles.card}>
        <Text style={styles.cardLabel}>{t('LEARNING PATH')}</Text>
        <Text style={styles.cardTitle}>{t('You finished the whole path. Grandmaster work!')}</Text>
      </PressSlab>
    );
  }
  const { unit, unitIndex, lesson } = here;
  const n = unit.lessons.indexOf(lesson);
  const doneInUnit = unit.lessons.filter((l) => progress.done[l.id]).length;
  const open = () => router.push({ pathname: '/lesson', params: { id: lesson.id } });
  return (
    <PressSlab onPress={openPath} outerStyle={{ flex: 1 }} style={styles.card}>
      <Text style={styles.cardLabel}>{t('LEARNING PATH')}</Text>
      <Text style={styles.cardUnit} numberOfLines={2}>
        {t('UNIT {n}', { n: unitIndex + 1 })} · {tx(unit.title).toUpperCase()}
      </Text>
      <Text style={[styles.cardTitle, wide && { fontSize: 24, lineHeight: 28 }]} numberOfLines={2}>
        {tx(lesson.title)}
      </Text>
      <Text style={styles.cardLabel}>{t('LESSON {n} OF {m}', { n: n + 1, m: unit.lessons.length })}</Text>
      <View style={[styles.nodes, wide && { flexWrap: 'nowrap', width: 300 }]}>
        {unit.lessons.map((l) => {
          const done = !!progress.done[l.id];
          const now = l.id === lesson.id;
          return (
            <View key={l.id} style={[styles.node, done && { backgroundColor: C.accent, borderColor: C.accent }, now && { borderWidth: B.w + 1 }, !done && !now && { borderStyle: 'dashed', borderColor: C.muted }]}>
              <Text style={[styles.nodeGlyph, done && { color: C.onAccent }, !done && !now && { color: C.muted }]}>{l.icon + '︎'}</Text>
            </View>
          );
        })}
      </View>
      <View style={styles.bar}>
        <View style={[styles.barFill, { width: `${(doneInUnit / unit.lessons.length) * 100}%` }]} />
      </View>
      <Pressable onPress={open} style={({ pressed }) => [styles.cardBtn, { backgroundColor: C.accent, borderColor: C.accent }, pressed && { opacity: 0.8 }]}>
        <Text style={[styles.cardBtnText, { color: C.onAccent }]}>{t('Continue').toUpperCase()} →</Text>
      </Pressable>
    </PressSlab>
  );
}

/** Today's Lichess puzzle on a small board; SOLVE opens it. */
function PuzzleCard({ stats, wide }: { stats: PuzzleStats; wide?: boolean }) {
  const [daily, setDaily] = useState<Puzzle | null | undefined>(undefined);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useEffect(() => {
    let on = true;
    dailyPuzzle().then((p) => on && setDaily(p));
    return () => {
      on = false;
    };
  }, []);
  const solved = !!daily && stats.seen.includes(daily.id);
  const toMove = daily ? new Chess(daily.fen).turn() : 'w';
  // On a phone the label sits right under the board, inside the same space.
  // On a phone the text and the SOLVE button sit right under the board, all centred in the card.
  const size = Math.floor(Math.max(0, Math.min(box.w, box.h - (wide ? 0 : 60))) / 8) * 8;
  // "Mate in 2 · White": the puzzle's main theme and who moves.
  const mate = daily?.themes.find((x) => /^mateIn\d$/.test(x));
  const theme = mate ?? daily?.themes.map(themeLabel).find((x) => x);
  const side = toMove === 'w' ? t('White') : t('Black');
  const line = (
    <View style={{ gap: 3, alignItems: wide ? 'flex-start' : 'center' }}>
      <Text style={[styles.puzzleLine, wide && { fontSize: 22, textAlign: 'left' }]} numberOfLines={1}>
        {theme ? `${mate ? themeLabel(mate) : theme} · ${side}` : toMove === 'w' ? t('White to move') : t('Black to move')}
      </Text>
      {daily && <Text style={styles.cardLabel}>{t('RATED {r}', { r: daily.rating })}</Text>}
    </View>
  );
  return (
    <PressSlab onPress={go.daily} outerStyle={{ flex: 1 }} style={[styles.card, !wide && { paddingHorizontal: 8 }, wide && { flexDirection: 'row', gap: 20 }]}>
      {!wide && <Text style={styles.cardLabel}>{t('DAILY PUZZLE')}</Text>}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {daily && size > 0 ? (
          <MiniBoard fen={daily.fen} size={size} flip={toMove === 'b'} />
        ) : (
          <Text style={styles.cardLabel}>{daily === null ? t('Needs internet') : '…'}</Text>
        )}
        {!wide && line}
      </View>
      {!wide && (
        <View style={styles.cardBtn}>
          <Text style={styles.cardBtnText}>{solved ? t('SOLVED ✓') : t('SOLVE →')}</Text>
        </View>
      )}
      {wide && (
        <View style={{ flex: 1, gap: 8 }}>
          <Text style={styles.cardLabel}>{t('DAILY PUZZLE')}</Text>
          {line}
          <View style={[styles.cardBtn, { marginTop: 'auto' }]}>
            <Text style={styles.cardBtnText}>{solved ? t('SOLVED ✓') : t('SOLVE →')}</Text>
          </View>
        </View>
      )}
    </PressSlab>
  );
}

/** A small, plain board for the home card: squares and pieces only (no coordinates, no arrows). */
function MiniBoard({ fen, size, flip }: { fen: string; size: number; flip: boolean }) {
  const settings = useSettings();
  const th = BOARD_THEMES[settings.boardTheme] ?? BOARD_THEMES.mono;
  const rows = new Chess(fen).board();
  const sq = (size - 2 * B.w) / 8;
  return (
    <View style={{ width: size, height: size, borderWidth: B.w, borderColor: C.border }}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => (
        <View key={r} style={{ flexDirection: 'row' }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((f) => {
            const p = rows[flip ? 7 - r : r][flip ? 7 - f : f];
            return (
              <View key={f} style={{ width: sq, height: sq, backgroundColor: (r + f) % 2 ? th.dark : th.light, alignItems: 'center', justifyContent: 'center' }}>
                {p && <PieceIcon code={p.color + p.type} size={sq * 0.92} />}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = themed(() =>
  StyleSheet.create({
    wrap: { flexGrow: 1, padding: 16, paddingBottom: 18, gap: 14 },
    headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    hero: { fontSize: 32, lineHeight: 36, fontWeight: '700', letterSpacing: -0.8, flexShrink: 1 },
    streak: { height: 36, flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: B.w, borderColor: C.border, paddingHorizontal: 10 },
    streakText: { fontFamily: 'mono', fontWeight: '700', fontSize: 12, letterSpacing: 1 },
    ratingBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, paddingHorizontal: 14 },
    ratingLeft: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
    ratingNum: { fontFamily: 'mono', fontWeight: '700', fontSize: 26 },
    ratingLabel: { fontFamily: 'mono', fontSize: 10, letterSpacing: 1.2, color: C.muted },
    cards: { flexGrow: 1, minHeight: 250, flexDirection: 'row', gap: 12 },
    card: { flex: 1, padding: 12, gap: 6, backgroundColor: C.white },
    cardLabel: { fontFamily: 'mono', fontSize: 10, letterSpacing: 1.2, color: C.muted },
    cardUnit: { fontFamily: 'mono', fontSize: 10, letterSpacing: 0.6 },
    cardTitle: { fontSize: 18, lineHeight: 21, fontWeight: '700' },
    nodes: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
    node: { flexBasis: '28%', flexGrow: 1, height: 46, borderWidth: B.w, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
    nodeGlyph: { fontSize: 21, lineHeight: 25 },
    bar: { height: 10, borderWidth: B.w, borderColor: C.border, marginTop: 4, flexDirection: 'row' },
    barFill: { backgroundColor: C.accent },
    cardBtn: { marginTop: 'auto', borderWidth: B.w, borderColor: C.border, paddingVertical: 8, alignItems: 'center' },
    cardBtnText: { fontFamily: 'mono', fontWeight: '700', fontSize: 12, letterSpacing: 1.2 },
    puzzleLine: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
    online: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.accent, borderWidth: B.w, borderColor: C.accent, paddingVertical: 16, paddingHorizontal: 16, marginRight: B.shadow, marginBottom: B.shadow },
    onlineTitle: { fontSize: 21, fontWeight: '700', color: C.onAccent },
    onlineSub: { fontFamily: 'mono', fontSize: 11, color: C.onAccent, opacity: 0.75, marginTop: 3 },
    arrow: { fontSize: 24, fontWeight: '700' },
    pair: { flexDirection: 'row', gap: 12 },
    tile: { height: 92, padding: 12, justifyContent: 'space-between', backgroundColor: C.white },
    tileTitle: { fontSize: 17, lineHeight: 20, fontWeight: '700' },
    sub: { fontFamily: 'mono', fontSize: 10, color: C.muted, marginTop: 3 },
    trio: { flexDirection: 'row', gap: 10 },
    small: { height: 60, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, backgroundColor: C.white },
    smallText: { fontFamily: 'mono', fontWeight: '700', fontSize: 10, letterSpacing: 0.8, textAlign: 'center' },
    // Wide screens
    wideWrap: { flexGrow: 1, padding: 24, gap: 18, width: '100%', maxWidth: 1160, alignSelf: 'center' },
    wideCols: { flexGrow: 1, flexDirection: 'row', gap: 28 },
    wideCol: { flex: 1, gap: 12 },
    rule: { height: B.w, backgroundColor: C.border, marginVertical: 4 },
    divider: { width: B.w, backgroundColor: C.border },
    modeRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingHorizontal: 14 },
    modeNum: { fontFamily: 'mono', fontWeight: '700', fontSize: 13, color: C.muted, borderRightWidth: B.w, borderColor: C.border, paddingRight: 12 },
    modeTitle: { fontSize: 17, fontWeight: '700' },
  }),
);
