"use client";

import { motion } from "framer-motion";
import { Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/motion/Counter";
import { Particles } from "@/components/motion/Particles";
import { Spark } from "@/components/ui/Card";
import { NetworkViz } from "./NetworkViz";
import { EASE } from "@/lib/utils";

const stats = [
  { value: 12, suffix: "K+", label: "Verified Creators" },
  { value: 500, suffix: "+", label: "Brands Onboarded" },
  { value: 50, suffix: "M+", label: "Monthly Reach" },
  { value: 4.3, suffix: "×", label: "Avg. Campaign ROAS", decimals: 1 },
];

const headline = ["Where Brands Meet", "The New", "Creator Economy"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-40 lg:pt-44">
      {/* Hero-specific depth (grid + cursor glow are provided globally) */}
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-teal-glow/[0.08] blur-[120px]" />
      {/* Signature drifting dot field (optimized: sprite-blit, slow, pauses off-screen) */}
      <Particles className="opacity-70" count={32} />

      <div className="container-px relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Left — copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            >
              <span className="eyebrow rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <Spark className="h-3 w-3 animate-twinkle text-teal-glow" />
                See beyond · Plan smarter · Create impact
              </span>
            </motion.div>

            <h1 className="mt-6 text-balance font-display text-display-xl font-semibold leading-[1.04]">
              {headline.map((line, i) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-[0.14em] pr-[0.06em]"
                >
                  <motion.span
                    className={i === 2 ? "text-gradient italic" : "text-cloud"}
                    initial={{ y: "115%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, delay: 0.6 + i * 0.1, ease: EASE }}
                    style={{ display: "block" }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="mt-6 max-w-md text-base leading-relaxed text-mist/60 sm:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.8 }}
            >
              Trendora Clout pairs ambitious brands with verified creators through a
              data-driven matching engine — then proves the impact with
              investor-grade analytics.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7, ease: EASE }}
            >
              <Button href="/discovery" size="lg" arrow>
                <Sparkles className="h-4 w-4" /> Find Creators
              </Button>
              <Button href="/onboarding" size="lg" variant="outline">
                <Users className="h-4 w-4" /> Join as Creator
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.dl
              className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              {stats.map((s) => (
                <div key={s.label} className="bg-ink px-4 py-4">
                  <dt className="font-display text-[1.7rem] font-semibold tabular-nums text-cloud">
                    <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-wide text-mist/55">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right — network visualization */}
          <motion.div
            className="lg:-mt-2"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1, ease: EASE }}
          >
            <NetworkViz />
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-mist/35">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/15 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-teal-glow"
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>

      {/* bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}
