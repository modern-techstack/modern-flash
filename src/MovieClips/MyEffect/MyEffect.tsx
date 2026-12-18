import { useEffect, useRef, useState, type CSSProperties, type FC } from 'react';
import gsap from 'gsap';
import type { MyEffectPreset, MyEffectProps } from './types';

const FONT_FAMILIES = [
  { label: 'System Sans', value: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' },
  { label: 'Geometric', value: "'Avenir Next', 'Montserrat', 'Segoe UI', sans-serif" },
  { label: 'Serif', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Monospace', value: "'SF Mono', 'Fira Code', 'Courier New', monospace" },
  { label: 'Display', value: "Impact, 'Arial Black', sans-serif" },
] as const;

const FONT_WEIGHTS = [
  { label: 'Light (300)', value: 300 },
  { label: 'Regular (400)', value: 400 },
  { label: 'Medium (500)', value: 500 },
  { label: 'SemiBold (600)', value: 600 },
  { label: 'Bold (700)', value: 700 },
  { label: 'ExtraBold (800)', value: 800 },
  { label: 'Black (900)', value: 900 },
] as const;

const EFFECT_PRESETS: { label: string; value: MyEffectPreset }[] = [
  { label: 'Pulse', value: 'pulse' },
  { label: 'Float', value: 'float' },
  { label: 'Pop', value: 'pop' },
  { label: 'Wave', value: 'wave' },
];

export const MyEffect: FC<MyEffectProps> = ({
  loop = true,
  autoPlay = true,
  speed = 1,
  mode = 'light',
  headline = 'MyEffect',
  effect: initialEffect = 'pop',
  onComplete,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [text, setText] = useState(headline);
  const [fontFamily, setFontFamily] = useState<string>(FONT_FAMILIES[0].value);
  const [fontSize, setFontSize] = useState<number>(44);
  const [fontWeight, setFontWeight] = useState<number>(800);
  const [letterSpacing, setLetterSpacing] = useState<number>(-0.02);
  const [textColor, setTextColor] = useState<string>('#3858e9');
  const [preset, setPreset] = useState<MyEffectPreset>(initialEffect);
  const [replayTick, setReplayTick] = useState<number>(0);

  const isDark = mode === 'dark';

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll<HTMLSpanElement>('[data-char]');
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        paused: !autoPlay,
        onComplete: () => {
          if (!loop) {
            onComplete?.();
          }
        },
      });

      if (preset === 'pulse') {
        tl.fromTo(
          el,
          { scale: 0.96, opacity: 0.85 },
          { scale: 1.05, opacity: 1, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 1 }
        );
      } else if (preset === 'float') {
        tl.fromTo(
          el,
          { y: 6, rotation: -0.8 },
          { y: -6, rotation: 0.8, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }
        );
      } else if (preset === 'pop') {
        tl.fromTo(
          chars.length ? chars : el,
          { scale: 0.65, opacity: 0, y: 12 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.04,
            ease: 'back.out(1.8)',
          }
        ).to({}, { duration: 0.9 });
      } else if (preset === 'wave') {
        tl.fromTo(
          chars.length ? chars : el,
          { y: 0 },
          {
            y: -10,
            duration: 0.45,
            stagger: { each: 0.06, yoyo: true, repeat: 1 },
            ease: 'sine.inOut',
          }
        );
      }

      tl.timeScale(speed);
      timelineRef.current = tl;
    }, stageRef);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, [loop, preset, text, replayTick, onComplete]);

  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    tl.timeScale(speed);
    if (autoPlay) {
      tl.play();
    } else {
      tl.pause();
    }
  }, [autoPlay, speed]);

  const borderColor = isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.16)';
  const panelBg = isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(248, 250, 252, 0.92)';
  const controlBg = isDark ? '#1e293b' : '#ffffff';
  const controlText = isDark ? '#f8fafc' : '#0f172a';
  const mutedText = isDark ? '#94a3b8' : '#475569';

  const inputStyle: CSSProperties = {
    height: 30,
    padding: '0 8px',
    borderRadius: 6,
    border: `1px solid ${borderColor}`,
    backgroundColor: controlBg,
    color: controlText,
    fontSize: 12,
    fontWeight: 500,
    outline: 'none',
    fontFamily: 'inherit',
  };

  const labelStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: mutedText,
  };

  const displayValue = text.length > 0 ? text : ' ';

  return (
    <div
      ref={stageRef}
      data-movieclip="my-effect"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        padding: 12,
        boxSizing: 'border-box',
        background: 'transparent',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 12,
          border: `1.5px solid ${borderColor}`,
          boxShadow: isDark
            ? '0 10px 30px rgba(0, 0, 0, 0.35)'
            : '0 10px 28px rgba(15, 23, 42, 0.08)',
          overflow: 'hidden',
          background: 'transparent',
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 12px',
            borderBottom: `1px solid ${borderColor}`,
            backgroundColor: panelBg,
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#3858e9',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: controlText,
            }}
          >
            Text effect studio
          </span>
        </div>

        {/* Stage Preview Area */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 20px',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            ref={textRef}
            style={{
              fontFamily,
              fontSize: `${fontSize}px`,
              fontWeight,
              letterSpacing: `${letterSpacing}em`,
              color: textColor,
              lineHeight: 1.1,
              textAlign: 'center',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              maxWidth: '100%',
            }}
          >
            {Array.from(displayValue).map((char, idx) => (
              <span
                key={`${idx}-${char}`}
                data-char
                style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : undefined }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Mini-Studio Controls Bar */}
        <div
          style={{
            borderTop: `1px solid ${borderColor}`,
            backgroundColor: panelBg,
            backdropFilter: 'blur(8px)',
            padding: '10px 12px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: 10,
          }}
        >
          <label style={{ ...labelStyle, flex: '1 1 150px', minWidth: 130 }}>
            <span>Text</span>
            <input
              type="text"
              value={text}
              placeholder="Type your text..."
              onChange={(e) => setText(e.target.value)}
              style={{ ...inputStyle, userSelect: 'text' }}
            />
          </label>

          <label style={{ ...labelStyle, flex: '0 1 130px' }}>
            <span>Font</span>
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              style={inputStyle}
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.label} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ ...labelStyle, flex: '0 1 120px' }}>
            <span>Weight</span>
            <select
              value={fontWeight}
              onChange={(e) => setFontWeight(Number(e.target.value))}
              style={inputStyle}
            >
              {FONT_WEIGHTS.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ ...labelStyle, flex: '0 1 110px' }}>
            <span>Size ({fontSize}px)</span>
            <input
              type="range"
              min={18}
              max={96}
              step={1}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              style={{ height: 30, accentColor: isDark ? '#a3a3a3' : '#737373', opacity: 0.8, cursor: 'pointer' }}
            />
          </label>

          <label style={{ ...labelStyle, flex: '0 1 110px' }}>
            <span>Spacing ({letterSpacing.toFixed(2)}em)</span>
            <input
              type="range"
              min={-0.06}
              max={0.25}
              step={0.01}
              value={letterSpacing}
              onChange={(e) => setLetterSpacing(Number(e.target.value))}
              style={{ height: 30, accentColor: isDark ? '#a3a3a3' : '#737373', opacity: 0.8, cursor: 'pointer' }}
            />
          </label>

          <label style={{ ...labelStyle, flex: '0 1 95px' }}>
            <span>Effect</span>
            <select
              value={preset}
              onChange={(e) => setPreset(e.target.value as MyEffectPreset)}
              style={inputStyle}
            >
              {EFFECT_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ ...labelStyle, flex: '0 0 auto' }}>
            <span>Colour</span>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              style={{
                width: 34,
                height: 30,
                padding: 2,
                borderRadius: 6,
                border: `1px solid ${borderColor}`,
                backgroundColor: controlBg,
                cursor: 'pointer',
              }}
            />
          </label>

          <button
            type="button"
            onClick={() => setReplayTick((t) => t + 1)}
            style={{
              height: 30,
              padding: '0 12px',
              borderRadius: 6,
              border: `1px solid ${borderColor}`,
              backgroundColor: '#0f172a',
              color: '#ffffff',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyEffect;
