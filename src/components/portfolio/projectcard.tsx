import { useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Lock } from 'lucide-react';
import { Link, saveHomeScroll } from '../../router.tsx';
import { hasDetail, projectPath } from '../../routes.ts';
import type { Project, ProjectWithDetail } from '../../types.ts';

interface DetailLinkProps {
  project: ProjectWithDetail;
  children: ReactNode;
  className?: string;
}

function DetailLink({ project, children, className = '' }: DetailLinkProps) {
  return (
    <Link
      to={projectPath(project)}
      onClick={saveHomeScroll}
      className={className}
    >
      {children}
    </Link>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-4 md:justify-end">
      {hasDetail(project) && (
        <DetailLink
          project={project}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
        >
          details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </DetailLink>
      )}
      <RepoLink href={project.repositoryLink} title={project.title} />
    </div>
  );
}

function RepoLink({ href, title }: { href: string; title: string }) {
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`repo: ${title} (opens in new tab)`}
      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-accent"
    >
      repo
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  ) : (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-dim">
      <Lock className="h-3 w-3" aria-hidden="true" />
      private
    </span>
  );
}

/** Large entry for highlighted work */
export function FeaturedProject({
  number,
  project,
}: {
  number: string;
  project: Project;
}) {
  const { title, date, description, techStack } = project;
  return (
    <article
      data-reveal
      className="group relative grid gap-6 border-t border-line py-9 transition-colors last:border-b hover:bg-surface/60 md:grid-cols-12 md:gap-8 md:px-4"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100"
      />
      <div className="md:col-span-3">
        <p className="font-mono text-xs text-accent">F-{number}</p>
        <p className="mt-2 font-mono text-xs text-dim">{date}</p>
      </div>
      <div className="md:col-span-9">
        <div className="flex items-start justify-between gap-4">
          <h4 className="text-xl font-medium leading-snug text-ink sm:text-2xl">
            {hasDetail(project) ? (
              <DetailLink
                project={project}
                className="transition-colors hover:text-accent"
              >
                {title}
              </DetailLink>
            ) : (
              title
            )}
          </h4>
          <Actions project={project} />
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mute sm:text-[15px]">
          {description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {techStack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Compact row for the full archive */
export function ProjectRow({
  project,
  delay,
}: {
  project: Project;
  delay: number;
}) {
  const [open, setOpen] = useState(false);
  const { title, date, description, techStack } = project;
  const panelId = `proj-${title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;

  return (
    <li className="enter border-b border-line" style={{ '--d': `${delay}ms` }}>
      <article className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-12 md:items-baseline md:px-4">
        <p className="font-mono text-xs text-dim md:col-span-3">{date}</p>

        <div className="md:col-span-7">
          <h4 className="text-base font-medium leading-snug text-ink">
            {hasDetail(project) ? (
              <DetailLink
                project={project}
                className="transition-colors hover:text-accent"
              >
                {title}
              </DetailLink>
            ) : (
              title
            )}
          </h4>
          <p
            id={panelId}
            className={`mt-2 text-sm leading-relaxed text-mute ${
              open ? '' : 'line-clamp-2'
            }`}
          >
            {description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {techStack.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-dim transition-colors hover:text-accent"
          >
            {open ? 'less' : 'more'}
            <ChevronDown
              className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="md:col-span-2">
          <Actions project={project} />
        </div>
      </article>
    </li>
  );
}
