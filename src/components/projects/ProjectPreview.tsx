import { Briefcase, MessageCircle, Sparkles, Users } from 'lucide-react';
import type { Project } from '../../types/portfolio';

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.image) {
    return (
      <div className="project-preview project-preview-image">
        <img
          src={project.image}
          alt={project.imageAlt ?? `${project.title} project preview`}
          className="h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
        <div className="project-image-sheen" aria-hidden="true" />
      </div>
    );
  }

  if (project.preview === 'jobs') {
    return (
      <div className="project-preview project-preview-social">
        <div className="absolute inset-0 cyber-grid opacity-35" aria-hidden="true" />
        <div className="relative w-full space-y-3">
          {[92, 84, 71].map((match) => (
            <div
              key={match}
              className="flex items-center gap-3 rounded-2xl border border-border bg-background/75 p-4 shadow-xl"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan/15 text-cyan">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-1.5 w-2/3 rounded-full bg-primary/55" />
                <div className="h-1 w-1/3 rounded-full bg-border" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-violet/30 bg-violet/10 px-2 py-1 font-mono text-[11px] text-violet">
                <Sparkles className="h-3 w-3" />
                {match}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview-social">
      <div className="absolute inset-0 cyber-grid opacity-35" aria-hidden="true" />
      <div className="relative grid w-full grid-cols-[0.9fr_1.1fr] gap-3 sm:gap-4">
        <div className="rounded-2xl border border-border bg-background/75 p-4 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan/35 to-violet/30" />
            <div>
              <div className="h-1.5 w-16 rounded-full bg-primary/55" />
              <div className="mt-1.5 h-1 w-10 rounded-full bg-border" />
            </div>
          </div>
          <div className="mt-4 aspect-video rounded-xl border border-border bg-gradient-to-br from-blue/20 via-cyan/10 to-violet/25" />
          <div className="mt-3 flex gap-4 text-cyan">
            <MessageCircle className="h-4 w-4" />
            <Users className="h-4 w-4 text-violet" />
          </div>
        </div>
        <div className="space-y-3">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-border bg-background/75 p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-cyan/15" />
                <div className="h-1.5 w-16 rounded-full bg-primary/45" />
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-border" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-border" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
