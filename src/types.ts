export type SectionId = 'about' | 'experience' | 'projects' | 'contact';

export interface ProjectFeature {
  title: string;
  description?: string;
}

export interface ProjectTimelinePhase {
  period: string;
  title: string;
  description?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ProjectDetailData {
  tagline?: string;
  role?: string;
  status?: string;
  repositoryLabel?: string;
  problem?: string | string[];
  solution?: string | string[];
  features?: Array<ProjectFeature | string>;
  timeline?: ProjectTimelinePhase[];
  stack?: Record<string, string[]>;
  images?: ProjectImage[];
  imagesNote?: string;
  links?: ProjectLink[];
}

export interface Project {
  title: string;
  featured?: boolean;
  date: string;
  description: string;
  repositoryLink: string;
  techStack: string[];
  slug?: string;
  detail?: ProjectDetailData;
}

export interface ProjectWithDetail extends Project {
  slug: string;
  detail: ProjectDetailData;
}

export interface Skill {
  title: string;
  description: string;
  icon?: string;
  techStack: string[];
}

export interface EducationHighlight {
  label: string;
  value: string;
  href?: string;
}

export interface EducationEntry {
  level: string;
  institution: string;
  location?: string;
  degree?: string;
  period: string;
  highlights?: EducationHighlight[];
}

export interface EducationData {
  primary: EducationEntry;
  earlier: EducationEntry[];
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

export interface NavLink {
  id: SectionId;
  label: string;
}

export type RouteMatch =
  | { type: 'home'; section: SectionId | '' }
  | { type: 'project'; project: ProjectWithDetail }
  | { type: 'notfound' };
