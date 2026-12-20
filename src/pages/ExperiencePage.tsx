import {ArrowUpRight, Download} from 'lucide-react';
import {siteConfig} from '../config/site';
import {educationItems, experienceItems} from '../data/experience';
import {usePageSeo} from '../lib/seo';
import {FadeIn} from '../components/Motion';

export function ExperiencePage() {
  usePageSeo({
    title: 'Experience',
    description:
      'Software engineering internships, freelance development through Tanzania Apps Solutions, earlier operations experience, and education of Ibrahim Shelukindo.',
    path: '/experience',
  });

  const primaryExperience = experienceItems.filter((item) => item.type !== 'earlier');
  const earlierExperience = experienceItems.filter((item) => item.type === 'earlier');

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[var(--accent)]">Experience</p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
            Work history &amp; education
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)]">
            Hands-on engineering experience spanning university systems, data pipelines, automated
            QA, and client software delivery.
          </p>
        </div>
        <a
          href={siteConfig.cvPath}
          download
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" strokeWidth={1.75} />
          Download CV
        </a>
      </div>

      {/* Main vertical timeline */}
      <section className="mt-14">
        <div className="relative space-y-10 border-l border-[var(--border)] pl-6 sm:pl-8">
          {primaryExperience.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] sm:-left-[37px]"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                  {item.role}
                </h2>
                <span className="font-mono text-xs text-[var(--muted)] tabular-nums whitespace-nowrap">
                  {item.dates}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
                <span className="font-medium text-[var(--ink)]">{item.organization}</span>
                <span aria-hidden="true">·</span>
                <span>{item.location}</span>
              </div>

              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[var(--muted)] max-w-[68ch]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted)]/50" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-[var(--muted)]">
                  {item.tags.join(' · ')}
                </p>

                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
                  >
                    {item.link.label}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Earlier experience */}
      <FadeIn className="mt-20 border-t border-[var(--border)] pt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
          Earlier experience
        </h2>
        <div className="mt-6 space-y-6">
          {earlierExperience.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                  {item.role}{' '}
                  <span className="font-normal text-[var(--muted)]">
                    · {item.organization}, {item.location}
                  </span>
                </h3>
                <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                  {item.dates}
                </span>
              </div>
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--muted)]">
                {item.bullets.join(' ')}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Education */}
      <FadeIn className="mt-16 border-t border-[var(--border)] pt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
          Education
        </h2>
        <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {educationItems.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  {edu.institution} · {edu.location}
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--muted)] tabular-nums whitespace-nowrap">
                {edu.dates}
              </span>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}
