import { ScrollView, StyleSheet, View } from 'react-native';
import { Pressable } from '../../components/Press';
import { router } from 'expo-router';
import { BOTS, getBot } from '../../engine/bots';
import { store, useStored, useSettings } from '../../lib/storage';
import { B, C, F, themed } from '../../lib/theme';
import { Label, PressSlab, Rise, Slab, Text } from '../../components/ui';
import { Portrait, isWho } from '../../components/Portrait';
import { ProfilePicture } from '../../components/UserAvatar';
import { ChesscomCard } from '../../components/ChesscomCard';
import { deletePhoto, pickPhoto } from '../../lib/photo';
import { Sheet } from '../../components/Sheet';
import { useMyRating } from '../../lib/rating';
import { useState } from 'react';
import { signed } from '../../lib/elo';
import { loginWithLichess, logoutOfLichess, useLichess } from '../../lib/lichess/session';
import { t } from '../../lib/i18n';

export default function Profile() {
  const [games] = useStored(store.games, []);
  const [profile] = useStored(store.profile, { name: 'You', botWins: {} });
  const [puzzles] = useStored(store.puzzleStats, { rating: 1200, solved: 0, failed: 0, streak: 0, bestStreak: 0, seen: [] });
  const settings = useSettings();
  const lichess = useLichess();
  const [pictureSheet, setPictureSheet] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const myRating = useMyRating();

  const vsBots = games.filter((g) => g.mode === 'bot' || g.mode === 'coach');
  const won = vsBots.filter((g) => (g.result === '1-0' && g.playerColor === 'w') || (g.result === '0-1' && g.playerColor === 'b')).length;
  const drawn = vsBots.filter((g) => g.result === '1/2-1/2').length;
  const lost = Math.max(0, vsBots.filter((g) => g.result !== '*').length - won - drawn);
  const reviewed = games.filter((g) => g.accuracy);
  const avgAcc = reviewed.length ? reviewed.reduce((s, g) => s + g.accuracy![g.playerColor], 0) / reviewed.length : null;

  /** Use a photo (library or camera) as the profile picture; the old one is deleted. */
  const setPhotoFrom = async (source: 'library' | 'camera') => {
    try {
      const name = await pickPhoto(source);
      if (!name) return;
      const p = await store.profile();
      deletePhoto(p.photo);
      await store.saveProfile({ ...p, photo: name });
    } catch (e) {
      setPhotoError(e instanceof Error ? e.message : String(e));
    }
  };
  const removePicture = async () => {
    const p = await store.profile();
    deletePhoto(p.photo);
    await store.saveProfile({ ...p, photo: undefined, avatar: undefined });
  };
  const changePicture = () => setPictureSheet(true);
  const hasPicture = !!(profile.photo || profile.avatar);

  return (
    <>
    <ScrollView contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 32 }}>
      <Rise index={0}>
        {/* One profile card: your picture, and your Lichess account when you're logged in. */}
        <Slab style={{ padding: 14, gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ProfilePicture me={profile} size={64} letter={(lichess.account?.username ?? profile.chesscom?.username ?? t('YOU')).charAt(0).toUpperCase()} />
            <Pressable style={{ flex: 1, marginLeft: 12 }} disabled={!lichess.account} onPress={() => router.push('/online')}>
              <Text style={styles.lichessName} numberOfLines={1}>
                {lichess.account ? lichess.account.username : (profile.chesscom?.username ?? t('YOU'))}
              </Text>
              <Text style={styles.statLabel}>
                {lichess.account
                  ? `LICHESS · RAPID ${lichess.account.perfs?.rapid?.rating ?? '—'} · BLITZ ${lichess.account.perfs?.blitz?.rating ?? '—'}`
                  : t('MONOMATE PLAYER')}
              </Text>
            </Pressable>
            <Pressable onPress={changePicture} style={styles.change}>
              <Text style={styles.changeText}>{hasPicture ? t('CHANGE') : t('ADD PICTURE')}</Text>
            </Pressable>
          </View>
          <View style={styles.cardRule} />
          {lichess.status === 'loggedIn' && lichess.account ? (
            <View style={styles.cardRow}>
              <Pressable onPress={() => router.push('/online')} hitSlop={6} style={{ flex: 1 }}>
                <Text style={styles.cardLink}>{t('PLAY ONLINE →')}</Text>
              </Pressable>
              <Pressable onPress={() => logoutOfLichess()} hitSlop={6}>
                <Text style={[styles.cardLink, { color: C.muted }]}>{t('LOG OUT OF LICHESS')}</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.cardRow}>
              <Text style={[styles.statLabel, { flex: 1 }]}>{t('PLAY REAL PEOPLE WITH A FREE LICHESS ACCOUNT')}</Text>
              <Pressable onPress={() => loginWithLichess()} style={styles.change}>
                <Text style={styles.changeText}>{t('LOG IN')}</Text>
              </Pressable>
            </View>
          )}
        </Slab>
      </Rise>

      <Rise index={0}>
        <ChesscomCard linked={profile.chesscom} />
      </Rise>

      <Rise index={0} style={{ gap: 8 }}>
        <Label>{t('Rating')}</Label>
        <Slab style={styles.ratingCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.ratingBig}>{myRating.value ?? '—'}</Text>
            <Text style={styles.statLabel}>
              {myRating.lichess
                ? t('YOUR LICHESS RAPID RATING · ONLINE GAMES CHANGE IT')
                : profile.rating === undefined
                  ? t('NOT SET')
                  : profile.ratedGames === 1
                    ? t('1 RATED GAME')
                    : t('{n} RATED GAMES', { n: profile.ratedGames ?? 0 })}
            </Text>
          </View>
          {/* The starting rating is chosen once; after that only rated games move it. */}
          {profile.rating === undefined && !myRating.lichess && (
            <Pressable onPress={() => router.push('/rating-setup')} style={styles.change}>
              <Text style={styles.changeText}>{t('SET')}</Text>
            </Pressable>
          )}
        </Slab>
        {!myRating.lichess && <RatingChart points={(profile.ratingHistory ?? []).map((h) => h.rating)} />}
      </Rise>

      <Rise index={0}>
        <Label>{t('Record vs bots')}</Label>
        <Slab style={styles.statRow} outerStyle={{ marginTop: 8 }}>
          <Stat label={t('GAMES')} value={String(games.length)} first />
          <Stat label={t('WON')} value={String(won)} />
          <Stat label={t('DRAWN')} value={String(drawn)} />
          <Stat label={t('LOST')} value={String(lost)} />
        </Slab>
        <Slab style={styles.statRow} outerStyle={{ marginTop: 8 }}>
          <Stat label={t('PUZZLE ELO')} value={String(puzzles.rating)} first />
          <Stat label={t('SOLVED')} value={String(puzzles.solved)} />
          <Stat label={t('AVG ACC')} value={avgAcc ? `${avgAcc.toFixed(0)}%` : '—'} />
        </Slab>
      </Rise>

      <Rise index={1} style={{ marginTop: 8, gap: 8 }}>
        <Label>{t('Bots defeated')}</Label>
        <View style={styles.botRow}>
          {BOTS.map((b) => {
            const beaten = (profile.botWins[b.id] ?? 0) > 0;
            return (
              <View key={b.id} style={[styles.botBadge, beaten ? { backgroundColor: C.accent } : { borderStyle: 'dashed' }]}>
                {settings.botPictures !== false && isWho(b.id) ? <Portrait who={b.id} size={44} mood={beaten ? 'sad' : 'neutral'} dim={!beaten} /> : null}
                <Text style={[styles.botName, { color: beaten ? C.white : C.muted, marginTop: 4 }]}>{b.name.toUpperCase()}</Text>
              </View>
            );
          })}
        </View>
      </Rise>


      <Rise index={2} style={{ marginTop: 8, gap: 8 }}>
        <Label>{t('Game history')}</Label>
        {games.length === 0 && <Text style={styles.muted}>{t('Finished games appear here. Tap one to review it.')}</Text>}
        {games.slice(0, 30).map((g) => {
          const b = g.mode === 'local' || g.mode === 'online' || g.mode === 'import' ? null : getBot(g.botId);
          return (
            <PressSlab key={g.id} onPress={() => router.push({ pathname: '/review', params: { id: g.id } })} style={styles.game}>
              <Text style={styles.result}>{g.result === '1/2-1/2' ? '½' : g.result === '*' ? '·' : g.result}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.gameTitle}>{g.mode === 'online' ? t('VS {name} · ONLINE', { name: `${(g.opponent?.name ?? t('OPPONENT')).toUpperCase()}${g.opponent?.rating ? ` · ${g.opponent.rating}` : ''}` }) : b ? `VS ${b.name.toUpperCase()} · ${b.rating}` : g.mode === 'import' ? t('VS {name} · IMPORTED', { name: (g.opponent?.name ?? t('OPPONENT')).toUpperCase() }) : t('PASS & PLAY')}</Text>
                <Text style={styles.muted}>
                  {new Date(g.date).toLocaleDateString()} · {Math.ceil(g.moves.length / 2) === 1 ? t('1 move') : t('{n} moves', { n: Math.ceil(g.moves.length / 2) })}
                  {g.accuracy ? ` · ${t('{pct}% acc', { pct: g.accuracy[g.playerColor].toFixed(0) })}` : ''}
                  {g.rating ? ` · ${signed(g.rating.after - g.rating.before)}` : ''}
                </Text>
              </View>
              <Text style={styles.go}>→</Text>
            </PressSlab>
          );
        })}
      </Rise>

    </ScrollView>
    <Sheet
      visible={pictureSheet}
      title={t('Profile picture')}
      message={t('Use your own photo, or build an avatar in the same style as the coaches. It stays on this phone.')}
      onClose={() => setPictureSheet(false)}
      options={[
        { label: t('Choose photo'), sub: t('FROM YOUR GALLERY · CROPPED SQUARE'), icon: '▣', onPress: () => setPhotoFrom('library') },
        { label: t('Take photo'), sub: t('USE THE CAMERA'), icon: '◉', onPress: () => setPhotoFrom('camera') },
        { label: profile.avatar && !profile.photo ? t('Edit avatar') : t('Make avatar'), sub: t('HAIR, EYES, GLASSES, OUTFIT…'), icon: '☺\uFE0E', onPress: () => router.push('/avatar') },
        ...(hasPicture ? [{ label: t('Remove picture'), sub: t('BACK TO THE LETTER'), icon: '×', destructive: true, onPress: removePicture }] : []),
      ]}
    />

    <Sheet visible={!!photoError} title={t('Couldn’t use that photo')} message={photoError ?? ''} options={[]} cancelLabel="OK" onClose={() => setPhotoError(null)} />
    </>
  );
}


/** Last 30 ratings as square bars, scaled between their min and max. */
function RatingChart({ points }: { points: number[] }) {
  const pts = points.slice(-30);
  if (pts.length < 2) return null;
  const lo = Math.min(...pts) - 20;
  const hi = Math.max(...pts) + 20;
  return (
    <View style={styles.chart}>
      {pts.map((r, i) => (
        <View key={i} style={[styles.bar, { height: `${((r - lo) / (hi - lo)) * 100}%`, backgroundColor: i === pts.length - 1 ? C.accent : C.muted }]} />
      ))}
      <Text style={[styles.chartLabel, { top: 2 }]}>{Math.max(...pts)}</Text>
      <Text style={[styles.chartLabel, { bottom: 2 }]}>{Math.min(...pts)}</Text>
    </View>
  );
}

function Stat({ label, value, first }: { label: string; value: string; first?: boolean }) {
  return (
    <View style={[styles.stat, !first && { borderLeftWidth: B.w, borderColor: C.border }]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = themed(() => StyleSheet.create({
  ratingCard: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  ratingBig: { fontFamily: 'mono', fontWeight: '700', fontSize: 40, lineHeight: 44 },
  lichessName: { fontWeight: '700', fontSize: 20 },
  cardRule: { height: B.w, backgroundColor: C.border },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardLink: { fontFamily: 'mono', fontWeight: '700', fontSize: 11, letterSpacing: 1 },
  change: { borderWidth: B.w, borderColor: C.border, paddingHorizontal: 12, paddingVertical: 8 },
  changeText: { fontFamily: 'mono', fontWeight: '700', fontSize: 12, letterSpacing: 1 },
  input: { flex: 1, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white, paddingHorizontal: 10, paddingVertical: 8, fontFamily: F.mono, fontSize: 14, color: C.ink },
  error: { fontFamily: 'mono', fontSize: 11, color: C.danger },
  chart: { height: 70, flexDirection: 'row', alignItems: 'flex-end', gap: 2, borderWidth: B.w, borderColor: C.border, backgroundColor: C.white, padding: 6, paddingLeft: 40 },
  bar: { flex: 1, minHeight: 2 },
  chartLabel: { position: 'absolute', left: 6, fontFamily: 'mono', fontSize: 9, color: C.muted },
  statRow: { flexDirection: 'row' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  statValue: { fontFamily: 'mono', fontWeight: '700', fontSize: 22 },
  statLabel: { fontFamily: 'mono', fontSize: 9, letterSpacing: 1.2, color: C.muted, marginTop: 2 },
  botRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  botBadge: { width: '18.5%', alignItems: 'center', paddingVertical: 6, borderWidth: B.w, borderColor: C.border },
  botLetter: { fontFamily: 'mono', fontWeight: '700', fontSize: 20 },
  botName: { fontFamily: 'mono', fontSize: 8, letterSpacing: 0.6 },
  game: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  result: { fontFamily: 'mono', fontWeight: '700', fontSize: 13, minWidth: 34 },
  gameTitle: { fontWeight: '700', fontSize: 15 },
  go: { fontSize: 20, fontWeight: '700' },
  muted: { fontFamily: 'mono', color: C.muted, fontSize: 11, marginTop: 2 },
}));
