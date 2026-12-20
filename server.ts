import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import {z} from 'zod';
import {Resend} from 'resend';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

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

// In-memory rate limiter: max 5 contact submissions per IP per hour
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

  // Opportunistic cleanup so memory stays bounded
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

function getSafeSiteUrl(): string {
  const raw =
    process.env.APP_URL || process.env.VITE_SITE_URL || 'https://ibrahim-shelukindo.vercel.app';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
  } catch {
    // Fall back to canonical default
  }
  return 'https://ibrahim-shelukindo.vercel.app';
}

const SITEMAP_PATHS = [
  '/',
  '/about',
  '/experience',
  '/projects',
  '/projects/ujenzi-link',
  '/projects/accounting-manager',
  '/projects/tours-booking-system',
  '/projects/jessi-collections-store',
  '/projects/fashion-designer-website',
  '/projects/alibhai-points',
  '/projects/theonutra',
  '/projects/tours-expert',
  '/projects/mtaamarket',
  '/projects/golden-fork',
  '/projects/flame-counselling-system',
  '/projects/web-testing-automation',
  '/projects/tas-client-websites',
  '/skills',
  '/resume',
  '/contact',
];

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

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  // Security headers compatible with iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/robots.txt', (_req, res) => {
    const siteUrl = getSafeSiteUrl();
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (_req, res) => {
    const siteUrl = getSafeSiteUrl();
    const urls = SITEMAP_PATHS.map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(siteUrl + (route === '/' ? '' : route))}</loc>\n  </url>`
    ).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp =
      (typeof req.ip === 'string' && req.ip) || req.socket.remoteAddress || 'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent from this address. Please try again in an hour.',
      });
      return;
    }

    const parsed = contactPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        error: 'Please check the form fields and try again.',
        fieldErrors,
      });
      return;
    }

    const {name, email, subject, message, website, page} = parsed.data;

    // Silent drop when honeypot field is filled by bots
    if (website && website.trim().length > 0) {
      res.status(200).json({
        message: 'Thank you—your message has been received.',
      });
      return;
    }

    const safePage = page && page.startsWith('/') ? page : '/contact';
    const submittedAt = new Date();
    const formattedTimestamp = formatDarEsSalaamTime(submittedAt);

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'ibrahimshelukindo32@gmail.com';
    const fromEmail = process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>';

    if (!resendApiKey) {
      res.status(503).json({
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
        res.status(502).json({
          error: 'Unable to deliver your message right now. Please email directly instead.',
        });
        return;
      }

      // Optional Supabase persistence; failure does not block a successfully emailed message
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

      res.status(200).json({
        message: 'Thank you—your message has been sent. I will get back to you soon.',
      });
    } catch (err) {
      console.error('Contact route error:', err);
      res.status(500).json({
        error: 'An unexpected error occurred. Please email ibrahimshelukindo32@gmail.com directly.',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp();
