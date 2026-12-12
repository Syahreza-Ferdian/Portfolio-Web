import rawProjects from './components/portfolio/projects.json';
import type {
  Project,
  ProjectWithDetail,
  RouteMatch,
  SectionId,
} from './types.ts';

const projects = rawProjects as Project[];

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

export const detailProjects: ProjectWithDetail[] = projects.filter(hasDetail);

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
