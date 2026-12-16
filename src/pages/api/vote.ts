import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { IDEAS } from '../../data/constants';

export const prerender = false;

// A vote is one empty entry per idea and browser, so voting twice changes nothing.
// Ideas go by their words, so reordering the list keeps their votes.
const prefix = (idea: string) => `${idea.toLowerCase().replace(/[^a-z0-9]+/g, '-')}:`;

const count = async (idea: string, own?: string) => {
  const { keys } = await env.VOTES.list({ prefix: prefix(idea) });
  const names = new Set(keys.map(({ name }) => name));
  // A new vote can take a moment to be listed, so count it here.
  if (own) names.add(own);
  return Response.json({ votes: names.size });
};

const refuse = (status: number) => new Response(null, { status });

export const GET: APIRoute = ({ url }) => {
  const idea = url.searchParams.get('idea') ?? '';
  return IDEAS.includes(idea) ? count(idea) : refuse(404);
};

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData().catch(() => null);
  const idea = String(form?.get('idea') ?? '');
  const voter = String(form?.get('voter') ?? '');
  if (!IDEAS.includes(idea) || !/^[a-f0-9-]{36}$/.test(voter)) return refuse(400);

  const { success } = await env.VOTE_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'local' });
  if (!success) return refuse(429);

  const key = prefix(idea) + voter;
  await env.VOTES.put(key, '');
  return count(idea, key);
};
