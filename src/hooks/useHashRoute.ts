import { useCallback, useEffect, useState } from 'react';
import type { RouteSection } from '../types';

export interface ParsedRoute {
  section: RouteSection;
  param1?: string;
  param2?: string;
  raw: string;
}

const VALID_SECTIONS: RouteSection[] = [
  'home',
  'lesson',
  'books',
  'ages',
  'scenarios',
  'toolkit',
  'tracker',
];

function parseHash(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!cleaned) {
    return { section: 'home', raw: '#/' };
  }
  const parts = cleaned.split('/').map((p) => decodeURIComponent(p));
  const candidate = parts[0] as RouteSection;
  if (!VALID_SECTIONS.includes(candidate)) {
    return { section: 'home', raw: '#/' };
  }
  return {
    section: candidate,
    param1: parts[1],
    param2: parts[2],
    raw: `#/${cleaned}`,
  };
}

export function useHashRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHash(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('#') ? path : `#/${path.replace(/^\/+/, '')}`;
    if (window.location.hash === normalized) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = normalized;
  }, []);

  return { route, navigate };
}
