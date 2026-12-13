'use client';

import { useMemo, useState } from 'react';
import {
  playSound,
  useSound,
  type SoundCategory,
  type SoundId,
  type SoundItem,
} from '@flash/Sound';

export function StudioSoundboardPanel() {
  const { isMuted, toggleMuted, masterVolume, setMasterVolume, manifest } = useSound();
  const [selectedCategory, setSelectedCategory] = useState<SoundCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSoundId, setActiveSoundId] = useState<SoundId | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<SoundCategory>();
    manifest.sounds.forEach((s) => set.add(s.category));
    return ['all', ...Array.from(set)] as const;
  }, [manifest.sounds]);

  const filteredSounds = useMemo(() => {
    return manifest.sounds.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [manifest.sounds, selectedCategory, searchQuery]);

  const handlePlay = async (sound: SoundItem) => {
    setActiveSoundId(sound.id);
    await playSound(sound.id, {
      onEnded: () => {
        setActiveSoundId((prev) => (prev === sound.id ? null : prev));
      },
    });
  };

  const handleCopyCode = (id: SoundId) => {
    navigator.clipboard?.writeText(`playSound('${id}');`).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          type="button"
          onClick={toggleMuted}
          style={{
            background: isMuted ? '#7f1d1d' : '#1e293b',
            color: '#f8fafc',
            border: '1px solid #334155',
            borderRadius: 6,
            padding: '5px 10px',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {isMuted ? 'Muted' : 'Sound On'}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={masterVolume}
          onChange={(e) => setMasterVolume(Number(e.target.value))}
          aria-label="Master Volume"
          style={{ flex: 1 }}
        />
        <span style={{ fontSize: 11, color: '#94a3b8', minWidth: 32, textAlign: 'right' }}>
          {Math.round(masterVolume * 100)}%
        </span>
      </div>

      <input
        type="search"
        placeholder="Filter sounds..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: '100%',
          background: '#0f172a',
          color: '#f8fafc',
          border: '1px solid #334155',
          borderRadius: 6,
          padding: '6px 10px',
          fontSize: 12,
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            style={{
              background: selectedCategory === cat ? '#3858E9' : '#0f172a',
              color: selectedCategory === cat ? '#ffffff' : '#94a3b8',
              border: '1px solid #334155',
              borderRadius: 4,
              padding: '3px 7px',
              fontSize: 11,
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 380, overflowY: 'auto' }}>
        {filteredSounds.map((sound) => {
          const isPlaying = activeSoundId === sound.id;
          return (
            <div
              key={sound.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                background: isPlaying ? 'rgba(56, 88, 233, 0.22)' : '#0f172a',
                border: isPlaying ? '1px solid #3858E9' : '1px solid #1e293b',
                borderRadius: 6,
                padding: '6px 8px',
              }}
            >
              <button
                type="button"
                onClick={() => handlePlay(sound)}
                style={{
                  flex: 1,
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  color: '#f8fafc',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 600 }}>{sound.name}</div>
                <div style={{ fontSize: 10, color: '#94a3b8' }}>
                  {sound.id} · {sound.category}
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleCopyCode(sound.id)}
                style={{
                  background: '#1e293b',
                  color: '#cbd5e1',
                  border: '1px solid #334155',
                  borderRadius: 4,
                  padding: '3px 7px',
                  fontSize: 10,
                  cursor: 'pointer',
                }}
              >
                {copiedId === sound.id ? 'Copied' : 'Copy'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
