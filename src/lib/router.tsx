import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  normalizeBasePath,
  parseRouteTarget,
  RouterContext,
  stripBasePath,
  useRouter as useRouterFromContext,
  withBasePath,
  type NavigateOptions,
  type RouterLocation,
} from './router-context';

export type { NavigateOptions, RouterContextValue, RouterLocation } from './router-context';

export interface RouterProviderProps {
  children: ReactNode;
  basePath?: string;
}

const DEFAULT_BASE_PATH = normalizeBasePath(import.meta.env.BASE_URL ?? '/');

function readWindowLocation(basePath: string): RouterLocation {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '' };
  }
  return {
    pathname: stripBasePath(window.location.pathname, basePath),
    hash: window.location.hash,
  };
}

/**
 * Lightweight History API router supporting deep links, base-path subpaths, browser history, hash anchors, and focus management.
 */
export function RouterProvider({ children, basePath }: RouterProviderProps) {
  const resolvedBasePath = basePath !== undefined ? normalizeBasePath(basePath) : DEFAULT_BASE_PATH;
  const [location, setLocation] = useState<RouterLocation>(() =>
    readWindowLocation(resolvedBasePath),
  );
  const previousPathRef = useRef<string>(location.pathname);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readWindowLocation(resolvedBasePath));
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [resolvedBasePath]);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      previousPathRef.current = location.pathname;
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'auto' });
        }
      }
      return;
    }

    const pathChanged = previousPathRef.current !== location.pathname;
    previousPathRef.current = location.pathname;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const target = document.getElementById(targetId);
      if (target && typeof target.scrollIntoView === 'function') {
        const reducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }

    if (pathChanged) {
      if (typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      const primaryHeading = document.querySelector<HTMLElement>('main h1');
      if (primaryHeading) {
        primaryHeading.focus({ preventScroll: true });
      }
    }
  }, [location.pathname, location.hash]);

  const navigate = useCallback(
    (to: string, options?: NavigateOptions) => {
      const next = parseRouteTarget(to);
      const nextUrl = withBasePath(`${next.pathname}${next.hash}`, resolvedBasePath);
      if (options?.replace) {
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.pushState(null, '', nextUrl);
      }
      setLocation(next);
    },
    [resolvedBasePath],
  );

  const value = useMemo(
    () => ({
      basePath: resolvedBasePath,
      pathname: location.pathname,
      hash: location.hash,
      navigate,
    }),
    [resolvedBasePath, location.pathname, location.hash, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export interface RouterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

/**
 * Accessible anchor element that navigates via the History API on unmodified left-clicks.
 */
export function RouterLink({ to, replace, onClick, target, ...props }: RouterLinkProps) {
  const { basePath, navigate } = useRouterFromContext();
  const href = withBasePath(to, basePath);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === '_blank'
    ) {
      return;
    }

    event.preventDefault();
    navigate(to, { replace });
  };

  return <a href={href} target={target} onClick={handleClick} {...props} />;
}
