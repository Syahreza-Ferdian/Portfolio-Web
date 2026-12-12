import { useEffect, useState } from 'react';
import Navbar from './components/navbar/navbar.tsx';
import Footer from './components/footer.tsx';
import Home from './components/home.tsx';
import ProjectDetail from './components/portfolio/project-detail.tsx';
import NotFound from './components/not-found.tsx';
import { Router, useRouter } from './router.tsx';
import { matchRoute } from './routes.ts';
import { applySeo, seoFor } from './seo.ts';
import type { SectionId } from './types.ts';

function Shell() {
  const { path, seq } = useRouter();
  const route = matchRoute(path);
  const [active, setActive] = useState<SectionId | ''>(
    route.type === 'home'
      ? route.section
      : route.type === 'project'
        ? 'projects'
        : ''
  );

  // Keep <head> in sync after client-side navigations
  useEffect(() => {
    applySeo(seoFor(path));
  }, [path, seq]);

  const navActive: SectionId | '' =
    route.type === 'project' ? 'projects' : active;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>

      {/* Drafting-sheet column guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-full max-w-295 -translate-x-1/2 border-x border-line/60 xl:block"
      />

      <div className="relative z-10">
        <Navbar active={navActive} />
        <main id="main">
          {route.type === 'home' && <Home onActive={setActive} />}
          {route.type === 'project' && (
            <ProjectDetail key={route.project.slug} project={route.project} />
          )}
          {route.type === 'notfound' && <NotFound />}
        </main>
        <Footer />
      </div>
    </>
  );
}

interface AppProps {
  initialPath?: string;
}

function App({ initialPath }: AppProps) {
  return (
    <Router initialPath={initialPath}>
      <Shell />
    </Router>
  );
}

export default App;
