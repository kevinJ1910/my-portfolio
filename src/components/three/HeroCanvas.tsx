'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

// three.js is only loaded on the client and only when it will actually be shown
const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Wraps the 3D hero scene:
 * - skipped when the user prefers reduced motion or WebGL is unavailable (static fallback instead)
 * - lighter materials on small screens / low core counts
 * - pauses rendering while the hero is off screen
 */
export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'pending' | 'full' | 'lite' | 'static'>('pending');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !canUseWebGL()) {
      setMode('static');
      return;
    }
    const small = window.matchMedia('(max-width: 768px)').matches;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
    setMode(small || lowPower ? 'lite' : 'full');
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.01,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {(mode === 'full' || mode === 'lite') && <HeroScene paused={!visible} lite={mode === 'lite'} />}

      {mode === 'static' && (
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden lg:block">
          <div className="w-80 h-80 rounded-full bg-linear-to-br from-teal-300/50 via-sky-400/40 to-indigo-500/50 blur-2xl" />
        </div>
      )}
    </div>
  );
}
