import rawProjects from './components/portfolio/projects.json';
import type {
  Project,
  ProjectWithDetail,
  RouteMatch,
  SectionId,
} from './types.ts';

const projects = rawProjects as Project[];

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
export function startTime(dateStr: string): number {
  const [mon, year] = dateStr.split(' - ')[0].trim().split(/\s+/);
  const m = MONTHS[mon.slice(0, 3).toLowerCase()];
  const y = parseInt(year, 10);
  return Number.isNaN(y) || m === undefined ? 0 : new Date(y, m, 1).getTime();
}

// Section routes. They all render the same one-page layout; the path decides
// which section is scrolled into view (and the URL follows the scroll).
export const SECTIONS: readonly SectionId[] = [
  'about',
  'experience',
  'projects',
  'contact',
];
export const HOME_PATHS: readonly string[] = [
  '/',
  ...SECTIONS.map((s) => `/${s}`),
];

export const pathForSection = (section: SectionId | ''): string =>
  section ? `/${section}` : '/';

export function sectionFromPath(path: string): SectionId | '' {
  const s = path.slice(1) as SectionId;
  if (SECTIONS.includes(s)) return s;
  if (path.startsWith('/projects/')) return 'projects';
  return '';
}

/** A project gets its own page when it has both a slug and a detail object. */
export const hasDetail = (p: Project): p is ProjectWithDetail =>
  Boolean(p.slug && p.detail);

// Match the main-page display order: featured projects first (newest → oldest),
// followed by archive projects (newest → oldest).
export const detailProjects: ProjectWithDetail[] = projects
  .filter(hasDetail)
  .sort((a, b) => {
    const featDiff = Number(b.featured === true) - Number(a.featured === true);
    return featDiff !== 0 ? featDiff : startTime(b.date) - startTime(a.date);
  });

export const findProject = (slug: string): ProjectWithDetail | undefined =>
  detailProjects.find((p) => p.slug === slug);

export const projectPath = (p: ProjectWithDetail): string =>
  `/projects/${p.slug}`;

export function matchRoute(path: string): RouteMatch {
  if (HOME_PATHS.includes(path)) {
    return { type: 'home', section: sectionFromPath(path) };
  }
  const m = path.match(/^\/projects\/([^/]+)$/);
  if (m) {
    const project = findProject(m[1]);
    if (project) return { type: 'project', project };
  }
  return { type: 'notfound' };
}

export const allPaths = (): string[] => [
  ...HOME_PATHS,
  ...detailProjects.map(projectPath),
];
