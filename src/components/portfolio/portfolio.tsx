import { useMemo, useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import SectionHead from '../section-head.tsx';
import { FeaturedProject, ProjectRow } from './projectcard.tsx';
import rawProjects from './projects.json';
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

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

// "Nov 2024 - Now" / "June 2023 - July 2023" → timestamp, without relying on
// engine-specific Date string parsing.
function startTime(dateStr: string): number {
  const [mon, year] = dateStr.split(' - ')[0].trim().split(/\s+/);
  const m = MONTHS[mon.slice(0, 3).toLowerCase()];
  const y = parseInt(year, 10);
  return Number.isNaN(y) || m === undefined ? 0 : new Date(y, m, 1).getTime();
}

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
      className="border-t border-line py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHead
          index="03"
          label="projects"
          title={
            <span id="projects-title">Selected work and experiments.</span>
          }
        >
          Backend services, full-stack applications, a mobile app, ML models and
          a few embedded and game-server projects.
        </SectionHead>

        {featured.length > 0 && (
          <div className="mb-20">
            <h3 data-reveal className="label mb-6 flex items-center gap-4">
              <span className="text-accent">03.1</span>
              Highlighted
              <span
                aria-hidden="true"
                className="rule-draw h-px flex-1 bg-line"
              />
            </h3>
            {featured.map((p, i) => (
              <FeaturedProject
                key={p.title}
                number={String(i + 1).padStart(2, '0')}
                project={p}
              />
            ))}
          </div>
        )}

        <div>
          <h3 data-reveal className="label mb-6 flex items-center gap-4">
            <span className="text-accent">03.2</span>
            Archive
            <span
              aria-hidden="true"
              className="rule-draw h-px flex-1 bg-line"
            />
          </h3>

          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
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
                  className={`border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    filter === f.id
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-line text-mute hover:border-line-strong hover:text-ink'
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
                className="inline-flex items-center gap-2 border border-line px-2.5 py-1.5 font-mono text-xs text-mute transition-colors hover:border-line-strong hover:text-ink"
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
