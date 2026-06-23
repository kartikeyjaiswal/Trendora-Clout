"use client";

import { useEffect, useRef } from "react";

/**
 * Calm ambient particle field. Premium, Apple/Linear-style: slow upward drift,
 * low opacity, smooth. Performance-first:
 *  - a soft glow sprite is pre-rendered ONCE and blitted (no per-frame shadowBlur)
 *  - DPR capped, particle count capped
 *  - pauses when scrolled off-screen (IntersectionObserver) and when tab hidden
 *  - fully disabled under prefers-reduced-motion
 */
export function Particles({
  count = 30,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // Fewer particles on small / low-end screens.
    const n = window.innerWidth < 768 ? Math.round(count * 0.55) : count;

    // Pre-render a soft radial glow sprite once (cheap to blit).
    const sprite = document.createElement("canvas");
    const S = 48;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext("2d")!;
    const grad = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, "rgba(54,227,217,0.9)");
    grad.addColorStop(0.5, "rgba(54,227,217,0.18)");
    grad.addColorStop(1, "rgba(54,227,217,0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, S, S);

    let w = 0;
    let h = 0;
    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; ph: number };
    let parts: P[] = [];

    function resize() {
      const parent = canvas!.parentElement!;
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 1.0, // sprite radius (px)
        vy: -(Math.random() * 0.07 + 0.03), // slow upward drift
        vx: (Math.random() - 0.5) * 0.04, // very gentle sway
        a: Math.random() * 0.35 + 0.12, // low opacity
        ph: Math.random() * Math.PI * 2, // sway phase
      }));
    }

    let raf = 0;
    let running = false;
    let t = 0;

    function frame() {
      if (!running) return;
      t += 0.005;
      ctx!.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t + p.ph) * 0.04;
        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        const d = p.r * 6;
        ctx!.globalAlpha = p.a;
        ctx!.drawImage(sprite, p.x - d / 2, p.y - d / 2, d, d);
      }
      ctx!.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    start();

    const onVis = () => (document.hidden ? stop() : start());
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);

    // Pause when the field scrolls out of view.
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(canvas);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, [count]);

  return (
    <canvas
      ref={ref}
      className={className}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    />
  );
}
