import {siteConfig} from '../config/site';
import {skillCategories} from '../data/skills';
import {usePageSeo} from '../lib/seo';
import {FadeIn} from '../components/Motion';

export function SkillsPage() {
  usePageSeo({
    title: 'Skills',
    description:
      'Technical skills, languages, frameworks, databases, testing, and workflow tools used by Ibrahim Shelukindo across shipped projects.',
    path: '/skills',
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-[var(--accent)]">Skills</p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
          Tools grounded in shipped work
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          No arbitrary percentage bars or ratings—just the technologies I use across internships,
          full-stack builds, and client deliveries.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <FadeIn key={category.id} delay={Math.min(index * 0.04, 0.2)}>
            <section className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                  {category.name}
                </h2>
                <p className="mt-3 font-mono text-sm leading-relaxed text-[var(--ink)]/90">
                  {category.skills.join(' · ')}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  <span className="font-medium text-[var(--ink)]">How I use it: </span>
                  {category.usageSummary}
                </p>
              </div>
            </section>
          </FadeIn>
        ))}
      </div>

      {siteConfig.currentlyLearning.length > 0 && (
        <FadeIn className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-base font-semibold text-[var(--ink)]">
            Currently learning / exploring
          </h2>
          <p className="mt-2 font-mono text-sm text-[var(--muted)]">
            {siteConfig.currentlyLearning.join(' · ')}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
