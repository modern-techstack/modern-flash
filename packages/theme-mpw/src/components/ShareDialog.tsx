'use client';

import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  BlueskyIcon,
  BlueskyShareButton,
  FacebookIcon,
  FacebookShareButton,
  GabIcon,
  GabShareButton,
  HatenaIcon,
  HatenaShareButton,
  InstapaperIcon,
  InstapaperShareButton,
  LineIcon,
  LineShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  LivejournalIcon,
  LivejournalShareButton,
  MailruIcon,
  MailruShareButton,
  OKIcon,
  OKShareButton,
  PinterestIcon,
  PinterestShareButton,
  PocketIcon,
  PocketShareButton,
  RedditIcon,
  RedditShareButton,
  TelegramIcon,
  TelegramShareButton,
  ThreadsIcon,
  ThreadsShareButton,
  TumblrIcon,
  TumblrShareButton,
  TwitterShareButton,
  ViberIcon,
  ViberShareButton,
  VKIcon,
  VKShareButton,
  WeiboIcon,
  WeiboShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  WorkplaceIcon,
  WorkplaceShareButton,
  XIcon,
} from 'react-share';

export type ShareDialogTheme = 'default' | 'budbuddies' | 'light' | 'solvx';

export interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  url?: string;
  title?: string;
  description?: string;
  image?: string;
  theme?: ShareDialogTheme;
}

const DEFAULT_TITLE = 'Modern Flash';
const DEFAULT_DESCRIPTION =
  'Interactive vector graphics, physics, and retro audio built with Modern Flash.';
const DEFAULT_IMAGE = '/modern-flash-og.png';
const FALLBACK_SITE_URL = 'https://modern-flash.pro';

interface SocialNetworkConfig {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Button: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Icon: React.ComponentType<any>;
  getProps: (
    url: string,
    title: string,
    desc: string,
    image: string,
  ) => Record<string, unknown>;
}

const SOCIAL_NETWORKS: SocialNetworkConfig[] = [
  {
    name: 'WhatsApp',
    Button: WhatsappShareButton,
    Icon: WhatsappIcon,
    getProps: (url, title) => ({ url, title, separator: ' - ' }),
  },
  {
    name: 'Facebook',
    Button: FacebookShareButton,
    Icon: FacebookIcon,
    getProps: (url, title) => ({ url, hashtag: '#ModernTechstack', title }),
  },
  {
    name: 'X',
    Button: TwitterShareButton,
    Icon: XIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'LinkedIn',
    Button: LinkedinShareButton,
    Icon: LinkedinIcon,
    getProps: (url, title, summary) => ({ url, title, summary, source: 'Modern Techstack' }),
  },
  {
    name: 'Reddit',
    Button: RedditShareButton,
    Icon: RedditIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Telegram',
    Button: TelegramShareButton,
    Icon: TelegramIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Bluesky',
    Button: BlueskyShareButton,
    Icon: BlueskyIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Threads',
    Button: ThreadsShareButton,
    Icon: ThreadsIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Pinterest',
    Button: PinterestShareButton,
    Icon: PinterestIcon,
    getProps: (url, title, description, media) => ({ url, media, description: `${title} - ${description}` }),
  },
  {
    name: 'Pocket',
    Button: PocketShareButton,
    Icon: PocketIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Tumblr',
    Button: TumblrShareButton,
    Icon: TumblrIcon,
    getProps: (url, title, caption) => ({ url, title, caption }),
  },
  {
    name: 'Line',
    Button: LineShareButton,
    Icon: LineIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Viber',
    Button: ViberShareButton,
    Icon: ViberIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'VK',
    Button: VKShareButton,
    Icon: VKIcon,
    getProps: (url, title, description, image) => ({ url, title, image, noParse: false }),
  },
  {
    name: 'Weibo',
    Button: WeiboShareButton,
    Icon: WeiboIcon,
    getProps: (url, title, _desc, image) => ({ url, title, image }),
  },
  {
    name: 'Workplace',
    Button: WorkplaceShareButton,
    Icon: WorkplaceIcon,
    getProps: (url, title) => ({ url, quote: title }),
  },
  {
    name: 'Hatena',
    Button: HatenaShareButton,
    Icon: HatenaIcon,
    getProps: (url, title) => ({ url, title }),
  },
  {
    name: 'Instapaper',
    Button: InstapaperShareButton,
    Icon: InstapaperIcon,
    getProps: (url, title, description) => ({ url, title, description }),
  },
  {
    name: 'LiveJournal',
    Button: LivejournalShareButton,
    Icon: LivejournalIcon,
    getProps: (url, title, description) => ({ url, title, description }),
  },
  {
    name: 'Mail.ru',
    Button: MailruShareButton,
    Icon: MailruIcon,
    getProps: (url, title, description, imageUrl) => ({ url, title, description, imageUrl }),
  },
  {
    name: 'OK',
    Button: OKShareButton,
    Icon: OKIcon,
    getProps: (url, title, description, image) => ({ url, title, description, image }),
  },
  {
    name: 'Gab',
    Button: GabShareButton,
    Icon: GabIcon,
    getProps: (url, title) => ({ url, title }),
  },
];

const PRIMARY_NETWORK_NAMES = new Set([
  'WhatsApp',
  'Facebook',
  'X',
  'LinkedIn',
  'Reddit',
  'Telegram',
  'Bluesky',
  'Threads',
]);

const PRIMARY_NETWORKS = SOCIAL_NETWORKS.filter((n) => PRIMARY_NETWORK_NAMES.has(n.name));
const EXTENDED_NETWORKS = SOCIAL_NETWORKS.filter((n) => !PRIMARY_NETWORK_NAMES.has(n.name));

function resolveAbsoluteUrl(pathOrUrl: string, currentUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  try {
    const base = new URL(currentUrl);
    return new URL(pathOrUrl, base.origin).toString();
  } catch {
    return pathOrUrl;
  }
}

function copyTextToClipboard(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

export function ShareDialog({
  isOpen,
  onClose,
  url,
  title,
  description,
  image,
  theme = 'light',
}: ShareDialogProps) {
  const isBudBuddies = theme === 'budbuddies';
  const isLight = theme === 'light';
  const isSolvx = theme === 'solvx';
  const palette = isBudBuddies
    ? {
        backdrop: 'rgba(17, 6, 23, 0.82)',
        panelBg: 'linear-gradient(160deg, #2D1538 0%, #1B0B24 100%)',
        panelBorder: '1px solid rgba(138, 106, 173, 0.35)',
        headerBg: 'rgba(21, 9, 28, 0.92)',
        divider: 'rgba(138, 106, 173, 0.24)',
        surfaceBg: 'rgba(49, 24, 62, 0.78)',
        surfaceHoverBg: 'rgba(68, 34, 86, 0.95)',
        surfaceBorder: 'rgba(138, 106, 173, 0.28)',
        accent: '#FFCB07',
        accentBorder: 'rgba(255, 203, 7, 0.55)',
        figureBg: 'rgba(19, 8, 25, 0.72)',
        previewBg: 'radial-gradient(ellipse at 50% 40%, #472154 0%, #24122D 62%, #130819 100%)',
        previewBadgeBg: 'rgba(19, 8, 25, 0.84)',
        previewBadgeBorder: 'rgba(255, 203, 7, 0.32)',
        previewBadgeText: '#F8ECC3',
        figcaptionBg: 'rgba(21, 9, 28, 0.92)',
        headingText: '#F8ECC3',
        mutedText: '#C4B2D9',
        bodyText: '#E8DCF5',
        copyIconBg: 'rgba(24, 10, 32, 0.9)',
        copiedIconBg: '#8A6AAD',
        copiedBadgeText: '#FFCB07',
        copiedBadgeBg: 'rgba(255, 203, 7, 0.16)',
        copiedBadgeBorder: 'rgba(255, 203, 7, 0.45)',
      }
    : isLight
      ? {
          backdrop: 'rgba(15, 23, 42, 0.48)',
          panelBg: '#FFFFFF',
          panelBorder: '1px solid var(--mpw-color-blueberry-3, #c7d1ff)',
          headerBg: '#FFFFFF',
          divider: 'rgba(56, 88, 233, 0.14)',
          surfaceBg: '#FFFFFF',
          surfaceHoverBg: 'var(--mpw-color-blueberry-4, #eff2ff)',
          surfaceBorder: 'rgba(56, 88, 233, 0.18)',
          accent: 'var(--mpw-color-blueberry-1, #3858e9)',
          accentBorder: 'var(--mpw-color-deep-blueberry, #213fd4)',
          figureBg: 'var(--mpw-color-blueberry-4, #eff2ff)',
          previewBg: 'linear-gradient(160deg, #FFFFFF 0%, #eff2ff 100%)',
          previewBadgeBg: 'rgba(255, 255, 255, 0.94)',
          previewBadgeBorder: 'rgba(56, 88, 233, 0.25)',
          previewBadgeText: 'var(--mpw-color-deep-blueberry, #213fd4)',
          figcaptionBg: '#FFFFFF',
          headingText: 'var(--mpw-color-charcoal-1, #1e1e1e)',
          mutedText: '#475569',
          bodyText: 'var(--mpw-color-charcoal-1, #1e1e1e)',
          copyIconBg: 'var(--mpw-color-blueberry-4, #eff2ff)',
          copiedIconBg: 'var(--mpw-color-blueberry-1, #3858e9)',
          copiedBadgeText: 'var(--mpw-color-deep-blueberry, #213fd4)',
          copiedBadgeBg: 'var(--mpw-color-blueberry-4, #eff2ff)',
          copiedBadgeBorder: 'var(--mpw-color-blueberry-3, #c7d1ff)',
        }
    : isSolvx
      ? {
          backdrop: 'rgba(6, 10, 20, 0.84)',
          panelBg: 'linear-gradient(160deg, #0F172A 0%, #060A14 100%)',
          panelBorder: '1px solid rgba(56, 189, 248, 0.28)',
          headerBg: 'rgba(6, 10, 20, 0.92)',
          divider: 'rgba(148, 163, 184, 0.16)',
          surfaceBg: 'rgba(15, 23, 42, 0.85)',
          surfaceHoverBg: 'rgba(30, 41, 59, 0.98)',
          surfaceBorder: 'rgba(56, 189, 248, 0.2)',
          accent: '#38BDF8',
          accentBorder: 'rgba(56, 189, 248, 0.55)',
          figureBg: 'rgba(6, 10, 20, 0.72)',
          previewBg: 'radial-gradient(ellipse at 30% 30%, rgba(56, 189, 248, 0.22) 0%, #0F172A 55%, #060A14 100%)',
          previewBadgeBg: 'rgba(6, 10, 20, 0.86)',
          previewBadgeBorder: 'rgba(56, 189, 248, 0.35)',
          previewBadgeText: '#E0F2FE',
          figcaptionBg: 'rgba(15, 23, 42, 0.94)',
          headingText: '#F8FAFC',
          mutedText: '#94A3B8',
          bodyText: '#CBD5E1',
          copyIconBg: 'rgba(15, 23, 42, 0.9)',
          copiedIconBg: '#0284C7',
          copiedBadgeText: '#38BDF8',
          copiedBadgeBg: 'rgba(56, 189, 248, 0.16)',
          copiedBadgeBorder: 'rgba(56, 189, 248, 0.45)',
        }
    : {
        backdrop: 'rgba(2, 6, 23, 0.78)',
        panelBg: '#213fd4',
        panelBorder: '1px solid rgba(148, 163, 184, 0.25)',
        headerBg: 'rgba(15, 23, 42, 0.95)',
        divider: 'rgba(148, 163, 184, 0.2)',
        surfaceBg: 'rgba(30, 41, 59, 0.72)',
        surfaceHoverBg: 'rgba(51, 65, 85, 0.95)',
        surfaceBorder: 'rgba(148, 163, 184, 0.2)',
        accent: '#17A1AC',
        accentBorder: 'rgba(23, 161, 172, 0.55)',
        figureBg: 'rgba(2, 6, 23, 0.65)',
        previewBg: '#064e3b',
        previewBadgeBg: 'rgba(2, 6, 23, 0.78)',
        previewBadgeBorder: 'rgba(255, 255, 255, 0.14)',
        previewBadgeText: '#ffffff',
        figcaptionBg: 'rgba(15, 23, 42, 0.9)',
        headingText: '#ffffff',
        mutedText: '#94a3b8',
        bodyText: '#cbd5e1',
        copyIconBg: 'rgba(15, 23, 42, 0.85)',
        copiedIconBg: '#15868F',
        copiedBadgeText: '#5eead4',
        copiedBadgeBg: 'rgba(21, 134, 143, 0.25)',
        copiedBadgeBorder: 'rgba(21, 134, 143, 0.45)',
      };

  const [copied, setCopied] = useState(false);
  const [showMoreNetworks, setShowMoreNetworks] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const currentUrl =
    url || (typeof window !== 'undefined' ? window.location.href : FALLBACK_SITE_URL);
  const domTitle =
    typeof document !== 'undefined' ? document.title || undefined : undefined;
  const domDescription =
    typeof document !== 'undefined'
      ? document.querySelector('meta[name="description"]')?.getAttribute('content') || undefined
      : undefined;
  const domOgImage =
    typeof document !== 'undefined'
      ? document.querySelector('meta[property="og:image"]')?.getAttribute('content') || undefined
      : undefined;

  const resolvedTitle = title || domTitle || DEFAULT_TITLE;
  const resolvedDescription = description || domDescription || DEFAULT_DESCRIPTION;
  const rawResolvedImage = image || domOgImage || DEFAULT_IMAGE;
  const resolvedImage = (() => {
    if (
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
      rawResolvedImage.startsWith(FALLBACK_SITE_URL)
    ) {
      return rawResolvedImage.replace(FALLBACK_SITE_URL, window.location.origin);
    }
    return rawResolvedImage;
  })();
  const absoluteImage = resolveAbsoluteUrl(rawResolvedImage, currentUrl);

  const hostname = (() => {
    try {
      return new URL(currentUrl).hostname.replace(/^www\./, '');
    } catch {
      return 'modern-flash.pro';
    }
  })();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const handleCopy = async () => {
    try {
      await copyTextToClipboard(currentUrl);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const renderNetworkButton = ({ name, Button, Icon, getProps }: SocialNetworkConfig) => {
    const buttonProps = getProps(
      currentUrl,
      resolvedTitle,
      resolvedDescription,
      absoluteImage,
    );
    return (
      <Button
        key={name}
        {...buttonProps}
        className="pd-share-network-btn"
        onClick={() => onClose()}
      >
        <div
          title={`Share to ${name}`}
          aria-label={`Share to ${name}`}
          className="pd-share-network-row"
        >
          <Icon size={20} round style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '13px', fontWeight: 700 }}>{name}</span>
        </div>
      </Button>
    );
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share options"
      className="pd-share-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <style>{`
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${palette.backdrop};
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .pd-share-panel {
          width: 100%;
          max-width: 720px;
          max-height: min(88dvh, 720px);
          background: ${palette.panelBg};
          color: ${palette.headingText};
          border: ${palette.panelBorder};
          border-radius: var(--mpw-radius, 0px);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .pd-share-body {
          padding: 20px;
          overflow-y: auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 680px) {
          .pd-share-body {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: start;
          }
          .pd-share-col-right {
            padding-left: 20px;
            border-left: 1px solid ${palette.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: var(--mpw-radius, 0px);
          border: 1px solid ${palette.surfaceBorder};
          background: ${palette.surfaceBg};
          color: ${palette.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${palette.surfaceHoverBg};
          border-color: ${palette.accentBorder};
          color: ${palette.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${palette.accent};
          outline-offset: 2px;
        }
        .pd-share-copy-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 10px;
          border-radius: var(--mpw-radius, 0px);
          border: 1px solid ${palette.surfaceBorder};
          background: ${palette.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${palette.surfaceHoverBg};
          border-color: ${palette.accentBorder};
        }
        .pd-share-network-btn {
          display: flex !important;
          width: 100% !important;
          padding: 0 !important;
          border: none !important;
          background: transparent !important;
          border-radius: var(--mpw-radius, 0px);
        }
        .pd-share-network-row {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 14px;
          border-radius: var(--mpw-radius, 0px);
          background: ${palette.surfaceBg};
          border: 1px solid ${palette.surfaceBorder};
          color: ${palette.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${palette.surfaceHoverBg};
          border-color: ${palette.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: var(--mpw-radius, 0px);
          border: 1px solid ${palette.surfaceBorder};
          background: ${palette.surfaceBg};
          color: ${palette.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${palette.surfaceHoverBg};
          border-color: ${palette.accentBorder};
          color: ${palette.headingText};
        }
      `}</style>

      <div className="pd-share-panel">
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            borderBottom: `1px solid ${palette.divider}`,
            background: palette.headerBg,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                color: palette.headingText,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </div>
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: palette.headingText }}>
              Share
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="pd-share-close-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        <div className="pd-share-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <figure
              style={{
                margin: 0,
                borderRadius: 'var(--mpw-radius, 0px)',
                overflow: 'hidden',
                border: `1px solid ${palette.surfaceBorder}`,
                background: palette.figureBg,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1.91 / 1',
                  overflow: 'hidden',
                  background: palette.previewBg,
                }}
              >
                <img
                  src={resolvedImage}
                  alt={resolvedTitle}
                  onError={(e) => {
                    if (e.currentTarget.src !== `${window.location.origin}${DEFAULT_IMAGE}`) {
                      e.currentTarget.src = DEFAULT_IMAGE;
                    }
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '3px 8px',
                    borderRadius: 'var(--mpw-radius, 0px)',
                    background: palette.previewBadgeBg,
                    color: palette.previewBadgeText,
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    border: `1px solid ${palette.previewBadgeBorder}`,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>Preview</span>
                </div>
              </div>
              <figcaption
                style={{
                  padding: '12px 14px',
                  borderTop: `1px solid ${palette.divider}`,
                  background: palette.figcaptionBg,
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: palette.mutedText,
                    display: 'block',
                  }}
                >
                  {hostname}
                </span>
                <p style={{ margin: '3px 0 0', fontSize: '13px', fontWeight: 700, color: palette.headingText }}>
                  {resolvedTitle}
                </p>
                {resolvedDescription && (
                  <p style={{ margin: '4px 0 0', fontSize: '11px', color: palette.bodyText, lineHeight: 1.4 }}>
                    {resolvedDescription}
                  </p>
                )}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={handleCopy}
              className="pd-share-copy-btn"
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--mpw-radius, 0px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  background: copied ? palette.copiedIconBg : palette.copyIconBg,
                  color: copied ? '#ffffff' : isLight ? '#0F172A' : '#ffffff',
                }}
              >
                {copied ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: palette.headingText }}>
                    {copied ? 'Link Copied!' : 'Copy Link'}
                  </span>
                  {copied && (
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 800,
                        color: palette.copiedBadgeText,
                        background: palette.copiedBadgeBg,
                        padding: '2px 6px',
                        borderRadius: 'var(--mpw-radius, 0px)',
                        border: `1px solid ${palette.copiedBadgeBorder}`,
                      }}
                    >
                      Copied
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    color: palette.mutedText,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                  }}
                >
                  {currentUrl}
                </span>
              </div>
            </button>
          </div>

          <div className="pd-share-col-right" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {PRIMARY_NETWORKS.map(renderNetworkButton)}

            <button
              type="button"
              onClick={() => setShowMoreNetworks((prev) => !prev)}
              aria-expanded={showMoreNetworks}
              className="pd-share-more-btn"
            >
              <span>{showMoreNetworks ? 'Fewer platforms' : 'More platforms'}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{
                  transform: showMoreNetworks ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showMoreNetworks && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {EXTENDED_NETWORKS.map(renderNetworkButton)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
