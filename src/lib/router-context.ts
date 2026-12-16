import { createContext, useContext } from 'react';

export interface NavigateOptions {
  replace?: boolean;
}

export interface RouterLocation {
  pathname: string;
  hash: string;
}

export interface RouterContextValue extends RouterLocation {
  navigate: (to: string, options?: NavigateOptions) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed.length > 0 ? trimmed : '/';
}

export function parseRouteTarget(to: string): RouterLocation {
  const hashIndex = to.indexOf('#');
  const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) : to;
  const hash = hashIndex >= 0 ? to.slice(hashIndex) : '';
  const pathWithoutQuery = rawPath.split('?')[0] ?? '/';
  const pathname = normalizePathname(
    pathWithoutQuery.startsWith('/') ? pathWithoutQuery : `/${pathWithoutQuery}`,
  );
  return { pathname, hash };
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider.');
  }
  return ctx;
}
