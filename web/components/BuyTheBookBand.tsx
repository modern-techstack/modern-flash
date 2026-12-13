import { SectionBand } from '@modern-techstack/theme-mpw';
import { BookBanner } from '@/components/BookBanner';

export function BuyTheBookBand() {
  return (
    <SectionBand variant="dark">
      <div className="mpw-hero-grid">
        <div>
          <span className="mpw-section-eyebrow">Buy The Book</span>
          <h2 className="mpw-section-title">
            The repository gives you the code. The book gives you the knowhow.
          </h2>
          <p className="mpw-section-lead">
            Every MovieClip, stage controller, and Shadow DOM player is free on GitHub. The book explains why it is built that way and how to use it properly.
          </p>
        </div>
        <div style={{ width: '15px', minWidth: '15px', maxWidth: '15px', overflow: 'hidden' }}>
          <BookBanner />
        </div>
      </div>
    </SectionBand>
  );
}
