export const preferenceKey = 'xu-knowledge-reading-v2';
export const defaults = { fontsize: '17', font: 'sans', width: 'normal', layout: 'all', surface: 'default', spacing: 'normal', table: 'scroll' } as const;
export type Preferences = { -readonly [K in keyof typeof defaults]: string };
export const choices = {
  font: ['sans','serif','system'], width: ['normal','wide','full'], layout: ['all','hide-toc','hide-nav','focus'],
  surface: ['default','mist','paper'], spacing: ['compact','normal','relaxed'], table: ['scroll','wrap'],
} as const;
export function sanitizePreferences(input: unknown): Preferences {
  const result: Preferences = {...defaults};
  if (!input || typeof input !== 'object') return result;
  const source = input as Record<string,unknown>;
  const sizes: Record<string,string> = {normal:'17',large:'19',xlarge:'22'};
  const size = Number(sizes[String(source.fontsize)] || source.fontsize);
  if (Number.isFinite(size) && size >= 14 && size <= 24) result.fontsize = String(Math.round(size));
  for (const key of Object.keys(choices) as (keyof typeof choices)[]) {
    const value = String(source[key] ?? '');
    if ((choices[key] as readonly string[]).includes(value)) result[key] = value;
  }
  return result;
}
export function toggleLayout(layout: string, target: 'nav'|'toc') {
  let nav = layout === 'hide-nav' || layout === 'focus';
  let toc = layout === 'hide-toc' || layout === 'focus';
  if (target === 'nav') nav = !nav; else toc = !toc;
  return nav && toc ? 'focus' : nav ? 'hide-nav' : toc ? 'hide-toc' : 'all';
}
