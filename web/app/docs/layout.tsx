import type { ReactNode } from 'react';
import { SectionBand } from '@modern-techstack/theme-mpw';
import { BookBanner } from '@/components/BookBanner';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <SectionBand variant="light">
      <div className="mpw-docs-grid">
        <div>{children}</div>
        <aside className="mpw-docs-sidebar">
          <BookBanner />
        </aside>
      </div>
    </SectionBand>
  );
}
