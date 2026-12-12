import { useEffect, useRef } from 'react';
import Landing from './landing/landing.tsx';
import About from './about/about.tsx';
import Experience from './experience/experience.tsx';
import Portfolio from './portfolio/portfolio.tsx';
import Contact from './contact_me/contact.tsx';
import { normalize, readHomeScroll, useRouter } from '../router.tsx';
import { useReveal } from '../hooks.ts';
import { SECTIONS, pathForSection, sectionFromPath } from '../routes.ts';
import { titleForSection } from '../seo.ts';
import type { SectionId } from '../types.ts';

interface HomeProps {
  onActive: (section: SectionId | '') => void;
}

/**
 * The one-page layout. The path picks the section to scroll to, and while the
 * visitor scrolls, the URL (and tab title) follow the section in view.
 */
function Home({ onActive }: HomeProps) {
  const { path, seq, pop } = useRouter();
  const locked = useRef(false); // true while a programmatic scroll runs
  const mounted = useRef(false);
  const sync = useRef<() => void>(() => {});
  const userScrolled = useRef(false);

  useReveal();

  // Scroll-spy: pick the last section whose top has passed 40% of the viewport
  useEffect(() => {
    const compute = () => {
      if (locked.current) return;
      const vh = window.innerHeight;
      let current: SectionId | '' = '';
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.4) current = id;
      }
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      if (atBottom && window.scrollY > 0) current = 'contact';

      onActive(current);
      const want = pathForSection(current);
      if (normalize(window.location.pathname) !== want) {
        window.history.replaceState(window.history.state, '', want);
        document.title = titleForSection(current);
      }
    };
    sync.current = compute;

    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          compute();
        });
    };
    const markUser = () => {
      userScrolled.current = true;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', markUser, { passive: true });
    window.addEventListener('touchstart', markUser, { passive: true });
    window.addEventListener('keydown', markUser);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', markUser);
      window.removeEventListener('touchstart', markUser);
      window.removeEventListener('keydown', markUser);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onActive]);

  // Navigation (first load, nav click, back/forward) → scroll to the section
  useEffect(() => {
    const first = !mounted.current;
    mounted.current = true;
    const target = sectionFromPath(path);
    const saved = pop && first ? readHomeScroll() : null;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const behavior: ScrollBehavior =
      first || reducedMotion ? 'instant' : 'smooth';

    onActive(target);
    locked.current = true;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      locked.current = false;
      sync.current();
    };

    if (saved !== null) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (target) {
      document
        .getElementById(target)
        ?.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }

    let timer: ReturnType<typeof setTimeout>;
    if (behavior === 'smooth') {
      window.addEventListener('scrollend', release, { once: true });
      timer = setTimeout(release, 1400);
    } else {
      timer = setTimeout(release, 120);
      // Web fonts can shift layout after the first jump; re-aim once
      if (target && saved === null) {
        document.fonts?.ready.then(() => {
          if (!userScrolled.current) {
            document
              .getElementById(target)
              ?.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
        });
      }
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scrollend', release);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, seq]);

  return (
    <>
      <Landing />
      <About />
      <Experience />
      <Portfolio />
      <Contact />
    </>
  );
}

export default Home;
