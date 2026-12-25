const modes = ['system', 'dark', 'light'] as const;
export type ThemeMode = typeof modes[number];
export const isThemeMode = (mode: unknown): mode is ThemeMode => modes.includes(mode as ThemeMode);
export function nextThemeMode(mode: unknown): ThemeMode {
  return modes[(modes.indexOf(isThemeMode(mode) ? mode : 'system') + 1) % modes.length];
}
