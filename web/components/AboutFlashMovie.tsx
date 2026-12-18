'use client';

import { useEffect, useState } from 'react';
import { Stage } from '@flash/Stage';
import { MyEffect } from '@flash/MovieClips/MyEffect';

export function AboutFlashMovie() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className="about-flash-float"
      style={{
        height: '520px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {mounted && (
        <Stage width="100%" height="520px" color="transparent">
          <MyEffect loop autoPlay mode="light" />
        </Stage>
      )}
    </div>
  );
}
