import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { getPublicPosts, postUrl, absolutizePostHtml } from '../themes/pure/posts';
import { site, copy } from '../lib/site';

export const GET: APIRoute = async ({ site: homeSite }) => rss({
  title: site.name,
  description: copy['zh-CN'].description,
  site: homeSite ?? 'https://xuchenxu2004.com/',
  stylesheet: '/scripts/pretty-feed-v3.xsl',
  xmlns: { h: 'http://www.w3.org/TR/html4/', atom: 'http://www.w3.org/2005/Atom' },
  items: (await getPublicPosts()).map(post => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.date,
    link: postUrl(post.id),
    content: absolutizePostHtml(post.rendered?.html ?? '', postUrl(post.id)),
    ...(post.data.updated && { customData: '<atom:updated>' + post.data.updated.toISOString() + '</atom:updated>' }),
  }))
});
