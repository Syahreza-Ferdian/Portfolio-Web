import React, { useState, useMemo } from 'react';
import { ArrowUpDown } from 'lucide-react';
import projectsData from './projects.json';
import ProjectCard from './projectcard';

const FEATURED_TITLES = [
  'Friend Recommendation System',
  'Computy-AI Backend Service (REST API)',
  'M&M Rental Backend Service (REST API)',
];

const FILTER_OPTIONS = [
  { id: 'All', label: 'All' },
  { id: 'Golang', label: 'Golang', matches: ['Golang'] },
  { id: 'PHP', label: 'Laravel / PHP', matches: ['Laravel', 'PHP Native'] },
  {
    id: 'JS_TS',
    label: 'TypeScript / React',
    matches: ['TypeScript', 'React JS', 'Node.js'],
  },
  { id: 'Java', label: 'Java', matches: ['Java'] },
  { id: 'Python', label: 'Python / ML', matches: ['Python'] },
  {
    id: 'Others',
    label: 'IoT & Others',
    matches: ['ESP32', 'Pawn Programming'],
  },
];

function parseStartDate(dateStr) {
  const startPart = dateStr.split(' - ')[0];
  const parsed = new Date(startPart);
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}

function Portfolio() {
  const [sortOrder, setSortOrder] = useState('newest');
  const [activeFilter, setActiveFilter] = useState('All');

  const featuredProjects = useMemo(
    () =>
      FEATURED_TITLES.map((title) =>
        projectsData.find((p) => p.title === title)
      ).filter(Boolean),
    []
  );

  const filteredAndSortedProjects = useMemo(() => {
    const selectedOption = FILTER_OPTIONS.find((f) => f.id === activeFilter);

    const filtered =
      activeFilter === 'All' || !selectedOption?.matches
        ? [...projectsData]
        : projectsData.filter((project) =>
            selectedOption.matches.some((tech) =>
              project.techStack.includes(tech)
            )
          );

    return filtered.sort((a, b) => {
      const dateA = parseStartDate(a.date);
      const dateB = parseStartDate(b.date);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [activeFilter, sortOrder]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-zinc-800/70 px-6 py-20"
    >
      {/* Section Header */}
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          03 / Projects
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Featured &amp; Selected Works
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          A collection of backend services, full-stack web applications, mobile
          apps, machine learning models, and embedded/game systems I have built.
        </p>
      </div>

      {/* Featured Highlight */}
      <div className="mb-16">
        <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-zinc-400">
          Highlighted Systems
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              date={project.date}
              description={project.description}
              repositoryLink={project.repositoryLink}
              techStack={project.techStack}
              featured
            />
          ))}
        </div>
      </div>

      {/* All Projects + Filter & Sort Controls */}
      <div>
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-zinc-800/70 pb-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-sky-500 font-semibold text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono text-xs text-zinc-500">
              {filteredAndSortedProjects.length} projects
            </span>
            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) =>
                  prev === 'newest' ? 'oldest' : 'newest'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-sky-400" />
              {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedProjects.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${index}`}
              title={project.title}
              date={project.date}
              description={project.description}
              repositoryLink={project.repositoryLink}
              techStack={project.techStack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
