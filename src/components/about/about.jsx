import React from 'react';
import {
  MapPin,
  Mail,
  GraduationCap,
  Code2,
  ArrowUpRight,
  Briefcase,
} from 'lucide-react';
import myPhoto from '../../assets/IMG_4473.jpg';
import SkillCard from './skillcard';
import skillsData from './skills.json';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/Syahreza-Ferdian/',
  },
  {
    name: 'GitLab',
    href: 'https://gitlab.com/syahrezaferdian',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/syahreza-ferdian/',
  },
  {
    name: 'Stack Overflow',
    href: 'https://stackoverflow.com/users/20017095',
  },
  {
    name: 'HackerRank',
    href: 'https://www.hackerrank.com/syahrezaferdian',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/syahrezaaff',
  },
];

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-t border-zinc-800/70 px-6 py-20"
    >
      {/* Section Header */}
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          01 / About
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          About Me &amp; Technical Stack
        </h2>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Bio & Overview Bento Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1 font-mono text-xs text-zinc-400">
              <Code2 className="h-3.5 w-3.5 text-sky-400" />
              Software Engineer
            </div>

            <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
              Information Technology graduate from Universitas Brawijaya
              currently working as a{' '}
              <span className="font-semibold text-white">
                Software Engineer
              </span>{' '}
              specializing in full-stack and backend web development.
              Experienced in building scalable RESTful APIs, optimizing database
              performance, and translating UI designs into clean, maintainable
              front-end code.
            </p>
          </div>

          {/* Info Bento Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Current Role
                </p>
                <p className="mt-0.5 text-sm font-medium text-zinc-200">
                  Software Engineer
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Education
                </p>
                <p className="mt-0.5 text-sm font-medium text-zinc-200">
                  Universitas Brawijaya
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-zinc-200">
                  Malang, East Java
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Photo & Connect Bento Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 lg:col-span-4">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-950 lg:h-48 lg:w-full">
              <img
                src={myPhoto}
                alt="Syahreza Fisti Ferdian"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="lg:mt-2">
              <h3 className="text-lg font-semibold text-white">
                Syahreza Fisti Ferdian
              </h3>
              <a
                href="mailto:me@syahreza.my.id"
                className="mt-1 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-sky-400"
              >
                <Mail className="h-3.5 w-3.5" />
                me@syahreza.my.id
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-6 border-t border-zinc-800/80 pt-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950/70 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-sky-500/40 hover:text-sky-300"
                >
                  {social.name}
                  <ArrowUpRight className="h-3 w-3 text-zinc-500" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="mt-12">
        <h3 className="mb-6 text-xl font-semibold tracking-tight text-white">
          Domains &amp; Capabilities
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              description={skill.description}
              icon={skill.icon}
              techStack={skill.techStack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
