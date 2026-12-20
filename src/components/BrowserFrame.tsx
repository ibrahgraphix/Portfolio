import type {ReactNode} from 'react';

interface BrowserFrameProps {
  urlLabel: string;
  children: ReactNode;
  className?: string;
}

export function BrowserFrame({urlLabel, children, className = ''}: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--bg)] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
        </div>
        <div className="truncate font-mono text-[11px] text-[var(--muted)]">
          {urlLabel}
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
