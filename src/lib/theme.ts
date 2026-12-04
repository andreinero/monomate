/**
 * MonoMate design tokens — minimal brutalism: white paper, black ink, hard edges, hard shadows.
 * Colour is reserved for meaning (red = danger/low time; review classifications).
 *
 * App themes (Me → settings): the two monochrome ones (light, black) and coloured ones (green,
 * wood, ocean). Each is one palette; picking it also picks a matching board.
 */
import { Platform } from 'react-native';
import { File, Paths } from 'expo-file-system';

export type AppTheme = 'light' | 'black' | 'green' | 'wood' | 'ocean';

const LIGHT = {
  bg: '#FFFFFF',
  paper: '#F3F3F0',
  card: '#FFFFFF',
  cardAlt: '#F3F3F0',
  ink: '#000000',
  /** Lines: borders, rules, the board frame. */
  border: '#000000',
  text: '#000000',
  muted: '#6E6E6E',
  faint: '#BDBDBD',
  accentDark: '#000000',
  danger: '#E10600',
  good: '#1E9E57',
  /** The page colour (white in the light theme, black in the black theme). */
  white: '#FFFFFF',
  /** Translucent page colour laid over the screen behind dialogs. */
  scrim: 'rgba(255,255,255,0.82)',
  /** The hard offset shadow under slabs and sheets. */
  shadow: '#000000',
  /** Fill of selected / active things (chips, toggles, the current move) and primary buttons. */
  accent: '#000000',
  /** Text on a primary button. */
  onAccent: '#FFFFFF',
};

/** Black theme: the same brutalist look, inverted — black paper, white ink. */
const BLACK: typeof LIGHT = {
  bg: '#000000',
  paper: '#161616',
  card: '#000000',
  cardAlt: '#161616',
  ink: '#FFFFFF',
  border: '#FFFFFF',
  text: '#FFFFFF',
  muted: '#9A9A9A',
  faint: '#4A4A4A',
  accentDark: '#FFFFFF',
  danger: '#FF3B30',
  good: '#22B365',
  white: '#000000',
  scrim: 'rgba(0,0,0,0.82)',
  shadow: '#FFFFFF',
  accent: '#FFFFFF',
  onAccent: '#000000',
};

/** Green: dark warm grey with green buttons, like the big chess sites (a green-and-cream board). */
const GREEN: typeof LIGHT = {
  bg: '#302E2B',
  paper: '#262421',
  card: '#302E2B',
  cardAlt: '#262421',
  ink: '#FFFFFF',
  text: '#FFFFFF',
  muted: '#A7A6A2',
  faint: '#55524E',
  accentDark: '#45753C',
  danger: '#E5483B',
  good: '#81B64C',
  white: '#302E2B',
  scrim: 'rgba(48,46,43,0.86)',
  border: '#4B4845',
  shadow: '#1B1A18',
  accent: '#81B64C',
  onAccent: '#FFFFFF',
};

/** Wood: warm cream paper and dark brown ink (the walnut board). */
const WOOD: typeof LIGHT = {
  bg: '#F2E8D5',
  paper: '#E7DAC1',
  card: '#F2E8D5',
  cardAlt: '#E7DAC1',
  ink: '#3B2A1A',
  text: '#3B2A1A',
  muted: '#7A6A58',
  faint: '#C9B99F',
  accentDark: '#5E3B1C',
  danger: '#C0392B',
  good: '#2E8B57',
  white: '#F2E8D5',
  scrim: 'rgba(242,232,213,0.86)',
  border: '#3B2A1A',
  shadow: '#3B2A1A',
  accent: '#8B5A2B',
  onAccent: '#FFF8EC',
};

/** Ocean: deep navy with blue buttons (the blue-grey board). */
const OCEAN: typeof LIGHT = {
  bg: '#0F1B2A',
  paper: '#16263A',
  card: '#0F1B2A',
  cardAlt: '#16263A',
  ink: '#E6EEF5',
  text: '#E6EEF5',
  muted: '#8DA2B8',
  faint: '#2F4A66',
  accentDark: '#1F5FBF',
  danger: '#FF5A4F',
  good: '#2ECC71',
  white: '#0F1B2A',
  scrim: 'rgba(15,27,42,0.86)',
  border: '#34506E',
  shadow: '#060C14',
  accent: '#3D8BFD',
  onAccent: '#FFFFFF',
};

/** Every app theme: its palette, whether it's dark, and the board it comes with. */
export const APP_THEMES: Record<AppTheme, { name: string; colors: typeof LIGHT; dark: boolean; board: 'mono' | 'concrete' | 'walnut' | 'ocean' | 'green' }> = {
  light: { name: 'Light', colors: LIGHT, dark: false, board: 'mono' },
  black: { name: 'Black', colors: BLACK, dark: true, board: 'concrete' },
  green: { name: 'Green', colors: GREEN, dark: true, board: 'green' },
  wood: { name: 'Wood', colors: WOOD, dark: false, board: 'walnut' },
  ocean: { name: 'Ocean', colors: OCEAN, dark: true, board: 'ocean' },
};

/**
 * Real white and black, for things that mean the two sides (eval bar, accuracy boxes) or text
 * on a coloured background — these never invert with the theme.
 */
export const P = { white: '#FFFFFF', black: '#000000' };

// The chosen theme is read synchronously at startup, before any styles are built.
const THEME_FILE = 'app-theme.txt';
function readTheme(): AppTheme {
  try {
    const v = Platform.OS === 'web' ? globalThis.localStorage?.getItem(THEME_FILE) : new File(Paths.document, THEME_FILE).textSync();
    const t = v?.trim();
    return t && t in APP_THEMES ? (t as AppTheme) : 'light';
  } catch {
    return 'light';
  }
}

let current: AppTheme = readTheme();

/**
 * MonoMate colours for the current theme. Read them at render time (or inside `themed`) so a
 * theme switch takes effect.
 */
export const C = { ...APP_THEMES[current].colors };

export const appTheme = () => current;
/** Whether the current theme is a dark one (light text on a dark page). */
export const isDark = () => APP_THEMES[current].dark;

let version = 0;
const listeners = new Set<() => void>();
export const themeVersion = () => version;
export function subscribeTheme(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Switch theme: recolours `C`, saves the choice, and tells the root layout to redraw. */
export function setAppTheme(t: AppTheme) {
  if (t === current) return;
  current = t;
  Object.assign(C, APP_THEMES[t].colors);
  Object.assign(HIGHLIGHT, highlightsFor(t));
  version++;
  try {
    if (Platform.OS === 'web') globalThis.localStorage?.setItem(THEME_FILE, t);
    else Promise.resolve(new File(Paths.document, THEME_FILE).write(t)).catch(() => {});
  } catch {}
  listeners.forEach((l) => l());
}

/**
 * Module-level styles that follow the theme: `const styles = themed(() => StyleSheet.create({...}))`.
 * The sheet is rebuilt (once) after each theme switch; use it exactly like a normal sheet.
 */
export function themed<T extends object>(make: () => T): T {
  let built = make();
  let builtFor = version;
  const sheet = () => {
    if (builtFor !== version) {
      built = make();
      builtFor = version;
    }
    return built as Record<string | symbol, unknown>;
  };
  return new Proxy({} as T, {
    get: (_t, key) => sheet()[key],
    has: (_t, key) => key in sheet(),
    ownKeys: () => Reflect.ownKeys(sheet()),
    getOwnPropertyDescriptor: (_t, key) => (key in sheet() ? { configurable: true, enumerable: true, writable: false, value: sheet()[key] } : undefined),
  });
}

/** Font families (loaded in app/_layout.tsx). Space Grotesk + Space Mono, both SIL OFL. */
export const F = {
  regular: 'SpaceGrotesk_500Medium',
  bold: 'SpaceGrotesk_700Bold',
  mono: 'SpaceMono_400Regular',
  monoBold: 'SpaceMono_700Bold',
};

/** Border width and hard-shadow offset. */
export const B = { w: 2, shadow: 4 };

export const BOARD_THEMES = {
  mono: { light: '#FFFFFF', dark: '#C7C7C7', name: 'Mono' },
  concrete: { light: '#ECECE8', dark: '#8F8F8C', name: 'Concrete' },
  walnut: { light: '#f0d9b5', dark: '#b58863', name: 'Walnut' },
  ocean: { light: '#dee3e6', dark: '#8ca2ad', name: 'Ocean' },
  green: { light: '#EEEED2', dark: '#769656', name: 'Green' },
} as const;

/** Square highlights: grey in the monochrome themes; yellow in the green theme, like the big chess sites. */
function highlightsFor(t: AppTheme) {
  return t === 'green'
    ? { lastMove: 'rgba(246,246,105,0.55)', selected: 'rgba(246,246,105,0.75)', check: 'rgba(225,6,0,0.85)', hint: 'rgba(0,0,0,0.2)' }
    : { lastMove: 'rgba(0,0,0,0.14)', selected: 'rgba(0,0,0,0.34)', check: 'rgba(225,6,0,0.85)', hint: 'rgba(0,0,0,0.25)' };
}

export const HIGHLIGHT = highlightsFor(current);
