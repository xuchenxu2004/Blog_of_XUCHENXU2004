import { join } from 'node:path'
import { readCatalog, topicsRoot, type CatalogNode } from '../catalog.mts'

declare const data: CatalogNode[]
export { data }

export default {
  watch: join(topicsRoot, '**/*.md'),
  load: () => readCatalog(),
}
