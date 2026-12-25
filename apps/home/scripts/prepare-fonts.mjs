// Satoshi is licensed separately by Indian Type Foundry. Fetch official webfonts
// for this site's own use at build time instead of distributing them via Git.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const cssUrl = 'https://api.fontshare.com/v2/css?f[]=satoshi@400,500&display=swap';
const directory = new URL('../public/fonts/', import.meta.url);
const fonts = [[400, 'satoshi-regular.woff2'], [500, 'satoshi-medium.woff2']];
const valid = bytes => bytes.length > 1000 && bytes.subarray(0,4).toString('ascii') === 'wOF2';
const existing = async name => {
  try { return valid(await readFile(new URL(name, directory))); } catch { return false; }
};
export function fontSource(css, weight) {
  for (const match of css.matchAll(/@font-face\s*\{([^}]+)\}/gi)) {
    const face = match[1];
    if (!/font-family\s*:\s*['"]?Satoshi['"]?\s*;/i.test(face) ||
        !new RegExp('font-weight\\s*:\\s*' + weight + '\\s*;', 'i').test(face) ||
        !/font-style\s*:\s*normal\s*;/i.test(face)) continue;
    const src = face.match(/url\(\s*['"]?([^'")\s]+\.woff2(?:\?[^'")\s]*)?)['"]?\s*\)/i);
    if (src) return new URL(src[1], cssUrl).href;
  }
  throw new Error('Fontshare did not provide Satoshi '+weight+' normal WOFF2');
}
async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('Fontshare HTTP '+response.status);
  return response;
}
export async function prepareFonts() {
  if ((await Promise.all(fonts.map(([,name]) => existing(name)))).every(Boolean)) return;
  try {
    const css = await (await download(cssUrl)).text();
    const assets = await Promise.all(fonts.map(async ([weight, name]) => {
      const bytes = Buffer.from(await (await download(fontSource(css, weight))).arrayBuffer());
      if (!valid(bytes)) throw new Error('Invalid WOFF2: '+name);
      return [name,bytes];
    }));
    await mkdir(directory,{recursive:true});
    for (const [name,bytes] of assets) await writeFile(new URL(name,directory),bytes);
    console.log('Satoshi 400/500 downloaded from Fontshare for self-hosting.');
  } catch (error) {
    // The layout links the official stylesheet when local font files are absent.
    // This preserves a usable build during an upstream outage.
    console.warn('Satoshi build-time download unavailable; using official stylesheet fallback:', error.message);
  }
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await prepareFonts();
