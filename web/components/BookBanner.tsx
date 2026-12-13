export function BookBanner() {
  return (
    <a
      href="https://modern-publishing.pro/books/modern-flash/"
      target="_blank"
      rel="noopener noreferrer"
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
        <div style={{ flex: '1 1 220px', minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.86)' }}>
            Pick up the book for £25 and put 25 years of experience to work straight away.
          </p>
        </div>
      </div>
    </a>
  );
}
