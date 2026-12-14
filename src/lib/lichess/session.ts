import { useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { account, finishWebLogin, forgetCachedToken, getToken, isTokenKey, login as apiLogin, logout as apiLogout, type Account } from './api';

/** Who is logged in to Lichess, shared by every screen. */
type Session = { status: 'unknown' | 'loggedOut' | 'loggedIn'; account: Account | null; error: string | null };

let state: Session = { status: 'unknown', account: null, error: null };
const listeners = new Set<() => void>();
const set = (patch: Partial<Session>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
let loading: Promise<void> | null = null;

/** Load the saved token and the account behind it. */
export function refreshSession(): Promise<void> {
  loading ??= (async () => {
    try {
      if (!(await getToken())) return set({ status: 'loggedOut', account: null });
      set({ status: 'loggedIn', account: await account(), error: null });
    } catch (e) {
      const status = (await getToken()) ? 'loggedIn' : 'loggedOut';
      set({ status, error: e instanceof Error ? e.message : String(e) });
    } finally {
      loading = null;
    }
  })();
  return loading;
}

export async function loginWithLichess(): Promise<boolean> {
  set({ error: null });
  try {
    const ok = await apiLogin();
    if (ok) await refreshSession();
    return ok;
  } catch (e) {
    set({ error: e instanceof Error ? e.message : String(e) });
    return false;
  }
}

let finishing: Promise<boolean> | null = null;
/** Web: Lichess sent us back to /oauth. Resolves true when this window was only there for the login. */
export function completeWebLogin(query: string): Promise<boolean> {
  finishing ??= (async () => {
    try {
      const done = await finishWebLogin(query);
      // A check that started before the login would still say "logged out": let it end first.
      await loading;
      if (done?.ok) await refreshSession();
      return !!done?.popup;
    } catch (e) {
      set({ status: 'loggedOut', error: e instanceof Error ? e.message : String(e) });
      return false;
    }
  })();
  return finishing;
}

// Web: logged in or out in another window or tab? Follow along.
if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (e) => {
    if (!isTokenKey(e.key)) return;
    forgetCachedToken();
    refreshSession();
  });
}

export async function logoutOfLichess() {
  await apiLogout();
  set({ status: 'loggedOut', account: null, error: null });
}

/** Logged in to Lichess right now? (for non-React code) */
export const isLichessConnected = () => state.status === 'loggedIn' && !!state.account;

export function useLichess(): Session {
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
  useEffect(() => {
    if (state.status === 'unknown') refreshSession();
  }, []);
  return s;
}
