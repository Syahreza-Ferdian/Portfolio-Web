import type { NavLink, SocialLink } from './types.ts';

// ---------------------------------------------------------------------------
// Single source of truth for personal details. Change the location here and
// it updates everywhere: hero, about, contact, whoami.tsx block, JSON-LD.
// ---------------------------------------------------------------------------
export const LOCATION = {
  city: 'Tangerang',
  region: 'Banten',
  country: 'Indonesia',
  countryCode: 'ID',
  timezone: 'WIB (UTC+7)',
} as const;

export const SITE = {
  name: 'Syahreza Fisti Ferdian',
  handle: 'syahreza.my.id',
  url: 'https://syahreza.my.id',
  email: 'me@syahreza.my.id',
  cv: '/Syahreza_Fisti_Ferdian_CV.pdf',
  cvFileName: 'Syahreza_Fisti_Ferdian_CV.pdf',
  company: 'PT Lautan Air Indonesia',
  location: `${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}`,
  locationShort: `${LOCATION.city}, ${LOCATION.countryCode}`,
  timezone: LOCATION.timezone,
} as const;

export const SOCIALS: SocialLink[] = [
  {
    name: 'GitHub',
    handle: 'Syahreza-Ferdian',
    href: 'https://github.com/Syahreza-Ferdian',
  },
  {
    name: 'LinkedIn',
    handle: 'syahreza-ferdian',
    href: 'https://www.linkedin.com/in/syahreza-ferdian/',
  },
  {
    name: 'GitLab',
    handle: 'syahrezaferdian',
    href: 'https://gitlab.com/syahrezaferdian',
  },
  {
    name: 'Stack Overflow',
    handle: 'u/20017095',
    href: 'https://stackoverflow.com/users/20017095',
  },
  {
    name: 'HackerRank',
    handle: 'syahrezaferdian',
    href: 'https://www.hackerrank.com/syahrezaferdian',
  },
  {
    name: 'Instagram',
    handle: 'syahrezaaff',
    href: 'https://instagram.com/syahrezaaff',
  },
];

export const NAV_LINKS: NavLink[] = [
  { id: 'about', label: 'about', index: '01' },
  { id: 'experience', label: 'experience', index: '02' },
  { id: 'projects', label: 'projects', index: '03' },
  { id: 'contact', label: 'contact', index: '04' },
];
