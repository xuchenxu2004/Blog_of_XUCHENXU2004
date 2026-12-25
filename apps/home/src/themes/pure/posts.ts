import { getCollection } from 'astro:content';
import { site } from '../../lib/site';

export const getPublicPosts = async () => (await getCollection('blogPosts', ({ data }) =>
  data.draft === false && (data.publication === undefined || data.publication === 'published')))
  .sort((a,b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id,'en'));

export const postUrl = (id: string) => new URL('posts/' + id.split('/').map(encodeURIComponent).join('/') + '/', (site.blog || 'https://blog.xuchenxu2004.com').replace(/\/$/, '') + '/').href;
export function absolutizePostHtml(html: string, url: string) {
  return html.replace(/\b(href|src)=(["'])(.*?)\2/gi, (all, attr, quote, value) => {
    try {
      const resolved = new URL(value.replaceAll('&amp;', '&'), url);
      if (!['http:', 'https:'].includes(resolved.protocol)) return all;
      return attr + '=' + quote + resolved.href.replaceAll('&', '&amp;').replaceAll(quote, quote === '"' ? '&quot;' : '&#39;') + quote;
    } catch { return all; }
  });
}
