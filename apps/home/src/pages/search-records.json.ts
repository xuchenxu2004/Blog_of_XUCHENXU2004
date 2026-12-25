import type { APIRoute } from 'astro';
import { getPublicPosts, postUrl } from '../themes/pure/posts';
export const GET: APIRoute = async () => new Response(JSON.stringify((await getPublicPosts()).map(post => ({
  title: post.data.title, description: post.data.description, url: postUrl(post.id), html: post.rendered?.html ?? '',
}))), { headers: { 'Content-Type': 'application/json' } });
