import React, { useState } from 'react';
import { Menu, X, FileDown, Terminal } from 'lucide-react';
import MyCV from '../../assets/MyCV_V4.pdf';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/70 bg-[#09090b]/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-sky-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/90 text-sky-400 transition-colors group-hover:border-sky-500/40 group-hover:bg-sky-500/10">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm">
            syahreza<span className="text-sky-400">.my.id</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium text-zinc-400">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={MyCV}
            download="Syahreza_Fisti_Ferdian_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-all hover:border-sky-500/50 hover:bg-zinc-800"
          >
            <FileDown className="h-3.5 w-3.5 text-sky-400" />
            Download CV
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white md:hidden"
          aria-label={
            mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zinc-800/70 bg-[#09090b]/95 px-6 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium text-zinc-300">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block rounded-lg px-3 py-2 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={MyCV}
                download="Syahreza_Fisti_Ferdian_CV.pdf"
                onClick={handleNavClick}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-sky-500/50 hover:bg-zinc-800"
              >
                <FileDown className="h-4 w-4 text-sky-400" />
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
