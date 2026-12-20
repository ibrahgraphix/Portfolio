import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import type {Project} from '../data/projects';
import {ProjectVisual} from './ProjectVisual';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  priority?: boolean;
}

export function ProjectCard({project, featured = false, priority = false}: ProjectCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 ${
        featured ? 'md:flex-row md:items-stretch' : ''
      }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`block overflow-hidden border-b border-[var(--border)] ${
          featured ? 'md:w-[52%] md:shrink-0 md:border-b-0 md:border-r' : ''
        }`}
      >
        <ProjectVisual
          project={project}
          priority={priority}
          fit={project.category === 'Mobile Apps' ? 'contain' : 'cover'}
          aspectClass={featured ? 'aspect-[16/10] md:h-full md:aspect-auto' : 'aspect-[16/10]'}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--muted)]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            {project.isConfidential && (
              <>
                <span aria-hidden="true">·</span>
                <span>Internal</span>
              </>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[var(--ink)]">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
            {project.impactLine}
          </p>

          <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--muted)]">
            {project.stack.slice(0, 5).join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5 pt-4 border-t border-[var(--border)]">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
          >
            Case study
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
            >
              Live site
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
