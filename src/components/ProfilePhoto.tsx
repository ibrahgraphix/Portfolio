import {useState} from 'react';
import {siteConfig} from '../config/site';

interface ProfilePhotoProps {
  className?: string;
}

export function ProfilePhoto({className = ''}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {!failed ? (
        <img
          src={siteConfig.profileImagePath}
          alt="Portrait of Ibrahim Shelukindo"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--accent-soft)] p-8 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--accent)]/25 bg-[var(--surface)] font-display text-3xl font-bold tracking-tight text-[var(--accent)]">
            {siteConfig.shortMark}
          </div>
          <p className="mt-5 font-display text-base font-semibold text-[var(--ink)]">
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--muted)]">
            {siteConfig.locationShort}
          </p>
        </div>
      )}
    </div>
  );
}
