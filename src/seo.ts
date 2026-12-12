import { LOCATION, SITE } from './site.ts';
import { matchRoute, projectPath } from './routes.ts';
import type { SectionId } from './types.ts';

const TITLE_SUFFIX = `${SITE.name}, Software Engineer`;
const OG_IMAGE = `${SITE.url}/og-image.png`;
const OG_ALT = `${SITE.name} — Software Engineer. Full-stack, backend first.`;

interface SectionMetaEntry {
  title: string;
  description: string;
}

const SECTION_META: Record<SectionId | '', SectionMetaEntry> = {
  '': {
    title: `${SITE.name} — Software Engineer | Laravel, Go & React`,
    description: `Portfolio of ${SITE.name}, a full-stack software engineer focused on backend: Laravel, Go, React, TypeScript, REST APIs and ERP systems.`,
  },
  about: {
    title: `About | ${TITLE_SUFFIX}`,
    description: `Background, education and technical focus of ${SITE.name}, a software engineer based in ${LOCATION.city}, ${LOCATION.country}.`,
  },
  experience: {
    title: `Experience | ${TITLE_SUFFIX}`,
    description: `Work, internship and teaching history of ${SITE.name}, from lab assistant to software engineer building enterprise systems.`,
  },
  projects: {
    title: `Projects | ${TITLE_SUFFIX}`,
    description: `Selected backend services, full-stack apps and experiments by ${SITE.name}, built with Laravel, Go, React and more.`,
  },
  contact: {
    title: `Contact | ${TITLE_SUFFIX}`,
    description: `Get in touch with ${SITE.name} about software engineering roles, backend architecture or freelance work.`,
  },
};

export const titleForSection = (section: SectionId | ''): string =>
  (SECTION_META[section] ?? SECTION_META['']).title;

const trim = (text: string, max = 155): string =>
  text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;

const imageMime = (src: string): string => {
  const lower = src.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  return 'image/webp';
};

const personNode = () => ({
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: SITE.name,
  givenName: 'Syahreza',
  familyName: 'Ferdian',
  url: `${SITE.url}/`,
  image: OG_IMAGE,
  email: `mailto:${SITE.email}`,
  jobTitle: 'Software Engineer',
  description:
    'Full-stack software engineer with a backend focus, building enterprise systems, REST APIs and web applications.',
  worksFor: { '@type': 'Organization', name: SITE.company },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Brawijaya' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: LOCATION.city,
    addressRegion: LOCATION.region,
    addressCountry: LOCATION.countryCode,
  },
  knowsAbout: [
    'Backend development',
    'REST API design',
    'Laravel',
    'Golang',
    'React',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'Docker',
    'Enterprise Resource Planning',
  ],
  sameAs: [
    'https://github.com/Syahreza-Ferdian',
    'https://gitlab.com/syahrezaferdian',
    'https://www.linkedin.com/in/syahreza-ferdian/',
    'https://stackoverflow.com/users/20017095',
    'https://www.hackerrank.com/syahrezaferdian',
  ],
});

const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  inLanguage: 'en',
  publisher: { '@id': `${SITE.url}/#person` },
});

export interface SeoImage {
  url: string;
  type: string;
  width: number;
  height: number;
  alt: string;
}

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'profile' | 'website';
  image?: SeoImage | null;
  graph: Record<string, unknown>[];
}

/** Everything that goes in <head> for a path. */
export function seoFor(path: string): SeoData {
  const route = matchRoute(path);

  if (route.type === 'project') {
    const p = route.project;
    const url = `${SITE.url}${projectPath(p)}`;
    const description = trim(p.detail.tagline || p.description);
    const title = `${p.title} — Project by ${SITE.name}`;
    const shot = p.detail.images?.[0];
    const image: SeoImage | null = shot
      ? {
          url: `${SITE.url}${shot.src}`,
          type: imageMime(shot.src),
          width: shot.width ?? 1600,
          height: shot.height ?? 900,
          alt: shot.alt,
        }
      : null;
    const work = {
      '@type': p.repositoryLink
        ? ['CreativeWork', 'SoftwareSourceCode']
        : 'CreativeWork',
      '@id': `${url}#project`,
      name: p.title,
      description,
      url,
      author: { '@id': `${SITE.url}/#person` },
      keywords: p.techStack.join(', '),
      inLanguage: 'en',
      ...(image ? { image: image.url } : {}),
      ...(p.repositoryLink ? { codeRepository: p.repositoryLink } : {}),
    };
    const crumbs = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE.url}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: `${SITE.url}/projects`,
        },
        { '@type': 'ListItem', position: 3, name: p.title, item: url },
      ],
    };
    return {
      title,
      description,
      canonical: url,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      image,
      graph: [websiteNode(), personNode(), work, crumbs],
    };
  }

  if (route.type === 'notfound') {
    return {
      title: `Page not found — ${SITE.name}`,
      description: 'This page does not exist.',
      canonical: `${SITE.url}/`,
      robots: 'noindex, follow',
      ogType: 'website',
      graph: [],
    };
  }

  // Section routes share one page, so they canonicalise to "/" to avoid
  // duplicate-content signals, while keeping a distinct title/description.
  const meta = SECTION_META[route.section];
  return {
    title: meta.title,
    description: meta.description,
    canonical: `${SITE.url}/`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    ogType: 'profile',
    graph: [
      websiteNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${SITE.url}/#profile`,
        url: `${SITE.url}/`,
        name: SECTION_META[''].title,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#person` },
        mainEntity: { '@id': `${SITE.url}/#person` },
      },
      personNode(),
    ],
  };
}

const esc = (s: string): string =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** HTML string for the <head> tags generated from seoFor(). */
export function headHtml(seo: SeoData): string {
  const img: SeoImage = seo.image ?? {
    url: OG_IMAGE,
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: OG_ALT,
  };
  const meta = (attr: string, key: string, content: string) =>
    `<meta ${attr}="${key}" content="${esc(content)}" data-seo />`;

  const tags = [
    `<title data-seo>${esc(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'author', SITE.name),
    meta('name', 'robots', seo.robots),
    `<link rel="canonical" href="${esc(seo.canonical)}" data-seo />`,
    meta('property', 'og:type', seo.ogType),
    ...(seo.ogType === 'profile'
      ? [
          meta('property', 'profile:first_name', 'Syahreza'),
          meta('property', 'profile:last_name', 'Ferdian'),
        ]
      : []),
    meta('property', 'og:site_name', SITE.name),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:url', seo.canonical),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', img.url),
    meta('property', 'og:image:type', img.type),
    meta('property', 'og:image:width', String(img.width)),
    meta('property', 'og:image:height', String(img.height)),
    meta('property', 'og:image:alt', img.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', img.url),
    meta('name', 'twitter:image:alt', img.alt),
  ];

  if (seo.graph.length) {
    const json = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': seo.graph,
    }).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json" data-seo>${json}</script>`);
  }
  return tags.join('\n    ');
}

/** Client side: swap the head tags when navigating without a page load. */
export function applySeo(seo: SeoData): void {
  if (typeof document === 'undefined') return;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  document.head.insertAdjacentHTML('beforeend', headHtml(seo));
}
