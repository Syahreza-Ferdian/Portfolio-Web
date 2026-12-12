import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Lock,
  Mail,
} from 'lucide-react';
import CvModal from '../cv-modal.tsx';
import { Link } from '../../router.tsx';
import { useReveal } from '../../hooks.ts';
import Gallery from './gallery.tsx';
import { detailProjects, projectPath } from '../../routes.ts';
import type {
  ProjectFeature,
  ProjectTimelinePhase,
  ProjectWithDetail,
} from '../../types.ts';

const toArray = <T,>(v: T | T[] | undefined | null): T[] =>
  v == null ? [] : Array.isArray(v) ? v : [v];

/** "Nov 2025 - Now" → { start: 'Nov 2025', end: 'Present', ongoing: true } */
function parseRange(date: string) {
  const clean = date.replace(/\(.*?\)/g, '').trim();
  const [start, end] = clean.split(' - ').map((x) => x.trim());
  return {
    start,
    end: !end ? start : /^(now|present)$/i.test(end) ? 'Present' : end,
    ongoing: /^(now|present)$/i.test(end ?? ''),
  };
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section
      data-reveal
      aria-label={label}
      className="grid gap-4 border-t border-line py-8 sm:py-10 md:grid-cols-12 md:gap-10"
    >
      <div className="md:col-span-3">
        <h2 className="text-base font-medium text-ink">{label}</h2>
      </div>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </section>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-4 pr-4">
      <dt className="label">{label}</dt>
      <dd className="mt-1.5 text-sm text-ink">{children}</dd>
    </div>
  );
}

function Prose({ text }: { text: string | string[] }) {
  return (
    <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-mute sm:text-[17px]">
      {toArray(text).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}

function Timeline({
  date,
  phases,
}: {
  date: string;
  phases?: ProjectTimelinePhase[];
}) {
  const range = parseRange(date);

  if (phases?.length) {
    return (
      <ol className="relative">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-line"
        />
        {phases.map((ph, i) => (
          <li key={i} className="relative grid gap-1 pb-8 pl-9 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[5px] h-[15px] w-[15px] border border-line-strong bg-bg"
            >
              {i === phases.length - 1 && range.ongoing && (
                <span className="absolute inset-[3px] bg-accent" />
              )}
            </span>
            <p className="font-mono text-xs text-accent">{ph.period}</p>
            <h3 className="text-base font-medium text-ink">{ph.title}</h3>
            {ph.description && (
              <p className="max-w-[65ch] text-sm leading-relaxed text-mute">
                {ph.description}
              </p>
            )}
          </li>
        ))}
      </ol>
    );
  }

  // No phases supplied: show the start → end range from the project date
  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between font-mono text-xs text-ink">
        <span>{range.start}</span>
        <span className={range.ongoing ? 'text-accent' : ''}>{range.end}</span>
      </div>
      <div className="relative mt-3 h-px bg-line-strong">
        <span className="line-grow-x absolute inset-0 origin-left bg-accent" />
        <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] bg-accent" />
        <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] bg-accent" />
      </div>
    </div>
  );
}

function ProjectDetail({ project }: { project: ProjectWithDetail }) {
  const [cvOpen, setCvOpen] = useState(false);
  const { title, date, description, repositoryLink, techStack, detail } =
    project;
  useReveal();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project.slug]);

  const range = parseRange(date);
  const status =
    detail.status ??
    (/discontinue/i.test(date)
      ? 'Discontinued'
      : range.ongoing
        ? 'In progress'
        : 'Completed');

  const features: ProjectFeature[] = toArray(detail.features).map((f) =>
    typeof f === 'string' ? { title: f } : f
  );
  const stackGroups: Array<[string, string[]]> = detail.stack
    ? Object.entries(detail.stack)
    : [['Technologies', techStack]];

  const idx = detailProjects.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? detailProjects[idx - 1] : null;
  const next = idx < detailProjects.length - 1 ? detailProjects[idx + 1] : null;

  const links = toArray(detail.links);

  return (
    <article className="container-x pb-24 pt-10 sm:pt-14">
      <Link
        to="/projects"
        data-reveal
        className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-mute transition-colors hover:text-accent sm:min-h-7"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        all projects
      </Link>

      <header className="mt-10 max-w-4xl">
        <h1
          data-reveal
          className="text-balance text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
        >
          {title}
        </h1>
        <p
          data-reveal
          style={{ '--d': '140ms' }}
          className="mt-5 max-w-[65ch] text-lg leading-relaxed text-mute"
        >
          {detail.tagline || description}
        </p>
      </header>

      <dl
        data-reveal
        style={{ '--d': '200ms' }}
        className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4"
      >
        <Meta label="Role">{detail.role ?? '—'}</Meta>
        <Meta label="Timeline">{date}</Meta>
        <Meta label="Status">{status}</Meta>
        <Meta label="Repository">
          {repositoryLink ? (
            <a
              href={repositoryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-ink transition-colors hover:text-accent sm:min-h-0"
            >
              View source
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-dim">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {detail.repositoryLabel ?? 'Private repository'}
            </span>
          )}
        </Meta>
      </dl>

      <div className="mt-8">
        {detail.problem && (
          <Block label="Problem">
            <Prose text={detail.problem} />
          </Block>
        )}

        {detail.solution && (
          <Block label="Solution">
            <Prose text={detail.solution} />
          </Block>
        )}

        {detail.images && detail.images.length > 0 && (
          <Block label="Preview">
            <Gallery images={detail.images} note={detail.imagesNote} />
          </Block>
        )}

        {features.length > 0 && (
          <Block label="Key features">
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {features.map((f, i) => (
                <li
                  key={i}
                  className="group border-t border-line pt-4 transition-colors duration-200 hover:border-accent/45"
                >
                  <h3 className="text-base font-medium text-ink">{f.title}</h3>
                  {f.description && (
                    <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-mute transition-colors duration-200 group-hover:text-ink/90">
                      {f.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block label="Timeline">
          <Timeline date={date} phases={detail.timeline} />
        </Block>

        <Block label="Tech stack">
          <div className="space-y-5">
            {stackGroups.map(([group, items]) => (
              <div
                key={group}
                className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                {stackGroups.length > 1 && (
                  <p className="label pt-1">{group}</p>
                )}
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <li key={t} className="tag text-xs!">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        {links.length > 0 && (
          <Block label="Links">
            <ul className="space-y-2 font-mono text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-11 items-center text-ink hover:text-accent sm:min-h-0"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>

      {(prev || next) && (
        <nav
          aria-label="More projects"
          className="mt-8 grid border-y border-line sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={projectPath(prev)}
              className="group min-w-0 border-b border-line p-6 transition-colors hover:bg-surface sm:border-b-0 sm:border-r"
            >
              <p className="label flex items-center gap-2">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" /> previous
              </p>
              <p className="mt-2 text-base font-medium text-ink group-hover:text-accent">
                {prev.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={projectPath(next)}
              className="group min-w-0 p-6 text-left transition-colors hover:bg-surface sm:text-right"
            >
              <p className="label flex items-center gap-2 sm:justify-end">
                next <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </p>
              <p className="mt-2 text-base font-medium text-ink group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p className="max-w-[65ch] text-sm text-mute">
          Interested in this work or hiring for a backend or full-stack role?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setCvOpen(true)}
            className="btn btn-ghost"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            View CV
          </button>
          <Link to="/contact" className="btn btn-primary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </Link>
        </div>
      </div>

      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
    </article>
  );
}

export default ProjectDetail;
