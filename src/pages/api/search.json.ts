// Prerender a static JSON at /api/search.json
export const prerender = true;

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  const index = posts.map((p) => ({
    title: p.data.title,
    description: p.data.description,
    url: `/blog/${p.slug}/`,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
