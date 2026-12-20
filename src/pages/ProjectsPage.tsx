import {useState} from 'react';
import {projectCategories, projects, type ProjectCategory} from '../data/projects';
import {usePageSeo} from '../lib/seo';
import {ProjectCard} from '../components/ProjectCard';
import {FadeIn} from '../components/Motion';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  usePageSeo({
    title: 'Projects',
    description:
      'Case studies of web systems, mobile apps, e-commerce platforms, and client websites built by Ibrahim Shelukindo.',
    path: '/projects',
  });

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-[var(--accent)]">Projects</p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
          Selected work &amp; case studies
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          Full-stack platforms, internal university systems, mobile apps, and client websites
          shipped across Tanzania and India.
        </p>
      </div>

      {/* Interactive category filter controls */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mt-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 w-fit max-w-full"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--ink)]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
          <FadeIn key={project.slug} delay={Math.min(index * 0.04, 0.2)}>
            <ProjectCard project={project} priority={index < 2} />
          </FadeIn>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-[var(--muted)]">
          No projects found in this category.
        </p>
      )}
    </div>
  );
}
