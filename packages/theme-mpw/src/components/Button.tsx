import Link from 'next/link';
import type { ButtonProps } from '../types';

export function Button({
  children,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = ['mpw-btn', `mpw-btn--${variant}`, className].filter(Boolean).join(' ');

  if (href) {
    const resolvedRel = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);
    return (
      <Link href={href} target={target} rel={resolvedRel} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
