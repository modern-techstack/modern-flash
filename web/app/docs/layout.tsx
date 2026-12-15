import type { ReactNode } from 'react';
import { SectionBand } from '@modern-techstack/theme-mpw';
import { BookBanner } from '@/components/BookBanner';
import { DocsNav } from './_components/DocsNav';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <SectionBand variant="light">
      <div className="mpw-docs-grid">
        <div>{children}</div>
        <aside className="mpw-docs-sidebar">
          <BookBanner showText={false} />
          <div style={{ marginTop: '1.25rem' }}>
            <DocsNav />
          </div>
        </aside>
      </div>
    </SectionBand>
  );
}
