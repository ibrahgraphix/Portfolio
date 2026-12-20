import type {IncomingMessage, ServerResponse} from 'node:http';
import {z} from 'zod';
import {Resend} from 'resend';

export const config = {
  runtime: 'nodejs',
};

const CONTACT_SUBJECTS = [
  'Job opportunity',
  'Freelance project',
  'Collaboration',
  'Other',
] as const;

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a short message (at least 10 characters).')
    .max(4000, 'Message is too long (maximum 4000 characters).'),
  website: z.string().max(200).optional(),
  page: z.string().max(120).optional(),
});

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitStore.get(ip) ?? []).filter((t) => t > cutoff);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);

  if (rateLimitStore.size > 500) {
    for (const [key, list] of rateLimitStore.entries()) {
      const valid = list.filter((t) => t > cutoff);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatDarEsSalaamTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'Africa/Dar_es_Salaam',
  }).format(date);
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return (first?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown');
}

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

async function storeMessageInSupabase(record: {
  name: string;
  email: string;
  subject: string;
  message: string;
  page: string;
  submitted_at: string;
}): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return;

  let endpoint: URL;
  try {
    const base = new URL(supabaseUrl);
    if (base.protocol !== 'https:') return;
    endpoint = new URL('/rest/v1/messages', base.origin);
  } catch {
    return;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(record),
  });

  if (!response.ok) {
    throw new Error(`Supabase insert failed with status ${response.status}`);
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {error: 'Method not allowed'});
    return;
  }

  if (isRateLimited(getClientIp(req))) {
    sendJson(res, 429, {
      error: 'Too many messages sent from this address. Please try again in an hour.',
    });
    return;
  }

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 32 * 1024) {
      sendJson(res, 413, {error: 'Payload too large'});
      return;
    }
  }

  let body: unknown;
  try {
    body = JSON.parse(raw || '{}');
  } catch {
    sendJson(res, 400, {error: 'Invalid JSON body'});
    return;
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    sendJson(res, 400, {
      error: 'Please check the form fields and try again.',
      fieldErrors,
    });
    return;
  }

  const {name, email, subject, message, website, page} = parsed.data;

  if (website && website.trim().length > 0) {
    sendJson(res, 200, {message: 'Thank you—your message has been received.'});
    return;
  }

  const safePage = page && page.startsWith('/') ? page : '/contact';
  const submittedAt = new Date();
  const formattedTimestamp = formatDarEsSalaamTime(submittedAt);

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'ibrahimshelukindo32@gmail.com';
  const fromEmail = process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey) {
    sendJson(res, 503, {
      error:
        'Email delivery is not configured yet on this server. Please email ibrahimshelukindo32@gmail.com directly.',
    });
    return;
  }

  try {
    const resend = new Resend(resendApiKey);
    const emailText = [
      `New portfolio contact submission`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Page: ${safePage}`,
      `Time (Africa/Dar_es_Salaam): ${formattedTimestamp}`,
      ``,
      `Message:`,
      message,
    ].join('\n');

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0B1B2B; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 16px; font-size: 18px;">New portfolio contact submission</h2>
        <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px; font-size: 14px;">
          <tr><td style="padding: 4px 12px 4px 0; color: #5B6B7A;">Name</td><td><strong>${escapeHtml(name)}</strong></td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #5B6B7A;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #5B6B7A;">Subject</td><td>${escapeHtml(subject)}</td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #5B6B7A;">Page</td><td>${escapeHtml(safePage)}</td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #5B6B7A;">Timestamp</td><td>${escapeHtml(formattedTimestamp)}</td></tr>
        </table>
        <div style="padding: 16px; border: 1px solid #E5EAEE; border-radius: 8px; background: #FAFBFA; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
      </div>
    `;

    const {error} = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject} — ${name}`,
      text: emailText,
      html: emailHtml,
    });

    if (error) {
      sendJson(res, 502, {
        error: 'Unable to deliver your message right now. Please email directly instead.',
      });
      return;
    }

    try {
      await storeMessageInSupabase({
        name,
        email,
        subject,
        message,
        page: safePage,
        submitted_at: submittedAt.toISOString(),
      });
    } catch (err) {
      console.error('Optional Supabase insert failed:', err);
    }

    sendJson(res, 200, {
      message: 'Thank you—your message has been sent. I will get back to you soon.',
    });
  } catch (err) {
    console.error('Contact route error:', err);
    sendJson(res, 500, {
      error: 'An unexpected error occurred. Please email ibrahimshelukindo32@gmail.com directly.',
    });
  }
}
