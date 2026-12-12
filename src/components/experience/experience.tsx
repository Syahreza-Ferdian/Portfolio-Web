import { useEffect, useRef, useState } from 'react';
import { Download, Eye, X } from 'lucide-react';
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
    duration: '04/2026 - Present',
    current: true,
  },
  {
    role: 'Project-based Full Stack Web Developer',
    company: 'PT. Aksamedia Mulia Digital',
    duration: '07/2025 - 10/2025',
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'PT. Aksamedia Mulia Digital',
    duration: '02/2025 - 06/2025',
  },
  {
    role: 'Member at Back End Department of BCC Filkom 2024',
    company: 'Basic Computing Community Filkom UB',
    duration: '04/2024 - 01/2026',
  },
  {
    role: 'Laboratory Teaching Assistant of Advanced Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: '02/2024 - 06/2024',
  },
  {
    role: 'Laboratory Teaching Assistant of Basic Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: '08/2023 - 12/2023',
  },
];

function CvModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="enter fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="CV preview"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col border border-line-strong bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-mono text-xs text-mute">{SITE.cvFileName}</span>
          <div className="flex items-center gap-2">
            <a
              href={SITE.cv}
              download={SITE.cvFileName}
              className="btn btn-primary px-3! py-2! text-xs!"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="grid h-8 w-8 place-items-center border border-line-strong text-mute transition-colors hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <object
          data={SITE.cv}
          type="application/pdf"
          className="w-full flex-1 bg-raised"
        >
          <div className="grid h-full place-items-center p-6 text-center">
            <div>
              <p className="text-sm text-mute">
                Your browser can&apos;t preview PDFs inline.
              </p>
              <a
                href={SITE.cv}
                download={SITE.cvFileName}
                className="btn btn-primary mt-4"
              >
                Download PDF instead
              </a>
            </div>
          </div>
        </object>
      </div>
    </div>
  );
}

function Experience() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-line py-24 sm:py-32"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex-1">
            <SectionHead
              index="02"
              label="experience"
              title={
                <span id="experience-title">
                  Work and organizational history.
                </span>
              }
            />
          </div>
          <div
            data-reveal
            style={{ '--d': '200ms' }}
            className="-mt-4 mb-12 flex flex-wrap gap-3 lg:mb-16 lg:mt-0"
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

        <ol className="relative">
          {/* spine */}
          <span
            aria-hidden="true"
            data-reveal
            className="absolute bottom-3 left-1.75 top-3 w-px bg-line md:left-45.75"
          />
          {EXPERIENCES.map((item, i) => (
            <li
              key={item.duration + item.role}
              data-reveal
              style={{ '--d': `${Math.min(i, 4) * 70}ms` }}
              className="group relative grid gap-1 pb-8 pl-9 last:pb-0 sm:pb-10 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0"
            >
              <div className="font-mono text-xs text-dim md:pt-1 md:pr-8 md:text-right">
                <span className={item.current ? 'text-accent' : ''}>
                  {item.duration}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.25 h-3.75 w-3.75 border bg-bg transition-colors md:left-44 ${
                  item.current
                    ? 'border-accent'
                    : 'border-line-strong group-hover:border-mute'
                }`}
              >
                {item.current && (
                  <span className="absolute inset-0.75 bg-accent" />
                )}
              </span>

              <div className="md:pl-12">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-base font-medium text-ink sm:text-lg">
                    {item.role}
                  </h3>
                  {item.current && (
                    <span className="border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                      current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-mute">{item.company}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
    </section>
  );
}

export default Experience;
