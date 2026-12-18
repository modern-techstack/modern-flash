'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const NAVIGATING_CLASS = 'is-navigating';
const SAFETY_TIMEOUT_MS = 30_000;

/**
 * Sets `is-navigating` on the document when a same-origin link click navigates
 * to a different route, showing a full-screen loading overlay and wait cursor
 * until the new route renders.
 */
export function NavigationCursor() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const timeoutRef = useRef<number | null>(null);

  const clearNavigating = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    document.documentElement.classList.remove(NAVIGATING_CLASS);
  };

  useEffect(() => {
    clearNavigating();
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.hasAttribute('download')) return;

      const linkTarget = anchor.getAttribute('target');
      if (linkTarget && linkTarget !== '_self') return;

      let dest: URL;
      try {
        dest = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (dest.origin !== window.location.origin) return;
      if (dest.protocol !== 'http:' && dest.protocol !== 'https:') return;

      const currentRoute = `${window.location.pathname}${window.location.search}`;
      const nextRoute = `${dest.pathname}${dest.search}`;
      if (currentRoute === nextRoute) return;

      document.documentElement.classList.add(NAVIGATING_CLASS);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(clearNavigating, SAFETY_TIMEOUT_MS);
    };

    document.addEventListener('click', handleClick, { capture: true });
    window.addEventListener('pageshow', clearNavigating);
    window.addEventListener('popstate', clearNavigating);

    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
      window.removeEventListener('pageshow', clearNavigating);
      window.removeEventListener('popstate', clearNavigating);
      clearNavigating();
    };
  }, []);

  return (
    <div className="mpw-nav-overlay" role="status" aria-live="polite" aria-label="Loading page">
      <div className="mpw-nav-overlay-inner">
        <img
          src="/favicon.svg"
          alt=""
          width={36}
          height={36}
          aria-hidden="true"
        />
        <span className="mpw-nav-overlay-label">Loading…</span>
      </div>
    </div>
  );
}
