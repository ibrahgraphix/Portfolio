import type {ReactNode} from 'react';

interface PhoneFrameProps {
  label?: string;
  children: ReactNode;
  className?: string;
}

export function PhoneFrame({label, children, className = ''}: PhoneFrameProps) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative w-[270px] rounded-[2.8rem] border border-[var(--border)] bg-[var(--ink)] p-2.5 shadow-lg sm:w-[290px]">
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-28 h-9 w-[3px] rounded-full bg-[var(--border)]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-44 h-14 w-[3px] rounded-full bg-[var(--border)]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-full bg-[var(--border)]"
        />
        <div className="relative overflow-hidden rounded-[2.2rem] bg-black">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black"
          />
          <div className="aspect-[9/19] w-full">{children}</div>
        </div>
      </div>
      {label && (
        <p className="mt-4 font-mono text-[11px] text-[var(--muted)]">{label}</p>
      )}
    </div>
  );
}
