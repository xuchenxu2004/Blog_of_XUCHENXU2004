import test from 'node:test';
import assert from 'node:assert/strict';
import { attachStickyHeader } from '../src/themes/pure/sticky-header.ts';

class MockViewport extends EventTarget {
  scrollY = 0;
  scrollTo(y) { this.scrollY = y; this.dispatchEvent(new Event('scroll')); }
}
test('initial, compact, deep scroll, and restored top', () => {
  const viewport = new MockViewport(), header = { dataset: {} };
  const cleanup = attachStickyHeader(header, viewport);
  assert.equal(header.dataset.scrolled, 'false');
  viewport.scrollTo(20);
  assert.equal(header.dataset.scrolled, 'false');
  viewport.scrollTo(21);
  assert.equal(header.dataset.scrolled, 'true');
  viewport.scrollTo(800);
  assert.equal(header.dataset.scrolled, 'true');
  viewport.scrollTo(100);
  assert.equal(header.dataset.scrolled, 'true');
  viewport.scrollTo(0);
  assert.equal(header.dataset.scrolled, 'false');
  cleanup();
  viewport.scrollTo(100);
  assert.equal(header.dataset.scrolled, 'false');
});
test('initializes already scrolled and responds to page restoration', () => {
  const viewport = new MockViewport(), header = { dataset: {} };
  viewport.scrollY = 520;
  attachStickyHeader(header, viewport);
  assert.equal(header.dataset.scrolled, 'true');
  viewport.scrollY = 0;
  viewport.dispatchEvent(new Event('pageshow'));
  assert.equal(header.dataset.scrolled, 'false');
});
