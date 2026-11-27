import { useCallback, useEffect, useState } from 'react';

export interface ParsedRoute {
  base: string;
  param?: string;
  full: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { base: '/', full: '/' };
  }
  if (segments.length === 1) {
    return { base: `/${segments[0]}`, full: `/${segments[0]}` };
  }
  return {
    base: `/${segments[0]}`,
    param: segments.slice(1).join('/'),
    full: `/${segments.join('/')}`,
  };
}

export function useHashRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHash(typeof window !== 'undefined' ? window.location.hash : '/')
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const targetHash = `#${target}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  return { route, navigate };
}
