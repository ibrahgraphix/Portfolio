import {useState} from 'react';
import type {Project} from '../data/projects';

interface ProjectVisualProps {
  project: Project;
  aspectClass?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

export function ProjectVisual({
  project,
  aspectClass = 'aspect-[16/10]',
  priority = false,
  fit = 'cover',
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!project.image || imgFailed) {
    return (
      <div
        className={`flex w-full flex-col items-center justify-center bg-[var(--accent-soft)] p-6 text-center ${aspectClass}`}
      >
        <p className="font-display text-lg font-semibold text-[var(--ink)]">
          {project.shortTitle}
        </p>
        <p className="mt-1 font-mono text-xs text-[var(--muted)]">{project.category}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[var(--bg)] ${aspectClass}`}>
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.025] ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        }`}
      />
    </div>
  );
}
