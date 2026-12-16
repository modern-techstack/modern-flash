'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavChild {
  label: string;
  href: string;
}

interface NavSection {
  label: string;
  href: string;
  children?: NavChild[];
}

const navTree: NavSection[] = [
  {
    label: 'Basics',
    href: '/docs/basics',
    children: [
      { label: 'The Stage', href: '/docs/basics/stage' },
      { label: 'MovieClips', href: '/docs/basics/movieclips' },
      { label: 'ActionScript & Timelines', href: '/docs/basics/actionscript-timelines' },
      { label: 'Studio & Standalone Player', href: '/docs/basics/studio-and-player' },
    ],
  },
  {
    label: 'Player & Compilation',
    href: '/docs/player',
    children: [
      { label: 'SWF Runtime & <flash-player>', href: '/docs/player/swf-runtime' },
      { label: 'Compilation Pipeline', href: '/docs/player/compilation-pipeline' },
      { label: 'Sproing Physics & Themes', href: '/docs/player/sproing-and-themes' },
    ],
  },
  {
    label: 'Integration',
    href: '/docs/integration',
    children: [
      { label: 'React & Next.js', href: '/docs/integration/react-and-nextjs' },
      { label: 'WordPress & HTML', href: '/docs/integration/wordpress-and-html' },
      { label: 'Docker Distribution', href: '/docs/integration/docker-distribution' },
    ],
  },
  {
    label: 'Web App & Architecture',
    href: '/docs/architecture',
    children: [
      { label: 'Flagship Web App', href: '/docs/architecture/flagship-web-app' },
      { label: 'SSG & Revalidation', href: '/docs/architecture/ssg-and-revalidation' },
      { label: 'Firebase Auth', href: '/docs/architecture/firebase-auth' },
      { label: 'Hybrid Packaging', href: '/docs/architecture/hybrid-packaging' },
    ],
  },
  {
    label: 'Operations & Systems',
    href: '/docs/systems',
    children: [
      { label: 'Docker Harness', href: '/docs/systems/docker-harness' },
      { label: 'VM Deployment', href: '/docs/systems/vm-deployment' },
      { label: 'Agentic Control Surface', href: '/docs/systems/agentic-control-surface' },
    ],
  },
  {
    label: 'Flash Through the Ages',
    href: '/docs/flash-through-the-ages',
    children: [
      { label: 'FutureSplash & Macromedia', href: '/docs/flash-through-the-ages/futuresplash-and-macromedia' },
      { label: 'Adobe & ActionScript 3', href: '/docs/flash-through-the-ages/adobe-and-actionscript-3' },
      { label: 'End of Life & Open Web', href: '/docs/flash-through-the-ages/end-of-life-and-open-web' },
      { label: 'Modern Flash (Present)', href: '/docs/flash-through-the-ages/modern-flash' },
    ],
  },
  {
    label: 'Standards',
    href: '/docs/standards',
  },
];

export function DocsNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Documentation navigation"
      style={{
        padding: '1rem 1.125rem',
        borderRadius: 'var(--mpw-radius)',
        backgroundColor: 'var(--mpw-color-blueberry-1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        marginBottom: '1.25rem',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'rgba(255, 255, 255, 0.72)',
          marginBottom: '0.75rem',
        }}
      >
        <Link
          href="/docs"
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          Documentation
        </Link>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.55rem' }}>
        {navTree.map((section) => {
          const isSectionActive = pathname === section.href;
          const isBranchActive = pathname?.startsWith(section.href + '/');
          return (
            <li key={section.href}>
              <Link
                href={section.href}
                style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: isSectionActive || isBranchActive ? 700 : 500,
                  color: isSectionActive ? '#ffffff' : 'rgba(255, 255, 255, 0.9)',
                  textDecoration: isSectionActive ? 'underline' : 'none',
                  padding: '0.15rem 0',
                }}
              >
                {section.label}
              </Link>
              {section.children ? (
                <ul
                  style={{
                    listStyle: 'none',
                    margin: '0.3rem 0 0.25rem 0.65rem',
                    paddingLeft: '0.65rem',
                    borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'grid',
                    gap: '0.25rem',
                  }}
                >
                  {section.children.map((child) => {
                    const isChildActive = pathname === child.href;
                    return (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          style={{
                            display: 'block',
                            fontSize: '0.825rem',
                            fontWeight: isChildActive ? 700 : 400,
                            color: isChildActive ? '#ffffff' : 'rgba(255, 255, 255, 0.76)',
                            textDecoration: isChildActive ? 'underline' : 'none',
                            padding: '0.1rem 0',
                          }}
                        >
                          {child.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
