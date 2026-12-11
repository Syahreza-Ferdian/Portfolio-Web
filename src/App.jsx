import React from 'react';
import Navbar from './components/navbar/navbar.jsx';
import Landing from './components/landing/landing.jsx';
import About from './components/about/about.jsx';
import Experience from './components/experience/experience.jsx';
import Portfolio from './components/portfolio/portfolio.jsx';
import Contact from './components/contact_me/contact.jsx';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 selection:bg-sky-500/20 selection:text-sky-200">
      {/* Subtle ambient top radial glow + dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 z-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[140px]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Landing />
          <About />
          <Experience />
          <Portfolio />
          <Contact />
        </main>

        <footer className="border-t border-zinc-800/80 bg-[#09090b]/80 py-8 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row">
            <p>
              &copy; {currentYear} Syahreza Fisti Ferdian. All rights reserved.
            </p>
            <div className="flex items-center gap-6 font-mono text-xs">
              <a href="#top" className="transition-colors hover:text-zinc-200">
                Back to top
              </a>
              <a
                href="https://github.com/Syahreza-Ferdian"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-200"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/syahreza-ferdian/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
