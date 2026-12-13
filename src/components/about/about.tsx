import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import SectionHead from '../section-head.tsx';
import SkillRow from './skillcard.tsx';
import profilePhoto from '../../assets/profile.webp';
import rawEducation from './education.json';
import rawSkills from './skills.json';
import { SITE, SOCIALS } from '../../site.ts';
import type { EducationData, Skill } from '../../types.ts';

const education = rawEducation as EducationData;
const skills = rawSkills as Skill[];

const SPEC: ReadonlyArray<readonly [string, string]> = [
  ['Role', 'Software Engineer'],
  ['Company', SITE.company],
  ['Location', SITE.location],
  ['Focus', 'WMS, production systems, REST APIs'],
  ['Also writes', 'Go, Java, Python, C/C++, Rust, Pawn'],
  [
    'Beyond IT',
    'Collecting watches (especially vintage Seiko Automatics); IEM (in-ear monitors) modding, tuning, and audio explorations; I also enjoy reading about history, science, documentaries about how things work, and listening to music (especially Soft Rock).',
  ],
];

function About() {
  const [showEarlier, setShowEarlier] = useState(false);
  const { primary, earlier } = education;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-28 sm:py-36 lg:py-40"
    >
      <div className="container-x">
        <SectionHead
          title={
            <span id="about-title">
              Backend-first, comfortable across the whole stack.
            </span>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <div
              data-reveal
              className="max-w-[65ch] space-y-4 text-base leading-relaxed text-mute sm:text-[17px]"
            >
              <p>
                I&apos;m an Information Technology graduate of Universitas
                Brawijaya working as a{' '}
                <strong className="font-medium text-ink">
                  Software Engineer
                </strong>
                . My day job is building ERP and warehouse systems for a
                manufacturing company, where correctness, traceability and
                predictable performance matter more than novelty.
              </p>
              <p>
                Most of my work is backend and data-heavy: designing REST APIs,
                modelling data in MongoDB and PostgreSQL, buffering live MQTT
                streams, and building full-stack interfaces with Laravel,
                Inertia.js, React, and TypeScript.
              </p>
            </div>

            <dl
              data-reveal
              style={{ '--d': '100ms' }}
              className="mt-8 border-t border-line"
            >
              {SPEC.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-1 gap-1 border-b border-line py-3 transition-colors duration-200 hover:border-line-strong sm:grid-cols-[8.5rem_1fr] sm:gap-4"
                >
                  <dt className="label pt-0.5">{k}</dt>
                  <dd className="max-w-[65ch] text-sm text-ink sm:text-[15px]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="lg:col-span-5" aria-label="Profile">
            <div
              data-reveal
              style={{ '--d': '100ms' }}
              className="max-w-sm lg:max-w-none"
            >
              <img
                src={profilePhoto}
                alt="Portrait of Syahreza Fisti Ferdian wearing a navy blazer"
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-4/5 w-full object-cover saturate-[0.85]"
              />
            </div>

            <div data-reveal style={{ '--d': '160ms' }} className="mt-8">
              <p className="label mb-3">Elsewhere</p>
              <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {SOCIALS.map((s) => (
                  <li key={s.name} className="border-t border-line">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex min-h-11 items-center justify-between py-2.5 font-mono text-[13px] text-mute transition-colors hover:text-ink sm:min-h-0"
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span className="text-ink">{s.name}</span>
                        <span className="truncate text-dim">{s.handle}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-16 sm:mt-20">
          <h3 data-reveal className="mb-6 text-lg font-medium text-ink">
            Education
          </h3>
          <div
            data-reveal
            className="border-t border-line pt-6 transition-colors duration-200 hover:border-accent/45"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h4 className="text-base font-medium text-ink sm:text-lg">
                  {primary.institution}
                </h4>
                {primary.location && (
                  <span className="text-sm text-dim">· {primary.location}</span>
                )}
              </div>
              <p className="font-mono text-xs text-dim">{primary.period}</p>
            </div>

            {primary.degree && (
              <p className="mt-1.5 max-w-[65ch] text-sm text-mute sm:text-[15px]">
                {primary.degree}
              </p>
            )}

            {primary.highlights && primary.highlights.length > 0 && (
              <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {primary.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-line pt-3 transition-colors duration-200 hover:border-line-strong"
                  >
                    <dt className="label">{item.label}</dt>
                    <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-ink">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-11 items-start gap-1.5 text-ink transition-colors hover:text-accent sm:min-h-0"
                        >
                          <span className="link-underline">{item.value}</span>
                          <ArrowUpRight
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {earlier.length > 0 && (
              <div className="mt-6">
                <button
                  type="button"
                  aria-expanded={showEarlier}
                  aria-controls="earlier-education"
                  onClick={() => setShowEarlier((v) => !v)}
                  className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-dim transition-colors hover:text-accent sm:min-h-7"
                >
                  {showEarlier ? 'Hide earlier education' : 'Earlier education'}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showEarlier ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {showEarlier && (
                  <ul
                    id="earlier-education"
                    className="mt-3 border-t border-line"
                  >
                    {earlier.map((item) => (
                      <li
                        key={`${item.level}-${item.institution}`}
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3 text-sm"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-medium text-ink">
                            {item.institution}
                          </span>
                          {item.degree && (
                            <span className="text-mute">· {item.degree}</span>
                          )}
                          {item.location && (
                            <span className="text-dim">· {item.location}</span>
                          )}
                        </div>
                        <span className="font-mono text-xs text-dim">
                          {item.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <h3 data-reveal className="mb-6 text-lg font-medium text-ink">
            Capabilities
          </h3>
          <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {skills.map((skill) => (
              <SkillRow
                key={skill.title}
                title={skill.title}
                description={skill.description}
                techStack={skill.techStack}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
