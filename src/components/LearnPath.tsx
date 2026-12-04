import { useRef } from 'react';
import { Alert, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { router } from 'expo-router';
import { Pressable } from './Press';
import { Btn, PressSlab, Rise, Text } from './ui';
import { LESSONS, UNITS, currentLessonId, isOpen, liveStreak, pathCounts, tx } from '../lib/path';
import { EMPTY_PATH, store, useStored } from '../lib/storage';
import { B, C, themed } from '../lib/theme';
import { t } from '../lib/i18n';

/** How far each node sits from the middle, so the path winds left and right. */
const WIND = [0, 56, 84, 56, 0, -56, -84, -56];
const NODE = 66;

/**
 * The learning path (Learn tab): units from beginner to grandmaster, each a winding line of
 * lesson nodes ending in a test. Done lessons are filled in, the next one says START, later ones
 * are locked. A locked unit can be reached early by passing the test of the unit before it.
 */
export function LearnPath({ header }: { header?: React.ReactNode }) {
  const [progress] = useStored(store.path, EMPTY_PATH);
  const scroll = useRef<ScrollViewInstance>(null);
  const scrolled = useRef(false);
  const current = currentLessonId(progress);
  const counts = pathCounts(progress);
  const streak = liveStreak(progress);
  const next = LESSONS.find((x) => x.lesson.id === current);

  const open = (id: string) => router.push({ pathname: '/lesson', params: { id } });
  const testOutTo = (unitIndex: number) => {
    const prev = UNITS[unitIndex - 1];
    const test = prev?.lessons.find((l) => l.test);
    if (!test) return;
    const go = () => router.push({ pathname: '/lesson', params: { id: test.id, testout: '1' } });
    Alert.alert(t('Jump ahead?'), t('Pass the test of unit {n} and everything up to unit {m} counts as done.', { n: unitIndex, m: unitIndex + 1 }), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Take the test'), onPress: go },
    ]);
  };

  return (
    <ScrollView ref={scroll} contentContainerStyle={{ padding: 16, paddingBottom: 48, gap: 14 }}>
      {header}
      <Rise index={0}>
        <View style={styles.stats}>
          <Stat big={String(streak)} label={t('DAY STREAK')} />
          <Stat big={String(progress.xp)} label="XP" />
          <Stat big={`${counts.done}/${counts.total}`} label={t('LESSONS')} />
        </View>
      </Rise>
      {next ? (
        <Rise index={1}>
          <Btn title={`${progress.xp > 0 ? t('Continue') : t('Begin')}: ${tx(next.lesson.title)}`} onPress={() => open(next.lesson.id)} />
        </Rise>
      ) : (
        <Text style={styles.allDone}>{t('You finished the whole path. Grandmaster work!')}</Text>
      )}
      {UNITS.map((unit, ui) => {
        const unitStarted = unit.lessons.some((l) => isOpen(progress, l.id));
        return (
          <View key={unit.id} style={{ gap: 16 }}>
            <View style={[styles.unit, !unitStarted && { backgroundColor: C.paper }]}>
              <Text style={[styles.unitTag, unitStarted && { color: C.onAccent }]}>
                {t('UNIT {n}', { n: ui + 1 })} · {unit.rating}
              </Text>
              <Text style={[styles.unitTitle, unitStarted && { color: C.onAccent }]}>{tx(unit.title)}</Text>
              <Text style={[styles.unitAbout, unitStarted && { color: C.onAccent }]}>{tx(unit.about)}</Text>
              {!unitStarted && ui > 0 && (
                <Pressable onPress={() => testOutTo(ui)} style={({ pressed }) => [styles.jump, pressed && { backgroundColor: C.accent }]}>
                  <Text style={styles.jumpText}>{t('JUMP HERE')}</Text>
                </Pressable>
              )}
            </View>
            {unit.lessons.map((lesson, li) => {
              const done = !!progress.done[lesson.id];
              const here = lesson.id === current;
              const locked = !done && !here;
              const dx = WIND[li % WIND.length];
              return (
                <View
                  key={lesson.id}
                  style={{ alignItems: 'center', transform: [{ translateX: dx }] }}
                  onLayout={(e) => {
                    // Start the screen at the next lesson.
                    if (here && !scrolled.current) {
                      scrolled.current = true;
                      const y = e.nativeEvent.layout.y;
                      setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, y - 220), animated: false }), 0);
                    }
                  }}
                >
                  {here && (
                    <View style={styles.startTag}>
                      <Text style={styles.startText}>{lesson.test ? t('TEST') : t('START')}</Text>
                    </View>
                  )}
                  <PressSlab
                    onPress={() => (locked ? Alert.alert(t('Locked'), t('Finish the lessons before this one to open it.')) : open(lesson.id))}
                    shadow={locked ? 0 : 4}
                    style={[
                      styles.node,
                      here && styles.nodeHere,
                      done && { backgroundColor: C.accent },
                      locked && { borderStyle: 'dashed', borderColor: C.faint, backgroundColor: C.bg },
                    ]}
                  >
                    <Text style={[styles.glyph, done && { color: C.onAccent }, locked && { color: C.faint }]}>{lesson.icon + '︎'}</Text>
                  </PressSlab>
                  <Text style={[styles.nodeTitle, locked && { color: C.muted }]} numberOfLines={2}>
                    {done ? '✓ ' : ''}
                    {tx(lesson.title)}
                  </Text>
                </View>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statBig}>{big}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = themed(() =>
  StyleSheet.create({
    stats: { flexDirection: 'row', gap: 8 },
    stat: { flex: 1, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white, paddingVertical: 10, alignItems: 'center' },
    statBig: { fontSize: 22, fontWeight: '700' },
    statLabel: { fontFamily: 'mono', fontSize: 9, letterSpacing: 1.2, color: C.muted, marginTop: 2 },
    allDone: { fontWeight: '700', fontSize: 16, textAlign: 'center' },
    unit: { borderWidth: B.w, borderColor: C.border, backgroundColor: C.accent, padding: 14, gap: 4, marginTop: 8 },
    unitTag: { fontFamily: 'mono', fontSize: 10, letterSpacing: 1.2, color: C.muted },
    unitTitle: { fontSize: 22, fontWeight: '700' },
    unitAbout: { fontSize: 13 },
    jump: { alignSelf: 'flex-start', marginTop: 8, borderWidth: B.w, borderColor: C.border, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: C.white },
    jumpText: { fontFamily: 'mono', fontWeight: '700', fontSize: 11, letterSpacing: 1.2 },
    node: { width: NODE, height: NODE, alignItems: 'center', justifyContent: 'center', backgroundColor: C.white },
    nodeHere: { width: NODE + 14, height: NODE + 14, borderWidth: B.w * 2 },
    glyph: { fontSize: 34, lineHeight: 40 },
    nodeTitle: { fontFamily: 'mono', fontSize: 10, letterSpacing: 0.6, textAlign: 'center', maxWidth: 140, marginTop: 4 },
    startTag: { backgroundColor: C.accent, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 6 },
    startText: { fontFamily: 'mono', fontWeight: '700', fontSize: 11, letterSpacing: 1.5, color: C.onAccent },
  }),
);
