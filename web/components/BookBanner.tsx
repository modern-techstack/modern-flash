const BOOK_URL =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:8083/books/modern-flash/'
    : 'https://modern-publishing.pro/books/modern-flash/';

export function BookBanner({ showText = true }: { showText?: boolean }) {
  return (
    <a
      href={BOOK_URL}
      target="_self"
      className="mpw-hero-showcase"
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'pointer',
      }}
      aria-label="Buy The Book: Modern Flash"
    >
      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <img
          src="/modern-flash-cover.jpg"
          alt="Modern Flash book cover"
          width={150}
          height={200}
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: '4px',
            display: 'block',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
          }}
        />
        {showText ? (
          <div style={{ flex: '1 1 220px', minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.86)' }}>
              Pick up the book for £25 and put 25 years of experience to work straight away.
            </p>
          </div>
        ) : null}
      </div>
    </a>
  );
}
