import {Link} from 'react-router-dom';
import {ArrowRight, Mail} from 'lucide-react';
import {siteConfig} from '../config/site';
import {educationItems} from '../data/experience';
import {usePageSeo} from '../lib/seo';
import {ProfilePhoto} from '../components/ProfilePhoto';
import {FadeIn} from '../components/Motion';

const workingPrinciples = [
  {
    step: '01',
    title: 'Understand the business problem',
    body: 'Start with the operational bottleneck, the people using the system, and the outcome that actually matters before picking tools.',
  },
  {
    step: '02',
    title: 'Model the data first',
    body: 'Design clean relational schemas, constraints, and entity relationships early so interfaces and APIs stay predictable as requirements evolve.',
  },
  {
    step: '03',
    title: 'Ship in small iterations',
    body: 'Break features into reviewable vertical slices, validate them early, and keep the application deployable throughout development.',
  },
  {
    step: '04',
    title: 'Test before deployment',
    body: 'Verify critical user journeys manually and with automated checks so regressions are caught before reaching real users.',
  },
  {
    step: '05',
    title: 'Document clearly',
    body: 'Write clear setup notes, schema decisions, and API contracts so teammates and clients can maintain the system confidently.',
  },
];

export function AboutPage() {
  usePageSeo({
    title: 'About',
    description:
      'Learn about Ibrahim Shelukindo, his roots in Arusha, Tanzania, Computer Science and Business Analytics studies in Pune, India, and engineering approach.',
    path: '/about',
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[var(--accent)]">About</p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
            Building practical software shaped by two markets.
          </h1>

          <div className="mt-8 space-y-5 text-base leading-[1.7] text-[var(--muted)] max-w-[66ch]">
            <p>
              I am Ibrahim Shelukindo, a Full Stack Developer originally from Arusha, Tanzania,
              currently studying Computer Science with a minor in Business Analytics at FLAME
              University in Pune, India.
            </p>
            <p>
              I gravitate toward full-stack engineering because it lets me own a problem end to
              end—from structuring a PostgreSQL schema and writing API logic in Node.js or Go, to
              building clean React interfaces that real staff, customers, and business owners rely
              on every day.
            </p>
            <p>
              Studying Computer Science alongside Business Analytics shapes how I approach
              engineering. Rather than building features for their own sake, I look closely at how
              raw data moves through an organization, where manual coordination creates friction,
              and how structured systems turn messy inputs into reliable tools.
            </p>
            <p>
              Being fluent in both English and Swahili gives me a grounded perspective across East
              African and international teams. Through Tanzania Apps Solutions (TAS), I have worked
              directly with Tanzanian businesses in construction, tourism, dining, retail, and
              fashion—translating real commercial needs into fast, dependable web products.
            </p>
            <p>
              Right now, I am focused on deepening my craft in backend architecture, relational data
              modeling, and production web delivery, and I am open to software engineering
              internships, graduate roles, and thoughtful freelance collaborations.
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <ProfilePhoto className="aspect-[4/4] w-full" />

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-display text-sm font-semibold text-[var(--ink)]">Quick facts</h2>
            <dl className="mt-4 divide-y divide-[var(--border)] text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--muted)]">Base</dt>
                <dd className="text-right font-medium text-[var(--ink)]">Arusha, Tanzania</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--muted)]">Studying in</dt>
                <dd className="text-right font-medium text-[var(--ink)]">Pune, India</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--muted)]">Languages</dt>
                <dd className="text-right font-medium text-[var(--ink)]">English, Swahili</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[var(--muted)]">Freelance founder of</dt>
                <dd className="text-right font-medium text-[var(--ink)]">
                  <a
                    href={siteConfig.tas.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline"
                  >
                    Tanzania Apps Solutions
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Education */}
      <FadeIn className="mt-20 border-t border-[var(--border)] pt-16">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
          Education
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {educationItems.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <p className="font-mono text-xs text-[var(--muted)] tabular-nums">{edu.dates}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[var(--ink)]">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {edu.institution} · {edu.location}
              </p>
              {edu.notes && (
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{edu.notes}</p>
              )}
            </div>
          ))}
        </div>
      </FadeIn>

      {/* How I work */}
      <FadeIn className="mt-20 border-t border-[var(--border)] pt-16">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
          How I work
        </h2>
        <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {workingPrinciples.map((item) => (
            <div
              key={item.step}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="font-mono text-xs text-[var(--accent)] tabular-nums md:col-span-1">
                {item.step}
              </div>
              <h3 className="font-display text-base font-semibold text-[var(--ink)] md:col-span-4">
                {item.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--muted)] md:col-span-7">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* CTA */}
      <FadeIn className="mt-20 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
              Want to see the systems in detail?
            </h2>
            <p className="mt-2 text-[15px] text-[var(--muted)]">
              Explore selected case studies or reach out directly to talk about a role or project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              View projects
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Contact
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
