'use client';

import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { FlashHandle, PromptScene } from '@flash/types';
import { FlashRoutePlayer } from '@/components/FlashRoutePlayer';
import {
  DEFAULT_STUDIO_MOVIE,
  STUDIO_MOVIES,
  findStudioMovie,
  getSwfMovieSrc,
  type StudioMovieCategory,
} from '@/lib/studio-movies';
import { StudioPromptPanel } from './StudioPromptPanel';
import { StudioSoundboardPanel } from './StudioSoundboardPanel';

const LazyFlash = lazy(() =>
  import('@flash/Flash').then((m) => ({ default: m.Flash })),
);

type RuntimeMode = 'live' | 'swf';
type ViewportPreset = 'full' | '16:9' | 'square' | 'mobile';
type InspectorTab = 'embed' | 'prompt' | 'sounds';

interface StudioWorkbenchProps {
  initialMovie?: string;
}

const VIEWPORT_STYLES: Record<ViewportPreset, { width: string; height: string; maxWidth?: string; aspectRatio?: string }> = {
  full: { width: '100%', height: '100%' },
  '16:9': { width: '100%', maxWidth: '1040px', height: 'auto', aspectRatio: '16 / 9' },
  square: { width: 'min(82vh, 680px)', height: 'min(82vh, 680px)' },
  mobile: { width: '390px', height: 'min(84vh, 844px)' },
};

const CATEGORIES: StudioMovieCategory[] = ['Work In Progress', 'Production', 'Games', 'Brand', 'Primitives'];

export function StudioWorkbench({ initialMovie = DEFAULT_STUDIO_MOVIE }: StudioWorkbenchProps) {
  const router = useRouter();
  const flashRef = useRef<FlashHandle>(null);

  const movieEntry = useMemo(() => findStudioMovie(initialMovie), [initialMovie]);
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(movieEntry.defaultLoop);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [runtimeMode, setRuntimeMode] = useState<RuntimeMode>('live');
  const [viewport, setViewport] = useState<ViewportPreset>('16:9');
  const [showCatalog, setShowCatalog] = useState(true);
  const [showInspector, setShowInspector] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('embed');
  const [search, setSearch] = useState('');
  const [promptScene, setPromptScene] = useState<PromptScene | null>(null);
  const [copiedEmbed, setCopiedEmbed] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLoop(movieEntry.defaultLoop);
    setPromptScene(null);
    if (!movieEntry.hasSwfBuild && runtimeMode === 'swf') {
      setRuntimeMode('live');
    }
  }, [movieEntry, runtimeMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const filteredMovies = useMemo(() => {
    if (!search.trim()) return STUDIO_MOVIES;
    const q = search.toLowerCase();
    return STUDIO_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.slug.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q),
    );
  }, [search]);

  const handleSelectMovie = (slug: string) => {
    setPromptScene(null);
    setIsPlaying(true);
    router.push(`/studio/${slug}`);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      flashRef.current?.pause();
      setIsPlaying(false);
    } else {
      flashRef.current?.play();
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    flashRef.current?.restart();
    setIsPlaying(true);
  };

  const handleNavigateFromMovie = (path: string) => {
    if (path === '/examples' || path === '/docs' || path === '/') {
      router.push(path);
      return;
    }
    if (path.startsWith('/sounds') || path.startsWith('/soundboard')) {
      setShowInspector(true);
      setInspectorTab('sounds');
      return;
    }
    const cleanSlug = path.replace(/^\/+|\/+$/g, '');
    if (cleanSlug) {
      handleSelectMovie(cleanSlug);
    }
  };

  const copySnippet = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedEmbed(key);
      setTimeout(() => setCopiedEmbed(null), 1500);
    });
  };

  const nextJsEmbed = `<Flash movie="${movieEntry.slug}" loop={${loop}} autoPlay={true} speed={${speed}} />`;
  const webComponentEmbed = `<flash-player src="${getSwfMovieSrc(movieEntry.slug)}" loop="${loop}" autoplay="true"></flash-player>`;
  const wpEmbed = `[modern_flash movie="${movieEntry.slug}" width="100%" height="480px" speed="${speed}" loop="${loop}" autoplay="true"]`;

  const stageBg = theme === 'dark' ? '#000000' : '#f1f5f9';
  const stageFg = theme === 'dark' ? '#f8fafc' : '#0f172a';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: '#020617',
        color: '#f8fafc',
        fontFamily: 'var(--font-inter), system-ui, sans-serif',
      }}
    >
      {/* Top Transport & Workbench Bar */}
      <header
        style={{
          height: 48,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '0 14px',
          background: '#0f172a',
          borderBottom: '1px solid #1e293b',
          fontSize: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link
            href="/"
            style={{
              color: '#94a3b8',
              textDecoration: 'none',
              fontWeight: 600,
              padding: '4px 8px',
              borderRadius: 5,
              border: '1px solid #1e293b',
            }}
          >
            Exit Studio
          </Link>
          <button
            type="button"
            onClick={() => setShowCatalog((v) => !v)}
            style={{
              background: showCatalog ? '#1e293b' : 'transparent',
              color: '#e2e8f0',
              border: '1px solid #334155',
              borderRadius: 5,
              padding: '4px 9px',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Movies ({STUDIO_MOVIES.length})
          </button>
          <span style={{ fontWeight: 700, color: '#f8fafc' }}>
            {promptScene ? 'Prompt Scene' : movieEntry.title}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              padding: '2px 6px',
              borderRadius: 4,
              background: runtimeMode === 'live' ? 'rgba(56, 88, 233, 0.25)' : 'rgba(16, 185, 129, 0.2)',
              color: runtimeMode === 'live' ? '#93c5fd' : '#6ee7b7',
              border: '1px solid rgba(148, 163, 184, 0.25)',
            }}
          >
            {runtimeMode === 'live' ? 'Live HMR' : '.swf.js'}
          </span>
        </div>

        {/* Transport Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {runtimeMode === 'live' && (
            <>
              <button type="button" onClick={handlePlayToggle} style={btnStyle(isPlaying)}>
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button type="button" onClick={handleRestart} style={btnStyle(false)}>
                Restart
              </button>
              <select
                aria-label="Playback speed"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                style={selectStyle}
              >
                {[0.25, 0.5, 1, 1.5, 2].map((s) => (
                  <option key={s} value={s}>
                    {s}x
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => setLoop((v) => !v)} style={btnStyle(loop)}>
                Loop
              </button>
            </>
          )}
          <button type="button" onClick={() => setSoundEnabled((v) => !v)} style={btnStyle(soundEnabled)}>
            {soundEnabled ? 'Sound On' : 'Muted'}
          </button>
        </div>

        {/* Runtime, Viewport, Theme, Inspector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {movieEntry.hasSwfBuild && !promptScene && (
            <button
              type="button"
              onClick={() => setRuntimeMode((m) => (m === 'live' ? 'swf' : 'live'))}
              style={btnStyle(runtimeMode === 'swf')}
              title="Switch between Live React HMR and compiled .swf.js player"
            >
              {runtimeMode === 'live' ? 'Test .swf.js' : 'Live React'}
            </button>
          )}
          <select
            aria-label="Viewport preset"
            value={viewport}
            onChange={(e) => setViewport(e.target.value as ViewportPreset)}
            style={selectStyle}
          >
            <option value="full">Full Stage</option>
            <option value="16:9">16:9 Frame</option>
            <option value="square">Square</option>
            <option value="mobile">Mobile 390px</option>
          </select>
          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            style={btnStyle(false)}
          >
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
          <button
            type="button"
            onClick={() => setShowInspector((v) => !v)}
            style={btnStyle(showInspector)}
          >
            Tools
          </button>
        </div>
      </header>

      {/* Main 3-Pane Studio Workspace */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
        {/* Left Movie Navigator */}
        {showCatalog && (
          <aside
            style={{
              width: 240,
              flexShrink: 0,
              background: '#0f172a',
              borderRight: '1px solid #1e293b',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: 10, borderBottom: '1px solid #1e293b' }}>
              <input
                type="search"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  background: '#020617',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: 6,
                  padding: '6px 9px',
                  fontSize: 12,
                  boxSizing: 'border-box',
                }}
              />
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 8px 16px' }}>
              {CATEGORIES.map((category) => {
                const items = filteredMovies.filter((m) => m.category === category);
                if (items.length === 0) return null;
                return (
                  <div key={category} style={{ marginBottom: 12 }}>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: '#64748b',
                        padding: '4px 6px',
                      }}
                    >
                      {category}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {items.map((item) => {
                        const active = !promptScene && item.slug === movieEntry.slug;
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => handleSelectMovie(item.slug)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 6,
                              width: '100%',
                              textAlign: 'left',
                              background: active ? '#3858E9' : 'transparent',
                              color: active ? '#ffffff' : '#cbd5e1',
                              border: 'none',
                              borderRadius: 6,
                              padding: '6px 8px',
                              fontSize: 12,
                              fontWeight: active ? 600 : 500,
                              cursor: 'pointer',
                            }}
                          >
                            <span>{item.title}</span>
                            {item.hasSwfBuild && (
                              <span
                                style={{
                                  fontSize: 9,
                                  fontWeight: 700,
                                  padding: '1px 5px',
                                  borderRadius: 3,
                                  background: active ? 'rgba(255,255,255,0.2)' : '#1e293b',
                                  color: active ? '#ffffff' : '#94a3b8',
                                }}
                              >
                                SWF
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Center Zero-Scroll Stage */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            background: stageBg,
            color: stageFg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: viewport === 'full' ? 0 : 24,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              ...VIEWPORT_STYLES[viewport],
              position: 'relative',
              overflow: 'hidden',
              borderRadius: viewport === 'full' ? 0 : 10,
              border: viewport === 'full' ? 'none' : '1px solid #334155',
              boxShadow: viewport === 'full' ? 'none' : '0 20px 50px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!mounted ? (
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Initialising Flash Stage...</div>
            ) : runtimeMode === 'swf' && movieEntry.hasSwfBuild && !promptScene ? (
              <FlashRoutePlayer
                src={getSwfMovieSrc(movieEntry.slug)}
                title={movieEntry.title}
                soundEnabled={soundEnabled}
              />
            ) : (
              <Suspense fallback={<div style={{ fontSize: 13, color: '#94a3b8' }}>Loading MovieClip...</div>}>
                <LazyFlash
                  ref={flashRef}
                  movie={promptScene ? undefined : movieEntry.slug}
                  scene={promptScene ?? undefined}
                  loop={loop}
                  autoPlay={isPlaying}
                  speed={speed}
                  width="100%"
                  height="100%"
                  color="transparent"
                  onNavigate={handleNavigateFromMovie}
                />
              </Suspense>
            )}
          </div>
        </main>

        {/* Right Tools Inspector */}
        {showInspector && (
          <aside
            style={{
              width: 340,
              flexShrink: 0,
              background: '#0f172a',
              borderLeft: '1px solid #1e293b',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', borderBottom: '1px solid #1e293b' }}>
              {(['embed', 'prompt', 'sounds'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setInspectorTab(tab)}
                  style={{
                    flex: 1,
                    background: inspectorTab === tab ? '#1e293b' : 'transparent',
                    color: inspectorTab === tab ? '#ffffff' : '#94a3b8',
                    border: 'none',
                    borderBottom: inspectorTab === tab ? '2px solid #3858E9' : '2px solid transparent',
                    padding: '10px 8px',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                  }}
                >
                  {tab === 'embed' ? 'Movie & Embed' : tab === 'prompt' ? 'Prompt Engine' : 'Soundboard'}
                </button>
              ))}
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 14 }}>
              {inspectorTab === 'embed' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{movieEntry.title}</div>
                    <p style={{ margin: 0, fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>
                      {movieEntry.description}
                    </p>
                  </div>

                  {[
                    { key: 'nextjs', label: 'Next.js (<Flash />)', code: nextJsEmbed },
                    { key: 'player', label: 'Web Component (<flash-player>)', code: webComponentEmbed },
                    { key: 'wp', label: 'WordPress Shortcode', code: wpEmbed },
                  ].map((item) => (
                    <div key={item.key}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#cbd5e1' }}>{item.label}</span>
                        <button
                          type="button"
                          onClick={() => copySnippet(item.key, item.code)}
                          style={{
                            background: '#1e293b',
                            color: '#e2e8f0',
                            border: '1px solid #334155',
                            borderRadius: 4,
                            padding: '2px 7px',
                            fontSize: 10,
                            cursor: 'pointer',
                          }}
                        >
                          {copiedEmbed === item.key ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          background: '#020617',
                          color: '#cbd5e1',
                          border: '1px solid #1e293b',
                          borderRadius: 6,
                          padding: 9,
                          fontSize: 11,
                          overflowX: 'auto',
                        }}
                      >
                        <code>{item.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {inspectorTab === 'prompt' && (
                <StudioPromptPanel
                  speed={speed}
                  loop={loop}
                  onApplyScene={(scene) => {
                    setRuntimeMode('live');
                    setPromptScene(scene);
                    setIsPlaying(true);
                  }}
                />
              )}

              {inspectorTab === 'sounds' && <StudioSoundboardPanel />}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function btnStyle(active: boolean): React.CSSProperties {
  return {
    background: active ? '#3858E9' : '#1e293b',
    color: '#f8fafc',
    border: '1px solid #334155',
    borderRadius: 5,
    padding: '4px 9px',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
  };
}

const selectStyle: React.CSSProperties = {
  background: '#1e293b',
  color: '#f8fafc',
  border: '1px solid #334155',
  borderRadius: 5,
  padding: '4px 7px',
  fontSize: 12,
  cursor: 'pointer',
};
