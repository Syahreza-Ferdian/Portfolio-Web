import React from 'react';
import { ArrowRight, Mail, MapPin, Briefcase } from 'lucide-react';

const CORE_STACK = [
  'Golang',
  'TypeScript',
  'React',
  'Laravel',
  'PostgreSQL',
  'Docker',
  'Kubernetes',
];

function Landing() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28 lg:pt-32"
    >
      <div className="max-w-3xl">
        {/* Status Pill */}
        <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-medium text-zinc-200">
            Software Engineer @ PT. Lautan Air Indonesia
          </span>
          <span className="hidden text-zinc-600 sm:inline">•</span>
          <span className="hidden items-center gap-1 text-zinc-400 sm:inline-flex">
            <MapPin className="h-3 w-3 text-sky-400" />
            Malang, Indonesia
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.08]">
          Syahreza Fisti Ferdian
        </h1>

        <p className="mt-4 font-mono text-sm text-sky-400 sm:text-base">
          Software Engineer &bull; Full-Stack &amp; Backend Developer
        </p>

        {/* Bio Summary */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Building scalable backend services, clean RESTful APIs, and
          high-performance web applications. Focused on system reliability,
          database optimization, and maintainable full-stack architecture.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
          >
            <Mail className="h-4 w-4 text-zinc-400" />
            Get in Touch
          </a>

          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Briefcase className="h-4 w-4 text-zinc-500" />
            Experience
          </a>
        </div>

        {/* Core Tech Stack Strip */}
        <div className="mt-14 border-t border-zinc-800/80 pt-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500">
            Core Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-800/90 bg-zinc-900/60 px-3 py-1.5 font-mono text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Landing;
