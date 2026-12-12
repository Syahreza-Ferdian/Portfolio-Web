import type { ReactNode } from 'react';

interface SectionHeadProps {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

function SectionHead({ index, label, title, children }: SectionHeadProps) {
  return (
    <header className="mb-12 sm:mb-16">
      <div data-reveal className="label flex items-center gap-4">
        <span className="text-accent">{index}</span>
        <span>{label}</span>
        <span aria-hidden="true" className="rule-draw h-px flex-1 bg-line" />
      </div>
      <h2
        data-reveal
        style={{ '--d': '80ms' }}
        className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.5rem]"
      >
        {title}
      </h2>
      {children && (
        <p
          data-reveal
          style={{ '--d': '160ms' }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-mute"
        >
          {children}
        </p>
      )}
    </header>
  );
}

export default SectionHead;
