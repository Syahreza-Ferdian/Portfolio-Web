import React, { useState, useEffect } from 'react';
import { FileDown, Eye, X, Building2, Calendar } from 'lucide-react';
import MyCV from '../../assets/MyCV_V4.pdf';

const EXPERIENCES = [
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
    current: false,
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'PT. Aksamedia Mulia Digital',
    duration: '02/2025 - 06/2025',
    current: false,
  },
  {
    role: 'Member at Back End Department of BCC Filkom 2024',
    company: 'Basic Computing Community Filkom UB',
    duration: '04/2024 - 01/2026',
    current: false,
  },
  {
    role: 'Laboratory Teaching Assistant of Advanced Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: '02/2024 - 06/2024',
    current: false,
  },
  {
    role: 'Laboratory Teaching Assistant of Basic Programming',
    company: 'Faculty of Computer Science of Universitas Brawijaya',
    duration: '08/2023 - 12/2023',
    current: false,
  },
];

function Experience() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  useEffect(() => {
    if (!isCvModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCvModalOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCvModalOpen]);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-zinc-800/70 px-6 py-20"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            02 / Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Work &amp; Organizational Timeline
          </h2>
        </div>

        {/* CV Quick Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsCvModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
          >
            <Eye className="h-4 w-4 text-sky-400" />
            Preview CV
          </button>

          <a
            href={MyCV}
            download="Syahreza_Fisti_Ferdian_CV.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-sky-400"
          >
            <FileDown className="h-4 w-4" />
            Download CV
          </a>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-zinc-800 sm:before:left-[19px]">
        {EXPERIENCES.map((item, index) => (
          <div key={index} className="relative pl-11 sm:pl-14">
            {/* Timeline Node */}
            <span
              className={`absolute left-[9px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:left-[13px] ${
                item.current
                  ? 'border-emerald-400 bg-emerald-400/20 shadow-[0_0_12px_rgba(52,211,153,0.5)]'
                  : 'border-zinc-700 bg-zinc-900'
              }`}
            >
              {item.current && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
            </span>

            {/* Card */}
            <div
              className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
                item.current
                  ? 'border-emerald-500/30 bg-zinc-900/70'
                  : 'border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700/80 hover:bg-zinc-900/60'
              }`}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 flex items-center gap-2 text-sm text-zinc-400">
                    <Building2 className="h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{item.company}</span>
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-1 font-mono text-xs text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-sky-400" />
                  {item.duration}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CV Preview Modal */}
      {isCvModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="CV Preview"
          onClick={() => setIsCvModalOpen(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
              <span className="font-mono text-xs text-zinc-300">
                Syahreza_Fisti_Ferdian_CV.pdf
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={MyCV}
                  download="Syahreza_Fisti_Ferdian_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-400"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(false)}
                  className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition-colors hover:text-white"
                  aria-label="Close CV preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-900">
              <object
                data={MyCV}
                type="application/pdf"
                className="h-full w-full"
              >
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <p className="text-sm text-zinc-400">
                    Your browser does not support inline PDF preview.
                  </p>
                  <a
                    href={MyCV}
                    download="Syahreza_Fisti_Ferdian_CV.pdf"
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-zinc-950"
                  >
                    <FileDown className="h-4 w-4" />
                    Download PDF Instead
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Experience;
