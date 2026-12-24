/**
 * Minimal Cloudflare Worker entrypoint for sonuojha.com.
 * - Handles POST /api/contact (validates input, sends email via Resend API)
 * - Serves static Astro assets from ./dist for every other request
 */

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

  // Honeypot check — silently accept spam bots
  if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
    return json({ ok: true });
  }

  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const phone = typeof body?.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
  const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : '';
  const topic = typeof body?.topic === 'string' ? body.topic.trim().slice(0, 80) : 'General Enquiry';
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';

  if (!name || !phone) {
    return json({ ok: false, error: 'Please enter your name and phone/WhatsApp number.' }, 400);
  }

  const apiKey = env.RESEND_API_KEY;
  const toEmail = env.CONTACT_TO_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL || 'sonuojha.com <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return json(
      {
        ok: false,
        error: 'Email service is not configured yet. Please use WhatsApp below.',
      },
      503
    );
  }

  const subject = `[sonuojha.com] ${topic} — ${name}`;
  const html = `
    <div style="font-family: Georgia, serif; max-width: 560px; color: #1A1A18; background: #FAF7F2; padding: 24px; border: 1px solid #E3DACA;">
      <p style="font-family: sans-serif; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #7B2D26; margin: 0 0 8px;">New Enquiry · sonuojha.com</p>
      <h2 style="margin: 0 0 16px; font-size: 22px;">${escapeHtml(topic)}</h2>
      <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #6B6660; width: 120px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6B6660;">Phone / WhatsApp</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(phone)}</td></tr>
        ${email ? `<tr><td style="padding: 6px 0; color: #6B6660;">Email</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>` : ''}
      </table>
      ${message ? `<div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #E3DACA; font-family: sans-serif; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</div>` : ''}
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email || undefined,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      return json(
        { ok: false, error: 'Could not send enquiry right now. Please try WhatsApp below.' },
        502
      );
    }

    return json({ ok: true });
  } catch {
    return json(
      { ok: false, error: 'Network error while sending enquiry. Please try WhatsApp below.' },
      502
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
