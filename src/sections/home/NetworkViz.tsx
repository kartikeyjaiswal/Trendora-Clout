"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { BadgeCheck, Building2 } from "lucide-react";
import { OwlMark } from "@/components/ui/Logo";
import { EASE } from "@/lib/utils";

type Node = {
  id: string;
  type: "brand" | "creator";
  label: string;
  sub: string;
  img?: string;
  x: number; // % position
  y: number;
  delay: number;
};

const nodes: Node[] = [
  { id: "b1", type: "brand", label: "Lumen", sub: "Skincare", x: 16, y: 18, delay: 0 },
  { id: "b2", type: "brand", label: "Northbeam", sub: "Audio", x: 13, y: 62, delay: 0.4 },
  { id: "b3", type: "brand", label: "Crave", sub: "F&B", x: 27, y: 90, delay: 0.8 },
  { id: "c1", type: "creator", label: "Aria M.", sub: "842K · Fashion", img: "https://i.pravatar.cc/120?img=47", x: 84, y: 16, delay: 0.2 },
  { id: "c2", type: "creator", label: "Kabir R.", sub: "1.2M · Tech", img: "https://i.pravatar.cc/120?img=12", x: 87, y: 58, delay: 0.6 },
  { id: "c3", type: "creator", label: "Anaya R.", sub: "1.1M · Fitness", img: "https://i.pravatar.cc/120?img=20", x: 74, y: 90, delay: 1.0 },
];

const readout: { k: string; v: string }[] = [
  { k: "Creator Match", v: "97%" },
  { k: "Audience Fit", v: "HIGH" },
  { k: "Campaign ROI", v: "4.5×" },
  { k: "Brand Score", v: "A+" },
];

export function NetworkViz() {
  // Subtle cursor parallax — the whole composition drifts with the pointer so
  // lines stay connected to their nodes. Springy, small range, resets on leave.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 120, damping: 18, mass: 0.5 });
  const y = useSpring(py, { stiffness: 120, damping: 18, mass: 0.5 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 20);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 20);
  }
  function handleLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto aspect-square w-full max-w-[560px] lg:max-w-[640px] xl:max-w-[720px]"
    >
      <motion.div className="absolute inset-0" style={{ x, y }}>
      {/* Connection lines */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#36E3D9" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#36E3D9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#36E3D9" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {nodes.map((n) => (
          <motion.line
            key={n.id}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="url(#line)"
            strokeWidth="0.4"
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 + n.delay * 0.3, ease: EASE }}
          />
        ))}
        {/* Data-flow pulses: a glowing packet continuously travels engine -> node */}
        {nodes.map((n) => (
          <circle key={`pulse-${n.id}`} r="0.7" fill="#36E3D9">
            <animate
              attributeName="cx"
              dur="3.2s"
              begin={`${1 + n.delay}s`}
              repeatCount="indefinite"
              values={`50;${n.x}`}
              keySplines="0.4 0 0.2 1"
              keyTimes="0;1"
              calcMode="spline"
            />
            <animate
              attributeName="cy"
              dur="3.2s"
              begin={`${1 + n.delay}s`}
              repeatCount="indefinite"
              values={`50;${n.y}`}
              keySplines="0.4 0 0.2 1"
              keyTimes="0;1"
              calcMode="spline"
            />
            <animate
              attributeName="opacity"
              dur="3.2s"
              begin={`${1 + n.delay}s`}
              repeatCount="indefinite"
              values="0;1;1;0"
              keyTimes="0;0.15;0.85;1"
            />
          </circle>
        ))}
      </svg>

      {/* Center: matching engine */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="relative grid h-32 w-32 place-items-center rounded-full">
          <span className="absolute inset-0 rounded-full border border-teal-glow/25" />
          <span className="absolute -inset-3 rounded-full border border-teal-glow/10" />
          <span className="absolute -inset-6 rounded-full border border-teal-glow/5" />
          <span className="absolute inset-0 rounded-full bg-teal-glow/10 blur-xl" />
          <div className="glass grid h-24 w-24 place-items-center rounded-full ring-1 ring-teal-glow/30">
            <OwlMark className="h-12 text-teal-glow" />
          </div>
        </div>
        {/* Live AI matching readout */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.3, ease: EASE }}
          className="glass absolute left-1/2 top-full mt-5 hidden w-52 -translate-x-1/2 rounded-2xl p-3 shadow-glow sm:block"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-teal-glow/90">
              Matching Engine
            </span>
            <span className="inline-flex items-center gap-1 text-[8px] font-medium uppercase tracking-widest text-mist/50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-glow/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-glow" />
              </span>
              Live
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
            {readout.map((m) => (
              <div key={m.k} className="flex flex-col">
                <dt className="text-[8px] uppercase tracking-wide text-mist/45">
                  {m.k}
                </dt>
                <dd className="font-display text-sm font-semibold tabular-nums text-cloud">
                  {m.v}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>

      {/* Floating nodes */}
      {nodes.map((n) => (
        <motion.div
          key={n.id}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 + n.delay * 0.25, ease: EASE }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 7 + n.delay, repeat: Infinity, ease: "easeInOut" }}
            className="glass flex items-center gap-2.5 rounded-2xl px-3 py-2 shadow-glow"
          >
            {n.type === "creator" && n.img ? (
              <Image
                src={n.img}
                alt={n.label}
                width={34}
                height={34}
                className="h-8 w-8 rounded-full object-cover ring-1 ring-teal-glow/40"
              />
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-glow/10 ring-1 ring-teal-glow/30">
                <Building2 className="h-4 w-4 text-teal-glow" />
              </span>
            )}
            <span className="leading-tight">
              <span className="flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-cloud">
                {n.label}
                {n.type === "creator" && (
                  <BadgeCheck className="h-3 w-3 shrink-0 text-teal-glow" />
                )}
              </span>
              <span className="block whitespace-nowrap text-[10px] text-mist/60">
                {n.sub}
              </span>
            </span>
          </motion.div>
        </motion.div>
      ))}
      </motion.div>
    </div>
  );
}
