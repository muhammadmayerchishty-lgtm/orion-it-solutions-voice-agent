import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppRoute = '/' | '/ai-voice-agents-for-business';

export function normalizePathname(rawPath: string): AppRoute {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (cleaned === '/ai-voice-agents-for-business') {
    return '/ai-voice-agents-for-business';
  }
  return '/';
}

interface RouterContextValue {
  pathname: AppRoute;
  pendingHash: string | null;
  clearPendingHash: () => void;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  pendingHash: null,
  clearPendingHash: () => {},
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [pendingHash, setPendingHash] = useState<string | null>(() =>
    typeof window !== 'undefined' && window.location.hash ? window.location.hash : null
  );

  const clearPendingHash = useCallback(() => {
    setPendingHash(null);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      setPendingHash(window.location.hash || null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPathPart, hashPart] = to.split('#');
    const targetPath = normalizePathname(rawPathPart || '/');
    const targetHash = hashPart ? `#${hashPart}` : null;
    const nextUrl = `${targetPath}${targetHash || ''}`;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setPathname(targetPath);

    if (targetHash) {
      setPendingHash(targetHash);
    } else {
      setPendingHash(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, pendingHash, clearPendingHash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
