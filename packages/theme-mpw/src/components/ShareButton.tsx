'use client';

import { useState } from 'react';
import { ShareDialog, type ShareDialogTheme } from './ShareDialog';

export interface ShareButtonProps {
  ariaLabel?: string;
  className?: string;
  url?: string;
  title?: string;
  description?: string;
  image?: string;
  dialogTheme?: ShareDialogTheme;
}

export function ShareIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

export function ShareButton({
  ariaLabel = 'Share',
  className,
  url,
  title,
  description,
  image,
  dialogTheme = 'light',
}: ShareButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={ariaLabel}
        title={ariaLabel}
        className={className ? `mpw-nav-share ${className}` : 'mpw-nav-share'}
        onClick={() => setDialogOpen(true)}
      >
        <ShareIcon size={18} />
      </button>

      <ShareDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        url={url}
        title={title}
        description={description}
        image={image}
        theme={dialogTheme}
      />
    </>
  );
}
