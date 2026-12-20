import {Link} from 'react-router-dom';
import {usePageSeo} from '../lib/seo';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page not found',
    description: 'The page you are looking for could not be found.',
    path: '/404',
  });

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm text-[var(--accent)] tabular-nums">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">
        The link you followed may be outdated or moved. Head back home or browse the project case
        studies.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          Back to home
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
        >
          View projects
        </Link>
      </div>
    </div>
  );
}
