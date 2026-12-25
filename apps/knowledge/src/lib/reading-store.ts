export const readingKey = 'xu-knowledge-reading-history-v1';
export type Visit = { path: string; visited: number; progress: number; position: number };
export type ReadingState = { favorites: string[]; visits: Visit[] };
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
const isPath = (x: unknown): x is string => {
  if (typeof x !== 'string' || !x.startsWith('/topics/') || /[?#\\\s]/u.test(x)) return false;
  try {
    const decoded = decodeURIComponent(x);
    return decoded.split('/').slice(2).some(Boolean) && !decoded.includes('//') &&
      !/[?#\\\s]/u.test(decoded) && !decoded.split('/').some(part => part === '.' || part === '..');
  } catch { return false; }
};
export function parseReadingState(raw: string | null): ReadingState {
  try {
    const data = JSON.parse(raw || '{}');
    const favorites: string[] = Array.isArray(data.favorites) ? [...new Set<string>(data.favorites.filter(isPath).map(normalizePath))] : [];
    const visits: Visit[] = Array.isArray(data.visits) ? data.visits.filter((v: Visit) => v && isPath(v.path) && Number.isFinite(v.visited) && Number.isFinite(v.progress) && Number.isFinite(v.position)).map((v: Visit) => ({path:normalizePath(v.path),visited:v.visited,progress:Math.max(0,Math.min(100,v.progress)),position:Math.max(0,v.position)})) : [];
    return { favorites, visits: visits.sort((a,b)=>b.visited-a.visited).slice(0,100) };
  } catch { return {favorites:[],visits:[]}; }
}
export function readReadingState(): ReadingState {
  try { return parseReadingState(localStorage.getItem(readingKey)); } catch {return {favorites:[],visits:[]};}
}
export function saveReadingState(state: ReadingState): boolean {
  try { localStorage.setItem(readingKey,JSON.stringify(state)); return true; } catch {return false;}
}
export function updateVisit(state: ReadingState, visit: Visit): ReadingState {
  const path = normalizePath(visit.path);
  return {...state,visits:[{...visit,path},...state.visits.filter(v=>v.path!==path)].slice(0,100)};
}
