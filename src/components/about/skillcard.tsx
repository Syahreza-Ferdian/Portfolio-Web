interface SkillRowProps {
  index: number;
  title: string;
  description: string;
  techStack: string[];
}

function SkillRow({ index, title, description, techStack }: SkillRowProps) {
  return (
    <li
      data-reveal
      className="group grid gap-4 border-t border-line py-7 transition-colors last:border-b hover:bg-surface/60 md:grid-cols-12 md:gap-8 md:px-2"
    >
      <div className="flex items-baseline gap-4 md:col-span-4">
        <span className="font-mono text-xs text-dim transition-colors group-hover:text-accent">
          {String(index).padStart(2, '0')}
        </span>
        <h4 className="text-lg font-medium leading-snug text-ink">{title}</h4>
      </div>
      <div className="md:col-span-8">
        <p className="text-sm leading-relaxed text-mute sm:text-[15px]">
          {description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default SkillRow;
