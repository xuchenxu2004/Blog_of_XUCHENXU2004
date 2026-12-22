import { posix } from 'node:path';
/** Preserve the old clean URLs for Markdown-to-Markdown relative links. */
export function remarkKnowledgeLinks() {
  return (tree, file) => {
    const filename = '/' + String(file.path || file.history?.[0] || '').replace(/\\/g, '/').replace(/^\/+/, '');
    const marker = '/src/content/docs/';
    const offset = filename.lastIndexOf(marker);
    const relative = offset < 0 ? '' : filename.slice(offset + marker.length);
    function visit(node) {
      if (node.type === 'link' || node.type === 'definition') {
        const value = node.url || '';
        const match = value.match(/^([^?#]+\.md)([?#][\s\S]*)?$/i);
        if (match && !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value) && (match[1].startsWith('/') || relative)) {
          const path = posix.resolve('/', posix.dirname(relative), match[1]);
          node.url = path.replace(/\/index\.md$/i, '/').replace(/\.md$/i, '') + (match[2] || '');
        }
      }
      if (Array.isArray(node.children)) node.children.forEach(visit);
    }
    visit(tree);
  };
}
