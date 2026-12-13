'use client';

import { useState } from 'react';
import { parsePrompt } from '@flash/PromptEngine';
import type { PromptScene } from '@flash/types';

const PRESET_PROMPTS = [
  'Battletank: Turn-based 2-tank combat across divided battlefield with ballistic physics',
  'The Story of Flash: Iconic lightning bolt vector animation',
  'Flash Engine with 1990s starburst emblem and laser beam',
  'Deal Ace of Spades with a 3D flip on dark slate stage',
  'Electric lightning surge with glowing title text',
  '3D goldlabel diamond logo executing an elastic corkscrew',
  'High velocity pingpong rally across the stage',
  'Animated character walk cycle',
  'Deal King of Hearts with an elastic twist',
];

interface StudioPromptPanelProps {
  speed: number;
  loop: boolean;
  onApplyScene: (scene: PromptScene) => void;
}

export function StudioPromptPanel({ speed, loop, onApplyScene }: StudioPromptPanelProps) {
  const [promptInput, setPromptInput] = useState(PRESET_PROMPTS[0]);
  const [activeScene, setActiveScene] = useState<PromptScene>(() => parsePrompt(PRESET_PROMPTS[0]));
  const [exportTab, setExportTab] = useState<'nextjs' | 'wordpress' | 'json'>('nextjs');
  const [copied, setCopied] = useState(false);

  const handleGenerate = (text: string) => {
    const scene = parsePrompt(text);
    setActiveScene(scene);
    onApplyScene(scene);
  };

  const snippet =
    exportTab === 'nextjs'
      ? `import { Flash } from 'modern-flash';\n\nexport default function MyAnimation() {\n  return (\n    <Flash\n      scene={${JSON.stringify(activeScene, null, 2)}}\n      speed={${speed}}\n      loop={${loop}}\n      autoPlay={true}\n    />\n  );\n}`
      : exportTab === 'wordpress'
        ? `[modern_flash prompt="${activeScene.prompt.replace(/"/g, '&quot;')}" width="100%" height="380px" speed="${speed}" loop="${loop}" autoplay="true"]`
        : JSON.stringify(activeScene, null, 2);

  const handleCopy = () => {
    navigator.clipboard?.writeText(snippet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label
          htmlFor="studio-prompt-input"
          style={{ display: 'block', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: 6 }}
        >
          Prompt Scene
        </label>
        <textarea
          id="studio-prompt-input"
          value={promptInput}
          onChange={(e) => setPromptInput(e.target.value)}
          rows={3}
          style={{
            width: '100%',
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid #334155',
            borderRadius: 6,
            padding: '8px 10px',
            fontSize: 12,
            fontFamily: 'inherit',
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />
        <button
          type="button"
          onClick={() => handleGenerate(promptInput)}
          style={{
            marginTop: 8,
            width: '100%',
            background: '#3858E9',
            color: '#ffffff',
            border: 'none',
            borderRadius: 6,
            padding: '8px 12px',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Run Prompt on Stage
        </button>
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: 6 }}>
          Presets
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {PRESET_PROMPTS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setPromptInput(preset);
                handleGenerate(preset);
              }}
              style={{
                textAlign: 'left',
                background: promptInput === preset ? 'rgba(56, 88, 233, 0.22)' : '#0f172a',
                color: '#e2e8f0',
                border: promptInput === preset ? '1px solid #3858E9' : '1px solid #1e293b',
                borderRadius: 6,
                padding: '6px 8px',
                fontSize: 11,
                lineHeight: 1.35,
                cursor: 'pointer',
              }}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {(['nextjs', 'wordpress', 'json'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setExportTab(tab)}
                style={{
                  background: exportTab === tab ? '#334155' : 'transparent',
                  color: exportTab === tab ? '#ffffff' : '#94a3b8',
                  border: '1px solid #334155',
                  borderRadius: 4,
                  padding: '3px 8px',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {tab === 'nextjs' ? 'Next.js' : tab === 'wordpress' ? 'WordPress' : 'JSON'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid #334155',
              borderRadius: 4,
              padding: '3px 8px',
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre
          style={{
            margin: 0,
            background: '#020617',
            color: '#cbd5e1',
            border: '1px solid #1e293b',
            borderRadius: 6,
            padding: 10,
            fontSize: 11,
            overflowX: 'auto',
            maxHeight: 200,
          }}
        >
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  );
}
