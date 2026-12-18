'use client';

import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeShell } from '@modern-techstack/theme-mpw';
import { NavigationCursor } from '@/components/NavigationCursor';
import { siteConfig } from '@/lib/theme-config';

const localEcosystemLinks = [
  { label: 'Modern WordPress', href: 'http://localhost:8080/' },
  { label: 'Modern Publishing', href: 'http://localhost:8083/' },
  { label: 'Modern Techstack', href: 'http://localhost:3840/' },
];

export function WebThemeShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isLocal, setIsLocal] = useState(false);

  useEffect(() => {
    const { hostname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      setIsLocal(true);
    }
  }, []);

  const config = useMemo(() => {
    if (!isLocal) {
      return siteConfig;
    }

    return {
      ...siteConfig,
      footerColumns: siteConfig.footerColumns.map((col) =>
        col.heading === 'Ecosystem' ? { ...col, links: localEcosystemLinks } : col,
      ),
    };
  }, [isLocal]);

  const showShell = !(
    pathname?.startsWith('/studio') ||
    pathname?.startsWith('/budbuddies') ||
    pathname?.startsWith('/sharpies') ||
    pathname?.startsWith('/solvx')
  );

  return (
    <>
      <Suspense fallback={null}>
        <NavigationCursor />
      </Suspense>
      {showShell ? <ThemeShell config={config}>{children}</ThemeShell> : children}
    </>
  );
}
