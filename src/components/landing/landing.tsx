import { useState } from 'react';
import { ArrowDown, Eye } from 'lucide-react';
import CvModal from '../cv-modal.tsx';
import { Link } from '../../router.tsx';
import { SITE } from '../../site.ts';

function Landing() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5rem)] items-center py-12 sm:py-20 lg:py-24"
    >
      <div className="container-x w-full">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="text-[clamp(2.35rem,7.2vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.035em] text-ink"
            >
              Syahreza
              <br />
              Fisti Ferdian
            </h1>

            <p className="mt-5 font-mono text-sm text-accent sm:mt-6 sm:text-[15px]">
              Full-stack software engineer.
            </p>
          </div>

          <div className="border-t border-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="max-w-[65ch] text-base leading-relaxed text-mute sm:text-lg">
              I design and ship reliable software end to end—from database
              schemas and APIs to the interfaces people use every day.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="btn btn-primary min-h-11 sm:min-h-0"
              >
                View projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="btn btn-ghost min-h-11 sm:min-h-0"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                View CV
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4 font-mono text-xs text-mute">
              <span className="inline-flex items-center gap-2 text-ink">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-ok"
                />
                Open to engineering roles &amp; freelance
              </span>
              <span className="text-dim">{SITE.locationShort}</span>
            </div>
          </div>
        </div>
      </div>

      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
    </section>
  );
}

export default Landing;
