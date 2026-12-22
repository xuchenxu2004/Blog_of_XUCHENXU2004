import type { CatalogNode } from '../catalog.mts'

export const flatten = (nodes: CatalogNode[]): CatalogNode[] =>
  nodes.flatMap(node => [node, ...flatten(node.children)])

export function trailFor(nodes: CatalogNode[], relativePath: string): CatalogNode[] {
  for (const node of nodes) {
    if (node.relativePath === relativePath) return [node]
    const rest = trailFor(node.children, relativePath)
    if (rest.length) return [node, ...rest]
  }
  return []
}
