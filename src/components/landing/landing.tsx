import { ArrowDown, Mail } from 'lucide-react';
import Whoami from './whoami.tsx';
import { Link } from '../../router.tsx';
import projects from '../portfolio/projects.json';
import { SITE } from '../../site.ts';

const CORE_STACK = [
  'Laravel',
  'Inertia.js',
  'React',
  'TypeScript',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'MQTT',
  'Golang',
  'Docker',
] as const;

const STATS = [
  { value: String(projects.length), label: 'projects documented' },
  { value: '6', label: 'roles & internships' },
  { value: '2023', label: 'professional since' },
] as const;

function Landing() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="pb-20 pt-16 sm:pt-24 lg:pt-28"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p
            className="hero-in label flex flex-wrap items-center gap-x-3 gap-y-1 tracking-[0.12em]!"
            style={{ '--d': '0ms' }}
          >
            {/* <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="ping absolute inline-flex h-full w-full rounded-full bg-ok" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span> */}
            <span className="text-mute">Software Engineer</span>
            <span aria-hidden="true">/</span>
            <span>{SITE.company}</span>
            <span aria-hidden="true">/</span>
            <span>{SITE.locationShort}</span>
          </p>

          <h1
            id="hero-title"
            className="hero-in mt-7 text-[clamp(2.6rem,7.2vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
            style={{ '--d': '90ms' }}
          >
            Syahreza
            <br />
            Fisti Ferdian
            <span
              aria-hidden="true"
              className="caret ml-1.5 inline-block h-[0.78em] w-[0.09em] translate-y-[0.08em] bg-accent align-baseline"
            />
          </h1>

          <p
            className="hero-in mt-6 font-mono text-sm text-accent sm:text-[15px]"
            style={{ '--d': '180ms' }}
          >
            Full-stack software engineer.
          </p>

          <p
            className="hero-in mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
            style={{ '--d': '260ms' }}
          >
            I build backend services, data models and the interfaces on top of
            them. At my current company, {SITE.company}, that means enterprise
            systems for manufacturing: ERP and warehouse workflows on Laravel,
            React, PostgreSQL and MongoDB.
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center gap-3"
            style={{ '--d': '340ms' }}
          >
            <Link to="/projects" className="btn btn-primary">
              View projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get in touch
            </Link>
          </div>

          <dl
            className="hero-in mt-14 grid max-w-xl grid-cols-3 border-t border-line"
            style={{ '--d': '420ms' }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="min-w-0 border-r border-line py-4 pr-2 pl-0 last:border-r-0 sm:pr-4 [&:not(:first-child)]:pl-2 sm:[&:not(:first-child)]:pl-4"
              >
                <dd className="font-mono text-xl font-medium text-ink sm:text-3xl">
                  {s.value}
                </dd>
                <dt className="label mt-1 normal-case! tracking-normal!">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>

          <div
            className="hero-in mt-2 border-t border-line pt-5"
            style={{ '--d': '480ms' }}
          >
            <p className="label mb-3">Core stack</p>
            <ul className="flex flex-wrap gap-1.5">
              {CORE_STACK.map((t) => (
                <li key={t} className="tag text-xs!">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="hero-in min-w-0 lg:col-span-5"
          style={{ '--d': '300ms' }}
        >
          <Whoami />
        </div>
      </div>
    </section>
  );
}

export default Landing;
