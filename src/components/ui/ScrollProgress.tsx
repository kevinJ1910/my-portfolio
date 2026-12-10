'use client';

import { m, useScroll, useSpring } from 'motion/react';

// Thin gradient bar at the top of the page that follows reading progress
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-60 h-[3px] origin-left bg-linear-to-r from-teal-400 via-sky-400 to-indigo-500"
    />
  );
}
