/** Pure's original header uses a 20px scroll threshold and a .3s morph.
 * Keep it reachable at all scroll depths, as requested for this homepage.
 */
export const SCROLL_THRESHOLD = 20;

type ScrollViewport = Pick<Window, 'scrollY' | 'addEventListener' | 'removeEventListener'>;

export function attachStickyHeader(header: Pick<HTMLElement, 'dataset'>, viewport: ScrollViewport) {
  const sync = () => {
    const next = String(viewport.scrollY > SCROLL_THRESHOLD);
    if (header.dataset.scrolled !== next) header.dataset.scrolled = next;
  };
  // Initialize against the actual scroll position, including restored pages.
  sync();
  viewport.addEventListener('scroll', sync, { passive: true });
  viewport.addEventListener('pageshow', sync);
  return () => {
    viewport.removeEventListener('scroll', sync);
    viewport.removeEventListener('pageshow', sync);
  };
}
