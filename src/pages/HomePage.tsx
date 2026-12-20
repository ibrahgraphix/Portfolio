import {Link} from 'react-router-dom';
import {ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail} from 'lucide-react';
import {siteConfig} from '../config/site';
import {projects} from '../data/projects';
import {experienceItems} from '../data/experience';
import {skillCategories} from '../data/skills';
import {usePageSeo} from '../lib/seo';
import {ProfilePhoto} from '../components/ProfilePhoto';
import {ProjectCard} from '../components/ProjectCard';
import {FadeIn} from '../components/Motion';

export function HomePage() {
  usePageSeo({
    title: siteConfig.title,
    description:
      'Portfolio of Ibrahim Shelukindo, a Full Stack Developer building reliable web systems with React, Node.js, TypeScript, Go, and PostgreSQL across India and Tanzania.',
    path: '/',
  });

  const featuredProjects = projects.filter((p) => p.featured);
  const internships = experienceItems.filter((item) => item.type === 'internship');
  const previewCategories = skillCategories.slice(0, 4);

  return (
    <div>
      {/* 1. Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs text-[var(--accent)]">
              {siteConfig.availabilityText}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.6vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
              Full Stack Developer building reliable web systems.
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              I build production-ready applications with React, TypeScript, Node.js, Go, and
              PostgreSQL—shipping internal university systems, booking platforms, e-commerce apps,
              and data pipelines across India and Tanzania.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                View projects
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>

              <a
                href={siteConfig.cvPath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex items-center gap-1">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
              >
                <Github className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email Ibrahim Shelukindo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
              >
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </a>
              <span className="ml-2 font-mono text-xs text-[var(--muted)]">
                {siteConfig.locationShort}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProfilePhoto className="aspect-[4/3] w-full lg:h-full lg:aspect-auto lg:min-h-[380px]" />
          </div>
        </div>
      </section>

      {/* 2. Fact strip */}
      <section aria-label="Highlights" className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {siteConfig.factStrip.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-xl">
                {item.value}
              </div>
              <div className="text-sm text-[var(--muted)]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                Selected projects
              </h2>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[var(--muted)]">
                Recent full-stack platforms built for real operational needs across Tanzania and
                India.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
            >
              View all projects
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </FadeIn>

        <div className="mt-10 space-y-6">
          {featuredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} featured priority={index === 0} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 4. Tech stack preview */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                  Technical stack
                </h2>
                <p className="mt-2 max-w-[60ch] text-[15px] text-[var(--muted)]">
                  Practical tools used across shipped web applications, backend APIs, and data
                  pipelines.
                </p>
              </div>
              <Link
                to="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
              >
                See full skills
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {previewCategories.map((category) => (
                <div
                  key={category.id}
                  className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="font-display text-sm font-semibold text-[var(--ink)] sm:col-span-3">
                    {category.name}
                  </div>
                  <div className="font-mono text-sm leading-relaxed text-[var(--muted)] sm:col-span-9">
                    {category.skills.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Experience snapshot */}
      <section className="border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                  Experience snapshot
                </h2>
                <p className="mt-2 max-w-[60ch] text-[15px] text-[var(--muted)]">
                  Three developer internships building internal systems, data pipelines, and client
                  websites.
                </p>
              </div>
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
              >
                See full experience
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {internships.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-6"
                >
                  <div className="font-mono text-xs text-[var(--muted)] tabular-nums md:col-span-3 md:pt-1">
                    {item.dates}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                      {item.role}{' '}
                      <span className="font-normal text-[var(--muted)]">
                        at {item.organization}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.bullets[0]}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 6. Freelance note */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[62ch]">
                <p className="font-mono text-xs text-[var(--accent)]">Freelance note</p>
                <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                  {siteConfig.tas.name}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
                  I also run TAS, building websites, web systems, and mobile apps for Tanzanian
                  businesses—including Pasho Tours &amp; Safaris, Saheel&apos;s Barbeque, Jessi
                  Collections, and Gaza Boe.
                </p>
              </div>
              <a
                href={siteConfig.tas.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap shrink-0"
              >
                Visit TAS website
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 7. Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="border-t border-[var(--border)] pt-16 text-center">
            <h2 className="mx-auto max-w-xl font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--muted)]">
              Looking for a full-stack developer for an internship, graduate role, or freelance
              product build? Send a note directly and I will respond promptly.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                Email Ibrahim
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
