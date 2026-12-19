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
        <svg
          className="mpw-nav-preloader-logo"
          viewBox="0 0 365.270812 750"
          aria-hidden="true"
        >
          <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g>
              <polygon
                fill="#FFFFFF"
                points="174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
              />
              <polygon
                fill="#FFFFFF"
                points="147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
              />
              <path
                d="M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z"
                stroke="#000000"
                strokeWidth="10"
                fill="#FFFFFF"
                fillRule="nonzero"
              />
            </g>
          </g>
        </svg>
        <div className="mpw-nav-preloader-track" aria-hidden="true">
          <div className="mpw-nav-preloader-fill" />
        </div>
        <span className="mpw-nav-overlay-label"></span>
      </div>
    </div>
  );
}
