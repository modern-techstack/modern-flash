import type { ReactNode } from 'react';
import Link from 'next/link';

export interface DocSectionItem {
  title: string;
  body?: string;
  items?: string[];
}

export function DocSectionCard({ title, body, items, children }: DocSectionItem & { children?: ReactNode }) {
  return (
    <section
      className="mpw-hero-showcase"
      style={{ padding: '1.25rem 1.35rem', borderRadius: '8px' }}
    >
      <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.125rem', color: '#ffffff' }}>
        {title}
      </h2>
      {body ? (
        <p style={{ margin: items || children ? '0 0 0.75rem' : 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.86)' }}>
          {body}
        </p>
      ) : null}
      {items && items.length > 0 ? (
        <ul
          style={{
            margin: 0,
            paddingLeft: '1.25rem',
            display: 'grid',
            gap: '0.5rem',
            color: 'rgba(255, 255, 255, 0.86)',
            fontSize: '0.9375rem',
            lineHeight: 1.6,
          }}
        >
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {children}
    </section>
  );
}

export interface DocTableProps {
  title?: string;
  headers: string[];
  rows: string[][];
}

export function DocTable({ title, headers, rows }: DocTableProps) {
  return (
    <section
      className="mpw-hero-showcase"
      style={{ padding: '1.25rem 1.35rem', borderRadius: '8px' }}
    >
      {title ? (
        <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.125rem', color: '#ffffff' }}>
          {title}
        </h2>
      ) : null}
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.875rem',
            lineHeight: 1.5,
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          <thead>
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  style={{
                    textAlign: 'left',
                    padding: '0.55rem 0.75rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    style={{
                      padding: '0.55rem 0.75rem',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                      verticalAlign: 'top',
                      fontFamily: cellIndex === 0 ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'inherit',
                      fontSize: cellIndex === 0 ? '0.8125rem' : '0.875rem',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export interface DocCodeProps {
  title?: string;
  code: string;
}

export function DocCode({ title, code }: DocCodeProps) {
  return (
    <section
      className="mpw-hero-showcase"
      style={{ padding: '1.25rem 1.35rem', borderRadius: '8px' }}
    >
      {title ? (
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.125rem', color: '#ffffff' }}>
          {title}
        </h2>
      ) : null}
      <pre
        style={{
          margin: 0,
          padding: '0.9rem 1rem',
          borderRadius: '6px',
          backgroundColor: 'rgba(0, 0, 0, 0.38)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          overflowX: 'auto',
          fontSize: '0.8125rem',
          lineHeight: 1.55,
          color: '#f3f6ff',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        <code>{code}</code>
      </pre>
    </section>
  );
}

export interface DocPaginationProps {
  prev?: { label: string; href: string };
  next?: { label: string; href: string };
}

export function DocPagination({ prev, next }: DocPaginationProps) {
  return (
    <nav
      aria-label="Documentation pagination"
      style={{
        marginTop: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap',
      }}
    >
      {prev ? (
        <Link href={prev.href} style={{ color: 'var(--mpw-color-blueberry-1)', fontWeight: 600 }}>
          ← {prev.label}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} style={{ color: 'var(--mpw-color-blueberry-1)', fontWeight: 600 }}>
          {next.label} →
        </Link>
      ) : null}
    </nav>
  );
}
