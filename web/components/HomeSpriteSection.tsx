'use client';

import { Suspense, useEffect, useState } from 'react';
import { Flash } from '@flash/Flash';

export function HomeSpriteSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      aria-label="Sprite walk cycle stage"
      style={{
        width: '100%',
        height: '100px',
        backgroundColor: 'transparent',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {mounted && (
        <Suspense fallback={null}>
          <Flash
            movie="sprite"
            loop
            autoPlay
            width="100%"
            height="100px"
            color="transparent"
          />
        </Suspense>
      )}
    </section>
  );
}
