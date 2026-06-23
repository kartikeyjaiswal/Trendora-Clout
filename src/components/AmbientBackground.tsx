"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * AmbientBackground — the site-wide premium backdrop (behind all content):
 *   faint grid texture  +  slow aurora glow  +  a cursor-follow glow
 *
 * This runs on EVERY page/section so nothing below the hero looks flat. Dots are
 * intentionally NOT here — the home hero owns the drifting dot field.
 *
 * GPU-cheap: grid/aurora are CSS (transform/opacity, static blur). The cursor
 * glow is transform-only and desktop-only. Honours reduced-motion; mobile drops
 * the cursor glow and lightens the aurora.
 *
 * Rollback: delete this file + its <AmbientBackground/> usage in layout.tsx.
 */
export function AmbientBackground() {
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const gx = useSpring(mx, { stiffness: 140, damping: 26, mass: 0.4 });
  const gy = useSpring(my, { stiffness: 140, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return; // skip touch
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div
      aria-hidden="true"
      className="amb pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="amb-grid" />
      <div className="amb-aurora amb-a1" />
      <div className="amb-aurora amb-a2" />
      <div className="amb-aurora amb-a3" />
      <motion.div className="amb-cursor hidden lg:block" style={{ x: gx, y: gy }} />
      <style>{css}</style>
    </div>
  );
}

const css = `
.amb { background: transparent; }

/* Grid texture — fixed, faint, gently vignetted so it never hits hard edges */
.amb-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 46px 46px;
  -webkit-mask-image: radial-gradient(130% 115% at 50% 38%, #000 55%, transparent 100%);
          mask-image: radial-gradient(130% 115% at 50% 38%, #000 55%, transparent 100%);
}

/* Aurora — three viewport-fixed glows so every scroll position sees light */
.amb-aurora {
  position: absolute; border-radius: 9999px;
  filter: blur(140px); opacity: 0.4; will-change: transform;
}
.amb-a1 {
  width: 44rem; height: 44rem; top: -16rem; left: -12rem;
  background: radial-gradient(circle, rgba(54,227,217,0.13), transparent 60%);
  animation: amb-drift-1 38s ease-in-out infinite alternate;
}
.amb-a2 {
  width: 40rem; height: 40rem; top: 34%; right: -16rem;
  background: radial-gradient(circle, rgba(0,135,131,0.15), transparent 62%);
  animation: amb-drift-2 44s ease-in-out infinite alternate;
}
.amb-a3 {
  width: 38rem; height: 38rem; bottom: -14rem; left: 26%;
  background: radial-gradient(circle, rgba(54,227,217,0.10), transparent 60%);
  animation: amb-drift-3 50s ease-in-out infinite alternate;
}
@keyframes amb-drift-1 { from { transform: translate3d(0,0,0); } to { transform: translate3d(5rem,3rem,0); } }
@keyframes amb-drift-2 { from { transform: translate3d(0,0,0); } to { transform: translate3d(-4rem,4rem,0); } }
@keyframes amb-drift-3 { from { transform: translate3d(0,0,0); } to { transform: translate3d(4rem,-3rem,0); } }

/* Cursor-follow glow — site-wide, transform only */
.amb-cursor {
  position: absolute; left: 0; top: 0;
  width: 560px; height: 560px; margin-left: -280px; margin-top: -280px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(54,227,217,0.10), transparent 60%);
  will-change: transform;
}

@media (max-width: 767px) { .amb-aurora { opacity: 0.32; } }
@media (prefers-reduced-motion: reduce) { .amb-aurora { animation: none !important; } }
`;
