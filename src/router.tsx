/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react';

// A deliberately small History API router. It owns pushState/popstate so the
// scroll-spy can rewrite the URL without fighting a routing library.

interface RouterState {
  path: string;
  seq: number;
  pop: boolean;
}

interface NavigateOptions {
  replace?: boolean;
}

interface RouterContextValue extends RouterState {
  navigate: (to: string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const normalize = (p: string): string => {
  const clean = p.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean || '/';
};

interface RouterProps {
  initialPath?: string;
  children: ReactNode;
}

export function Router({ initialPath, children }: RouterProps) {
  const [state, setState] = useState<RouterState>(() => ({
    path: normalize(initialPath ?? window.location.pathname),
    seq: 0, // bumps on every navigation, even to the same path
    pop: false, // true when caused by back/forward
  }));

  const navigate = useCallback(
    (to: string, { replace = false }: NavigateOptions = {}) => {
      const path = normalize(to);
      window.history[replace ? 'replaceState' : 'pushState']({}, '', path);
      setState((s) => ({ path, seq: s.seq + 1, pop: false }));
    },
    []
  );

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onPop = () =>
      setState((s) => ({
        path: normalize(window.location.pathname),
        seq: s.seq + 1,
        pop: true,
      }));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const value = useMemo<RouterContextValue>(
    () => ({ ...state, navigate }),
    [state, navigate]
  );
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside <Router>');
  return ctx;
}

interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          rest.target === '_blank'
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

// Remember where the one-page layout was scrolled when opening a project, so
// Back returns to the same spot.
const SCROLL_KEY = 'home-scroll';
export const saveHomeScroll = (): void => {
  try {
    sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
  } catch {
    /* storage unavailable */
  }
};
export const readHomeScroll = (): number | null => {
  try {
    const v = parseInt(sessionStorage.getItem(SCROLL_KEY) ?? '', 10);
    return Number.isNaN(v) ? null : v;
  } catch {
    return null;
  }
};
