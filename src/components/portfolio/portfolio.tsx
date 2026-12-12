import { useMemo, useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import SectionHead from '../section-head.tsx';
import { FeaturedProject, ProjectRow } from './projectcard.tsx';
import rawProjects from './projects.json';
import { startTime } from '../../routes.ts';
import type { Project } from '../../types.ts';

const projectsData = rawProjects as Project[];

interface FilterOption {
  id: string;
  label: string;
  matches?: string[];
}

const FILTERS: FilterOption[] = [
  { id: 'all', label: 'all' },
  { id: 'go', label: 'golang', matches: ['Golang'] },
  { id: 'php', label: 'laravel/php', matches: ['Laravel', 'PHP Native'] },
  {
    id: 'ts',
    label: 'ts/react',
    matches: ['TypeScript', 'React JS', 'Node.js'],
  },
  { id: 'java', label: 'java', matches: ['Java'] },
  { id: 'py', label: 'python/ml', matches: ['Python'] },
  {
    id: 'misc',
    label: 'iot/other',
    matches: ['ESP32', 'Pawn Programming', 'MQTT'],
  },
];

function Portfolio() {
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [filter, setFilter] = useState<string>('all');

  const featured = useMemo(
    () =>
      projectsData
        .filter((p) => p.featured === true)
        .sort((a, b) => startTime(b.date) - startTime(a.date)),
    []
  );

  const archive = useMemo(
    () => projectsData.filter((p) => p.featured !== true),
    []
  );

  const list = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter);
    const base =
      !f || !f.matches
        ? [...archive]
        : archive.filter((p) =>
            f.matches!.some((m) => p.techStack.includes(m))
          );
    return base.sort((a, b) =>
      sort === 'newest'
        ? startTime(b.date) - startTime(a.date)
        : startTime(a.date) - startTime(b.date)
    );
  }, [archive, filter, sort]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-line py-28 sm:py-36 lg:py-40"
    >
      <div className="container-x">
        <SectionHead
          title={
            <span id="projects-title">Selected work and experiments.</span>
          }
        >
          Backend services, full-stack applications, a mobile app, ML models and
          a few embedded and game-server projects.
        </SectionHead>

        {featured.length > 0 && (
          <div className="mb-14 sm:mb-16">
            <h3 data-reveal className="mb-5 text-lg font-medium text-ink">
              Highlighted
            </h3>
            {featured.map((p) => (
              <FeaturedProject key={p.title} project={p} />
            ))}
          </div>
        )}

        <div>
          <h3 data-reveal className="mb-5 text-lg font-medium text-ink">
            Archive
          </h3>

          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div
              role="group"
              aria-label="Filter projects by technology"
              className="flex flex-wrap gap-1.5"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-11 border px-3 py-1.5 font-mono text-xs transition-colors sm:min-h-8 sm:px-2.5 ${
                    filter === f.id
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-line-strong text-mute hover:border-ink hover:text-ink'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <span className="font-mono text-xs text-dim" aria-live="polite">
                {list.length} {list.length === 1 ? 'result' : 'results'}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSort((s) => (s === 'newest' ? 'oldest' : 'newest'))
                }
                className="inline-flex min-h-11 items-center gap-2 border border-line-strong px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-ink hover:text-ink sm:min-h-8 sm:px-2.5"
              >
                <ArrowDownUp
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                {sort === 'newest' ? 'newest first' : 'oldest first'}
              </button>
            </div>
          </div>

          <ul className="border-t border-line">
            {list.map((p, i) => (
              <ProjectRow
                key={`${filter}-${sort}-${p.title}`}
                project={p}
                delay={Math.min(i, 8) * 40}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
