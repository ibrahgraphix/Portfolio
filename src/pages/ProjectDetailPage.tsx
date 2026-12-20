import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, ArrowUpRight, Lock} from 'lucide-react';
import {getAdjacentProjects, getProjectBySlug} from '../data/projects';
import {usePageSeo} from '../lib/seo';
import {BrowserFrame} from '../components/BrowserFrame';
import {PhoneFrame} from '../components/PhoneFrame';
import {ProjectVisual} from '../components/ProjectVisual';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {FadeIn} from '../components/Motion';
import {NotFoundPage} from './NotFoundPage';

export function ProjectDetailPage() {
  const {slug = ''} = useParams<{slug: string}>();
  const project = getProjectBySlug(slug);

  usePageSeo({
    title: project ? project.title : 'Project not found',
    description: project ? project.summary : 'The requested case study could not be found.',
    path: project ? `/projects/${project.slug}` : '/projects',
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const {prev, next} = getAdjacentProjects(project.slug);
  const urlBarLabel = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '')
    : project.isConfidential
    ? 'internal-system / generalized-preview'
    : `${project.slug}.app`;

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        All projects
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--muted)]">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.timeline}</span>
        </div>

        <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {project.summary}
        </p>

        {project.isConfidential && project.confidentialNote && (
          <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]">
            <Lock className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
            <span>{project.confidentialNote}</span>
          </div>
        )}

        <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[var(--border)] py-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs text-[var(--muted)]">Role</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--muted)]">Client / Context</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">{project.client}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--muted)]">Timeline</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)] tabular-nums">
              {project.timeline}
            </dd>
          </div>
        </dl>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                Visit live site
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap"
              >
                View source on GitHub
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
          </div>
        )}
      </header>

      {/* Hero visual */}
      <div className="mt-12">
        {project.category === 'Mobile Apps' ? (
          <PhoneFrame label={project.title}>
            <ProjectVisual project={project} aspectClass="h-full" priority />
          </PhoneFrame>
        ) : (
          <BrowserFrame urlLabel={urlBarLabel}>
            <ProjectVisual project={project} aspectClass="aspect-[16/9]" priority />
          </BrowserFrame>
        )}
        {project.galleryCaptions[0] && (
          <p className="mt-3 text-center text-xs text-[var(--muted)]">{project.galleryCaptions[0]}</p>
        )}
      </div>

      {/* Narrative sections */}
      <div className="mt-16 space-y-14">
        <FadeIn className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            Overview
          </h2>
          <p className="max-w-[66ch] text-[15px] leading-[1.7] text-[var(--muted)] md:col-span-8">
            {project.overview}
          </p>
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            The problem
          </h2>
          <p className="max-w-[66ch] text-[15px] leading-[1.7] text-[var(--muted)] md:col-span-8">
            {project.problem}
          </p>
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            Role &amp; responsibilities
          </h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-[var(--muted)] md:col-span-8 max-w-[66ch]">
            {project.responsibilities.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            The solution
          </h2>
          <div className="space-y-6 md:col-span-8 max-w-[66ch]">
            <p className="text-[15px] leading-[1.7] text-[var(--muted)]">{project.solution}</p>

            <div>
              <h3 className="font-display text-sm font-semibold text-[var(--ink)]">Key features</h3>
              <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted)]/50"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        {project.clientSites && project.clientSites.length > 0 && (
          <FadeIn className="border-t border-[var(--border)] pt-12">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              Client sites delivered
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.clientSites.map((site) => (
                <div
                  key={site.name}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p className="font-mono text-xs text-[var(--accent)]">{site.kind}</p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--ink)]">
                    {site.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {site.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* System architecture */}
        <FadeIn className="border-t border-[var(--border)] pt-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
            System architecture
          </h2>
          <div className="mt-6">
            <ArchitectureDiagram
              caption={project.architecture.caption}
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
            />
          </div>
        </FadeIn>

        {/* Tech stack */}
        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            Tech stack &amp; choices
          </h2>
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] md:col-span-8">
            {project.techChoices.map((choice) => (
              <div key={choice.name} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <div className="font-mono text-xs font-medium text-[var(--ink)] sm:col-span-4">
                  {choice.name}
                </div>
                <div className="text-sm leading-relaxed text-[var(--muted)] sm:col-span-8">
                  {choice.reason}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Challenges */}
        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            Challenges &amp; solutions
          </h2>
          <div className="space-y-5 md:col-span-8">
            {project.challenges.map((item) => (
              <div
                key={item.challenge}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <p className="text-sm font-semibold text-[var(--ink)]">{item.challenge}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.solution}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Outcome & Metrics (optional) */}
        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            Outcome
          </h2>
          <div className="space-y-6 md:col-span-8 max-w-[66ch]">
            <p className="text-[15px] leading-[1.7] text-[var(--muted)]">{project.outcome}</p>
            {project.metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div className="font-display text-xl font-bold text-[var(--ink)] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted)]">{metric.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        {/* What I learned */}
        <FadeIn className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)] md:col-span-4">
            What I learned
          </h2>
          <ul className="space-y-2.5 text-[15px] leading-relaxed text-[var(--muted)] md:col-span-8 max-w-[66ch]">
            {project.learned.map((lesson) => (
              <li key={lesson} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      {/* Previous / Next navigation */}
      <nav
        aria-label="Adjacent projects"
        className="mt-20 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            to={`/projects/${prev.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/50"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous project
            </div>
            <div className="mt-2 font-display text-base font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
              {prev.title}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            to={`/projects/${next.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-colors hover:border-[var(--accent)]/50 sm:text-right"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              Next project
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 font-display text-base font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
              {next.title}
            </div>
          </Link>
        )}
      </nav>

      {/* Bottom CTA */}
      <div className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
          Interested in working together?
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          I am open to internships, graduate roles, and select freelance engineering work.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            Get in touch
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50"
          >
            Browse all projects
          </Link>
        </div>
      </div>
    </article>
  );
}
