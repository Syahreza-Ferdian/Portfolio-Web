interface SkillRowProps {
  title: string;
  description: string;
  techStack: string[];
}

function SkillRow({ title, description, techStack }: SkillRowProps) {
  return (
    <li
      data-reveal
      className="group border-t border-line pt-5 transition-colors duration-200 hover:border-accent/45"
    >
      <h4 className="text-base font-medium leading-snug text-ink sm:text-lg">
        {title}
      </h4>
      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-mute transition-colors duration-200 group-hover:text-ink/90 sm:text-[15px]">
        {description}
      </p>
      <ul className="mt-3.5 flex flex-wrap gap-1.5">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="tag transition-colors duration-200 group-hover:border-line-strong group-hover:text-ink"
          >
            {tech}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default SkillRow;
