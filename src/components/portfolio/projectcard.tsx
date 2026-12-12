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
    <div className="flex flex-wrap items-center gap-4 md:justify-end">
      {hasDetail(project) && (
        <DetailLink
          project={project}
          className="inline-flex min-h-11 min-w-11 items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80 sm:min-h-7 sm:min-w-0"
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
      className="inline-flex min-h-11 min-w-11 items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-accent sm:min-h-7 sm:min-w-0"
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
export function FeaturedProject({ project }: { project: Project }) {
  const { title, date, description, techStack } = project;
  return (
    <article
      data-reveal
      className="border-t border-line py-8 last:border-b sm:py-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-mono text-xs text-dim">{date}</p>
        <Actions project={project} />
      </div>

      <h4 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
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

      <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-mute">
        {description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {techStack.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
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
      <article className="grid gap-x-8 gap-y-2 py-4 md:grid-cols-[9rem_1fr_auto] md:items-baseline">
        <p className="font-mono text-xs text-dim">{date}</p>

        <div className="min-w-0">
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
            className={`mt-1.5 max-w-[65ch] text-sm leading-relaxed text-mute ${
              open ? '' : 'line-clamp-2'
            }`}
          >
            {description}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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
            aria-label={`${open ? 'Show less' : 'Show more'} about ${title}`}
            onClick={() => setOpen((v) => !v)}
            className="mt-2.5 inline-flex min-h-11 min-w-11 items-center gap-1 font-mono text-[11px] text-dim transition-colors hover:text-accent sm:min-h-7 sm:min-w-0"
          >
            {open ? 'less' : 'more'}
            <ChevronDown
              className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div>
          <Actions project={project} />
        </div>
      </article>
    </li>
  );
}
