import test from 'node:test';
import assert from 'node:assert/strict';
import { fontSource } from '../scripts/prepare-fonts.mjs';

test('selects official normal WOFF2 by exact weight', () => {
  const css = `@font-face {font-family: 'Satoshi'; font-weight: 400; font-style: italic; src: url('https://cdn.fontshare.com/italic.woff2');}
  @font-face {font-family: 'Satoshi'; font-weight: 400; font-style: normal; src: url('https://cdn.fontshare.com/regular.woff2') format('woff2');}
  @font-face {font-family: 'Satoshi'; font-weight: 500; font-style: normal; src: url("https://cdn.fontshare.com/medium.woff2") format('woff2');}`;
  assert.equal(fontSource(css,400),'https://cdn.fontshare.com/regular.woff2');
  assert.equal(fontSource(css,500),'https://cdn.fontshare.com/medium.woff2');
  assert.throws(() => fontSource(css,700));
});
