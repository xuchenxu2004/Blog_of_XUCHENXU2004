import test from 'node:test';
import assert from 'node:assert/strict';
import { nextThemeMode } from '../src/themes/pure/theme-cycle.ts';
test('Pure mode cycle: system, dark, light, system', () => {
  assert.equal(nextThemeMode('system'), 'dark');
  assert.equal(nextThemeMode('dark'), 'light');
  assert.equal(nextThemeMode('light'), 'system');
  assert.equal(nextThemeMode(null), 'dark');
});
