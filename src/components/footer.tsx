import { SITE, SOCIALS } from '../site.ts';
import { Link } from '../router.tsx';

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col justify-between gap-6 py-10 font-mono text-xs text-dim sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <p>
            &copy;{' '}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>{' '}
            {SITE.name}
          </p>
          <p>Built using React · Typescript · Tailwind CSS</p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {SOCIALS.slice(0, 3).map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              {s.name}
            </a>
          ))}
          <Link
            to="/"
            className="text-mute transition-colors hover:text-accent"
          >
            ↑ top
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
