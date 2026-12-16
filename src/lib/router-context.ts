import { createContext, useContext } from 'react';

export interface NavigateOptions {
  replace?: boolean;
}

export interface RouterLocation {
  pathname: string;
  hash: string;
}

export interface RouterContextValue extends RouterLocation {
  basePath: string;
  navigate: (to: string, options?: NavigateOptions) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function normalizeBasePath(base: string): string {
  const trimmed = base.trim();
  if (!trimmed || trimmed === '/') {
    return '';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '');
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed.length > 0 ? trimmed : '/';
}

export function stripBasePath(pathname: string, base: string): string {
  const normalizedBase = normalizeBasePath(base);
  const normalizedPath = normalizePathname(pathname);

  if (!normalizedBase) {
    return normalizedPath;
  }

  if (normalizedPath === normalizedBase) {
    return '/';
  }

  if (normalizedPath.startsWith(`${normalizedBase}/`)) {
    const stripped = normalizedPath.slice(normalizedBase.length);
    return normalizePathname(stripped);
  }

  return normalizedPath;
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

export function withBasePath(to: string, base: string): string {
  const normalizedBase = normalizeBasePath(base);
  const target = parseRouteTarget(to);
  if (!normalizedBase) {
    return `${target.pathname}${target.hash}`;
  }
  if (target.pathname === '/') {
    return `${normalizedBase}/${target.hash}`;
  }
  return `${normalizedBase}${target.pathname}${target.hash}`;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider.');
  }
  return ctx;
}
