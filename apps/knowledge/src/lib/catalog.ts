import type { CatalogNode } from '../../catalog.mts';
import snapshot from '../generated/catalog.json';
export type { CatalogNode };
export const catalog = snapshot as CatalogNode[];
export const flatten = (nodes: CatalogNode[]): CatalogNode[] => nodes.flatMap(node => [node, ...flatten(node.children)]);
export const allNodes = flatten(catalog);
export const articles = allNodes.filter(node => node.kind === 'article');
export const normalized = (value: string) => value.replace(/^\/+|\/+$/g, '');
export const nodeFor = (value: string) => allNodes.find(node => normalized(node.url) === normalized(value));
export function trailFor(path: string, nodes = catalog): CatalogNode[] {
  for (const node of nodes) {
    if (normalized(node.url) === normalized(path)) return [node];
    const trail = trailFor(path, node.children);
    if (trail.length) return [node, ...trail];
  }
  return [];
}
