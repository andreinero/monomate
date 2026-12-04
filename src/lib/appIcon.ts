import type { AppTheme } from './theme';

/**
 * The phone's home-screen icon follows the app theme (see appIcon.native.ts). On the web and in
 * the Windows app the icon can't change, so this does nothing there.
 */
export async function syncAppIcon(_theme: AppTheme): Promise<void> {}
