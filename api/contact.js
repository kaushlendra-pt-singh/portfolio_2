// ─────────────────────────────────────────────────────────────────────────────
// api/contact.js — Vercel serverless function behind the contact form.
//
// Runs on Vercel's servers, never in the browser, so the Gmail app password
// stays private. Set these in Vercel → Project → Settings → Environment Variables:
//   GMAIL_USER          the Gmail address that sends the mail
//   GMAIL_APP_PASSWORD  a Google "App password" (NOT your normal password)
//   CONTACT_TO          optional, where to deliver (defaults to GMAIL_USER)
// ─────────────────────────────────────────────────────────────────────────────
import nodemailer from 'nodemailer';

const LIMIT = { windowMs: 10 * 60 * 1000, max: 5 }; // 5 messages / 10 min / IP
const hits = new Map(); // best-effort, per warm instance

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT.max;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error('contact: GMAIL_USER / GMAIL_APP_PASSWORD are not set');
    return res.status(500).json({ error: 'Mail is not configured yet.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid request.' });
    }
  }
  const name = String(body?.name ?? '').trim();
  const email = String(body?.email ?? '').trim();
  const message = String(body?.message ?? '').trim();
  const honeypot = String(body?.company ?? '');

  // Bots fill the hidden field: pretend success, send nothing.
  if (honeypot) return res.status(200).json({ ok: true });

  if (!name || name.length > 100) return res.status(400).json({ error: 'Please enter your name.' });
  if (!EMAIL_RE.test(email) || email.length > 200) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (message.length < 10 || message.length > 5000) return res.status(400).json({ error: 'Message should be 10–5000 characters.' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many messages. Please try again later.' });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio contact" <${GMAIL_USER}>`,
      to: CONTACT_TO || GMAIL_USER,
      replyTo: { name, address: email }, // hit "Reply" to answer the visitor
      subject: `Portfolio message from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact: send failed', err?.message);
    return res.status(502).json({ error: 'Could not send right now.' });
  }
}
