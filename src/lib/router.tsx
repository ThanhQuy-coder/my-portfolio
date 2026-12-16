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
  normalizePathname,
  parseRouteTarget,
  RouterContext,
  useRouter as useRouterFromContext,
  type NavigateOptions,
  type RouterLocation,
} from './router-context';

export type { NavigateOptions, RouterContextValue, RouterLocation } from './router-context';

export interface RouterProviderProps {
  children: ReactNode;
}

function readWindowLocation(): RouterLocation {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '' };
  }
  return {
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  };
}

/**
 * Lightweight History API router supporting deep links, browser history, hash anchors, and focus management.
 */
export function RouterProvider({ children }: RouterProviderProps) {
  const [location, setLocation] = useState<RouterLocation>(readWindowLocation);
  const previousPathRef = useRef<string>(location.pathname);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readWindowLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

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

  const navigate = useCallback((to: string, options?: NavigateOptions) => {
    const next = parseRouteTarget(to);
    const nextUrl = `${next.pathname}${next.hash}`;
    if (options?.replace) {
      window.history.replaceState(null, '', nextUrl);
    } else {
      window.history.pushState(null, '', nextUrl);
    }
    setLocation(next);
  }, []);

  const value = useMemo(
    () => ({
      pathname: location.pathname,
      hash: location.hash,
      navigate,
    }),
    [location.pathname, location.hash, navigate],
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
  const { navigate } = useRouterFromContext();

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

  return <a href={to} target={target} onClick={handleClick} {...props} />;
}
