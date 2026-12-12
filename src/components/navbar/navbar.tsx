import { useEffect, useRef, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../site.ts';
import { Link } from '../../router.tsx';
import type { SectionId } from '../../types.ts';

interface NavbarProps {
  active: SectionId | '';
}

function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Reading progress bar (transform only, no layout work)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // page height changes between routes / when content reveals
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md"
    >
      <div ref={barRef} aria-hidden="true" className="scroll-progress" />
      <nav
        aria-label="Main navigation"
        className="container-x flex h-14 items-center justify-between"
      >
        <Link
          to="/"
          aria-label={`SF ${SITE.handle} — back to top`}
          className="flex items-center gap-3 font-mono text-sm text-ink"
        >
          <span className="grid h-7 w-7 place-items-center border border-line-strong text-[11px] font-semibold text-accent">
            SF
          </span>
          <span className="hidden sm:inline">
            {SITE.handle.split('.')[0]}
            <span className="text-dim">.my.id</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <Link
                to={`/${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`group relative flex items-baseline gap-1.5 px-3 py-2 font-mono text-[13px] transition-colors ${
                  active === link.id ? 'text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                <span
                  className={`text-[10px] ${active === link.id ? 'text-accent' : 'text-dim'}`}
                >
                  {link.index}
                </span>
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE.cv}
            download={SITE.cvFileName}
            className="btn btn-ghost hidden py-2! text-xs sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CV.pdf
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center border border-line-strong text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg md:hidden"
      >
        <ul className="container-x py-2">
          {NAV_LINKS.map((link) => (
            <li key={link.id} className="border-b border-line last:border-0">
              <Link
                to={`/${link.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 py-3.5 font-mono text-sm text-ink"
              >
                <span className="text-xs text-accent">{link.index}</span>
                {link.label}
              </Link>
            </li>
          ))}
          <li className="py-3">
            <a
              href={SITE.cv}
              download={SITE.cvFileName}
              className="btn btn-primary w-full justify-center"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
