import type { ReactNode } from 'react';

interface SectionHeadProps {
  title: ReactNode;
  children?: ReactNode;
}

function SectionHead({ title, children }: SectionHeadProps) {
  return (
    <header className="mb-8 sm:mb-10">
      <h2
        data-reveal
        className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.5rem]"
      >
        {title}
      </h2>
      {children && (
        <p
          data-reveal
          style={{ '--d': '80ms' }}
          className="mt-4 max-w-[65ch] text-base leading-relaxed text-mute"
        >
          {children}
        </p>
      )}
    </header>
  );
}

export default SectionHead;
