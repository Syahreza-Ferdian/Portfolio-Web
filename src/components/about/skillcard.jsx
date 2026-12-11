import React from 'react';

function SkillCard({ title, description, icon, techStack }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70">
      <div>
        <div className="mb-4 flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 p-2">
            <img
              src={icon}
              alt={`${title} icon`}
              className="h-7 w-7 object-contain"
              loading="lazy"
            />
          </div>
          <h4 className="text-base font-semibold leading-snug text-zinc-100 group-hover:text-white">
            {title}
          </h4>
        </div>

        <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/70 pt-4">
        {techStack.map((tech, index) => (
          <span
            key={index}
            className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default SkillCard;
