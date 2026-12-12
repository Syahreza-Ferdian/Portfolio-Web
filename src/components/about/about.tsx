import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../section-head.tsx';
import SkillRow from './skillcard.tsx';
import profilePhoto from '../../assets/profile.webp';
import rawSkills from './skills.json';
import { SITE, SOCIALS } from '../../site.ts';
import type { Skill } from '../../types.ts';

const skills = rawSkills as Skill[];

const SPEC: ReadonlyArray<readonly [string, string]> = [
  ['Role', 'Software Engineer'],
  ['Company', SITE.company],
  ['Education', 'B.Sc. Information Technology, Universitas Brawijaya'],
  ['Location', SITE.location],
  ['Focus', 'WMS, production systems, REST APIs'],
  ['Also writes', 'Go, Java, Python, C/C++, Rust, Pawn'],
  [
    'Beyond IT',
    'Collecting watches (especially vintage Seiko Automatics); IEM (in-ear monitors) modding, tuning, and audio explorations; I also enjoy reading about history, science, documentaries about how things work, and listening to music (especially Soft Rock).',
  ],
];

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHead
          index="01"
          label="about"
          title={
            <span id="about-title">
              Backend-first, comfortable across the whole stack.
            </span>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div
              data-reveal
              className="space-y-5 text-base leading-relaxed text-mute sm:text-[17px]"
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
              style={{ '--d': '120ms' }}
              className="mt-10 border-t border-line"
            >
              {SPEC.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr]"
                >
                  <dt className="label pt-0.5">{k}</dt>
                  <dd className="text-sm text-ink sm:text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>

            <div data-reveal style={{ '--d': '180ms' }} className="mt-10">
              <p className="label mb-3">Elsewhere</p>
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {SOCIALS.map((s) => (
                  <li key={s.name} className="border-t border-line">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between py-3 font-mono text-[13px] text-mute transition-colors hover:text-ink"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-ink">{s.name}</span>
                        <span className="text-dim">{s.handle}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5" aria-label="Profile">
            <div
              data-reveal
              style={{ '--d': '100ms' }}
              className="mx-auto max-w-sm lg:max-w-none"
            >
              <div className="crop-marks border border-line bg-surface p-2">
                <span className="cm-b" aria-hidden="true" />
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
              <p className="label mt-3 flex justify-between">
                <span>
                  <span className="text-accent">SF-01</span> / portrait
                </span>
                <span>{SITE.locationShort}</span>
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-24">
          <div data-reveal className="label mb-8 flex items-center gap-4">
            <span className="text-accent">01.1</span>
            <h3 className="label text-dim!">Capabilities</h3>
            <span
              aria-hidden="true"
              className="rule-draw h-px flex-1 bg-line"
            />
          </div>
          <ul>
            {skills.map((skill, i) => (
              <SkillRow
                key={skill.title}
                index={i + 1}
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
