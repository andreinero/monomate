import { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Pressable } from '../components/Press';
import { Label, Rise, Text } from '../components/ui';
import { Portrait } from '../components/Portrait';
import { Sheet } from '../components/Sheet';
import { COACHES } from '../engine/coaches';
import { hush, playVoice } from '../lib/voice';
import { syncAppIcon } from '../lib/appIcon';
import { store, useSettings, type Settings } from '../lib/storage';
import { APP_THEMES, B, BOARD_THEMES, C, appTheme, setAppTheme, themed, type AppTheme } from '../lib/theme';
import { LANGUAGES, lang, setLanguage, t, type Lang } from '../lib/i18n';

/** What each "?" next to a setting explains. */
const INFO: Record<string, { title: string; text: string }> = {
  coachDetails: {
    title: 'Accurate info from coach',
    text: 'When you play an inaccuracy, mistake or blunder, a WHY? button appears next to the coach. Tap it to see exactly what went wrong, why it is bad (for example a piece left without a defender, a fork, or a missed checkmate), which move was better and what it does, and a tip for next time. It works in coach games and in Game Review — there it also explains your opponent’s mistakes from your side. Turn it off if you prefer to work things out yourself.',
  },
  roastMode: {
    title: 'Roast mode',
    text: 'Explicit content. Your coach trash-talks your chess with swearing and brutal (but funny) roasts: after your mistakes and blunders, when you lose, in sarcastic praise for your good moves, and in Game Review verdicts. It roasts your moves, never who you are. Off by default — switch it on if you can take it.',
  },
  botChat: {
    title: 'Bot chat',
    text: 'Bots greet you, comment on the game and say something when it ends, in text and with their voice. Turn it off for quiet games against bots. Your coach keeps talking in coach games.',
  },
  memes: {
    title: 'Meme moments',
    text: 'Blunder in a coach game and, every now and then, the coach loses it: it swears at you and fires lasers from its eyes. Miss a checkmate in one (in a coach game or in game review), or now and then after a blunder in a coach game, and the lights go out for a little horror moment. Never in games against bots. Turn it off for normal, family-friendly games.',
  },
  focusMode: {
    title: 'Focus mode',
    text: 'Play the board, not the player. In online games your opponent is shown only as "Opponent": no name, no picture, no rating, flag or flair. Everything is revealed when the game ends, so you can still see who you played. You can also switch it on and off in the Play Online lobby.',
  },
};

/**
 * Every setting in one place (opened with the gear on the home screen and in the Me tab):
 * look, language and sound, the coach, the board, bots, online play, and resetting the app.
 */
export default function SettingsScreen() {
  const settings = useSettings();
  const [info, setInfo] = useState<string | null>(null);
  const set = (patch: Partial<Settings>) => store.saveSettings({ ...settings, ...patch });
  // A coach's pitch (from picking one here) stops when you leave.
  useFocusEffect(useCallback(() => () => hush(), []));

  const switchTheme = (theme: AppTheme) => {
    if (theme === appTheme()) return;
    // Each theme comes with its board (you can still pick another board afterwards).
    set({ boardTheme: APP_THEMES[theme].board });
    setAppTheme(theme);
    syncAppIcon(theme);
    // The redraw starts the app's screens afresh: come back here.
    setTimeout(() => router.navigate('/settings'), 0);
  };
  const switchLanguage = (l: Lang) => {
    if (l === lang()) return;
    setLanguage(l);
    setTimeout(() => router.navigate('/settings'), 0);
  };
  const shown = info ? INFO[info] : null;

  return (
    <>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 8, paddingBottom: 40 }}>
        <Rise index={0} style={{ gap: 8 }}>
          <Label>{t('Theme')}</Label>
          <View style={styles.themeRow}>
            {(Object.keys(APP_THEMES) as AppTheme[]).map((k) => {
              const on = appTheme() === k;
              const th = APP_THEMES[k];
              const board = BOARD_THEMES[th.board];
              // Page colour and button colour on top, the board it comes with below.
              const cells = [th.colors.white, th.colors.accent, board.light, board.dark];
              return (
                <Pressable key={k} onPress={() => switchTheme(k)} style={[styles.theme, on && { backgroundColor: C.accent }]}>
                  <View style={styles.swatch}>
                    {cells.map((c, i) => (
                      <View key={i} style={[styles.sw, { backgroundColor: c }]} />
                    ))}
                  </View>
                  <Text style={[styles.themeName, on && { color: C.white }]}>{t(th.name).toUpperCase()}</Text>
                </Pressable>
              );
            })}
          </View>
          <Label>{t('Board')}</Label>
          <View style={styles.themeRow}>
            {(Object.keys(BOARD_THEMES) as Settings['boardTheme'][]).map((k) => {
              const on = settings.boardTheme === k;
              return (
                <Pressable key={k} onPress={() => set({ boardTheme: k })} style={[styles.theme, on && { backgroundColor: C.accent }]}>
                  <View style={styles.swatch}>
                    {[0, 1, 2, 3].map((i) => (
                      <View key={i} style={[styles.sw, { backgroundColor: i === 0 || i === 3 ? BOARD_THEMES[k].light : BOARD_THEMES[k].dark }]} />
                    ))}
                  </View>
                  <Text style={[styles.themeName, on && { color: C.white }]}>{t(BOARD_THEMES[k].name).toUpperCase()}</Text>
                </Pressable>
              );
            })}
          </View>
        </Rise>

        <Rise index={1}>
          <Label style={styles.section}>{t('Language and sound')}</Label>
          <LanguagePicker onChange={switchLanguage} />
          <Toggle label={t('Sound')} value={settings.sound} onChange={(v) => set({ sound: v })} />
          <Toggle label={t('Character voices')} value={settings.voice} onChange={(v) => set({ voice: v })} />
          <Toggle label={t('Vibration')} value={settings.haptics} onChange={(v) => set({ haptics: v })} />
        </Rise>

        <Rise index={2} style={{ gap: 8 }}>
          <Label style={styles.section}>{t('Your coach')}</Label>
          <View style={styles.coachRow}>
            {COACHES.map((c) => {
              const on = settings.coachId === c.id;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => {
                    set({ coachId: c.id });
                    if (settings.voice) playVoice(`${c.id}-pitch-0`, { interrupt: true });
                  }}
                  style={[styles.coachTile, on && { backgroundColor: C.accent }]}
                >
                  <Portrait who={c.who} size={54} mood={on ? 'happy' : 'neutral'} />
                  <Text style={[styles.coachName, { color: on ? C.white : C.ink }]}>{c.name.replace('Coach ', '').toUpperCase()}</Text>
                </Pressable>
              );
            })}
          </View>
          <View>
            <Toggle label={t('Accurate info from coach')} value={settings.coachDetails !== false} onChange={(v) => set({ coachDetails: v })} onInfo={() => setInfo('coachDetails')} />
            <Toggle label={t('Roast mode (swearing)')} value={!!settings.roastMode} onChange={(v) => set({ roastMode: v })} onInfo={() => setInfo('roastMode')} />
            <Toggle label={t('Meme moments')} value={settings.memes !== false} onChange={(v) => set({ memes: v })} onInfo={() => setInfo('memes')} />
          </View>
        </Rise>

        <Rise index={3}>
          <Label style={styles.section}>{t('Board and games')}</Label>
          <Toggle label={t('Show legal moves')} value={settings.showLegalMoves} onChange={(v) => set({ showLegalMoves: v })} />
          <Toggle label={t('Animate moves')} value={settings.animateMoves} onChange={(v) => set({ animateMoves: v })} />
          <Toggle label={t('Last move arrow (review)')} value={settings.lastMoveArrow !== false} onChange={(v) => set({ lastMoveArrow: v })} />
        </Rise>

        <Rise index={4}>
          <Label style={styles.section}>{t('Bots and online')}</Label>
          <Toggle label={t('Bot pictures')} value={settings.botPictures !== false} onChange={(v) => set({ botPictures: v })} />
          <Toggle label={t('Bot chat')} value={settings.botChat !== false} onChange={(v) => set({ botChat: v })} onInfo={() => setInfo('botChat')} />
          <Toggle label={t('Focus mode (online)')} value={!!settings.focusMode} onChange={(v) => set({ focusMode: v })} onInfo={() => setInfo('focusMode')} />
        </Rise>

        <Pressable
          onPress={() =>
            Alert.alert(t('Reset all data?'), t('This deletes your games, puzzle rating and settings.'), [
              { text: t('Cancel'), style: 'cancel' },
              { text: t('Reset'), style: 'destructive', onPress: () => store.resetAll() },
            ])
          }
          style={styles.reset}
        >
          <Text style={styles.resetText}>{t('RESET ALL DATA')}</Text>
        </Pressable>

        <Text style={styles.credits}>
          {t('MONOMATE — FREE & OPEN SOURCE')}
          {'\n'}
          {t('Engine: Stockfish.js (GPLv3) · Pieces: cburnett by Colin M.L. Burnett (GPLv2+/BSD/GFDL)')}
          {'\n'}
          {t('Puzzles & opening names: Lichess open data (CC0) · Online play: lichess.org · chess.js (BSD-2)')}
          {'\n'}
          {t('Fonts: Space Grotesk & Space Mono (SIL OFL) · Sounds: Kenney Impact Sounds (CC0)')}
          {'\n'}
          {t('Portraits: Notionists by Zoish (CC0) · Voices: Qwen3-TTS (Apache-2.0)')}
          {'\n'}
          {t('Horror music: "The Dread" by Kevin MacLeod (incompetech.com), CC BY 4.0')}
        </Text>
      </ScrollView>
      <Sheet visible={!!shown} title={shown ? t(shown.title) : ''} message={shown ? t(shown.text) : ''} options={[]} cancelLabel={t('Got it')} onClose={() => setInfo(null)} />
    </>
  );
}

/** Square ON/OFF switch, with an optional "?" that explains the setting. */
function Toggle({ label, value, onChange, onInfo }: { label: string; value: boolean; onChange: (v: boolean) => void; onInfo?: () => void }) {
  return (
    <Pressable onPress={() => onChange(!value)} style={styles.toggleRow}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
        <Text style={styles.toggleLabel}>{label.toUpperCase()}</Text>
        {onInfo && (
          <Pressable onPress={onInfo} hitSlop={10} style={({ pressed }) => [styles.info, pressed && { backgroundColor: C.accent }]}>
            {({ pressed }) => <Text style={[styles.infoText, pressed && { color: C.white }]}>?</Text>}
          </Pressable>
        )}
      </View>
      <View style={styles.toggle}>
        <View style={[styles.toggleHalf, !value && { backgroundColor: C.accent }]}>
          <Text style={[styles.toggleText, !value && { color: C.white }]}>{t('OFF')}</Text>
        </View>
        <View style={[styles.toggleHalf, value && { backgroundColor: C.accent }]}>
          <Text style={[styles.toggleText, value && { color: C.white }]}>{t('ON')}</Text>
        </View>
      </View>
    </Pressable>
  );
}

/** Language row, styled like a Toggle: each language is named in its own language. */
function LanguagePicker({ onChange }: { onChange: (l: Lang) => void }) {
  return (
    <View style={styles.toggleRow}>
      <Text style={[styles.toggleLabel, { flex: 1 }]}>{t('Language').toUpperCase()}</Text>
      <View style={styles.toggle}>
        {LANGUAGES.map((l) => {
          const on = lang() === l.id;
          return (
            <Pressable
              key={l.id}
              onPress={() => onChange(l.id)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={[styles.toggleHalf, on && { backgroundColor: C.accent }]}
            >
              <Text style={[styles.toggleText, on && { color: C.white }]}>{l.name.toUpperCase()}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = themed(() =>
  StyleSheet.create({
    section: { marginTop: 18 },
    themeRow: { flexDirection: 'row', gap: 8 },
    theme: { flex: 1, alignItems: 'center', padding: 6, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white },
    swatch: { width: 36, height: 36, flexDirection: 'row', flexWrap: 'wrap', borderWidth: B.w, borderColor: C.border },
    sw: { width: 16, height: 16 },
    themeName: { fontFamily: 'mono', fontSize: 9, letterSpacing: 1, marginTop: 5 },
    coachRow: { flexDirection: 'row', gap: 8 },
    coachTile: { flex: 1, alignItems: 'center', paddingVertical: 8, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white },
    coachName: { fontFamily: 'mono', fontSize: 10, letterSpacing: 0.6, marginTop: 5 },
    toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: B.w, borderColor: C.border, paddingVertical: 10 },
    info: { width: 20, height: 20, borderWidth: B.w, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
    infoText: { fontFamily: 'mono', fontWeight: '700', fontSize: 11, lineHeight: 13 },
    toggleLabel: { fontWeight: '700', fontSize: 15, letterSpacing: 0.5 },
    toggle: { flexDirection: 'row', borderWidth: B.w, borderColor: C.border },
    toggleHalf: { paddingHorizontal: 10, paddingVertical: 4 },
    toggleText: { fontFamily: 'mono', fontWeight: '700', fontSize: 11 },
    reset: { borderWidth: B.w, borderColor: C.danger, padding: 12, alignItems: 'center', marginTop: 24 },
    resetText: { color: C.danger, fontFamily: 'mono', fontWeight: '700', letterSpacing: 1.5, fontSize: 12 },
    credits: { fontFamily: 'mono', color: C.muted, fontSize: 9, textAlign: 'center', lineHeight: 14, marginTop: 8 },
  }),
);
