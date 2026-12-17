/**
 * Starter Cloudflare Pages Function for server-side LLM humanization.
 *
 * To activate:
 * 1. Move or copy this file to `functions/api/humanize.js`.
 * 2. Set your LLM provider key (e.g. OPENAI_API_KEY) and optionally SUPABASE_URL /
 *    SUPABASE_ANON_KEY in Cloudflare Pages > Settings > Environment variables.
 * 3. Set VITE_HUMANIZE_API_URL=/api/humanize in your build environment.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const text = typeof payload?.text === 'string' ? payload.text.trim() : '';
  const mode = typeof payload?.mode === 'string' ? payload.mode : 'standard';
  const intensity = typeof payload?.intensity === 'string' ? payload.intensity : 'balanced';

  if (!text) {
    return Response.json({ error: 'Text input is required.' }, { status: 400 });
  }

  if (!env.OPENAI_API_KEY) {
    return Response.json(
      { error: 'OPENAI_API_KEY is not configured on this Cloudflare Pages project.' },
      { status: 501 },
    );
  }

  const systemPrompt = [
    'Rewrite the user text so it reads like thoughtful, natural human prose.',
    `Tone mode: ${mode}. Rewrite depth: ${intensity}.`,
    'Eliminate robotic transitions, inflated buzzwords, and uniform sentence cadence.',
    'Preserve all facts, numbers, URLs, and quoted claims. Return only the rewritten text.',
  ].join(' ');

  const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL || 'gpt-4o-mini',
      temperature: mode === 'creative' ? 0.85 : mode === 'academic' ? 0.45 : 0.65,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: text },
      ],
    }),
  });

  if (!upstream.ok) {
    const details = await upstream.text();
    return Response.json(
      { error: 'Upstream rewrite request failed.', details },
      { status: 502 },
    );
  }

  const data = await upstream.json();
  const output = data?.choices?.[0]?.message?.content?.trim() || '';

  return Response.json({ output, mode, intensity });
}
