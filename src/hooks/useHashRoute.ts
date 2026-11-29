import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getRouteTransitionDirection,
  ParsedRoute,
  parseHashRoute,
} from '../utils/platformLogic';

export type { ParsedRoute };

export function useHashRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '/')
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const prevRouteRef = useRef<ParsedRoute>(route);
  const pendingScrollResetRef = useRef(false);

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      const nextDir = getRouteTransitionDirection(prevRouteRef.current, nextRoute);
      prevRouteRef.current = nextRoute;
      pendingScrollResetRef.current = true;
      setDirection(nextDir);
      setRoute(nextRoute);

      if (
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ) {
        pendingScrollResetRef.current = false;
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const flushScrollToTop = useCallback(() => {
    if (pendingScrollResetRef.current) {
      pendingScrollResetRef.current = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const targetHash = `#${target}`;
    if (window.location.hash === targetHash || (!window.location.hash && target === '/')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  return { route, direction, navigate, flushScrollToTop };
}
