import { getAppIconName, setAlternateAppIcon, supportsAlternateIcons } from 'expo-alternate-app-icons';
import type { AppTheme } from './theme';

/**
 * The phone's home-screen icon follows the app theme: the classic icon for the light theme and
 * one in the theme's colours for the others (assets/app-icons, made by scripts/make-icons.swift,
 * listed under expo-alternate-app-icons in app.json). Only changes it when it's different, since
 * iPhone shows a short "icon changed" message each time.
 */
export async function syncAppIcon(theme: AppTheme): Promise<void> {
  try {
    if (!supportsAlternateIcons) return;
    const name = theme === 'light' ? null : theme[0].toUpperCase() + theme.slice(1);
    if (getAppIconName() === name) return;
    await setAlternateAppIcon(name);
  } catch {
    // The icon is a nice extra; never let it break the theme switch.
  }
}
