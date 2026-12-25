import { useState, useEffect, useCallback } from 'react';

export type DemoRoute = 'home' | 'pulsemetrics' | 'linearity' | 'nordcraft';

function parseHash(): DemoRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'demo/pulsemetrics') return 'pulsemetrics';
  if (hash === 'demo/linearity') return 'linearity';
  if (hash === 'demo/nordcraft') return 'nordcraft';
  return 'home';
}

export function useHashRoute() {
  const [route, setRoute] = useState<DemoRoute>(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: DemoRoute) => {
    if (next === 'home') {
      window.location.hash = '';
      setRoute('home');
      return;
    }
    window.location.hash = `demo/${next}`;
  }, []);

  return { route, navigate };
}
