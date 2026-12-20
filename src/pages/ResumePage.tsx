import {Download, Printer} from 'lucide-react';
import {siteConfig} from '../config/site';
import {educationItems, experienceItems} from '../data/experience';
import {projects} from '../data/projects';
import {skillCategories} from '../data/skills';
import {usePageSeo} from '../lib/seo';

export function ResumePage() {
  usePageSeo({
    title: 'Resume',
    description:
      'Printable web resume and CV of Ibrahim Shelukindo, Full Stack Developer (Computer Science student, Business Analytics minor).',
    path: '/resume',
  });

  const technicalSkills = skillCategories.filter((cat) => cat.id !== 'soft-skills');
  const softSkills = skillCategories.find((cat) => cat.id === 'soft-skills');

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="no-print mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[var(--accent)]">Resume</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
            Curriculum Vitae
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] whitespace-nowrap cursor-pointer"
          >
            <Printer className="h-4 w-4" strokeWidth={1.75} />
            Print / Save PDF
          </button>
          <a
            href={siteConfig.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
            Download PDF
          </a>
        </div>
      </div>

      {/* Print-friendly CV sheet */}
      <div className="resume-sheet rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <header className="border-b border-[var(--border)] pb-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            {siteConfig.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[var(--accent)]">
            {siteConfig.title} · {siteConfig.roleSubtitle}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
            <span>{siteConfig.locationShort}</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--ink)]">
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              github.com/ibrahgraphix
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              linkedin.com/in/ibrahim-shelukindo-a8a496225
            </a>
          </div>
        </header>

        <section className="mt-6 print-avoid-break">
          <h3 className="font-mono text-xs font-medium text-[var(--muted)]">Summary</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">{siteConfig.summary}</p>
        </section>

        <section className="mt-8">
          <h3 className="border-b border-[var(--border)] pb-2 font-mono text-xs font-medium text-[var(--muted)]">
            Experience
          </h3>
          <div className="mt-4 space-y-5">
            {experienceItems.map((item) => (
              <div key={item.id} className="print-avoid-break">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-display text-sm font-semibold text-[var(--ink)]">
                    {item.role} — <span className="font-normal">{item.organization}</span>
                  </h4>
                  <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    {item.location} · {item.dates}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span aria-hidden="true">–</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 print-avoid-break">
          <h3 className="border-b border-[var(--border)] pb-2 font-mono text-xs font-medium text-[var(--muted)]">
            Education
          </h3>
          <div className="mt-4 space-y-3">
            {educationItems.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--ink)]">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-[var(--muted)]">
                    {edu.institution}, {edu.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                  {edu.dates}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h3 className="border-b border-[var(--border)] pb-2 font-mono text-xs font-medium text-[var(--muted)]">
            Selected Projects
          </h3>
          <div className="mt-4 space-y-3">
            {projects.slice(0, 6).map((project) => (
              <div key={project.slug} className="print-avoid-break">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-display text-sm font-semibold text-[var(--ink)]">
                    {project.title}
                  </h4>
                  <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    {project.timeline}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">{project.summary}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                  {project.stack.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 print-avoid-break">
          <h3 className="border-b border-[var(--border)] pb-2 font-mono text-xs font-medium text-[var(--muted)]">
            Technical Skills &amp; Languages
          </h3>
          <dl className="mt-4 space-y-2 text-sm">
            {technicalSkills.map((cat) => (
              <div key={cat.id} className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                <dt className="font-medium text-[var(--ink)] sm:col-span-3">{cat.name}</dt>
                <dd className="text-[var(--muted)] sm:col-span-9">{cat.skills.join(', ')}</dd>
              </div>
            ))}
            {softSkills && (
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                <dt className="font-medium text-[var(--ink)] sm:col-span-3">{softSkills.name}</dt>
                <dd className="text-[var(--muted)] sm:col-span-9">
                  {softSkills.skills.join(', ')}
                </dd>
              </div>
            )}
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
              <dt className="font-medium text-[var(--ink)] sm:col-span-3">Languages</dt>
              <dd className="text-[var(--muted)] sm:col-span-9">
                {siteConfig.languages.join(', ')}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
