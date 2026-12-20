import {useState, type FormEvent} from 'react';
import {z} from 'zod';
import {CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone} from 'lucide-react';
import {siteConfig} from '../config/site';
import {usePageSeo} from '../lib/seo';

const subjects = [
  'Job opportunity',
  'Freelance project',
  'Collaboration',
  'Other',
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  subject: z.enum(subjects),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a short message (at least 10 characters).')
    .max(4000, 'Message is too long (maximum 4000 characters).'),
  website: z.string().optional(), // honeypot
});

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

export function ContactPage() {
  usePageSeo({
    title: 'Contact',
    description:
      'Get in touch with Ibrahim Shelukindo for internships, graduate roles, freelance web projects, or collaboration.',
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<(typeof subjects)[number]>('Job opportunity');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setServerMessage('');

    const parsed = contactSchema.safeParse({name, email, subject, message, website});
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          ...parsed.data,
          page: window.location.pathname,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus('error');
        setServerMessage(
          data.error || 'Could not send your message right now. Please try emailing directly.'
        );
        return;
      }

      setStatus('success');
      setServerMessage(
        data.message || 'Thank you—your message has been sent. I will get back to you soon.'
      );
      setName('');
      setEmail('');
      setSubject('Job opportunity');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error while sending your message. Please email ibrahimshelukindo32@gmail.com directly.'
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[var(--accent)]">Contact</p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
            Let&apos;s start a conversation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            Open to internships, graduate roles and freelance work. Share a brief note about your
            team, project scope, or timeline.
          </p>

          <dl className="mt-10 space-y-5 border-t border-[var(--border)] pt-8 text-sm">
            <div className="flex items-start gap-3.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
              <div>
                <dt className="font-mono text-xs text-[var(--muted)]">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
              <div>
                <dt className="font-mono text-xs text-[var(--muted)]">Phone / WhatsApp</dt>
                <dd className="mt-0.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-medium text-[var(--ink)] tabular-nums hover:text-[var(--accent)]"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-[var(--border)]">
                    ·
                  </span>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
              <div>
                <dt className="font-mono text-xs text-[var(--muted)]">Location</dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">{siteConfig.location}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Linkedin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                strokeWidth={1.75}
              />
              <div>
                <dt className="font-mono text-xs text-[var(--muted)]">LinkedIn</dt>
                <dd className="mt-0.5">
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    linkedin.com/in/ibrahim-shelukindo-a8a496225
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Github className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
              <div>
                <dt className="font-mono text-xs text-[var(--muted)]">GitHub</dt>
                <dd className="mt-0.5">
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    github.com/ibrahgraphix
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            {/* Honeypot field — hidden from humans */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="Your full name"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[var(--ink)]"
              >
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value as (typeof subjects)[number])}
                className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
              >
                {subjects.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--ink)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                placeholder="Tell me about the role, project, or question..."
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
              )}
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-4 text-sm text-[var(--ink)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  strokeWidth={1.75}
                />
                <span>{serverMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
              >
                {serverMessage}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send message'
                )}
              </button>
              <span className="text-xs text-[var(--muted)]">
                Direct inquiries go to {siteConfig.email}
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
