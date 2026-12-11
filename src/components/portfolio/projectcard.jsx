import React from 'react';
import { ArrowUpRight, Lock, FolderGit2, Star } from 'lucide-react';

function ProjectCard({
  title,
  date,
  description,
  repositoryLink,
  techStack,
  featured = false,
}) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
        featured
          ? 'border-sky-500/30 bg-zinc-900/70 hover:border-sky-500/50 hover:bg-zinc-900/90'
          : 'border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/70'
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-sky-400">{date}</span>
          {featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-sky-300">
              <Star className="h-3 w-3" />
              Featured
            </span>
          ) : (
            <FolderGit2 className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
          )}
        </div>

        <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-sky-300 transition-colors">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>

      <div className="mt-6 space-y-4 border-t border-zinc-800/70 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {techStack.map((tech, index) => (
            <span
              key={index}
              className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div>
          {repositoryLink ? (
            <a
              href={repositoryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-sky-400"
            >
              View Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
              <Lock className="h-3.5 w-3.5" />
              Private Repository
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
