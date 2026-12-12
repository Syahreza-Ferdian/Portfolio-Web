import { SITE, SOCIALS } from '../site.ts';
import { Link } from '../router.tsx';

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col justify-between gap-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-xs text-dim sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <p>
            &copy;{' '}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>{' '}
            {SITE.name}
          </p>
          <p className="font-mono">
            Built using React · Typescript · Tailwind CSS
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-6"
        >
          {SOCIALS.slice(0, 3).map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-ink sm:min-h-7"
            >
              {s.name}
            </a>
          ))}
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-mute transition-colors hover:text-accent sm:min-h-7"
          >
            ↑ top
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
