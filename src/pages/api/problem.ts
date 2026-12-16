import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const reply = (status: number, message: string) => Response.json({ message }, { status });

// Saves what the tiny problem box sends. Read it with: npm run problems
export const POST: APIRoute = async ({ request }) => {
  // The box sends very little, so anything big is not from it.
  if (Number(request.headers.get('content-length') ?? 0) > 10_000) return reply(413, 'That’s a bit long.');

  const form = await request.formData().catch(() => null);
  if (!form) return reply(400, 'That didn’t arrive. Try again?');
  const field = (name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);

  // People never see this field; bots tend to fill it in. Let them think it worked.
  if (field('website', 100)) return reply(200, 'Got it, thank you!');

  const problem = field('problem', 500);
  if (!problem) return reply(400, 'Tell me the problem first.');

  const { success } = await env.PROBLEM_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'local' });
  if (!success) return reply(429, 'That’s a lot at once. Try again in a minute.');

  // The visitor's address is only used for the limit above, and is not saved.
  const sent = new Date().toISOString();
  await env.PROBLEMS.put(`${sent}-${crypto.randomUUID().slice(0, 8)}`, JSON.stringify({ sent, problem, from: field('from', 100) }));
  return reply(200, 'Got it, thank you!');
};
