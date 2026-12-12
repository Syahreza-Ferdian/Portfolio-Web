import { useState } from 'react';
import { Download, Eye } from 'lucide-react';
import CvModal from '../cv-modal.tsx';
import SectionHead from '../section-head.tsx';
import { SITE } from '../../site.ts';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  current?: boolean;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    company: 'PT. Lautan Air Indonesia (Member of PT. Lautan Luas Tbk.)',
    duration: 'Apr 2026 - Present',
    current: true,
  },
  {
    role: 'Project-based Full Stack Web Developer',
    company: 'PT. Aksamedia Mulia Digital',
    duration: 'Jul 2025 - Oct 2025',
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'PT. Aksamedia Mulia Digital',
    duration: 'Feb 2025 - Jun 2025',
  },
  {
    role: 'Member at Back End Department of BCC Filkom 2024',
    company: 'Basic Computing Community Filkom UB',
    duration: 'Apr 2024 - Jan 2026',
  },
  {
    role: 'Laboratory Teaching Assistant of Advanced Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: 'Feb 2024 - Jun 2024',
  },
  {
    role: 'Laboratory Teaching Assistant of Basic Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: 'Aug 2023 - Dec 2023',
  },
];

function Experience() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-line py-28 sm:py-36 lg:py-40"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <SectionHead
            title={
              <span id="experience-title">
                Work and organizational history.
              </span>
            }
          />
          <div
            data-reveal
            style={{ '--d': '120ms' }}
            className="flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="btn btn-ghost"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Preview CV
            </button>
            <a
              href={SITE.cv}
              download={SITE.cvFileName}
              className="btn btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>

        <ol className="relative lg:col-span-8">
          {/* spine */}
          <span
            aria-hidden="true"
            data-reveal
            className="absolute bottom-3 left-1.75 top-3 w-px bg-line"
          />
          {EXPERIENCES.map((item, i) => (
            <li
              key={item.duration + item.role}
              data-reveal
              style={{ '--d': `${Math.min(i, 4) * 60}ms` }}
              className="group relative pb-7 pl-8 last:pb-0 sm:pb-8"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 h-3.75 w-3.75 border bg-bg transition-colors duration-200 ${
                  item.current
                    ? 'border-accent'
                    : 'border-line-strong group-hover:border-accent/60'
                }`}
              >
                {item.current && (
                  <span className="absolute inset-0.75 bg-accent" />
                )}
              </span>

              <div className="font-mono text-xs text-dim transition-colors duration-200 group-hover:text-mute">
                <span className={item.current ? 'text-accent' : ''}>
                  {item.duration}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <h3 className="text-base font-medium text-ink sm:text-lg">
                  {item.role}
                </h3>
                {item.current && (
                  <span className="border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                    current
                  </span>
                )}
              </div>
              <p className="mt-1 max-w-[65ch] text-sm text-mute transition-colors duration-200 group-hover:text-ink/90">
                {item.company}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
    </section>
  );
}

export default Experience;
