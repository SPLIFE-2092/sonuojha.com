/**
 * Minimal Cloudflare Worker entrypoint for sonuojha.com.
 * - POST /api/contact (validates input, sends email via Resend API)
 * - POST /api/newsletter/subscribe (honeypot + rate limit, adds contact to Resend Audience, sends double opt-in email)
 * - GET  /api/newsletter/confirm (verifies HMAC token, marks contact subscribed in Resend Audience)
 * - GET  /api/newsletter/unsubscribe (verifies HMAC token, marks contact unsubscribed in Resend Audience)
 * - Serves static Astro assets from ./dist for every other request
 */

const rateBuckets = new Map();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function htmlPage(title, heading, body, ctaHref = '/writing', ctaLabel = 'Browse Essays') {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)} — Sonu Ojha</title>
  </head>
  <body style="margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; background:#FAF7F2; color:#1A1A18; font-family: Georgia, serif;">
    <div style="max-width:460px; width:100%; background:#FFFFFF; border:1px solid #E3DACA; border-top:3px solid #C9A227; border-radius:8px; padding:32px; text-align:center;">
      <p style="margin:0 0 10px; font-family:sans-serif; font-size:11px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:#7B2D26;">sonuojha.com</p>
      <h1 style="margin:0 0 12px; font-size:26px;">${escapeHtml(heading)}</h1>
      <p style="margin:0 0 24px; font-family:sans-serif; font-size:15px; line-height:1.6; color:#3D3A35;">${escapeHtml(body)}</p>
      <a href="${escapeHtml(ctaHref)}" style="display:inline-block; padding:11px 24px; border-radius:999px; background:#7B2D26; color:#FAF7F2; border:1px solid #C9A227; font-family:sans-serif; font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; text-decoration:none;">${escapeHtml(ctaLabel)}</a>
    </div>
  </body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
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

function isRateLimited(request) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_MAX;
}

async function signToken(payload, secret) {
  const data = btoa(JSON.stringify(payload)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  const sig = btoa(String.fromCharCode(...new Uint8Array(sigBuf)))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
  return `${data}.${sig}`;
}

async function verifyToken(token, secret) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  if (!data || !sig) return null;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const padded = sig.replaceAll('-', '+').replaceAll('_', '/');
  const sigBytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  const ok = await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(data));
  if (!ok) return null;
  const decoded = JSON.parse(atob(data.replaceAll('-', '+').replaceAll('_', '/')));
  if (!decoded || typeof decoded.email !== 'string') return null;
  if (typeof decoded.exp === 'number' && Date.now() > decoded.exp) return null;
  return decoded;
}

async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405);
  }
  if (isRateLimited(request)) {
    return json({ ok: false, error: 'Too many requests. Please wait a few minutes and try again.' }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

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
    return json({ ok: false, error: 'Email service is not configured yet. Please use WhatsApp below.' }, 503);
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
      return json({ ok: false, error: 'Could not send enquiry right now. Please try WhatsApp below.' }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'Network error while sending enquiry. Please try WhatsApp below.' }, 502);
  }
}

async function handleNewsletterSubscribe(request, env, origin) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405);
  }
  if (isRateLimited(request)) {
    return json({ ok: false, error: 'Too many attempts. Please wait a few minutes.' }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

  if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
    return json({ ok: true, message: 'Check your inbox to confirm your subscription.' });
  }

  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 160) : '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const apiKey = env.RESEND_API_KEY;
  const audienceId = env.RESEND_AUDIENCE_ID;
  const fromEmail = env.NEWSLETTER_FROM_EMAIL || env.CONTACT_FROM_EMAIL || 'Sonu Ojha <onboarding@resend.dev>';
  const secret = env.NEWSLETTER_SECRET || apiKey;

  if (!apiKey || !audienceId) {
    return json(
      { ok: false, error: 'Newsletter service is not configured yet. Please check back shortly.' },
      503
    );
  }

  try {
    // 1. Add contact to Resend Audience as unsubscribed until double opt-in confirmed
    await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        unsubscribed: true,
      }),
    });

    // 2. Build double opt-in confirmation link (72h expiry)
    const token = await signToken({ email, exp: Date.now() + 72 * 60 * 60 * 1000 }, secret);
    const confirmUrl = `${origin}/api/newsletter/confirm?token=${encodeURIComponent(token)}`;
    const unsubUrl = `${origin}/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;

    const html = `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1A1A18; background: #FAF7F2; padding: 28px; border: 1px solid #E3DACA; border-top: 3px solid #C9A227; border-radius: 8px;">
        <p style="font-family: sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #7B2D26; margin: 0 0 10px;">Sonu Ojha · Newsletter</p>
        <h1 style="margin: 0 0 12px; font-size: 24px;">Confirm your subscription</h1>
        <p style="font-family: sans-serif; font-size: 15px; line-height: 1.6; color: #3D3A35; margin: 0 0 22px;">
          New essays on ideas, GST &amp; income tax, websites, and economics—straight to your inbox. No spam. Click below to confirm.
        </p>
        <a href="${confirmUrl}" style="display:inline-block; padding: 12px 26px; border-radius: 999px; background: #7B2D26; color: #FAF7F2; border: 1px solid #C9A227; font-family: sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; text-decoration: none;">
          Confirm Subscription
        </a>
        <p style="font-family: sans-serif; font-size: 12px; color: #6B6660; margin: 24px 0 0; line-height: 1.5;">
          If you didn't request this, you can safely ignore this email or <a href="${unsubUrl}" style="color:#7B2D26;">unsubscribe</a>.
        </p>
      </div>
    `;

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        subject: 'Confirm your subscription to sonuojha.com',
        html,
      }),
    });

    if (!mailRes.ok) {
      return json({ ok: false, error: 'Could not send confirmation email right now.' }, 502);
    }

    return json({ ok: true, message: 'Check your inbox to confirm your subscription.' });
  } catch {
    return json({ ok: false, error: 'Network error while subscribing. Please try again.' }, 502);
  }
}

async function handleNewsletterConfirm(url, env) {
  const token = url.searchParams.get('token');
  const apiKey = env.RESEND_API_KEY;
  const audienceId = env.RESEND_AUDIENCE_ID;
  const secret = env.NEWSLETTER_SECRET || apiKey;

  if (!apiKey || !audienceId || !secret) {
    return htmlPage('Error', 'Service unavailable', 'Newsletter confirmation is temporarily unavailable.');
  }

  const decoded = await verifyToken(token, secret).catch(() => null);
  if (!decoded) {
    return htmlPage('Link expired', 'Invalid or expired link', 'This confirmation link has expired. Please subscribe again on sonuojha.com.');
  }

  await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: decoded.email,
      unsubscribed: false,
    }),
  });

  return htmlPage(
    'Subscribed',
    "You're subscribed!",
    'New essays from sonuojha.com will arrive straight in your inbox. No spam.',
    '/writing',
    'Read Essays'
  );
}

async function handleNewsletterUnsubscribe(url, env) {
  const token = url.searchParams.get('token');
  const apiKey = env.RESEND_API_KEY;
  const audienceId = env.RESEND_AUDIENCE_ID;
  const secret = env.NEWSLETTER_SECRET || apiKey;

  if (!apiKey || !audienceId || !secret) {
    return htmlPage('Error', 'Service unavailable', 'Unsubscribe is temporarily unavailable.');
  }

  const decoded = await verifyToken(token, secret).catch(() => null);
  if (!decoded) {
    return htmlPage('Invalid link', 'Could not verify link', 'Please use the unsubscribe link from your latest email.');
  }

  await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: decoded.email,
      unsubscribed: true,
    }),
  });

  return htmlPage(
    'Unsubscribed',
    "You've been unsubscribed.",
    'You will no longer receive newsletter emails from sonuojha.com.',
    '/',
    'Back to Home'
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }
    if (url.pathname === '/api/newsletter/subscribe') {
      return handleNewsletterSubscribe(request, env, url.origin);
    }
    if (url.pathname === '/api/newsletter/confirm') {
      return handleNewsletterConfirm(url, env);
    }
    if (url.pathname === '/api/newsletter/unsubscribe') {
      return handleNewsletterUnsubscribe(url, env);
    }
    return env.ASSETS.fetch(request);
  },
};
